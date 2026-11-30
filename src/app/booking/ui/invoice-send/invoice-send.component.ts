import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, model, output, signal, viewChildren } from '@angular/core';
import { CurrencyPipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { bookingsDb } from '@booking/core/db/supabase.bookings';
import { BookingDataService } from '@booking/core/services/booking-data.service';
import { BookingAdminService, InvoiceSettings, InvoiceSenderStatus } from '@booking/core/services/booking-admin.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { ToastService } from '@booking/ui/toast/toast.service';
import { ModalComponent } from '@booking/ui/modal/modal.component';
import { RecipientsEditorComponent } from '@booking/ui/recipients-editor/recipients-editor.component';
import { InvoiceSheetComponent } from '@booking/ui/invoice-sheet/invoice-sheet.component';
import { InvoiceBundle, InvoiceSend } from '@booking/core/interfaces/invoice.interface';
import {
  InvoiceEmailKind, EmailTemplate, defaultTemplate, defaultCombinedTemplate,
  renderInvoiceEmail, renderCombinedEmail, buildMailto,
} from '@booking/core/utils/invoice-email.util';
import { renderElementToPdfBlob, blobToBase64 } from '@booking/core/utils/pdf.util';
import { makeZip } from '@booking/core/utils/zip.util';

/** What the owner is told when the server refuses — each one is actionable. */
const SEND_ERRORS: Record<string, string> = {
  google_not_connected: 'No Google account can send this yet. Connect one in Settings → Email for the business, or on the Staff page for this worker, or send from your own mail app instead.',
  google_disconnected:  'Google access was revoked. Reconnect it in Settings → Email.',
  from_not_verified:    'That From address isn\'t a verified "Send mail as" alias on your Google account. Add it in Gmail → Settings → Accounts, then try again.',
  in_progress:          'This one is already being sent — give it a moment.',
  invalid_recipient:    'One of the addresses isn\'t valid.',
  attachment_too_large: 'Too many PDFs to attach in one email. Send them in two smaller batches, or send without the attachments — the links still work.',
  too_many_invoices:    'That is more invoices than one email can carry. Send them in smaller batches.',
  // §37: the sender is a property of the invoice, so a batch spanning two workers has no
  // honest From address. Says which addresses, because the fix is to split the batch.
  mixed_senders:        'These invoices would go out from different mailboxes, because different people did the work. Send each person\'s invoices separately.',
  forbidden:            'You don\'t have permission to send for this organisation.',
};

/** One invoice in the dialog: the id it was asked for, its data, and its own share link. */
interface Loaded {
  id: string;
  bundle: InvoiceBundle;
  link: string | null;
}

/**
 * Send invoices (or chase them) by email.
 *
 * Two paths, chosen by whether the org has connected Google:
 *   • connected  → one click, sent as the org's own alias with the PDFs attached.
 *   • otherwise  → the message is composed into the owner's own mail client and the PDFs
 *                  are downloaded to attach by hand. Works with zero setup, which is why
 *                  it exists: the feature must be useful before any Google configuration.
 *
 * ONE EMAIL, SEVERAL INVOICES (§42). The dialog takes a LIST of invoice ids. A client with
 * nine open invoices was nine emails — nine things for them to open and reply to, and nine
 * payments to reconcile — when what gets paid is one message saying "here is everything
 * outstanding". A single invoice is simply a list of one, so there is one send path, one
 * audit trail and one set of errors rather than a second near-copy of all three.
 *
 * The dialog fetches its own data so callers stay dumb — a list row, the editor and the
 * booking page all mount it the same way.
 */
@Component({
  selector: 'app-invoice-send',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, SlicePipe, FormsModule, ModalComponent, RecipientsEditorComponent, InvoiceSheetComponent],
  templateUrl: './invoice-send.component.html',
  styleUrl: './invoice-send.component.scss',
})
export class InvoiceSendComponent {
  private readonly data = inject(BookingDataService);
  private readonly admin = inject(BookingAdminService);
  private readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);

  readonly open = model(false);
  /** The invoices to send together. One id is the ordinary case, not a special one. */
  readonly invoiceIds = input.required<string[]>();
  readonly kind = model<InvoiceEmailKind>('invoice');
  readonly sent = output<void>();

  readonly loading = signal(true);
  readonly busy = signal(false);
  readonly loaded = signal<Loaded[]>([]);
  /** Who this will go out as (§37), resolved by the same SQL the Edge Function sends
   *  through, so the line in this dialog cannot promise a sender the message won't use. */
  readonly sender = signal<InvoiceSenderStatus | null>(null);
  /** Shown BEFORE sending: the server would refuse this batch, so say so while it can
   *  still be fixed by deselecting rather than after a failed send. */
  readonly senderMixed = signal(false);
  readonly history = signal<InvoiceSend[]>([]);
  readonly prior = signal<string[]>([]);
  readonly error = signal('');
  /** Set after a draft hand-off: the mail client can't attach, so the owner must. */
  readonly drafted = signal(false);
  readonly truncated = signal(false);
  /** How many PDFs are rendered so far. Nine sheets take a few seconds, and a button
   *  that just says "Sending…" for that long reads as a hang. */
  readonly prepared = signal(0);

  readonly count = computed(() => this.loaded().length);
  readonly isBatch = computed(() => this.count() > 1);
  readonly title = computed(() => {
    const n = this.count();
    const what = n > 1 ? `${n} invoices` : 'invoice';
    return this.kind() === 'reminder' ? `Send a reminder for ${what}` : `Send ${what}`;
  });
  /** The client the batch belongs to. The list only allows one, so the first is the one. */
  readonly clientName = computed(() => {
    const b = this.loaded()[0]?.bundle;
    return b?.client?.company || b?.client?.name || null;
  });
  readonly totalBalance = computed(() => this.loaded().reduce(
    (s, it) => s + Math.max(0, Number(it.bundle.invoice.total ?? 0) - Number(it.bundle.total_paid ?? 0)), 0));
  readonly currency = computed(() => this.loaded()[0]?.bundle.org.currency ?? 'EUR');

  to: string[] = [];
  cc: string[] = [];
  subject = '';
  body = '';
  attachPdf = true;

  private settings: InvoiceSettings = {};
  private orgId = '';
  /** Rendered offscreen only to produce PDF bytes — never shown to the user. One per
   *  invoice, in the same order as `loaded()`, which is what pairs bytes to invoice. */
  private readonly sheets = viewChildren(InvoiceSheetComponent, { read: ElementRef<HTMLElement> });
  /** Held so the draft panel can re-download without re-rendering every sheet. */
  private lastAttachment: { name: string; blob: Blob } | null = null;

  constructor() {
    // Reload whenever the dialog is opened, or the caller switches invoices/kind while
    // it is open. Re-reading is deliberate: the money and the send history may both have
    // changed since the list was last fetched.
    effect(() => {
      const isOpen = this.open();
      const ids = this.invoiceIds();
      this.kind();
      if (isOpen && ids.length) void this.load();
    });
  }

  get canSendViaGmail(): boolean {
    const s = this.sender();
    return !!s && s.kind !== 'none' && !!s.from_email;
  }
  get recipientCount(): number {
    return [...this.to, ...this.cc].filter(e => e.trim()).length;
  }

  private async load(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    this.drafted.set(false);
    this.truncated.set(false);
    this.prepared.set(0);
    this.lastAttachment = null;
    try {
      const org = this.auth.orgId();
      if (!org) { this.error.set('No organisation.'); return; }
      this.orgId = org;
      const ids = this.invoiceIds();

      const bundles = await Promise.all(
        ids.map(id => bookingsDb.rpc('get_invoice_by_id', { p_invoice: id })));
      // An invoice that cannot be read is dropped rather than failing the whole dialog:
      // with nine selected, one unreadable row must not block the other eight.
      const ok: Array<{ id: string; bundle: InvoiceBundle }> = [];
      ids.forEach((id, i) => {
        const b = bundles[i]?.data as InvoiceBundle | null;
        if (b) ok.push({ id, bundle: b });
      });
      if (!ok.length) { this.error.set('Could not load this invoice.'); return; }
      if (ok.length < ids.length) {
        this.error.set(`${ids.length - ok.length} of these invoices could not be loaded and will not be sent.`);
      }

      // The share link deliberately keeps the existing per-type split: a booking-linked
      // invoice reuses its booking PAY token (so the client still gets the Pay by card
      // button), a standalone one mints a view-only invoice token.
      const links = await Promise.all(ok.map(it => it.bundle.booking
        ? this.data.invoiceShareLink(it.bundle.booking.id)
        : this.data.invoiceShareLinkById(it.id)));
      this.loaded.set(ok.map((it, i) => ({ ...it, link: links[i] })));

      const [settings, senders, histories, priors] = await Promise.all([
        this.admin.getOrgSettings(org),
        Promise.all(ok.map(it => this.admin.invoiceSender(it.id))),
        Promise.all(ok.map(it => this.data.listInvoiceSends(it.id))),
        Promise.all(ok.map(it => this.data.priorRecipients(it.id))),
      ]);
      this.settings = settings?.invoice_settings ?? {};
      this.sender.set(senders[0] ?? null);
      // Compared here as well as on the server so the refusal is visible before the owner
      // has typed a message and pressed Send.
      this.senderMixed.set(
        new Set(senders.map(s => (s?.from_email ?? '').toLowerCase())).size > 1);

      // Newest first across the whole batch: "has this client been chased already" is the
      // question, and it is not answered one invoice at a time.
      this.history.set(histories.flat()
        .sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? '')));

      // Prefill: everyone who already holds any of these invoices, else the client's
      // stored address, else one blank row to type into (a walk-in has no client record).
      const prior = [...new Set(priors.flat())];
      this.prior.set(prior);
      const clientEmail = (ok[0].bundle.client?.email ?? '').trim();
      this.to = prior.length ? [...prior] : (clientEmail ? [clientEmail] : ['']);
      this.cc = [];
      this.resetTemplate();
    } finally {
      this.loading.set(false);
    }
  }

  /** (Re)render the stored template against these invoices' real figures. */
  resetTemplate(): void {
    const list = this.loaded();
    if (!list.length) return;

    // A batch gets its OWN template, not the single one said nine times: "your invoice
    // JFMB-2026-134 is attached" cannot be said about nine invoices, and the figure that
    // matters stops being one total and becomes what the client owes altogether.
    if (list.length > 1) {
      const b0 = list[0].bundle;
      const rendered = renderCombinedEmail(defaultCombinedTemplate(this.kind()), {
        clientName: b0.client?.company || b0.client?.name || null,
        invoices: list.map(it => {
          const total = Number(it.bundle.invoice.total ?? 0);
          const paid = Number(it.bundle.total_paid ?? 0);
          return {
            number: it.bundle.invoice.number,
            title: it.bundle.invoice.title,
            total,
            balance: Math.max(0, total - paid),
            dueDate: it.bundle.invoice.due_date,
            link: it.link,
          };
        }),
        businessName: b0.org.invoice_details?.legal_name?.trim() || b0.org.name,
        paymentTermsDays: this.settings.payment_terms_days ?? null,
        currency: b0.org.currency ?? 'EUR',
      });
      this.subject = rendered.subject;
      this.body = rendered.body;
      return;
    }

    const b = list[0].bundle;
    const stored = this.settings.templates?.[this.kind()];
    const tpl: EmailTemplate = {
      subject: stored?.subject?.trim() || defaultTemplate(this.kind()).subject,
      body:    stored?.body?.trim()    || defaultTemplate(this.kind()).body,
    };
    const total = Number(b.invoice.total ?? 0);
    const paid = Number(b.total_paid ?? 0);
    const due = b.invoice.due_date;
    const daysOverdue = due
      ? Math.max(0, Math.floor((Date.now() - new Date(due).getTime()) / 86_400_000))
      : 0;

    const rendered = renderInvoiceEmail(tpl, {
      clientName: b.client?.company || b.client?.name || null,
      invoiceNumber: b.invoice.number,
      invoiceTitle: b.invoice.title,
      total,
      balance: Math.max(0, total - paid),
      amountPaid: paid,
      issueDate: b.invoice.issue_date,
      serviceDate: b.invoice.service_date,
      dueDate: due,
      daysOverdue,
      invoiceLink: list[0].link,
      businessName: b.org.invoice_details?.legal_name?.trim() || b.org.name,
      paymentTermsDays: this.settings.payment_terms_days ?? null,
      currency: b.org.currency ?? 'EUR',
    });
    this.subject = rendered.subject;
    this.body = rendered.body;
  }

  private clean(list: string[]): string[] {
    const seen = new Set<string>();
    for (const e of list) {
      const t = e.trim().toLowerCase();
      if (t) seen.add(t);
    }
    return [...seen];
  }

  /**
   * Render every offscreen sheet to PDF bytes, in `loaded()` order.
   *
   * SEQUENTIAL on purpose: html2canvas rasterises on the main thread, so starting nine at
   * once finishes no sooner and makes the page unresponsive while it happens. The counter
   * is what the Send button reads to say "3 of 9".
   */
  private async renderPdfs(): Promise<Array<{ id: string; filename: string; blob: Blob }>> {
    const els = this.sheets();
    const list = this.loaded();
    const out: Array<{ id: string; filename: string; blob: Blob }> = [];
    this.prepared.set(0);
    for (let i = 0; i < list.length; i++) {
      const el = els[i]?.nativeElement;
      if (!el) continue;
      const blob = await renderElementToPdfBlob(el);
      out.push({ id: list[i].id, filename: `${list[i].bundle.invoice.number ?? 'invoice'}.pdf`, blob });
      this.prepared.set(i + 1);
    }
    return out;
  }

  /** A filename stem from the client's name, so a downloaded batch says whose it is. */
  private clientSlug(): string {
    const n = (this.clientName() ?? '').trim();
    const slug = n.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    return slug || 'invoices';
  }

  async sendViaGmail(): Promise<void> {
    if (this.busy()) return;
    const to = this.clean(this.to);
    if (!to.length) { this.error.set('Add at least one recipient.'); return; }
    this.busy.set(true);
    this.error.set('');
    try {
      const pdfs = this.attachPdf ? await this.renderPdfs() : [];
      const byId = new Map<string, { filename: string; base64: string }>();
      for (const p of pdfs) byId.set(p.id, { filename: p.filename, base64: await blobToBase64(p.blob) });

      const res = await this.data.sendInvoiceEmail({
        orgId: this.orgId,
        invoices: this.loaded().map(it => ({
          id: it.id,
          shareUrl: it.link,
          pdfBase64: byId.get(it.id)?.base64,
          pdfFilename: byId.get(it.id)?.filename,
        })),
        kind: this.kind(),
        to, cc: this.clean(this.cc),
        subject: this.subject,
        bodyText: this.body,
        // One key per attempt, so a double-click or a retried invoke cannot land twice
        // in a real client's inbox. The server derives one key per invoice from it.
        idempotencyKey: crypto.randomUUID(),
      });
      if (!res.ok) {
        this.error.set(SEND_ERRORS[res.error ?? ''] ?? res.error ?? 'Could not send.');
        return;
      }
      const n = this.count();
      this.toast.success(res.alreadySent ? 'Already sent'
        : n > 1 ? `${n} invoices sent in one email` : 'Invoice sent');
      this.sent.emit();
      this.open.set(false);
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.busy.set(false);
      this.prepared.set(0);
    }
  }

  /** Put a file in front of the browser's downloader. */
  private saveFile(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    // Revoked on a later tick: revoking immediately races the download starting.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  /**
   * Build the one file the owner has to attach.
   *
   * A batch is ZIPPED rather than downloaded as N separate PDFs. Nine downloads means a
   * browser "allow multiple downloads?" prompt and nine chances to attach eight — the
   * whole point of sending them together is that the client gets all of them.
   */
  private async buildAttachment(): Promise<{ name: string; blob: Blob } | null> {
    const pdfs = await this.renderPdfs();
    if (!pdfs.length) return null;
    if (pdfs.length === 1) return { name: pdfs[0].filename, blob: pdfs[0].blob };
    const entries = await Promise.all(pdfs.map(async p => ({
      name: p.filename, bytes: new Uint8Array(await p.blob.arrayBuffer()),
    })));
    const zip = makeZip(entries);
    return {
      name: `${this.clientSlug()}-${pdfs.length}-invoices.zip`,
      blob: new Blob([zip], { type: 'application/zip' }),
    };
  }

  /**
   * Hand off to the owner's own mail client.
   *
   * Order matters: the attachment is saved and awaited FIRST, so the file is already on
   * disk when the mail window steals focus. `location.href` rather than `window.open` —
   * assigning it isn't popup-blocked and doesn't navigate the page away, because the OS
   * mail handler takes over.
   */
  async sendAsDraft(): Promise<void> {
    if (this.busy()) return;
    const to = this.clean(this.to);
    if (!to.length) { this.error.set('Add at least one recipient.'); return; }
    this.busy.set(true);
    this.error.set('');
    try {
      let attached = false;
      if (this.attachPdf) {
        const file = await this.buildAttachment();
        if (file) {
          this.lastAttachment = file;
          this.saveFile(file.blob, file.name);
          attached = true;
        }
      }

      // One log row per invoice: each invoice's own history must still answer "was this
      // sent, to whom, when" without knowing it travelled with others.
      for (const it of this.loaded()) {
        await this.data.logInvoiceDraft({
          invoiceId: it.id, kind: this.kind(),
          to, cc: this.clean(this.cc), subject: this.subject, body: this.body,
          shareUrl: it.link, attached,
        });
      }

      const { url, truncated } = buildMailto(to, this.clean(this.cc), this.subject, this.body);
      this.truncated.set(truncated);
      if (truncated) {
        // The full text goes to the clipboard rather than being silently cut — a
        // half-sent email to a client is worse than an extra paste.
        await navigator.clipboard.writeText(this.body).catch(() => undefined);
      }
      window.location.href = url;

      // Stay open: the owner still has to attach the file, which mailto cannot carry.
      this.drafted.set(true);
      this.history.set((await Promise.all(this.loaded().map(it => this.data.listInvoiceSends(it.id))))
        .flat().sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? '')));
      this.sent.emit();
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.busy.set(false);
      this.prepared.set(0);
    }
  }

  async copyBody(): Promise<void> {
    await navigator.clipboard.writeText(this.body);
    this.toast.success('Message copied');
  }

  /** Re-save the file from the draft panel. Reuses the bytes already rendered. */
  async redownloadPdf(): Promise<void> {
    const file = this.lastAttachment ?? await this.buildAttachment();
    if (!file) return;
    this.lastAttachment = file;
    this.saveFile(file.blob, file.name);
  }

  close(): void { this.open.set(false); }
}
