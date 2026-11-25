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

export async function invoiceSender(
  service: SupabaseClient, invoiceId: string,
): Promise<InvoiceSender> {
  const { data, error } = await service.rpc('invoice_mail_credentials', { p_invoice: invoiceId });
  if (error) throw error;
  const creds = data as MailCredentials | null;
  if (!creds || creds.kind === 'none' || !creds.from_email) throw new GoogleNotConnectedError();

  // Refresh and cache against the row the credential actually came from: a worker's token
  // written back onto the organisation's row would hand the whole company one person's
  // mailbox on the next send.
  const source: TokenSource = creds.kind === 'worker'
    ? { table: 'staff_google_accounts', column: 'staff_id', id: creds.staff_id! }
    : { table: 'org_google_accounts', column: 'org_id', id: creds.org_id };

  return {
    accessToken: await accessTokenFrom(service, creds, source),
    fromEmail: creds.from_email,
    fromName: creds.from_name ?? undefined,
    replyTo: creds.reply_to ?? null,
    staffId: creds.kind === 'worker' ? creds.staff_id : null,
    kind: creds.kind,
    archiveBcc: creds.archive_bcc ?? null,
    bccSelf: !!creds.bcc_self,
  };
}
