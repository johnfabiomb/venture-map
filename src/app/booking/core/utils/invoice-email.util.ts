/**
 * The invoice and reminder email templates: their placeholder allowlist, the defaults a
 * new org starts with, and the renderer that turns one into the text actually sent.
 *
 * ONE allowlist serves both kinds. A reminder is not a different document — it is the
 * same invoice, said again with the outstanding figure and how late it is — so keeping
 * two key sets would just mean two things to update. `{daysOverdue}` simply renders `0`
 * on an invoice that isn't late.
 */

import { TemplateKeyDef, renderTemplate, formatMoney, formatDate } from './template.util';

export type InvoiceEmailKind = 'invoice' | 'reminder';

export interface EmailTemplate {
  subject: string;
  body: string;
}

/** Rendered in Settings straight from this array — never restated in the HTML. */
export const INVOICE_EMAIL_KEY_DEFS: readonly TemplateKeyDef[] = [
  { key: '{clientFirstName}', describe: 'First name only — for the greeting' },
  { key: '{clientName}',      describe: 'Client or company name' },
  { key: '{invoiceNumber}',   describe: 'e.g. JFMB-2026-129' },
  { key: '{invoiceTitle}',    describe: 'What the invoice is for' },
  { key: '{total}',           describe: 'Invoice total' },
  { key: '{balance}',         describe: 'Still outstanding' },
  { key: '{amountPaid}',      describe: 'Already paid' },
  { key: '{issueDate}',       describe: 'Date issued' },
  { key: '{serviceDate}',     describe: 'When the work happened' },
  { key: '{dueDate}',         describe: 'Payment due date' },
  { key: '{daysOverdue}',     describe: 'Days past due (0 if not overdue)' },
  { key: '{paymentTerms}',    describe: 'e.g. "14 days"' },
  { key: '{invoiceLink}',     describe: 'Link to the live invoice page' },
  { key: '{businessName}',    describe: 'Your business name' },
] as const;

export const DEFAULT_INVOICE_EMAIL: EmailTemplate = {
  subject: 'Invoice {invoiceNumber} from {businessName}',
  body:
`Hi {clientFirstName},

Thanks for your business. Your invoice {invoiceNumber} for {invoiceTitle} is attached as a PDF, and you can also view it online here:

{invoiceLink}

Total: {total}
Payment due: {dueDate}

Any questions, just reply to this email.

{businessName}`,
};

export const DEFAULT_REMINDER_EMAIL: EmailTemplate = {
  subject: 'Reminder: invoice {invoiceNumber} is due',
  body:
`Hi {clientFirstName},

A quick reminder that invoice {invoiceNumber} for {invoiceTitle} has an outstanding balance of {balance}, which was due on {dueDate}.

{invoiceLink}

If you've already sent it, please ignore this — and thank you.

{businessName}`,
};

export function defaultTemplate(kind: InvoiceEmailKind): EmailTemplate {
  return kind === 'reminder' ? DEFAULT_REMINDER_EMAIL : DEFAULT_INVOICE_EMAIL;
}

/** Everything a template can refer to. Assembled by the caller from the invoice bundle. */
export interface InvoiceEmailContext {
  clientName: string | null;
  invoiceNumber: string | null;
  invoiceTitle: string | null;
  total: number;
  balance: number;
  amountPaid: number;
  issueDate: string | null;
  serviceDate: string | null;
  dueDate: string | null;
  daysOverdue: number;
  invoiceLink: string | null;
  businessName: string;
  paymentTermsDays: number | null;
  currency: string;
}

