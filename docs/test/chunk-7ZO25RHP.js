import {
  Router
} from "./chunk-4VTL5EBL.js";
import {
  createClient
} from "./chunk-DKJSHDXK.js";
import {
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-RMIAQS63.js";
import {
  __async,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/config/supabase.config.ts
var SUPABASE_URL = "https://gaivtfmxcngjndadaelz.supabase.co";
var SUPABASE_KEY = "sb_publishable_CpVgzpC5epAz-gDY-Pmnbw_M8oh2cxC";
var supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    // Bypass the Web Locks API — prevents NavigatorLockAcquireTimeoutError in dev
    // and in browsers/tabs where the lock can't be acquired immediately.
    // This SPA is single-tab so the concurrency protection isn't needed.
    lock: (_n, _t, fn) => fn()
  }
});

// src/app/map/core/utils/referral.util.ts
var KEY = "vm_ref";
var MAX_AGE_MS = 7 * 24 * 60 * 60 * 1e3;
function rememberReferral(code) {
  const clean = code.trim().toUpperCase();
  if (!/^[A-Z0-9]{4,16}$/.test(clean))
    return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ code: clean, at: Date.now() }));
  } catch {
  }
}
function peekReferral() {
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
    if (!raw)
      return null;
    if (!raw.startsWith("{"))
      return raw;
    const { code, at } = JSON.parse(raw);
    return code && at && Date.now() - at < MAX_AGE_MS ? code : null;
  } catch {
    return null;
  }
}
function clearReferral() {
  try {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
  } catch {
  }
}

// src/app/map/core/services/auth.service.ts
var OPENED_BY_SIGN_IN = typeof window !== "undefined" && /access_token=/.test(window.location.hash);
var AuthService = class _AuthService {
  static {
    this.RETURN_PATH_KEY = "auth_return_path";
  }
  static {
    this.EMAIL_RETURN_KEY = "vm_email_return";
  }
  static {
    this.EMAIL_RETURN_MS = 60 * 60 * 1e3;
  }
  static {
    this.GOOGLE_RETURN_MS = 15 * 60 * 1e3;
  }
  get redirectUrl() {
    return `${window.location.origin}/malta`;
  }
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.router = inject(Router);
    this.user = signal(null);
    this.isLoggedIn = computed(() => !!this.user());
    this.userId = computed(() => this.user()?.id ?? null);
    this.showLoginModal = signal(false);
    this.loginReason = signal(null);
    this.userDisplayName = computed(() => this.user()?.user_metadata?.["full_name"] ?? this.user()?.email ?? "");
    this.userPhotoURL = computed(() => this.user()?.user_metadata?.["avatar_url"] ?? "");
    this.userEmail = computed(() => this.user()?.email ?? "");
    this.returnTripDone = false;
    this.ready = new Promise((resolve) => this.markReady = resolve);
    if (!isPlatformBrowser(this.platformId))
      this.markReady();
    if (isPlatformBrowser(this.platformId)) {
      supabase.auth.onAuthStateChange((event, session) => {
        this.user.set(session?.user ?? null);
        this.markReady();
        if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session?.user) {
          void this.processReferral(session.user.id);
          this.returnAfterSignIn();
        }
      });
    }
  }
  // Remembers the current page for the return trip, then leaves the site. signInWithOAuth answers a refusal with { error }
  // instead of throwing, so it is thrown here for the form to show.
  signInWithGoogle() {
    return __async(this, null, function* () {
      sessionStorage.setItem(_AuthService.RETURN_PATH_KEY, JSON.stringify({ path: window.location.pathname + window.location.search, at: Date.now() }));
      const { error } = yield supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: this.redirectUrl }
      });
      if (error)
        throw error;
    });
  }
  sendEmailSignInLink(email, captchaToken) {
    return __async(this, null, function* () {
      try {
        localStorage.setItem(_AuthService.EMAIL_RETURN_KEY, JSON.stringify({ path: window.location.pathname + window.location.search, at: Date.now() }));
      } catch {
      }
      const { error } = yield supabase.auth.signInWithOtp({
        email,
        options: __spreadValues({
          emailRedirectTo: this.redirectUrl
        }, captchaToken ? { captchaToken } : {})
      });
      if (error)
        throw error;
    });
  }
  /**
   * Where to go after signing in: the page the Google sign-in started on (this tab, within 15 minutes), or the one the
   * email link was asked for from (another tab, within the hour); null when neither is waiting. Both are read once.
   */
  consumeReturnPath() {
    const fresh = (raw, maxAge) => {
      try {
        const saved = raw ? JSON.parse(raw) : null;
        return saved?.path?.startsWith("/malta") && saved.at && Date.now() - saved.at < maxAge ? saved.path : null;
      } catch {
        return null;
      }
    };
    let google = null;
    let email = null;
    try {
      google = fresh(sessionStorage.getItem(_AuthService.RETURN_PATH_KEY), _AuthService.GOOGLE_RETURN_MS);
      sessionStorage.removeItem(_AuthService.RETURN_PATH_KEY);
      email = fresh(localStorage.getItem(_AuthService.EMAIL_RETURN_KEY), _AuthService.EMAIL_RETURN_MS);
      localStorage.removeItem(_AuthService.EMAIL_RETURN_KEY);
    } catch {
    }
    return google || email;
  }
  // Once per page load, and only in the tab the sign-in link opened (see OPENED_BY_SIGN_IN). Deferred a tick: Supabase
  // calls this listener while it holds its own auth state, and navigating there re-enters it.
  returnAfterSignIn() {
    if (!OPENED_BY_SIGN_IN || this.returnTripDone)
      return;
    this.returnTripDone = true;
    const path = this.consumeReturnPath();
    if (path && path !== window.location.pathname + window.location.search) {
      setTimeout(() => this.router.navigateByUrl(path, { replaceUrl: true }));
    }
  }
  currentSignedInUser() {
    return this.user();
  }
  signOut() {
    return __async(this, null, function* () {
      yield supabase.auth.signOut();
    });
  }
  openLoginModal(reason) {
    if (this.isLoggedIn())
      return;
    this.loginReason.set(reason ?? null);
    this.showLoginModal.set(true);
  }
  closeLoginModal() {
    this.showLoginModal.set(false);
  }
  /**
   * The code is resolved on the server: users' RLS only shows your own row, so the
   * old client-side lookup of the referrer always came back empty and no referral
   * ever paid. Only an account made in the last 7 days can be referred, once.
   */
  // The uid argument is unused: the RPC reads the caller from the JWT.
  // The code is cleared only once the server has answered (paid, duplicate or unknown are all final); a network or
  // server error keeps it for the next sign-in, so one bad connection on the first sign-in no longer loses the
  // 120 + 30 XP of an invite.
  processReferral(_uid) {
    return __async(this, null, function* () {
      const ref = peekReferral();
      if (!ref)
        return;
      const { data, error } = yield supabase.rpc("process_referral", { p_code: ref });
      if (!error && data?.error !== "unauthenticated")
        clearReferral();
    });
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  supabase,
  rememberReferral,
  AuthService
};
//# sourceMappingURL=chunk-7ZO25RHP.js.map
