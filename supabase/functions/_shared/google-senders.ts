import { accessTokenFrom, GoogleNotConnectedError, StoredCredential, TokenSource } from './google-oauth.ts';

// deno-lint-ignore no-explicit-any
type SupabaseClient = any;

/**
 * WHO an invoice email goes out as (§37), the sibling of google-targets.ts for calendars.
 *
 * The organisation had one Gmail account and every invoice left from it. With two people
 * in one organisation that is wrong in both directions: the client hears from an address
 * that did not do their job, and their reply lands in a mailbox that cannot answer it.
 *
 * ⚠ The precedence itself is NOT here. `invoice_sender_status` in the schema decides, and
 * the send dialog reads the same function, so what the dialog promises and what this sends
 * as cannot drift apart. This module only turns that answer into a usable token.
 */
export interface InvoiceSender {
  accessToken: string;
  fromEmail: string;
  fromName?: string;
  replyTo: string | null;
  /** The worker it goes out as, or null when the organisation is sending. */
  staffId: string | null;
  kind: 'worker' | 'org';
  /** The organisation's own copy of everything that leaves, whoever sent it. */
  archiveBcc: string | null;
  bccSelf: boolean;
}

interface MailCredentials extends StoredCredential {
  kind: 'worker' | 'org' | 'none';
  org_id: string;
  staff_id: string | null;
  staff_name: string | null;
  from_email: string | null;
  from_name: string | null;
  reply_to: string | null;
  archive_bcc: string | null;
  bcc_self: boolean;
}

/**
 * Several invoices in one email would go out from different mailboxes.
 *
 * Not a failure of the send: a refusal to guess. §37 makes the SENDER a property of the
 * invoice (the worker who did that job sends it as themselves), so a batch spanning two
 * workers has no honest From address. Picking one would either put a client's reply in a
 * mailbox that cannot answer it, or quietly send as someone who did not do the work.
 */
export class MixedSendersError extends Error {
  constructor(public readonly senders: string[]) {
    super(`These invoices would go out from different mailboxes: ${senders.join(', ')}`);
    this.name = 'MixedSendersError';
  }
}

/** The stored credential behind ONE invoice. No token work: this is the cheap half. */
async function mailCredentials(
  service: SupabaseClient, invoiceId: string,
): Promise<MailCredentials> {
  const { data, error } = await service.rpc('invoice_mail_credentials', { p_invoice: invoiceId });
  if (error) throw error;
  const creds = data as MailCredentials | null;
  if (!creds || creds.kind === 'none' || !creds.from_email) throw new GoogleNotConnectedError();
  return creds;
}

/**
 * Turn a stored credential into a usable sender. This is the half that costs a Google
 * round trip, which is why it is separate: a batch resolves N credentials but refreshes
 * ONE token.
 */
async function senderFrom(
  service: SupabaseClient, creds: MailCredentials,
): Promise<InvoiceSender> {
  // Refresh and cache against the row the credential actually came from: a worker's token
  // written back onto the organisation's row would hand the whole company one person's
  // mailbox on the next send.
  const source: TokenSource = creds.kind === 'worker'
    ? { table: 'staff_google_accounts', column: 'staff_id', id: creds.staff_id! }
    : { table: 'org_google_accounts', column: 'org_id', id: creds.org_id };

  return {
    accessToken: await accessTokenFrom(service, creds, source),
    fromEmail: creds.from_email!,
    fromName: creds.from_name ?? undefined,
    replyTo: creds.reply_to ?? null,
    staffId: creds.kind === 'worker' ? creds.staff_id : null,
    kind: creds.kind as 'worker' | 'org',
    archiveBcc: creds.archive_bcc ?? null,
    bccSelf: !!creds.bcc_self,
  };
}

export async function invoiceSender(
  service: SupabaseClient, invoiceId: string,
): Promise<InvoiceSender> {
  return senderFrom(service, await mailCredentials(service, invoiceId));
}

/**
 * The one sender for a BATCH of invoices, or a refusal.
 *
 * Every invoice is resolved, not just the first: a batch whose second invoice belongs to
 * another worker must be refused rather than silently sent as the first one's owner. The
 * identity compared is the whole credential (which row it came from AND the address it
 * sends as), so two workers who happen to share a From alias are still one sender, and
 * the same person reached through two different rows is not mistaken for two.
 */
export async function invoiceSenderForAll(
  service: SupabaseClient, invoiceIds: readonly string[],
): Promise<InvoiceSender> {
  if (invoiceIds.length === 0) throw new GoogleNotConnectedError();
  const creds = await Promise.all(invoiceIds.map(id => mailCredentials(service, id)));
  const identity = (c: MailCredentials) =>
    `${c.kind}:${c.kind === 'worker' ? c.staff_id : c.org_id}:${(c.from_email ?? '').toLowerCase()}`;
  const distinct = new Set(creds.map(identity));
  if (distinct.size > 1) {
    throw new MixedSendersError([...new Set(creds.map(c => c.from_email!))]);
  }
  return senderFrom(service, creds[0]);
}
