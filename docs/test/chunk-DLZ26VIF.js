import {
  createClient
} from "./chunk-IKFBBJ5V.js";
import {
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-QTIQZLCA.js";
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
function takeReferral() {
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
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

// src/app/map/core/services/auth.service.ts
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
  get redirectUrl() {
    return `${window.location.origin}/malta`;
  }
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.user = signal(null);
    this.isLoggedIn = computed(() => !!this.user());
    this.showLoginModal = signal(false);
    this.loginReason = signal(null);
    this.userDisplayName = computed(() => this.user()?.user_metadata?.["full_name"] ?? this.user()?.email ?? "");
    this.userPhotoURL = computed(() => this.user()?.user_metadata?.["avatar_url"] ?? "");
    this.userEmail = computed(() => this.user()?.email ?? "");
    this.ready = new Promise((resolve) => this.markReady = resolve);
    if (!isPlatformBrowser(this.platformId))
      this.markReady();
    if (isPlatformBrowser(this.platformId)) {
      supabase.auth.onAuthStateChange((event, session) => {
        this.user.set(session?.user ?? null);
        this.markReady();
        if (event === "SIGNED_IN" && session?.user) {
          void this.processReferral(session.user.id);
        }
      });
    }
  }
  signInWithGoogle() {
    return __async(this, null, function* () {
      sessionStorage.setItem(_AuthService.RETURN_PATH_KEY, window.location.pathname + window.location.search);
      yield supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: this.redirectUrl }
      });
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
   * Where to go after signing in: the page the Google sign-in started on (this tab), or the one
   * the email link was asked for from (another tab, within the hour); the map otherwise.
   */
  consumeReturnPath() {
    const path = sessionStorage.getItem(_AuthService.RETURN_PATH_KEY);
    sessionStorage.removeItem(_AuthService.RETURN_PATH_KEY);
    let emailPath = null;
    try {
      const raw = localStorage.getItem(_AuthService.EMAIL_RETURN_KEY);
      localStorage.removeItem(_AuthService.EMAIL_RETURN_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      if (saved?.path?.startsWith("/malta") && saved.at && Date.now() - saved.at < _AuthService.EMAIL_RETURN_MS)
        emailPath = saved.path;
    } catch {
    }
    return path || emailPath || "/malta";
  }
  /** True when the URL contains Supabase auth tokens (magic link or OAuth redirect). */
  isEmailSignInLink(href) {
    return href.includes("access_token=") || new URL(href).searchParams.has("code");
  }
  completeEmailSignIn(_href) {
    return __async(this, null, function* () {
      const { data } = yield supabase.auth.getSession();
      return !!data.session;
    });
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
  processReferral(_uid) {
    return __async(this, null, function* () {
      const ref = takeReferral();
      if (!ref)
        return;
      yield supabase.rpc("process_referral", { p_code: ref });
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
//# sourceMappingURL=chunk-DLZ26VIF.js.map