export function renderInvoiceEmail(tpl: EmailTemplate, ctx: InvoiceEmailContext): EmailTemplate {
  const money = (n: number) => formatMoney(n, ctx.currency);
  const name = (ctx.clientName ?? '').trim();
  const values: Record<string, string> = {
    // "Hi there," is the fallback rather than an empty greeting: a walk-in invoice has
    // only a typed contact name, and may have none at all.
    '{clientFirstName}': name ? name.split(/\s+/)[0] : 'there',
    '{clientName}':      name || 'there',
    '{invoiceNumber}':   ctx.invoiceNumber ?? '',
    '{invoiceTitle}':    (ctx.invoiceTitle ?? '').trim() || 'our work together',
    '{total}':           money(ctx.total),
    '{balance}':         money(ctx.balance),
    '{amountPaid}':      money(ctx.amountPaid),
    '{issueDate}':       formatDate(ctx.issueDate),
    '{serviceDate}':     formatDate(ctx.serviceDate),
    '{dueDate}':         formatDate(ctx.dueDate),
    '{daysOverdue}':     String(Math.max(0, ctx.daysOverdue || 0)),
    '{paymentTerms}':    ctx.paymentTermsDays ? `${ctx.paymentTermsDays} days` : '',
    '{invoiceLink}':     ctx.invoiceLink ?? '',
    '{businessName}':    ctx.businessName,
  };
  return {
    subject: renderTemplate(tpl.subject, values),
    body:    renderTemplate(tpl.body, values),
  };
}

/* ────────────────────────────────────────────────────────────────────────────
 * SEVERAL INVOICES, ONE EMAIL
 *
 * A client with nine open invoices was nine separate emails, each one a separate thing
 * for them to open, pay and reply to. One message carrying all nine is what actually
 * gets paid, so this is its own template rather than the single one sent in a loop:
 * "Your invoice JFMB-2026-134 is attached" cannot be said about nine invoices, and the
 * figure that matters stops being this invoice's total and becomes what they owe.
 *
 * Deliberately NOT stored in org settings alongside the single-invoice templates. Those
 * are editable in Settings; adding two more editable templates is a Settings change this
 * did not ask for, and a half-filled template is worse than a good default. The single
 * templates are untouched, so nothing a client already receives changes.
 * ──────────────────────────────────────────────────────────────────────────── */

/** Rendered in the dialog's help text straight from this array, never restated in HTML. */
export const COMBINED_EMAIL_KEY_DEFS: readonly TemplateKeyDef[] = [
  { key: '{clientFirstName}', describe: 'First name only, for the greeting' },
  { key: '{clientName}',      describe: 'Client or company name' },
  { key: '{invoiceCount}',    describe: 'How many invoices are attached' },
  { key: '{invoiceList}',     describe: 'One line per invoice, with its link' },
  { key: '{total}',           describe: 'All the invoices added up' },
  { key: '{balance}',         describe: 'Still outstanding across them all' },
  { key: '{dueDate}',         describe: 'The earliest due date of the set' },
  { key: '{daysOverdue}',     describe: 'Days past due on the latest one (0 if none)' },
  { key: '{paymentTerms}',    describe: 'e.g. "14 days"' },
  { key: '{businessName}',    describe: 'Your business name' },
] as const;

export const DEFAULT_COMBINED_INVOICE_EMAIL: EmailTemplate = {
  subject: '{invoiceCount} invoices from {businessName}',
  body:
`Hi {clientFirstName},

Thanks for your business. Here are {invoiceCount} invoices totalling {total}, attached as PDFs:

{invoiceList}

Any questions, just reply to this email.

{businessName}`,
};

export const DEFAULT_COMBINED_REMINDER_EMAIL: EmailTemplate = {
  subject: 'Reminder: {invoiceCount} invoices, {balance} outstanding',
  body:
`Hi {clientFirstName},

A quick reminder that {invoiceCount} invoices are still open, with {balance} outstanding in total:

{invoiceList}

If you have already sent payment, please ignore this, and thank you.

{businessName}`,
};

export function defaultCombinedTemplate(kind: InvoiceEmailKind): EmailTemplate {
  return kind === 'reminder' ? DEFAULT_COMBINED_REMINDER_EMAIL : DEFAULT_COMBINED_INVOICE_EMAIL;
}

/** One invoice's worth of what the combined email needs to say about it. */
export interface CombinedEmailLine {
  number: string | null;
  title: string | null;
  total: number;
  balance: number;
  dueDate: string | null;
  link: string | null;
}

export interface CombinedEmailContext {
  clientName: string | null;
  invoices: readonly CombinedEmailLine[];
  businessName: string;
  paymentTermsDays: number | null;
  currency: string;
}

