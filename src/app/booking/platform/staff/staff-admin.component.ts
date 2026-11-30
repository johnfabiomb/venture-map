import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingAdminService, AdminService, AdminStaff, StaffServiceRow, MemberLogin, StaffCalendar, StaffPayment, CapabilityMode, PICKABLE_COLORS, colorHex } from '@booking/core/services/booking-admin.service';
import { SelectComponent, SelectOption } from '@booking/ui/select/select.component';
import { ModalComponent } from '@booking/ui/modal/modal.component';
import { ToastService } from '@booking/ui/toast/toast.service';
import { ConfirmService } from '@booking/ui/confirm/confirm.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';

interface StaffForm {
  id?: string; name: string; email: string; is_bookable: boolean;
  /** The org-member login this worker signs in as ('' = not linked). */
  loginEmail: string;
  /** What it was when the form opened, so an unchanged link is not re-written. */
  originalLogin: string;
}
interface SvcRow { serviceId: string; name: string; assigned: boolean; start: number; end: number; }

@Component({
  selector: 'app-staff-admin',
  standalone: true,
  imports: [FormsModule, SelectComponent, ModalComponent],
  templateUrl: './staff-admin.component.html',
  styleUrl: './staff-admin.component.scss',
})
export class StaffAdminComponent implements OnInit {
  private readonly admin = inject(BookingAdminService);
  private readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);
  private readonly confirm = inject(ConfirmService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly staff = signal<AdminStaff[]>([]);
  readonly services = signal<AdminService[]>([]);
  private assignments: StaffServiceRow[] = [];
  readonly loading = signal(true);

  /** Org members who can sign in — a worker is linked to one of these, never to an
   *  arbitrary address, so a login can only ever be someone with access already. */
  // ── Calendars (§28) ──────────────────────────────────────────────────────
  /** Each worker's own Google calendar connection. Their diary is the only calendar read
   *  for their availability; the organisation's shared one is an overview, never read. */
  readonly calendars = signal<StaffCalendar[]>([]);
  readonly calendarBusy = signal('');
  readonly colorOptions: SelectOption[] = [
    { value: '', label: 'No colour' },
    ...PICKABLE_COLORS.map(c => ({ value: c.id, label: c.name, color: c.hex })),
  ];
  calendarFor(staffId: string): StaffCalendar | undefined {
    return this.calendars().find(c => c.staff_id === staffId);
  }
  hex(id: string | null): string { return colorHex(id); }

  async connectCalendar(s: AdminStaff): Promise<void> {
    if (this.calendarBusy()) return;
    this.calendarBusy.set(s.id);
    try {
      // Back to this page afterwards, not Settings (§41).
      const res = await this.admin.connectStaffCalendar(s.id, '/bookings/staff');
      if (!res.url) { this.toast.error(res.error ?? 'Could not start the Google connection.'); return; }
      // Same-tab redirect, like the Stripe and org-Google flows: Google refuses to render
      // its consent screen inside an iframe, and a popup is blocked as often as not.
      window.location.href = res.url;
    } finally { this.calendarBusy.set(''); }
  }

  async disconnectCalendar(s: AdminStaff): Promise<void> {
    const cal = this.calendarFor(s.id);
    if (!(await this.confirm.ask({
      title: `Disconnect ${s.name}'s calendar`,
      message: `New jobs for ${s.name} will stop appearing on ${cal?.google_email ?? 'their calendar'}, and their real diary will no longer block bookings. Events already created are left alone.`,
      confirmLabel: 'Disconnect', danger: true,
    }))) return;
    this.calendarBusy.set(s.id);
    try {
      const res = await this.admin.disconnectStaffCalendar(s.id);
      if (!res.ok) { this.toast.error(res.error ?? 'Could not disconnect.'); return; }
      await this.reload();
      this.toast.info('Calendar disconnected');
    } finally { this.calendarBusy.set(''); }
  }

  async setColor(s: AdminStaff, colorId: string): Promise<void> {
    await this.admin.setStaffCalendarColor(s.id, colorId || null);
    await this.reload();
  }

  readonly memberLogins = signal<MemberLogin[]>([]);
  readonly loginOptions = computed<SelectOption[]>(() => [
    { value: '', label: 'Not linked', hint: 'this worker has no login' },
    ...this.memberLogins().map(m => ({
      value: m.email,
      label: m.email,
      hint: m.staff_name ? `${m.role} · already linked to ${m.staff_name}` : m.role,
    })),
  ]);
  /** The login currently linked to a worker, for the roster line. */
  loginFor(s: AdminStaff): string | null {
    return this.memberLogins().find(m => m.user_id === s.user_id)?.email ?? null;
  }

  // ── Invitation links (§40) ───────────────────────────────────────────────
  /** The link just minted, and who it is for. Null = the dialog is closed. */
  readonly inviteLink = signal<{ url: string; name: string; forExisting: boolean } | null>(null);
  readonly invitingId = signal('');
  readonly copied = signal(false);

  /** A worker with no login yet is the one case where an invitation means something:
   *  it attaches a sign-in to the roster row that already holds their jobs. */
  canInvite(s: AdminStaff): boolean { return !s.user_id; }

  /**
   * Mint a link for an existing roster row, or (with no argument) for somebody new.
   *
   * Passing the roster row matters: without it the person who accepts gets a SECOND
   * worker row, and every job already assigned to the first one stays there, invisible
   * to them.
   */
  async inviteWorker(s?: AdminStaff): Promise<void> {
    const org = this.auth.orgId();
    if (!org || this.invitingId()) return;
    this.invitingId.set(s?.id ?? 'new');
    try {
      const res = await this.admin.createInviteLink(org, s
        ? { role: 'staff', staffId: s.id }
        : { role: 'staff', staffName: this.newInviteName().trim() || null });
      if (!res.ok || !res.token) {
        this.toast.error(res.error === 'worker_unavailable'
          ? 'That worker already has a login.'
          : (res.error ?? 'Could not create the invitation.'));
        return;
      }
      this.inviteLink.set({
        url: this.admin.inviteUrl(res.token),
        name: s?.name ?? this.newInviteName().trim(),
        forExisting: !!s,
      });
      this.copied.set(false);
      this.newInviteName.set('');
    } finally { this.invitingId.set(''); }
  }

  /** Name for a brand-new person, so their roster row exists the moment they accept. */
  readonly newInviteName = signal('');
  readonly askingInvite = signal(false);

  /** The organisation's own name, for the message. There is no orgName() on the auth
   *  service; the list of memberships it already holds is where the name lives. */
  orgName(): string {
    const id = this.auth.orgId();
    return this.auth.orgs().find(o => o.id === id)?.name ?? 'the team';
  }

  /** The whole message, not just the URL: a bare link in a chat says nothing about what
   *  it is or who sent it, and that is the one most likely to be ignored. */
  inviteMessage(): string {
    const l = this.inviteLink();
    if (!l) return '';
    const who = l.name ? `${l.name}, ` : '';
    return `${who}here is your link to join ${this.orgName()} on the booking system. `
         + `Open it and sign in with any account you like:\n\n${l.url}\n\n`
         + `The link works once and expires in two weeks.`;
  }

  async copyInvite(what: 'link' | 'message'): Promise<void> {
    const l = this.inviteLink();
    if (!l) return;
    try {
      await navigator.clipboard.writeText(what === 'link' ? l.url : this.inviteMessage());
      this.copied.set(true);
      this.toast.success(what === 'link' ? 'Link copied' : 'Message copied');
    } catch { this.toast.error('Could not copy — select the text and copy it by hand.'); }
  }

  closeInvite(): void { this.inviteLink.set(null); this.askingInvite.set(false); }

  readonly editingStaff = signal<StaffForm | null>(null);
  readonly managing = signal<AdminStaff | null>(null);
  readonly rows = signal<SvcRow[]>([]);
  readonly savingRow = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    await this.auth.initialize();
    await this.reload();

    // Back from Google's consent screen, having connected a worker's calendar from this
    // page (§41). Before the return page travelled with the flow this landed on Settings,
    // where the message was about the organisation's account rather than the worker's.
    const g = this.route.snapshot.queryParamMap.get('google');
    if (g) {
      const reason = this.route.snapshot.queryParamMap.get('reason');
      this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
      if (g === 'connected') this.toast.success('Calendar connected');
      else if (g === 'denied') this.toast.info('Google sign-in was cancelled');
      else if (reason === 'scope') this.toast.error('The calendar permission wasn\'t granted. Connect again and allow it.');
      else this.toast.error('Could not connect the calendar. Please try again.');
    }
  }

  private async reload(): Promise<void> {
    const org = this.auth.orgId();
    if (org) {
      const [st, sv, asg, logins, cals, pays, settings] = await Promise.all([
        this.admin.listStaff(org), this.admin.listServices(org), this.admin.listStaffServices(),
        this.admin.listMemberLogins(org), this.admin.listStaffCalendars(org),
        this.admin.listStaffPayments(org), this.admin.getOrgSettings(org),
      ]);
      this.staff.set(st); this.services.set(sv); this.assignments = asg;
      this.memberLogins.set(logins);
      this.calendars.set(cals);
      this.payments.set(pays);
      // Which of these columns mean anything here (§38). A business that takes all card
      // payments itself should not be shown a payout state per worker: it is not wrong,
      // it is irrelevant, and irrelevant status is what makes a page unreadable.
      this.calendarMode.set(settings?.calendar_mode ?? 'person');
      this.paymentsMode.set(settings?.payments_mode ?? 'org');
      this.emailMode.set(settings?.email_mode ?? 'person');
    }
    this.loading.set(false);
  }

  // ── Payouts per worker (§38) ──────────────────────────────────────
  readonly payments = signal<StaffPayment[]>([]);
  readonly calendarMode = signal<CapabilityMode>('person');
  readonly paymentsMode = signal<CapabilityMode>('org');
  readonly emailMode = signal<CapabilityMode>('person');
  paymentFor(staffId: string): StaffPayment | undefined {
    return this.payments().find(p => p.staff_id === staffId);
  }

  /**
   * Start Stripe onboarding FOR a worker.
   *
   * Kept even though the worker can do it themselves, because somebody has to be able to
   * set up the person who will not. It is a worse route and the page says so: Stripe asks
   * whoever is at the keyboard for their own identity and bank details, so an admin doing
   * this either hands the screen over or fills in the wrong person.
   */
  async connectStaffStripe(s: AdminStaff): Promise<void> {
    if (this.stripeBusy()) return;
    this.stripeBusy.set(s.id);
    try {
      const res = await this.admin.connectStaffStripe(s.id, 'staff');
      if (!res.url) { this.toast.error(res.error ?? 'Could not start the Stripe setup.'); return; }
      window.location.href = res.url;
    } finally { this.stripeBusy.set(''); }
  }
  readonly stripeBusy = signal('');

  servicesFor(staffId: string): string[] {
    const ids = this.assignments.filter(a => a.staff_id === staffId).map(a => a.service_id);
    return this.services().filter(s => ids.includes(s.id)).map(s => s.name);
  }

  // ── Staff add/edit ────────────────────────────────────────────────
  addStaff(): void {
    this.editingStaff.set({ name: '', email: '', is_bookable: true, loginEmail: '', originalLogin: '' });
  }
  editStaff(s: AdminStaff): void {
    this.editingStaff.set({
      id: s.id, name: s.name, email: s.email ?? '', is_bookable: s.is_bookable,
      loginEmail: this.loginFor(s) ?? '', originalLogin: this.loginFor(s) ?? '',
    });
  }
  cancelStaff(): void { this.editingStaff.set(null); }
  async saveStaff(): Promise<void> {
    const f = this.editingStaff(); const org = this.auth.orgId();
    if (!f || !f.name.trim() || !org) return;
    const isNew = !f.id;
    try {
      const id = await this.admin.saveStaff(org, {
        id: f.id, name: f.name.trim(), email: f.email.trim() || null, is_bookable: f.is_bookable,
      });
      if (!id) { this.toast.error('Could not save the worker. Please try again.'); return; }

      // The login link is a separate, validated write. Reported separately too: the
      // worker IS saved even if the link is refused, and saying "could not save" would
      // be a lie that makes someone retype the whole row.
      const wanted = f.loginEmail.trim();
      if (wanted !== f.originalLogin) {
        const res = await this.admin.linkStaffUser(id, wanted || null);
        if (!res.ok) {
          await this.reload();
          this.editingStaff.set(null);
          this.toast.error(res.error === 'already_linked'
            ? `Worker saved, but ${wanted} is already the login for "${res.staff_name}". One login, one worker.`
            : res.error === 'not_a_member'
              ? `Worker saved, but ${wanted} has no access to this organization yet. Add them under Settings → Team first.`
              : 'Worker saved, but the login could not be linked.', 9000);
          return;
        }
      }
      this.editingStaff.set(null);
      await this.reload();
      this.toast.success(`Worker "${f.name.trim()}" ${isNew ? 'added' : 'updated'}`);
    } catch {
      this.toast.error('Could not save the worker. Please try again.');
    }
  }
  async removeStaff(s: AdminStaff): Promise<void> {
    if (!(await this.confirm.ask({ title: 'Remove worker', message: `Remove worker "${s.name}"?`, confirmLabel: 'Remove', danger: true }))) return;
    try {
      await this.admin.deleteStaff(s.id);
      await this.reload();
      this.toast.success(`Worker "${s.name}" removed`);
    } catch {
      this.toast.error('Could not remove the worker.');
    }
  }

  // ── Service assignment + schedule ─────────────────────────────────
  manageServices(s: AdminStaff): void {
    this.managing.set(s);
    this.rows.set(this.services().map(svc => {
      const a = this.assignments.find(x => x.staff_id === s.id && x.service_id === svc.id);
      const range = (a?.working_hours?.default as { start: number; end: number }[] | undefined)?.[0];
      return { serviceId: svc.id, name: svc.name, assigned: !!a, start: range?.start ?? 9, end: range?.end ?? 17 };
    }));
  }
  closeManage(): void { this.managing.set(null); }

  async saveRow(r: SvcRow): Promise<void> {
    const s = this.managing(); if (!s) return;
    this.savingRow.set(r.serviceId);
    try {
      if (r.assigned) await this.admin.assignService(s.id, r.serviceId, { default: [{ start: Number(r.start), end: Number(r.end) }] });
      else await this.admin.unassignService(s.id, r.serviceId);
      await this.reload();
      this.toast.success(`${r.name} ${r.assigned ? 'assigned to' : 'removed from'} ${s.name}`);
    } catch {
      this.toast.error('Could not update the assignment.');
    } finally { this.savingRow.set(null); }
  }
}
