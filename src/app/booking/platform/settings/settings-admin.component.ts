import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingAdminService, ConnectStatus, OrgMember, OrgInvite, InvoiceDetails, InvoiceSettings, PICKABLE_COLORS, CapabilityMode } from '@booking/core/services/booking-admin.service';
import { SelectComponent, SelectOption } from '@booking/ui/select/select.component';
import { InfoHintComponent } from '@booking/ui/info-hint/info-hint.component';
import { DocumentDialogComponent } from '@booking/ui/document-dialog/document-dialog.component';
import { DocumentsService, OrgDocument } from '@booking/core/services/documents.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { BookingDataService } from '@booking/core/services/booking-data.service';
import { ToastService } from '@booking/ui/toast/toast.service';
import { ConfirmService } from '@booking/ui/confirm/confirm.service';
import { GoogleConnection } from '@booking/core/interfaces/invoice.interface';
import { INVOICE_EMAIL_KEY_DEFS, DEFAULT_INVOICE_EMAIL, DEFAULT_REMINDER_EMAIL } from '@booking/core/utils/invoice-email.util';

interface IntStatus { ok: boolean; detail: string; }

// Full IANA timezone + ISO currency lists from the platform (Intl), with a
// sensible fallback for environments that don't support supportedValuesOf.
function supportedList(key: 'timeZone' | 'currency', fallback: string[]): string[] {
  try {
    const fn = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
    if (typeof fn === 'function') return fn(key);
  } catch { /* not supported */ }
  return fallback;
}