/**
 * Render the combined template.
 *
 * The totals are summed HERE from the same per-invoice figures the attached PDFs were
 * rendered from, so the sentence in the email and the documents under it cannot disagree
 * about what is owed. `{balance}` is the number that matters when chasing: an invoice
 * part-paid months ago must not be asked for in full again.
 */
export function renderCombinedEmail(tpl: EmailTemplate, ctx: CombinedEmailContext): EmailTemplate {
  const money = (n: number) => formatMoney(n, ctx.currency);
  const name = (ctx.clientName ?? '').trim();
  const list = ctx.invoices;

  const total = list.reduce((s, i) => s + (i.total || 0), 0);
  const balance = list.reduce((s, i) => s + (i.balance || 0), 0);

  const dueDates = list.map(i => i.dueDate).filter((d): d is string => !!d).sort();
  const earliestDue = dueDates[0] ?? null;
  // The LATEST due date that has passed is what "how late are you" means across a set:
  // the oldest invoice is the most overdue, so it is the one the number should describe.
  const daysOverdue = dueDates.reduce((worst, d) => {
    const days = Math.floor((Date.now() - new Date(d).getTime()) / 86_400_000);
    return Math.max(worst, days);
  }, 0);

  // One block per invoice: the identifying line, then its own link underneath. Each
  // invoice keeps its own link because they are separate documents and a client may want
  // to open, query or pay exactly one of them.
  const invoiceList = list.map(i => {
    const head = [
      i.number ?? 'Invoice',
      (i.title ?? '').trim() || null,
    ].filter(Boolean).join(', ');
    const figures = [
      money(i.balance > 0 && i.balance < i.total ? i.balance : i.total),
      i.dueDate ? `due ${formatDate(i.dueDate)}` : null,
    ].filter(Boolean).join(', ');
    return i.link ? `${head}: ${figures}\n${i.link}` : `${head}: ${figures}`;
  }).join('\n\n');

  const values: Record<string, string> = {
    '{clientFirstName}': name ? name.split(/\s+/)[0] : 'there',
    '{clientName}':      name || 'there',
    '{invoiceCount}':    String(list.length),
    '{invoiceList}':     invoiceList,
    '{total}':           money(total),
    '{balance}':         money(balance),
    '{dueDate}':         formatDate(earliestDue),
    '{daysOverdue}':     String(Math.max(0, daysOverdue)),
    '{paymentTerms}':    ctx.paymentTermsDays ? `${ctx.paymentTermsDays} days` : '',
    '{businessName}':    ctx.businessName,
  };
  return {
    subject: renderTemplate(tpl.subject, values),
    body:    renderTemplate(tpl.body, values),
  };
}

/**
 * Build a `mailto:` URL for the draft path.
 *
 * Returns the URL plus whether the body had to be truncated, because the caller has to
 * tell the owner: Outlook on Windows drops mailto URLs somewhere around 2000 characters,
 * and a silently cut email to a client is worse than a warning. A rendered invoice body
 * runs 400-900 chars, so truncation is the exception, not the rule.
 *
 * RFC 6068: recipients are comma-separated. Semicolons fail in several clients.
 */
export function buildMailto(
  to: string[], cc: string[], subject: string, body: string,
): { url: string; truncated: boolean } {
  const enc = encodeURIComponent;
  const head = `mailto:${to.map(enc).join(',')}`;
  const build = (b: string) => {
    const parts = [`subject=${enc(subject)}`, `body=${enc(b)}`];
    if (cc.length) parts.unshift(`cc=${cc.map(enc).join(',')}`);
    return `${head}?${parts.join('&')}`;
  };

  let url = build(body);
  if (url.length <= 1900) return { url, truncated: false };

  // Cut at a paragraph boundary so the truncated version still reads as prose.
  let cut = body;
  while (cut.length > 200 && build(cut + '\n\n…').length > 1900) {
    const i = cut.lastIndexOf('\n\n');
    cut = i > 0 ? cut.slice(0, i) : cut.slice(0, Math.floor(cut.length * 0.8));
  }
  url = build(cut + '\n\n…');
  return { url, truncated: true };
}
