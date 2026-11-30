import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders as _cors } from '../_shared/cors.ts';
import { GoogleNotConnectedError, GoogleReauthRequiredError } from '../_shared/google-oauth.ts';
import { invoiceSenderForAll, MixedSendersError, type InvoiceSender } from '../_shared/google-senders.ts';
import { gmailSend, GmailApiError, type OutgoingMail, type MailAttachment } from '../_shared/gmail.ts';

// Emails an invoice (or a payment reminder) to a client through the ORG's OWN connected
// Gmail account — never a shared/platform mailbox — so the client sees it arrive from the
// business they actually booked with. Every attempt is logged to `invoice_sends` BEFORE
// the Google call is made (insert-first), so a crash mid-send is always a visible row,
// never silent nothing — mirrors _shared/record-payment.ts's "write the ledger row before
// the money moves" philosophy, applied to sends instead of payments.
//
// ONE EMAIL MAY CARRY SEVERAL INVOICES (§42). A client with nine open invoices was nine
// separate emails; now `invoices[]` is the batch and each one contributes its own PDF and
// its own `invoice_sends` row, so every invoice's history still answers "was this sent,
// to whom, when" on its own. The single-invoice body shape still works unchanged.

const corsHeaders = { ..._cors, 'Content-Type': 'application/json' };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: corsHeaders });

// deno-lint-ignore no-explicit-any
type SupabaseClient = any;

const MAX_RECIPIENTS = 10;
const MAX_SUBJECT = 200;
const MAX_BODY = 20_000;
// Total base64 across ALL attachments in the message, not per file: Gmail's limit is on
// the whole message. The simple (non-resumable) send caps the raw RFC2822 message at 5MB,
// and the base64 we are handed goes into that message almost verbatim (re-wrapped at 76
// columns, which adds about 1.3%), so the message is roughly this number plus the text.
// 4.5M leaves real headroom under 5MB.
//
// This used to be 6M, which is ABOVE what Gmail would accept — harmless while one
// 100-400KB invoice could never approach it, and wrong the moment a dozen travel
// together. Batching is what turned it from a guard rail into a limit that has to be
// right: too high and the send fails at Google AFTER the rows are already 'sending',
// which is the exact failure this check exists to prevent. ~3.3MB of PDFs, so a dozen
// typical invoices fit and two dozen do not.
const MAX_PDF_B64 = 4_500_000;
// Nothing legitimate sends more than this many invoices in one email, and the attachment
// budget above would refuse them long before this does. It exists so a malformed caller
// can't make us resolve credentials for ten thousand invoices.
const MAX_INVOICES = 25;

// Practical (HTML5-input-style) address validator: local-part + "@" + a dotted domain.
// Deliberately NOT full RFC 5322 (quoted local-parts, comments, etc.) — an invoice
// recipient address never needs those, and accepting them would accept local-parts
// containing characters ("(", ")", a bare "\"") that are exactly the kind of thing a
// stricter validator exists to reject.
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function normalizeAddresses(list: string[] | undefined): string[] {
  return Array.from(new Set((list ?? []).map(a => a.trim().toLowerCase()).filter(Boolean)));
}

/** One invoice in the message: which invoice, its link, and its own PDF. */
interface SendInvoiceItem {
  id: string;
  shareUrl?: string | null;
  pdfBase64?: string;
  pdfFilename?: string;
}

interface SendBody {
  orgId: string;
  /** The batch. A single-invoice send is simply a batch of one. */
  invoices?: SendInvoiceItem[];
  /** Legacy single-invoice shape, still accepted so an already-loaded tab keeps working. */
  invoiceId?: string;
  shareUrl?: string;
  attachPdf?: boolean;
  pdfBase64?: string;
  pdfFilename?: string;

  kind: 'invoice' | 'reminder';
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  idempotencyKey: string;
}

