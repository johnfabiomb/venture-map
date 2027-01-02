import { Injectable, computed, signal } from '@angular/core';
import { bookingsDb } from '@booking/core/db/supabase.bookings';

/**
 * 'member' and not 'admin' since §38: a worker-role member signs in to the studio too, so
 * "may this account in at all" and "what may they do once in" became two questions. The
 * second one is `role` / `isAdmin` below.
 */
export type AuthState = 'loading' | 'signed-out' | 'no-access' | 'member';

/** An organization membership. 'staff' is a worker: their own jobs and their own setup. */
export type OrgRole = 'owner' | 'admin' | 'staff';

const ROLE_CACHE_KEY = 'jm-bookings-admin';

@Injectable({ providedIn: 'root' })
export class BookingsAuthService {
  readonly state = signal<AuthState>('loading');
  /** The currently-active org (the one the studio UI is showing). */
  readonly orgId = signal<string | null>(null);
  /** Every org the signed-in user owns/administers (drives the switcher + Organizations page). */
  readonly orgs = signal<{ id: string; name: string; slug: string; role: string }[]>([]);
  /** This user's role in the ACTIVE org. Drives every "may they see this" question. */
  readonly role = signal<OrgRole | null>(null);
  /**
   * Owner or admin of the active org: the whole studio. A 'staff' member gets their own
   * jobs and their own account page and nothing else — not because those pages would
   * break, but because a worker is not an administrator of the business.
   */
  readonly isAdmin = computed(() => this.role() === 'owner' || this.role() === 'admin');
  /** Platform super-admin — may create organizations. */
  readonly isPlatformAdmin = signal(false);
  /** The org's feature flags (e.g. work_board). */
  readonly features = signal<{ work_board?: boolean }>({});

  // ── Worker scope ─────────────────────────────────────────────────────────
  // A second axis alongside the org: null = the whole organization, otherwise one
  // worker's slice of it. Deliberately lives here next to orgId and in the SAME cache
  // entry — two stores would drift and leave a worker selected under an org they do not
  // belong to. Clearing it on an org switch is what prevents exactly that.
  readonly staffId = signal<string | null>(null);
  /** Bookable workers in the active org — drives the switcher. `user_id` is the login
   *  each one signs in as, carried so the app can tell WHICH of them is you. */
  readonly staff = signal<{ id: string; name: string; user_id?: string | null }[]>([]);
  readonly activeStaff = computed(() => this.staff().find(s => s.id === this.staffId()) ?? null);
  /**
   * YOUR OWN roster row, as opposed to `staffId`, which is the person being VIEWED.
   *
   * Two different questions that were the same question while an admin was the only one
   * who could sign in. "Show me only my jobs" needs this one; a page that reached for
   * `staffId` instead would follow the sidebar switcher and stop meaning "mine" the moment
   * anybody used it. Null when the signed-in account has no bookable roster row, which is
   * a real state (an admin who does not shoot), and callers must treat it as "no filter"
   * rather than filtering to nothing.
   */
  readonly myStaffId = computed(() => {
    const uid = this.myUserId();
    if (!uid) return null;
    return this.staff().find(s => s.user_id === uid)?.id ?? null;
  });
  /** The signed-in auth user, as a signal so `myStaffId` recomputes when it lands. */
  private readonly myUserId = signal<string | null>(null);
  /**
   * Has the roster been fetched for the active org yet?
   *
   * `staff()` being empty cannot answer that on its own — it is also what an org with
   * nobody bookable looks like — and the difference matters to anything that filters to
   * "me": acting while the roster is still in flight means `myStaffId` is null, so the
   * filter silently becomes "everybody" and then corrects itself a moment later, which
   * reads as the page showing other people's work and then hiding it.
   */
  readonly staffLoaded = signal(false);
  /** True while looking at the whole organization rather than one person. */
  readonly isOrgScope = computed(() => this.staffId() === null);
  private _initPromise: Promise<void> | null = null;
  private currentUserId: string | null = null;
  /** Last user we resolved — dedupes the getSession + onAuthStateChange double-run on load. */
  private lastResolvedUser: string | null = null;

