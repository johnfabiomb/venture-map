import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingAdminService, MyProfile, PICKABLE_COLORS, colorHex } from '@booking/core/services/booking-admin.service';
import { SelectComponent, SelectOption } from '@booking/ui/select/select.component';
import { ToastService } from '@booking/ui/toast/toast.service';
import { ConfirmService } from '@booking/ui/confirm/confirm.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';

/**
 * MY ACCOUNT — the page that was missing (§38).
 *
 * Everything personal about working here used to be set up BY an admin, on the Staff page,
 * on the admin's screen: a worker's Google consent form had to be passed by someone who is
 * not the worker, which in practice means they stand behind you or hand over a password.
 * There was no per-person anything, because there was no per-person page.
 *
 * This is that page, and it belongs to whoever is signed in — owner, admin or worker alike.
 * An owner is a person who does jobs too, so they get the same one.
 *
 * It only ever offers what the organization actually runs per person. A business with one
 * diary and one mailbox should not show its workers two dead buttons; it should say who
 * handles it instead, which is the `mode` checks below.
 */
@Component({
  selector: 'app-my-account',
  standalone: true,
  imports: [FormsModule, SelectComponent],
  templateUrl: './my-account.component.html',
  styleUrl: './my-account.component.scss',
})
export class MyAccountComponent implements OnInit {
  private readonly admin = inject(BookingAdminService);
  readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);
  private readonly confirm = inject(ConfirmService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly loading = signal(true);
  readonly profile = signal<MyProfile | null>(null);
  readonly saving = signal(false);
  readonly busy = signal('');          // which connection is mid-flight

  // The form, kept separate from the loaded profile so a failed save does not leave the
  // page showing values that were never stored.
  name = '';
  email = '';
  color = '';

  readonly colorOptions: SelectOption[] = [
    { value: '', label: 'No colour' },
    ...PICKABLE_COLORS.map(c => ({ value: c.id, label: c.name, color: c.hex })),
  ];
  hex(id: string | null): string { return colorHex(id); }

  // ── What this organization runs per person ────────────────────────────────
  readonly ownCalendar  = computed(() => this.profile()?.org.calendar_mode === 'person');
  readonly ownEmail     = computed(() => this.profile()?.org.email_mode === 'person');
  readonly ownPayments  = computed(() => this.profile()?.org.payments_mode === 'person');
  /** No roster row yet: nothing personal can be connected until they have one, because
   *  every personal credential hangs off the worker, not the login. */
  readonly onRoster = computed(() => !!this.profile()?.staff);
  readonly google = computed(() => this.profile()?.google ?? null);
  readonly stripe = computed(() => this.profile()?.stripe ?? null);

  async ngOnInit(): Promise<void> {
    await this.auth.initialize();
    await this.reload();

    // Coming back from Stripe's hosted onboarding. `charges_enabled` only flips at Stripe,
    // and the cached copy is what the money path reads — so this is the moment that
    // actually has to re-ask, not the next page load some day later.
    if (this.route.snapshot.queryParamMap.get('stripe')) {
      await this.refreshStripe(true);
      this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
    }

    // Coming back from Google's consent screen (§41). This page could not say anything
    // about it before, because the callback always redirected to Settings — so a worker
    // connecting their own calendar got no confirmation at all, on a page they were not
    // allowed to be on. `reload()` above ran before this, so re-read the profile: the
    // credential was written during the redirect and the card still shows it unconnected.
    const g = this.route.snapshot.queryParamMap.get('google');
    if (g) {
      const reason = this.route.snapshot.queryParamMap.get('reason');
      this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
      if (g === 'connected') {
        // No re-read needed: reload() above already ran AFTER the redirect, so the
        // credential written during it is in the profile this page is showing.
        const email = this.google()?.email;
        this.toast.success(email ? `Connected as ${email}` : 'Google connected');
      } else if (g === 'denied') {
        this.toast.info('Google sign-in was cancelled');
      } else if (reason === 'no_refresh_token') {
        this.toast.error('Google didn\'t return a lasting permission. Remove this app at myaccount.google.com → Third-party access, then connect again.');
      } else if (reason === 'scope') {
        this.toast.error('The calendar permission wasn\'t granted. Connect again and allow it.');
      } else {
        this.toast.error('Could not connect your Google account. Please try again.');
      }
    }
  }

  private async reload(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) { this.loading.set(false); return; }
    const p = await this.admin.myProfile(org);
    this.profile.set(p);
    if (p?.staff) {
      this.name = p.staff.name;
      this.email = p.staff.email ?? '';
      this.color = p.staff.calendar_color_id ?? '';
    }
    this.loading.set(false);

    // An account that is connected but not ready is the one state worth re-checking
    // unprompted: it changes at Stripe, not here, and it is the state in which the worker
    // is NOT yet being paid directly while the page could easily imply they are.
    if (p?.stripe?.connected && !p.stripe.ready) void this.refreshStripe(false);
  }

  // ── You ───────────────────────────────────────────────────────────────────
  async saveProfile(): Promise<void> {
    const org = this.auth.orgId();
    if (!org || !this.name.trim()) return;
    this.saving.set(true);
    try {
      const res = await this.admin.updateMyProfile(org, this.name.trim(), this.email.trim() || null, this.color || null);
      if (!res.ok) {
        const says: Record<string, string> = {
          name_required: 'Your name cannot be empty.',
          // They still have a login but an admin took them off the roster: a real state
          // with a real answer, rather than "could not save" over a constraint violation.
          removed_from_roster: 'You are no longer on the roster here. An admin has to add you back.',
        };
        this.toast.error(says[res.error ?? ''] ?? res.error ?? 'Could not save.');
        return;
      }
      await this.reload();
      // Their name is on the roster and jobs can be assigned to them — the one thing that
      // was not true a moment ago, and the reason the other cards just became usable.
      this.toast.info(res.created ? 'You are on the roster now' : 'Saved');
    } finally { this.saving.set(false); }
  }

  // ── Google: one connection, two halves (§37/§38) ──────────────────────────
  async connectGoogle(): Promise<void> {
    const staff = this.profile()?.staff;
    if (!staff || this.busy()) return;
    this.busy.set('google');
    try {
      const res = await this.admin.connectStaffCalendar(staff.id);
      if (!res.url) { this.toast.error(res.error ?? 'Could not start the Google connection.'); return; }
      // Same-tab redirect: Google refuses to render consent in an iframe, and a popup is
      // blocked as often as not.
      window.location.href = res.url;
    } finally { this.busy.set(''); }
  }

  async disconnectGoogle(): Promise<void> {
    const staff = this.profile()?.staff;
    const g = this.google();
    if (!staff || !g) return;
    if (!(await this.confirm.ask({
      title: 'Disconnect your Google account',
      message: `New jobs will stop appearing on ${g.email}, your own diary will no longer block your bookings, and invoices for your jobs will go out from the business address instead of yours. Events already on your calendar are left alone.`,
      confirmLabel: 'Disconnect', danger: true,
    }))) return;
    this.busy.set('google');
    try {
      const res = await this.admin.disconnectStaffCalendar(staff.id);
      if (!res.ok) { this.toast.error(res.error ?? 'Could not disconnect.'); return; }
      await this.reload();
      this.toast.info('Google account disconnected');
    } finally { this.busy.set(''); }
  }

  // ── Getting paid ──────────────────────────────────────────────────────────
  async connectStripe(): Promise<void> {
    const staff = this.profile()?.staff;
    if (!staff || this.busy()) return;
    this.busy.set('stripe');
    try {
      const res = await this.admin.connectStaffStripe(staff.id, 'me');
      if (!res.url) { this.toast.error(res.error ?? 'Could not start the Stripe setup.'); return; }
      window.location.href = res.url;
    } finally { this.busy.set(''); }
  }

  /** Re-ask Stripe and show the answer. `announce` only when they asked for it. */
  async refreshStripe(announce: boolean): Promise<void> {
    const staff = this.profile()?.staff;
    if (!staff) return;
    const before = this.stripe()?.ready ?? false;
    const res = await this.admin.connectStaffStripeStatus(staff.id);
    await this.reload();
    if (!announce) return;
    if (res.error) { this.toast.error(res.error); return; }
    if (res.chargesEnabled && !before) this.toast.info('You are set up to be paid directly');
    else if (!res.chargesEnabled && res.connected) this.toast.info('Stripe still needs a few details from you');
  }
}
