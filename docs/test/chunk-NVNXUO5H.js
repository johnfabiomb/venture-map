import {
  bookingsDb
} from "./chunk-756Q34RN.js";
import {
  computed,
  signal,
  ɵɵdefineInjectable
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/booking/core/services/bookings-auth.service.ts
var ROLE_CACHE_KEY = "jm-bookings-admin";
var BookingsAuthService = class _BookingsAuthService {
  constructor() {
    this.state = signal("loading");
    this.orgId = signal(null);
    this.orgs = signal([]);
    this.role = signal(null);
    this.isAdmin = computed(() => this.role() === "owner" || this.role() === "admin");
    this.isPlatformAdmin = signal(false);
    this.features = signal({});
    this.staffId = signal(null);
    this.staff = signal([]);
    this.activeStaff = computed(() => this.staff().find((s) => s.id === this.staffId()) ?? null);
    this.myStaffId = computed(() => {
      const uid = this.myUserId();
      if (!uid)
        return null;
      return this.staff().find((s) => s.user_id === uid)?.id ?? null;
    });
    this.myUserId = signal(null);
    this.staffLoaded = signal(false);
    this.isOrgScope = computed(() => this.staffId() === null);
    this._initPromise = null;
    this.currentUserId = null;
    this.lastResolvedUser = null;
  }
  initialize() {
    if (this._initPromise)
      return this._initPromise;
    const storedUserId = this.readStoredUserId();
    const cached = storedUserId ? this.readCache(storedUserId) : null;
    if (cached) {
      this.orgId.set(cached.org ?? null);
      this.staffId.set(cached.staff ?? null);
      this.role.set(cached.role ?? null);
      this.state.set("member");
    }
    this._initPromise = new Promise((resolve) => {
      let settled = false;
      const settle = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };
      const timeout = setTimeout(() => {
        if (this.state() === "loading")
          this.state.set("signed-out");
        settle();
      }, 8e3);
      bookingsDb.auth.getSession().then((_0) => __async(this, [_0], function* ({ data: { session } }) {
        clearTimeout(timeout);
        yield this.resolveRole(session?.user?.id ?? null);
        settle();
      })).catch(() => {
        clearTimeout(timeout);
        if (this.state() === "loading")
          this.state.set("signed-out");
        settle();
      });
      bookingsDb.auth.onAuthStateChange((event, session) => {
        if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
          setTimeout(() => {
            void this.resolveRole(session?.user?.id ?? null);
          }, 0);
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
  signInWithGoogle(returnPath = "/bookings") {
    return __async(this, null, function* () {
      yield bookingsDb.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}${returnPath}` }
      });
    });
  }
  signIn(email, returnPath = "/bookings") {
    return __async(this, null, function* () {
      yield bookingsDb.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}${returnPath}` }
      });
    });
  }
  signOut() {
    return __async(this, null, function* () {
      yield bookingsDb.auth.signOut();
      localStorage.removeItem(ROLE_CACHE_KEY);
      this.lastResolvedUser = null;
      this.role.set(null);
      this.state.set("signed-out");
    });
  }
  // ── Helpers ───────────────────────────────────────────────────────────────────
  /** Re-resolve the user's orgs/role (e.g. after creating an org or adding a member). */
  refresh() {
    return __async(this, null, function* () {
      if (this.currentUserId)
        yield this.resolveRole(this.currentUserId, true);
    });
  }
  /** Switch the active org (used by the sidebar switcher). Must be one of `orgs()`. */
  setActiveOrg(orgId) {
    if (!this.orgs().some((o) => o.id === orgId))
      return;
    this.applyActiveOrg(orgId);
  }
  /** Switch the worker scope. `null` = the whole organization. */
  setActiveStaff(staffId) {
    if (staffId !== null && !this.staff().some((s) => s.id === staffId))
      return;
    this.staffId.set(staffId);
    this.persistCache();
  }
  static {
    this.INVITE_KEY = "jm.bookings.invite";
  }
  /** Remember a link invitation before sign-in. Called by the login page. */
  stashInvite(token) {
    try {
      localStorage.setItem(_BookingsAuthService.INVITE_KEY, token);
    } catch {
    }
  }
  pendingInvite() {
    try {
      return localStorage.getItem(_BookingsAuthService.INVITE_KEY);
    } catch {
      return null;
    }
  }
  clearInvite() {
    try {
      localStorage.removeItem(_BookingsAuthService.INVITE_KEY);
    } catch {
    }
  }
  /**
   * Claim a stashed link invitation, once.
   *
   * The token is cleared whatever the answer, success or refusal. A single-use invitation
   * that stayed in storage after being spent would retry on every sign-in forever, and a
   * genuinely invalid one would do the same — neither can be fixed by trying again, and a
   * stale token sitting in a browser is a credential nobody is tracking.
   */
  claimPendingInvite() {
    return __async(this, null, function* () {
      const token = this.pendingInvite();
      if (!token)
        return;
      this.clearInvite();
      const { data, error } = yield bookingsDb.rpc("claim_invite_token", { p_token: token });
      if (error) {
        console.warn("[BookingsAuth] claim_invite_token:", error.message);
        return;
      }
      const res = data;
      if (!res?.ok)
        console.warn("[BookingsAuth] invitation not claimed:", res?.error);
    });
  }
  loadStaff() {
    return __async(this, null, function* () {
      const org = this.orgId();
      if (!org) {
        this.staff.set([]);
        this.staffLoaded.set(false);
        return;
      }
      const { data } = yield bookingsDb.from("staff").select("id, name, user_id").eq("org_id", org).is("deleted_at", null).eq("is_bookable", true).order("name");
      const rows = data ?? [];
      this.staff.set(rows);
      this.staffLoaded.set(true);
      if (this.staffId() && !rows.some((r) => r.id === this.staffId())) {
        this.staffId.set(null);
        this.persistCache();
      }
    });
  }
  persistCache() {
    if (!this.currentUserId)
      return;
    try {
      localStorage.setItem(ROLE_CACHE_KEY, JSON.stringify({
        uid: this.currentUserId,
        org: this.orgId(),
        staff: this.staffId(),
        role: this.role()
      }));
    } catch {
    }
  }
  applyActiveOrg(orgId) {
    const orgChanged = this.orgId() !== orgId;
    this.orgId.set(orgId);
    this.role.set(this.orgs().find((o) => o.id === orgId)?.role ?? null);
    if (orgChanged) {
      this.staffId.set(null);
      this.staff.set([]);
      this.staffLoaded.set(false);
    }
    this.persistCache();
    void this.loadStaff();
    if (orgChanged)
      this.features.set({});
    bookingsDb.from("organizations").select("features").eq("id", orgId).maybeSingle().then(({ data: o }) => this.features.set(o?.features ?? {}));
  }
  resolveRole(userId, force = false) {
    return __async(this, null, function* () {
      if (!force && userId && userId === this.lastResolvedUser)
        return;
      this.lastResolvedUser = userId;
      if (!userId) {
        this.currentUserId = null;
        this.myUserId.set(null);
        this.orgs.set([]);
        this.role.set(null);
        localStorage.removeItem(ROLE_CACHE_KEY);
        this.state.set("signed-out");
        return;
      }
      this.currentUserId = userId;
      this.myUserId.set(userId);
      try {
        const { error: claimErr } = yield bookingsDb.rpc("claim_org_invites");
        if (claimErr)
          console.warn("[BookingsAuth] claim_org_invites:", claimErr.message);
        yield this.claimPendingInvite();
        const { data, error } = yield bookingsDb.from("org_members").select("org_id, role, organizations(name, slug)").eq("user_id", userId).order("role");
        if (error) {
          console.warn("[BookingsAuth] org_members error (keeping current state):", error.message);
          if (this.state() === "loading")
            this.state.set("no-access");
          return;
        }
        const orgs = (data ?? []).map((r) => {
          const o = Array.isArray(r.organizations) ? r.organizations[0] : r.organizations;
          return { id: r.org_id, role: r.role, name: o?.name ?? "Organization", slug: o?.slug ?? "" };
        });
        this.orgs.set(orgs);
        bookingsDb.from("platform_admins").select("user_id").eq("user_id", userId).maybeSingle().then(({ data: data2 }) => this.isPlatformAdmin.set(!!data2));
        if (orgs.length === 0) {
          this.orgId.set(null);
          localStorage.removeItem(ROLE_CACHE_KEY);
          this.state.set("no-access");
          return;
        }
        const cachedOrg = this.readCache(userId)?.org;
        const active = orgs.find((o) => o.id === cachedOrg)?.id ?? orgs[0].id;
        this.applyActiveOrg(active);
        this.state.set("member");
      } catch (err) {
        if (this.state() === "loading")
          this.state.set("no-access");
      }
    });
  }
  readStoredUserId() {
    try {
      const raw = localStorage.getItem("sb-odmwjhysvvbhxytyefhv-auth-token");
      if (!raw)
        return null;
      const parsed = JSON.parse(raw);
      return parsed?.user?.id ?? parsed?.currentSession?.user?.id ?? null;
    } catch {
      return null;
    }
  }
  readCache(userId) {
    try {
      const raw = localStorage.getItem(ROLE_CACHE_KEY);
      if (!raw)
        return null;
      const c = JSON.parse(raw);
      return c?.uid === userId ? { uid: c.uid, org: c.org ?? null, staff: c.staff ?? null, role: c.role ?? null } : null;
    } catch {
      return null;
    }
  }
  static {
    this.\u0275fac = function BookingsAuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookingsAuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BookingsAuthService, factory: _BookingsAuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  BookingsAuthService
};
//# sourceMappingURL=chunk-NVNXUO5H.js.map