  initialize(): Promise<void> {
    if (this._initPromise) return this._initPromise;

    // ── Fast path ──────────────────────────────────────────────────────────────
    // Read the Supabase session and our role cache from localStorage synchronously.
    // If both exist we know immediately the user is admin — no network call needed.
    // getSession() + the user_roles query still run in the background to refresh
    // the token and re-validate the role, but they no longer block the UI.
    const storedUserId = this.readStoredUserId();
    const cached = storedUserId ? this.readCache(storedUserId) : null;
    if (cached) {
      this.orgId.set(cached.org ?? null);
      this.staffId.set(cached.staff ?? null);
      // The role is cached with the org because the guards need it SYNCHRONOUSLY: without
      // it a returning worker is "signed in, role unknown" for as long as the round trip
      // takes, and an admin-only page would render before anything could redirect them.
      this.role.set(cached.role ?? null);
      this.state.set('member');
    }

    this._initPromise = new Promise<void>((resolve) => {
      let settled = false;
      const settle = () => { if (!settled) { settled = true; resolve(); } };

      // If the Supabase project is slow/cold this fires after 8 s.
      // By then state is already set from cache so the timeout only
      // clears loading-state for users with no session at all.
      const timeout = setTimeout(() => {
        if (this.state() === 'loading') this.state.set('signed-out');
        settle();
      }, 8000);

      bookingsDb.auth.getSession().then(async ({ data: { session } }) => {
        clearTimeout(timeout);
        await this.resolveRole(session?.user?.id ?? null);
        settle();
      }).catch(() => {
        clearTimeout(timeout);
        // Network failure — keep whatever state was set from cache; only fall
        // back to signed-out if we never had a cached session.
        if (this.state() === 'loading') this.state.set('signed-out');
        settle();
      });

      // Only react to actual session changes, not TOKEN_REFRESHED which races
      // with the getSession() call above.
      //
      // CRITICAL: never await a Supabase call (query or getSession) directly inside
      // this callback. onAuthStateChange is awaited by the client *inside* its own
      // initializePromise; any query here awaits getSession() → initializePromise,
      // which is still pending → the whole client deadlocks and every request times
      // out. Defer with setTimeout(0) so _initialize() can resolve first, then run
      // the role lookup against a working session. (Documented Supabase footgun.)
      bookingsDb.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          setTimeout(() => { void this.resolveRole(session?.user?.id ?? null); }, 0);
        }
      });
    });

    return this._initPromise;
  }

  /**
   * `returnPath` is where the browser lands after Google. It defaults to the studio; other
   * private pages that reuse this login (the Pao panel) pass their own, or a sign-in there
   * would end on /bookings. It must also be in Supabase Auth's redirect allow-list.
   */
  async signInWithGoogle(returnPath = '/bookings'): Promise<void> {
    await bookingsDb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}${returnPath}` },
    });
  }

  async signIn(email: string, returnPath = '/bookings'): Promise<void> {
    await bookingsDb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}${returnPath}` },
    });
  }

  async signOut(): Promise<void> {
    await bookingsDb.auth.signOut();
    localStorage.removeItem(ROLE_CACHE_KEY);
    this.lastResolvedUser = null;
    this.role.set(null);
    this.state.set('signed-out');
  }

  // ── Helpers ───────────────────────────────────────────────────────────────────

  /** Re-resolve the user's orgs/role (e.g. after creating an org or adding a member). */
  async refresh(): Promise<void> {
    if (this.currentUserId) await this.resolveRole(this.currentUserId, true);
  }

  /** Switch the active org (used by the sidebar switcher). Must be one of `orgs()`. */
  setActiveOrg(orgId: string): void {
    if (!this.orgs().some(o => o.id === orgId)) return;
    this.applyActiveOrg(orgId);
  }

  /** Switch the worker scope. `null` = the whole organization. */
  setActiveStaff(staffId: string | null): void {
    if (staffId !== null && !this.staff().some(s => s.id === staffId)) return;
    this.staffId.set(staffId);
    this.persistCache();
  }

  /** Load the org's bookable workers for the switcher, dropping a stale selection. */
  /** Where a link invitation waits while the browser goes to Google and back. */
  private static readonly INVITE_KEY = 'jm.bookings.invite';

  /** Remember a link invitation before sign-in. Called by the login page. */
  stashInvite(token: string): void {
    try { localStorage.setItem(BookingsAuthService.INVITE_KEY, token); } catch { /* private window */ }
  }
  pendingInvite(): string | null {
    try { return localStorage.getItem(BookingsAuthService.INVITE_KEY); } catch { return null; }
  }
  private clearInvite(): void {
    try { localStorage.removeItem(BookingsAuthService.INVITE_KEY); } catch { /* ignore */ }
  }

  /**
   * Claim a stashed link invitation, once.
   *
   * The token is cleared whatever the answer, success or refusal. A single-use invitation
   * that stayed in storage after being spent would retry on every sign-in forever, and a
   * genuinely invalid one would do the same — neither can be fixed by trying again, and a
   * stale token sitting in a browser is a credential nobody is tracking.
   */
  private async claimPendingInvite(): Promise<void> {
    const token = this.pendingInvite();
    if (!token) return;
    this.clearInvite();
    const { data, error } = await bookingsDb.rpc('claim_invite_token', { p_token: token });
    if (error) { console.warn('[BookingsAuth] claim_invite_token:', error.message); return; }
    const res = data as { ok?: boolean; error?: string } | null;
    if (!res?.ok) console.warn('[BookingsAuth] invitation not claimed:', res?.error);
  }

  async loadStaff(): Promise<void> {
    const org = this.orgId();
    if (!org) { this.staff.set([]); this.staffLoaded.set(false); return; }
    const { data } = await bookingsDb
      .from('staff').select('id, name, user_id')
      .eq('org_id', org).is('deleted_at', null).eq('is_bookable', true)
      .order('name');
    const rows = (data ?? []) as { id: string; name: string; user_id: string | null }[];
    this.staff.set(rows);
    // After the rows, so a reader woken by this flag never sees it true over a stale list.
    this.staffLoaded.set(true);
    // A worker cached under another org would otherwise filter every query to nothing.
    if (this.staffId() && !rows.some(r => r.id === this.staffId())) {
      this.staffId.set(null);
      this.persistCache();
    }
  }

  private persistCache(): void {
    if (!this.currentUserId) return;
    try {
      localStorage.setItem(ROLE_CACHE_KEY, JSON.stringify({
        uid: this.currentUserId, org: this.orgId(), staff: this.staffId(), role: this.role(),
      }));
    } catch { /* storage blocked */ }
  }

  private applyActiveOrg(orgId: string): void {
    const orgChanged = this.orgId() !== orgId;
    this.orgId.set(orgId);
    // The role belongs to the ORG, not the account: admin here, worker there. Set with the
    // org and in the same cache entry, so a switch can never leave the previous org's
    // permissions on screen.
    this.role.set((this.orgs().find(o => o.id === orgId)?.role as OrgRole | undefined) ?? null);
    // Workers belong to an org, so a switch must drop the selection rather than carry a
    // foreign staff id across and silently filter everything to zero rows.
    if (orgChanged) { this.staffId.set(null); this.staff.set([]); this.staffLoaded.set(false); }
    this.persistCache();
    // Always, not only on a change: on a cached boot the org is already set, so a
    // change-gated load would leave the switcher empty until the next org switch.
    void this.loadStaff();
    // Only blank the flags when actually switching org — re-resolving the same org
    // shouldn't flash dependent UI (e.g. the Work tab) off and back on.
    if (orgChanged) this.features.set({});
    bookingsDb.from('organizations').select('features').eq('id', orgId).maybeSingle()
      .then(({ data: o }) => this.features.set(((o as { features?: { work_board?: boolean } } | null)?.features ?? {})));
  }

  private async resolveRole(userId: string | null, force = false): Promise<void> {
    // Dedupe: getSession() and onAuthStateChange('SIGNED_IN') both fire on load for the
    // same user — resolve once (unless forced via refresh()) to avoid hammering the DB.
    if (!force && userId && userId === this.lastResolvedUser) return;
    this.lastResolvedUser = userId;

    if (!userId) {
      this.currentUserId = null;
      this.myUserId.set(null);
      this.orgs.set([]);
      this.role.set(null);
      localStorage.removeItem(ROLE_CACHE_KEY);
      this.state.set('signed-out');
      return;
    }
    this.currentUserId = userId;
    // The signal twin of currentUserId: `myStaffId` is a computed and cannot read a plain
    // field, so this is what makes "which roster row is me" update when sign-in resolves.
    this.myUserId.set(userId);

    try {
      // Claim any invitation waiting for this address BEFORE reading membership (§27).
      // Order matters: an invited person's very first sign-in has no org_members row yet,
      // so without this they would land on "no access" and the invitation would only take
      // effect on some later visit — which is the dead end invitations exist to remove.
      // Cheap and idempotent: one statement that matches nothing for an existing member,
      // and resolveRole itself runs once per session.
      const { error: claimErr } = await bookingsDb.rpc('claim_org_invites');
      if (claimErr) console.warn('[BookingsAuth] claim_org_invites:', claimErr.message);

      // A LINK invitation (§40), stashed by the login page before sign-in. It has to
      // survive the Google round trip, which drops the query string, so it travels in
      // localStorage rather than the URL and is claimed here — in the same place and for
      // the same reason as the email-keyed claim above: before org_members is read, or
      // the person who just accepted still lands on "no access".
      await this.claimPendingInvite();

      // EVERY membership, whatever the role (§38). This used to filter
      // `.in('role', ['owner','admin'])`, which is why a worker-role member could not sign
      // in at all: they came back with zero orgs and landed on "Access denied", with no way
      // to reach the account page that is now theirs to fill in.
      //
      // Ordered by role so a person who is an admin of one organization and a worker in
      // another opens on the one where they have the most to do.
      const { data, error } = await bookingsDb
        .from('org_members')
        .select('org_id, role, organizations(name, slug)')
        .eq('user_id', userId)
        .order('role');

      if (error) {
        console.warn('[BookingsAuth] org_members error (keeping current state):', error.message);
        if (this.state() === 'loading') this.state.set('no-access');
        return;
      }

      const orgs = (data ?? []).map((r) => {
        const o = (Array.isArray(r.organizations) ? r.organizations[0] : r.organizations) as { name?: string; slug?: string } | null;
        return { id: r.org_id as string, role: r.role as string, name: o?.name ?? 'Organization', slug: o?.slug ?? '' };
      });
      this.orgs.set(orgs);

      // Platform super-admin? (non-blocking; gates the "Create organization" UI)
      bookingsDb.from('platform_admins').select('user_id').eq('user_id', userId).maybeSingle()
        .then(({ data }) => this.isPlatformAdmin.set(!!data));

      if (orgs.length === 0) {
        this.orgId.set(null);
        localStorage.removeItem(ROLE_CACHE_KEY);
        this.state.set('no-access');
        return;
      }

      // Keep the previously-active org if the user is still a member, else the first.
      const cachedOrg = this.readCache(userId)?.org;
      const active = orgs.find(o => o.id === cachedOrg)?.id ?? orgs[0].id;
      this.applyActiveOrg(active);
      this.state.set('member');
    } catch (err) {
      if (this.state() === 'loading') this.state.set('no-access');
    }
  }

  private readStoredUserId(): string | null {
    try {
      const raw = localStorage.getItem('sb-odmwjhysvvbhxytyefhv-auth-token');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.user?.id ?? parsed?.currentSession?.user?.id ?? null;
    } catch { return null; }
  }

  private readCache(userId: string): { uid: string; org: string | null; staff?: string | null; role?: OrgRole | null } | null {
    try {
      const raw = localStorage.getItem(ROLE_CACHE_KEY);
      if (!raw) return null;
      const c = JSON.parse(raw);
      // `staff` must be read back, not just written: without it the worker scope was
      // persisted on every switch and then silently dropped on the next page load.
      return c?.uid === userId
        ? { uid: c.uid, org: c.org ?? null, staff: c.staff ?? null, role: c.role ?? null }
        : null;
    } catch { return null; }
  }
}