// Turns a thrown error from the send step into one of the codes the client understands.
// Anything unrecognised (a network blip, a Google 5xx) falls through to a generic 502 —
// still a non-2xx, so a future retry mechanism knows it's worth trying again, exactly like
// _shared/record-payment.ts's "throw = transient, caller should get a non-2xx" convention.
function classifySendError(err: unknown): { code: string; status: number } {
  if (err instanceof GoogleNotConnectedError) return { code: 'google_not_connected', status: 400 };
  if (err instanceof GoogleReauthRequiredError) return { code: 'google_disconnected', status: 400 };
  // Not transient and not a Google problem: the batch itself is the thing that is wrong,
  // so it must never be retried as-is.
  if (err instanceof MixedSendersError) return { code: 'mixed_senders', status: 400 };
  if (err instanceof GmailApiError) {
    if ((err.status === 400 || err.status === 403) && /from|sendAs|Invalid From header/i.test(err.body)) {
      return { code: 'from_not_verified', status: 400 };
    }
    if (err.status === 429 || err.status >= 500) return { code: 'google_send_failed', status: 502 };
  }
  return { code: 'google_send_failed', status: 502 };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return json({ error: 'auth required' }, 401);
    const body = await req.json() as Partial<SendBody>;
    const { orgId, kind, subject, bodyText, idempotencyKey } = body;

    // ── Normalise the batch ────────────────────────────────────────────────
    // One shape from here down, whichever the caller sent. The legacy single-invoice
    // fields only apply when `invoices` is absent, so a caller that sends both cannot
    // end up with the same invoice attached twice.
    const items: SendInvoiceItem[] = body.invoices?.length
      ? body.invoices
      : (body.invoiceId
          ? [{
              id: body.invoiceId,
              shareUrl: body.shareUrl ?? null,
              pdfBase64: body.attachPdf === true ? body.pdfBase64 : undefined,
              pdfFilename: body.attachPdf === true ? body.pdfFilename : undefined,
            }]
          : []);

    if (!orgId || !items.length || !kind || !subject || !bodyText || !idempotencyKey) {
      return json({ error: 'orgId, invoices, kind, subject, bodyText and idempotencyKey are required' }, 400);
    }
    if (kind !== 'invoice' && kind !== 'reminder') return json({ error: 'kind must be invoice or reminder' }, 400);
    if (items.length > MAX_INVOICES) return json({ error: 'too_many_invoices' }, 400);
    if (!items.every(i => typeof i?.id === 'string' && UUID_RE.test(i.id))) {
      return json({ error: 'invalid invoice id' }, 400);
    }
    // A duplicate id would insert two audit rows for one invoice and attach its PDF twice.
    const invoiceIds = [...new Set(items.map(i => i.id))];
    if (invoiceIds.length !== items.length) return json({ error: 'duplicate invoice in batch' }, 400);
    // An attachment needs both halves or it is not an attachment.
    if (items.some(i => (i.pdfBase64 && !i.pdfFilename) || (!i.pdfBase64 && i.pdfFilename))) {
      return json({ error: 'pdfBase64 and pdfFilename must be sent together' }, 400);
    }

    const url = Deno.env.get('SUPABASE_URL')!;
    const service: SupabaseClient = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: authHeader } } });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ error: 'not signed in' }, 401);

    const { data: member } = await service.from('org_members')
      .select('role').eq('org_id', orgId).eq('user_id', user.id).maybeSingle();
    if (!member || !['owner', 'admin'].includes(member.role)) return json({ error: 'forbidden' }, 403);

    // EVERY invoice must exist and belong to THIS org — one `forbidden` rather than a
    // separate 404, so a guessed/foreign invoiceId can't be used to probe whether it
    // exists. Checked as a set: one foreign id among twenty is still forbidden, and
    // counting the rows is what catches an id that simply does not exist.
    const { data: found } = await service.from('invoices')
      .select('id, org_id').in('id', invoiceIds).is('deleted_at', null);
    const rows = (found ?? []) as Array<{ id: string; org_id: string }>;
    if (rows.length !== invoiceIds.length || rows.some(r => r.org_id !== orgId)) {
      return json({ error: 'forbidden' }, 403);
    }

    // ── Validate recipients ────────────────────────────────────────────────
    const toIn = normalizeAddresses(body.to);
    let cc = normalizeAddresses(body.cc);
    let bcc = normalizeAddresses(body.bcc);
    // Cross-list dedupe (priority to > cc > bcc): the same address listed in two headers
    // would otherwise get a duplicate copy from Gmail, and an address meant to stay blind
    // could leak into a visible header if it's ALSO (accidentally) in to/cc.
    cc = cc.filter(a => !toIn.includes(a));
    bcc = bcc.filter(a => !toIn.includes(a) && !cc.includes(a));

    if (toIn.length === 0) return json({ error: 'invalid_recipient' }, 400);
    const allAddresses = [...toIn, ...cc, ...bcc];
    if (allAddresses.length > MAX_RECIPIENTS) return json({ error: 'invalid_recipient' }, 400);
    if (!allAddresses.every(a => EMAIL_RE.test(a))) return json({ error: 'invalid_recipient' }, 400);

    // ── Validate subject / body / attachments ──────────────────────────────
    // Stripped/capped here for the STORED audit row and for a clean 400 up front;
    // _shared/gmail.ts strips CR/LF again independently as a MIME header-injection guard,
    // so the two checks are intentionally redundant rather than trusting one call site.
    const subjectClean = subject!.replace(/[\r\n]+/g, ' ').trim().slice(0, MAX_SUBJECT);
    if (!subjectClean) return json({ error: 'subject required' }, 400);
    if (bodyText!.length > MAX_BODY) return json({ error: 'bodyText too long' }, 400);
    // Summed across the batch, not per file: Gmail's limit is on the whole message.
    const attachedBytes = items.reduce((n, i) => n + (i.pdfBase64?.length ?? 0), 0);
    if (attachedBytes > MAX_PDF_B64) return json({ error: 'attachment_too_large' }, 400);

    // ── Resolve WHO this goes out as + their "From" identity ───────────────
    // Keyed on the INVOICE, not the org (§37): the worker who did the job sends it from
    // their own mailbox when they have connected one, so the client hears from the person
    // they dealt with and a reply reaches someone who can answer it. The precedence and
    // the identity both come from `invoice_sender_status`, which the send dialog reads too.
    //
    // For a batch, EVERY invoice is resolved and they must agree: invoices belonging to
    // two different workers have no honest From address, so that is refused rather than
    // guessed (MixedSendersError → 'mixed_senders').
    //
    // Resolved BEFORE the idempotency insert below, token and all: "never connected" and
    // "reconnect needed" are permanent setup problems, not failed sends, and writing a
    // sending→failed audit row for them would be noise every time someone tries to send
    // before finishing setup. They still go through the send classifier, so the dialog
    // gets the same codes it already understands.
    let sender: InvoiceSender;
    try {
      sender = await invoiceSenderForAll(service, invoiceIds);
    } catch (resolveErr) {
      const { code, status } = classifySendError(resolveErr);
      return json({ error: code }, status);
    }
    const { fromEmail, fromName, replyTo } = sender;

    // Both BCCs are org SETTINGS, not user input, so they are applied after (and are exempt
    // from) the anti-abuse MAX_RECIPIENTS cap above — neither must ever be the reason a
    // legitimately-sized send to real recipients gets rejected.
    const alreadyAddressed = (a: string) => toIn.includes(a) || cc.includes(a) || bcc.includes(a);
    // The organisation's own copy of everything that leaves, whoever sent it. This is what
    // keeps one general mailbox complete once senders differ per worker.
    if (sender.archiveBcc && !alreadyAddressed(sender.archiveBcc.toLowerCase())) {
      bcc = [...bcc, sender.archiveBcc.toLowerCase()];
    }
    if (sender.bccSelf && fromEmail && !alreadyAddressed(fromEmail.toLowerCase())) {
      bcc = [...bcc, fromEmail.toLowerCase()];
    }

    // ── Idempotency: insert-first, one row per invoice ──────────────────────
    // The unique key is (org_id, idempotency_key), so a batch cannot reuse one key across
    // its rows. Each row gets `<key>:<invoiceId>`: still one key per (attempt, invoice),
    // so a double-clicked Send or a retried invoke collides exactly as it did before, and
    // the whole batch collides together because one INSERT statement either lands or
    // doesn't.
    const keyFor = (invoiceId: string) => `${idempotencyKey}:${invoiceId}`;
    const sendRows = items.map(i => ({
      org_id: orgId, invoice_id: i.id, kind, channel: 'gmail' as const,
      status: 'sending' as const,
      to_emails: toIn, cc_emails: cc, bcc_emails: bcc,
      from_email: fromEmail, subject: subjectClean,
      body_preview: bodyText!.slice(0, 500),
      had_attachment: !!i.pdfBase64,
      share_url: i.shareUrl ?? null,
      idempotency_key: keyFor(i.id),
      sent_by: user.id,
      updated_at: new Date().toISOString(),
    }));

    let sendIds: string[];
    const { data: inserted, error: insertErr } = await service.from('invoice_sends')
      .insert(sendRows).select('id');

    if (insertErr) {
      if ((insertErr as { code?: string }).code !== '23505') throw insertErr;
      // Same idempotency key seen before — look at what happened to it rather than
      // silently resending. service_role bypasses `hide_deleted`, so exclude a
      // soft-deleted row explicitly (it can still hold the unique key but must not be
      // treated as a live in-progress/sent/failed send).
      const { data: existingRows } = await service.from('invoice_sends')
        .select('id, status, provider_message_id, invoice_id, idempotency_key')
        .eq('org_id', orgId).in('idempotency_key', invoiceIds.map(keyFor))
        .is('deleted_at', null);
      const existing = (existingRows ?? []) as Array<{
        id: string; status: string; provider_message_id: string | null; invoice_id: string;
      }>;
      // Conflicting rows are gone/soft-deleted, or the same key was reused for a DIFFERENT
      // set of invoices. Either way, refuse rather than guessing which send this is.
      if (existing.length !== invoiceIds.length) {
        return json({ error: 'idempotency_key_reused_for_different_invoice' }, 409);
      }
      if (existing.every(e => e.status === 'sent')) {
        return json({
          ok: true, sendIds: existing.map(e => e.id),
          messageId: existing[0].provider_message_id, alreadySent: true,
        });
      }
      if (existing.some(e => e.status === 'sending')) return json({ error: 'in_progress' }, 409);
      // 'failed' → flip back to 'sending' and retry, refreshing the stored content to
      // THIS attempt's (possibly corrected) values so the audit row reflects what was
      // actually resent rather than the failed attempt's stale content.
      const byInvoice = new Map(sendRows.map(r => [r.invoice_id, r]));
      for (const e of existing) {
        const { error: flipErr } = await service.from('invoice_sends')
          .update({ ...byInvoice.get(e.invoice_id)!, status: 'sending', error: null })
          .eq('id', e.id);
        if (flipErr) throw flipErr;
      }
      sendIds = existing.map(e => e.id);
    } else {
      sendIds = ((inserted ?? []) as Array<{ id: string }>).map(r => r.id);
    }

    // ── Send ─────────────────────────────────────────────────────────────
    try {
      const mail: OutgoingMail = {
        from: { email: fromEmail, name: fromName },
        to: toIn,
        cc: cc.length ? cc : undefined,
        bcc: bcc.length ? bcc : undefined,
        replyTo, subject: subjectClean, text: bodyText!,
      };
      // One part per invoice that sent a PDF. Order follows the batch, so the client sees
      // the attachments in the same order the message body lists the invoices.
      const attachments: MailAttachment[] = items
        .filter(i => i.pdfBase64 && i.pdfFilename)
        .map(i => ({ filename: i.pdfFilename!, mimeType: 'application/pdf', base64: i.pdfBase64! }));
      if (attachments.length) mail.attachments = attachments;

      const result = await gmailSend(sender.accessToken, mail);

      await service.from('invoice_sends').update({
        status: 'sent', provider_message_id: result.id, provider_thread_id: result.threadId,
        error: null, updated_at: new Date().toISOString(),
      }).in('id', sendIds);

      return json({ ok: true, sendIds, messageId: result.id, invoiceCount: invoiceIds.length });
    } catch (sendErr) {
      // Never leave the rows stuck in 'sending' — this UPDATE always runs before the
      // function returns, whichever branch below decided the response.
      const { code, status } = classifySendError(sendErr);
      // Record it against the credential that failed. A worker's dead connection shown on
      // the organisation's row (or not shown at all) is how it stays broken for weeks.
      if (sender.staffId) {
        await service.rpc('staff_google_note_error', {
          p_staff: sender.staffId, p_error: (sendErr as Error).message.slice(0, 500),
        });
      }
      await service.from('invoice_sends').update({
        status: 'failed', error: (sendErr as Error).message, updated_at: new Date().toISOString(),
      }).in('id', sendIds);
      return json({ error: code }, status);
    }
  } catch (err) {
    console.error('[send-invoice-email] failed:', (err as Error).message);
    return json({ error: (err as Error).message }, 500);
  }
});