@Component({
  selector: 'app-settings-admin',
  standalone: true,
  imports: [FormsModule, SelectComponent, InfoHintComponent, DocumentDialogComponent, DatePipe],
  templateUrl: './settings-admin.component.html',
  styleUrl: './settings-admin.component.scss',
})
export class SettingsAdminComponent implements OnInit {
  private readonly admin = inject(BookingAdminService);
  private readonly data = inject(BookingDataService);
  readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);
  private readonly confirm = inject(ConfirmService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly saved = signal(false);

  // Which section is shown.
  readonly tabs = ['general', 'booking', 'company', 'documents', 'email', 'team', 'payments', 'integrations'] as const;
  readonly tab = signal<typeof this.tabs[number]>('general');
  setTab(t: typeof this.tabs[number]): void { this.tab.set(t); }
  /** Open a named tab from `?tab=…`, so another page can link straight to the thing it is
   *  telling you to fix — the dashboard's "card payments are off" points at Payments. */
  private applyTabParam(): void {
    const t = this.route.snapshot.queryParamMap.get('tab');
    if (t && (this.tabs as readonly string[]).includes(t)) {
      this.tab.set(t as typeof this.tabs[number]);
    }
  }

  // Team (members of the active org) + platform-admin org creation
  readonly members = signal<OrgMember[]>([]);
  readonly membersLoading = signal(false);
  /** Invitations sent but not yet claimed (§27). */
  readonly invites = signal<OrgInvite[]>([]);
  // ── Shared organisation calendar (§28) ───────────────────────────────────
  // ── Documents library (§31) ──────────────────────────────────────────────
  // Your own paperwork — insurance, registration, permits — kept once and attached to a
  // booking when a client asks, rather than uploaded again per job.
  private readonly docs = inject(DocumentsService);
  readonly library = signal<OrgDocument[]>([]);
  readonly docDialogOpen = signal(false);

  async loadLibrary(): Promise<void> {
    const org = this.auth.orgId();
    if (org) this.library.set(await this.docs.listLibrary(org));
  }
  async openDoc(d: OrgDocument): Promise<void> {
    if (!d.file_path) { this.toast.error('That document has no file.'); return; }
    const url = await this.docs.signedUrl(d.file_path);
    if (!url) { this.toast.error('Could not open that document.'); return; }
    window.open(url, '_blank', 'noopener');
  }
  async deleteDoc(d: OrgDocument): Promise<void> {
    if (!(await this.confirm.ask({
      title: `Delete ${d.title}`,
      message: 'The file is removed and it comes off every booking it is attached to. This cannot be undone.',
      confirmLabel: 'Delete', danger: true,
    }))) return;
    await this.docs.remove(d);
    await this.loadLibrary();
    this.toast.info('Document deleted');
  }
  docExpiry(d: OrgDocument): 'none' | 'ok' | 'soon' | 'expired' { return this.docs.expiryState(d); }

  readonly calendarMirror = signal(false);
  readonly calendarIdValue = signal('primary');

  // ── One business, or each person their own (§38) ──────────────────────────
  // Three switches, in one place, because it is the same question three times and the
  // answer is the shape of the business. Split across the Email / Payments / Calendar tabs
  // you could never see that shape at a glance, which is how an organization ends up
  // sending from one address and paying into another without meaning to.
  readonly calendarMode = signal<CapabilityMode>('person');
  readonly emailMode = signal<CapabilityMode>('person');
  readonly paymentsMode = signal<CapabilityMode>('org');

  /**
   * Each switch saves on the spot, like the shared-calendar toggle: a two-option setting
   * with a Save button invites you to walk away mid-decision.
   *
   * Every change is confirmed first, and the message is the CONSEQUENCE rather than the
   * setting — these decide where a client's money lands and which diary blocks a booking,
   * and "are you sure?" with no stakes named is not a question anyone can answer.
   */
  async setMode(which: 'calendar' | 'email' | 'payments', value: CapabilityMode): Promise<void> {
    const org = this.auth.orgId();
    const current = which === 'calendar' ? this.calendarMode()
                  : which === 'email' ? this.emailMode() : this.paymentsMode();
    if (!org || value === current) return;

    const asks: Record<string, Record<CapabilityMode, { title: string; message: string }>> = {
      calendar: {
        org: { title: 'One diary for the whole business',
               message: 'Every job goes on the business calendar, and that calendar is what blocks new bookings — so two jobs cannot be booked for the same time even with different people on them. Anyone who connected their own diary keeps it for themselves; it stops being used for their work here, and jobs already written to it stay on it.' },
        person: { title: 'Each person their own diary',
                  message: 'Each worker connects their own calendar. Their jobs go on theirs, and only their own diary blocks their bookings, so two people can be booked at once. The business calendar, if connected, still receives a copy of everything.' },
      },
      email: {
        org: { title: 'One sending address' ,
               message: 'Every invoice leaves from the business address, whoever did the job. Workers who connected their own Google keep it for their calendar.' },
        person: { title: 'Each person sends their own',
                  message: 'An invoice for a job goes out from the mailbox of the worker who did it, under their name, so the client can reply to the person they dealt with. Anyone who has not connected their Google sends from the business address as before.' },
      },
      payments: {
        org: { title: 'All card payments to the business',
               message: 'Every card payment lands in the business Stripe account. Workers who connected their own account stop being paid directly.' },
        person: { title: 'Each person paid into their own account',
                  message: 'A card payment for a job goes straight into the account of the worker who does it, and the business never holds that money — so refunds on their jobs come from their side. Anyone who has not finished their own Stripe setup is still paid through the business, and no payment is ever refused for it.' },
      },
    };
    const ask = asks[which][value];
    if (!(await this.confirm.ask({ title: ask.title, message: ask.message, confirmLabel: 'Use this' }))) return;

    const patch = which === 'calendar' ? { calendar_mode: value }
                : which === 'email' ? { email_mode: value } : { payments_mode: value };
    await this.admin.updateOrgSettings(org, patch);
    if (which === 'calendar') this.calendarMode.set(value);
    else if (which === 'email') this.emailMode.set(value);
    else this.paymentsMode.set(value);
    this.toast.success(ask.title);
  }
  /** Optional: also create a bookable worker when the invitation is claimed, so the new
   *  person is usable the moment they arrive instead of needing a second setup pass. */
  newMemberStaffName = '';
  newMemberColor = '';
  readonly colorOptions: SelectOption[] = [
    { value: '', label: 'No colour' },
    ...PICKABLE_COLORS.map(c => ({ value: c.id, label: c.name, color: c.hex })),
  ];
  /** The default colour a SHOOT gets on the calendar (§32). Post-production takes its
   *  colour from its board stage instead, set in the Work board's cog. */
  bookingColorId = '9';
  /** Everything booking_params held when the page loaded, so a save never drops a key
   *  written by another screen. */
  private loadedBookingParams: Record<string, unknown> = {};
  readonly bookingColorOptions: SelectOption[] =
    PICKABLE_COLORS.map(c => ({ value: c.id, label: c.name, color: c.hex }));
  newMemberEmail = '';
  newMemberRole = 'admin';
  readonly addingMember = signal(false);

  // Company & invoicing identity (for invoices)
  legalName = '';
  companyAddress = '';
  companyPhone = '';
  companyEmail = '';
  vatNumber = '';
  vatRegistered = false;
  vatRate = 18;
  vatNote = '';
  invoicePrefix = 'INV';
  invoiceFooter = '';

  // Email & sending — organizations.invoice_settings, a SEPARATE column from
  // invoice_details because _invoice_bundle hands that one to anon wholesale.
  paymentTermsDays = 14;
  emailFrom = '';
  emailFromName = '';
  emailReplyTo = '';
  emailBccSelf = false;
  emailArchiveBcc = '';
  invoiceSubject = '';
  invoiceBody = '';
  reminderSubject = '';
  reminderBody = '';
  /** Rendered as the placeholder help — Settings never restates the key list. */
  readonly emailKeys = INVOICE_EMAIL_KEY_DEFS;
  readonly gmail = signal<GoogleConnection>({ connected: false });
  readonly gmailBusy = signal(false);

  /**
   * The JSONB blobs exactly as loaded.
   *
   * save() REBUILDS these objects from the fields on this page, so any key written by
   * another code path was silently dropped on the next save. Spreading the loaded object
   * means an unknown key survives — which matters now that two features write config.
   */
  private loadedInvoiceDetails: InvoiceDetails = {};
  private loadedInvoiceSettings: InvoiceSettings = {};
  /** Never write defaults over real data before the load has actually happened. */
  private settingsLoaded = false;

  // Stripe Connect (per-org payouts)
  readonly connect = signal<ConnectStatus | null>(null);
  readonly connectLoading = signal(false);
  readonly connecting = signal(false);

  // Org settings form
  timezone = 'Europe/Malta';
  currency = 'EUR';
  readonly timezones = supportedList('timeZone', ['UTC', 'Europe/Malta', 'Europe/London', 'Europe/Madrid', 'America/New_York']);
  readonly currencies = supportedList('currency', ['EUR', 'USD', 'GBP', 'CHF', 'AUD', 'CAD']);
  depositPercent = 30;
  depositAllowed = true;
  holdMinutes = 15;
  minLeadMinutes = 120;
  cashAllowed = true;
  workBoard = false;

  // Integrations
  readonly checking = signal(false);
  readonly stripe = signal<IntStatus | null>(null);
  readonly google = signal<IntStatus | null>(null);
  readonly intError = signal<string | null>(null);

  readonly tzOptions: SelectOption[] = this.timezones.map(t => ({ value: t, label: t }));
  readonly currencyOptions: SelectOption[] = this.currencies.map(c => ({ value: c, label: c }));
  /**
   * 'staff' is NOT offered, and that is the fix for a real trap: it was listed as "Staff —
   * a worker", which is exactly what you would pick for someone who shoots for you — but
   * `resolveRole` only accepts owner/admin, so that person would sign in and be told they
   * have no access, with nothing anywhere explaining why. There is no worker-level app
   * yet. Being a bookable WORKER is a separate record (Settings → Staff) and does not
   * need a role here.
   * 'owner' is not offered either: the database only lets an owner create another owner
   * (§26), so showing it to an admin would be an option that always fails.
   */
  readonly roleOptions: SelectOption[] = [
    { value: 'admin', label: 'Admin', hint: 'full access to this organization' },
    // §38: a worker can sign in now. Before this they could be on the roster but not have
    // an account, so "add them as a worker" and "give them a login" were different jobs
    // with no way to do the second one.
    { value: 'staff', label: 'Worker', hint: 'their own jobs and their own setup, nothing else' },
  ];

  async ngOnInit(): Promise<void> {
    await this.auth.initialize();
    const org = this.auth.orgId();
    if (org) {
      const s = await this.admin.getOrgSettings(org);
      if (s) {
        this.timezone = s.timezone; this.currency = s.currency;
        const p = s.booking_params ?? {};
        this.depositPercent = p.deposit_percent ?? 30;
        this.depositAllowed = p.deposit_allowed ?? true;
        this.holdMinutes = p.hold_minutes ?? 15;
        this.minLeadMinutes = p.min_lead_minutes ?? 120;
        this.cashAllowed = p.cash_allowed ?? true;
        this.bookingColorId = (p as Record<string, string>)['booking_color_id'] ?? '9';
        this.loadedBookingParams = { ...(p as Record<string, unknown>) };
        this.workBoard = s.features?.work_board ?? false;
        this.calendarMirror.set(s.calendar_mirror ?? false);
        this.calendarIdValue.set(s.calendar_id || 'primary');
        // Defaults mirror the DB's (§38): person for calendar and email because that is
        // what the code did before the setting existed, org for payments because money
        // only moves on an explicit decision.
        this.calendarMode.set(s.calendar_mode ?? 'person');
        this.emailMode.set(s.email_mode ?? 'person');
        this.paymentsMode.set(s.payments_mode ?? 'org');

        const inv = s.invoice_details ?? {};
        this.legalName = inv.legal_name ?? '';
        this.companyAddress = inv.address ?? '';
        this.companyPhone = inv.phone ?? '';
        this.companyEmail = inv.email ?? '';
        this.vatNumber = inv.vat_number ?? '';
        this.vatRegistered = inv.vat_registered ?? false;
        this.vatRate = inv.vat_rate ?? 18;
        this.vatNote = inv.vat_note ?? '';
        this.invoicePrefix = (inv.invoice_prefix ?? 'INV').toUpperCase();
        this.invoiceFooter = inv.invoice_footer ?? '';
        this.loadedInvoiceDetails = inv;

        const es = s.invoice_settings ?? {};
        this.loadedInvoiceSettings = es;
        this.paymentTermsDays = es.payment_terms_days ?? 14;
        this.emailFrom = es.email_from ?? '';
        this.emailFromName = es.email_from_name ?? '';
        this.emailReplyTo = es.email_reply_to ?? '';
        // Off when the key was never saved, which is also how the sender reads it
        // (`send-invoice-email` only BCCs when the flag is truthy). The two defaults
        // disagreeing is what switched this on for an org that never asked for it, and
        // for a one-person org the copy is a duplicate anyway: the invoice went out
        // through their own Gmail, so it is already in their Sent folder. That stops
        // being true once a WORKER sends (§37) — their Sent folder is not the company's,
        // which is what the archive address below is for.
        this.emailBccSelf = es.email_bcc_self ?? false;
        this.emailArchiveBcc = es.email_archive_bcc ?? '';
        // Seeded from the shipped defaults so the boxes are never blank — an empty
        // template would otherwise send an empty email.
        this.invoiceSubject  = es.templates?.invoice?.subject  ?? DEFAULT_INVOICE_EMAIL.subject;
        this.invoiceBody     = es.templates?.invoice?.body     ?? DEFAULT_INVOICE_EMAIL.body;
        this.reminderSubject = es.templates?.reminder?.subject ?? DEFAULT_REMINDER_EMAIL.subject;
        this.reminderBody    = es.templates?.reminder?.body    ?? DEFAULT_REMINDER_EMAIL.body;
        this.settingsLoaded = true;
      }
    }
    this.loading.set(false);
    this.applyTabParam();
    void this.loadLibrary();
    this.checkIntegrations();
    this.loadMembers();

    // Returning from Stripe's hosted onboarding (?stripe=return|refresh) → re-check + clean the URL.
    const stripeParam = this.route.snapshot.queryParamMap.get('stripe');
    if (stripeParam) {
      this.router.navigate([], { queryParams: { stripe: null }, queryParamsHandling: 'merge', replaceUrl: true });
      if (stripeParam === 'return') this.toast.info('Checking your Stripe connection…');
    }
    this.loadConnect();

    // Returning from Google's consent screen. Mirrors the Stripe handler above: clean the
    // URL so a refresh doesn't re-trigger, and translate the reason into something the
    // owner can act on rather than a bare "error".
    const g = this.route.snapshot.queryParamMap.get('google');
    if (g) {
      const reason = this.route.snapshot.queryParamMap.get('reason');
      this.router.navigate([], { queryParams: { google: null, reason: null }, queryParamsHandling: 'merge', replaceUrl: true });
      if (g === 'connected') this.toast.success('Google connected');
      else if (g === 'denied') this.toast.info('Google sign-in was cancelled');
      else if (reason === 'no_refresh_token') this.toast.error('Google didn\'t return a lasting permission. Remove this app at myaccount.google.com → Third-party access, then connect again.');
      else if (reason === 'scope') this.toast.error('The send-email permission wasn\'t granted. Connect again and allow it.');
      else this.toast.error('Could not connect Google. Please try again.');
      this.tab.set('email');
    }
    this.loadGmail();
  }

  async loadConnect(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) return;
    this.connectLoading.set(true);
    try {
      this.connect.set(await this.admin.connectStripeStatus(org));
    } finally { this.connectLoading.set(false); }
  }

  // ── Google / Gmail sending ────────────────────────────────────────
  /** Status only — the refresh token is service-role-only and never reaches the browser. */
  async loadGmail(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) return;
    this.gmail.set(await this.data.googleStatus(org));
  }

  /** Redirects to Google's consent screen, exactly like connectStripe does for Stripe. */
  async connectGoogle(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.gmailBusy()) return;
    this.gmailBusy.set(true);
    try {
      const res = await this.admin.connectGoogleStart(org, '/bookings/settings');
      if (res.url) { window.location.href = res.url; return; }
      this.toast.error(res.error ?? 'Could not start Google sign-in.');
    } catch {
      this.toast.error('Could not start Google sign-in. Please try again.');
    } finally { this.gmailBusy.set(false); }
  }

  async disconnectGoogle(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.gmailBusy()) return;
    if (!(await this.confirm.ask({
      title: 'Disconnect Google',
      message: 'Invoices will stop sending automatically. You can still email them from your own mail app.',
      confirmLabel: 'Disconnect', danger: true,
    }))) return;
    this.gmailBusy.set(true);
    try {
      await this.admin.disconnectGoogle(org);
      await this.loadGmail();
      this.toast.success('Google disconnected');
    } catch {
      this.toast.error('Could not disconnect.');
    } finally { this.gmailBusy.set(false); }
  }

  /** Begin (or resume) onboarding — redirects to Stripe's hosted flow. */
  async connectStripe(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.connecting()) return;
    this.connecting.set(true);
    try {
      const res = await this.admin.connectStripeStart(org);
      if (res.url) { window.location.href = res.url; return; }
      this.toast.error(res.error ?? 'Could not start Stripe onboarding.');
    } catch {
      this.toast.error('Could not start Stripe onboarding. Please try again.');
    } finally { this.connecting.set(false); }
  }

  async save(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.saving()) return;
    this.saving.set(true); this.saved.set(false);
    try {
      await this.admin.updateOrgSettings(org, {
        timezone: this.timezone.trim(), currency: this.currency.trim().toUpperCase(),
        // The spread matters here for the same reason it does on invoice_details below —
        // and it was missing. booking_params also carries `work_archive_days` (the Work
        // board's History window) and `calendar_detail`, neither of which this page knows
        // about, so every save from ANY tab silently reset them to their defaults.
        booking_params: {
          ...this.loadedBookingParams,
          deposit_percent: Number(this.depositPercent), deposit_allowed: this.depositAllowed,
          hold_minutes: Number(this.holdMinutes),
          min_lead_minutes: Number(this.minLeadMinutes), cash_allowed: this.cashAllowed,
          booking_color_id: this.bookingColorId,
        },
        features: { work_board: this.workBoard },
        // The spread is load-bearing. This rebuilds the blob from the fields on this page,
        // so WITHOUT it any key written by another code path is silently dropped the next
        // time anyone saves Settings — from any tab, since there is one save() for all.
        invoice_details: {
          ...this.loadedInvoiceDetails,
          legal_name: this.legalName.trim(),
          address: this.companyAddress.trim(),
          phone: this.companyPhone.trim(),
          email: this.companyEmail.trim(),
          vat_number: this.vatNumber.trim(),
          vat_registered: this.vatRegistered,
          vat_rate: Number(this.vatRate) || 18,
          vat_note: this.vatNote.trim(),
          invoice_prefix: (this.invoicePrefix.trim() || 'INV').toUpperCase(),
          invoice_footer: this.invoiceFooter.trim(),
        },
        // Only written once the load has actually populated these fields. Saving from the
        // General tab before that would otherwise write defaults over real templates.
        ...(this.settingsLoaded ? {
          invoice_settings: {
            ...this.loadedInvoiceSettings,
            payment_terms_days: Number(this.paymentTermsDays) || 14,
            email_from: this.emailFrom.trim(),
            email_from_name: this.emailFromName.trim(),
            email_reply_to: this.emailReplyTo.trim(),
            email_bcc_self: this.emailBccSelf,
            email_archive_bcc: this.emailArchiveBcc.trim(),
            templates: {
              invoice:  { subject: this.invoiceSubject.trim(),  body: this.invoiceBody.trim() },
              reminder: { subject: this.reminderSubject.trim(), body: this.reminderBody.trim() },
            },
          },
        } : {}),
      });
      this.saved.set(true);
      setTimeout(() => this.saved.set(false), 2500);
      this.toast.success('Settings saved');
    } catch {
      this.toast.error('Could not save settings. Please try again.');
    } finally { this.saving.set(false); }
  }

  /** Turning the overview on/off saves immediately: a checkbox that silently needs a
   *  separate Save is how people end up believing a setting is on when it is not. */
  async setCalendarMirror(on: boolean): Promise<void> {
    const org = this.auth.orgId();
    if (!org) return;
    this.calendarMirror.set(on);
    await this.admin.updateOrgSettings(org, { calendar_mirror: on });
    this.toast.success(on ? 'Shared calendar on' : 'Shared calendar off');
  }

  async saveCalendarSettings(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.saving()) return;
    this.saving.set(true);
    try {
      await this.admin.updateOrgSettings(org, {
        calendar_mirror: this.calendarMirror(),
        calendar_id: this.calendarIdValue().trim() || 'primary',
      });
      this.toast.success('Calendar settings saved');
    } finally { this.saving.set(false); }
  }

  async loadMembers(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) return;
    this.membersLoading.set(true);
    try {
      const [members, invites] = await Promise.all([
        this.admin.listMembers(org), this.admin.listInvites(org),
      ]);
      this.members.set(members);
      this.invites.set(invites);
    } finally { this.membersLoading.set(false); }
  }

  /**
   * Invite rather than add. `invite_org_member` adds them immediately if they already have
   * an account and otherwise leaves an invitation to be claimed on their first sign-in —
   * so there is no longer a "tell them to register, wait, then come back" step, and no
   * "no access" wall for them to hit in the middle of it.
   */
  async addMember(): Promise<void> {
    const org = this.auth.orgId();
    const email = this.newMemberEmail.trim();
    if (!org || !email || this.addingMember()) return;
    this.addingMember.set(true);
    try {
      const res = await this.admin.inviteMember(
        org, email, this.newMemberRole, this.newMemberStaffName.trim(), this.newMemberColor || null);
      if (!res.ok) {
        this.toast.error(res.error === 'bad_email' ? 'That does not look like an email address.'
                       : res.error === 'owner_only' ? 'Only the owner can invite another owner.'
                       : 'Could not send that invitation.');
        return;
      }
      this.newMemberEmail = ''; this.newMemberStaffName = ''; this.newMemberColor = '';
      this.loadMembers();
      this.auth.refresh();
      this.toast.success(res.added_now
        ? 'Added — they already had an account, so they have access now.'
        : 'Invitation saved. They get access the first time they sign in with that address.', 8000);
    } finally { this.addingMember.set(false); }
  }

  async revokeInvite(i: OrgInvite): Promise<void> {
    if (!(await this.confirm.ask({
      title: 'Cancel invitation',
      message: `Cancel the invitation for ${i.email}? They will not get access if they sign in.`,
      confirmLabel: 'Cancel invitation', danger: true,
    }))) return;
    await this.admin.revokeInvite(i.id);
    this.loadMembers();
    this.toast.info('Invitation cancelled');
  }

  async removeMember(m: OrgMember): Promise<void> {
    const org = this.auth.orgId();
    if (!org) return;
    if (!(await this.confirm.ask({ title: 'Remove member', message: `Remove ${m.email} from this organization?`, confirmLabel: 'Remove', danger: true }))) return;
    const res = await this.admin.removeMember(org, m.user_id);
    if (res.error) {
      this.toast.error(res.error.includes('last_owner') ? "You can't remove the only owner." : 'Could not remove member.');
    } else {
      this.toast.success('Member removed');
      this.loadMembers();
    }
  }

  async checkIntegrations(): Promise<void> {
    this.checking.set(true); this.intError.set(null);
    try {
      const res = await this.admin.checkIntegrations();
      if (res.error) { this.intError.set(res.error); }
      else { this.stripe.set(res.stripe ?? null); this.google.set(res.google ?? null); }
    } catch (e) {
      this.intError.set((e as Error).message);
    } finally { this.checking.set(false); }
  }
}
