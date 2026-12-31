// Sign-in state of the map app. The `user` signal has one writer: Supabase's onAuthStateChange (first event settles `ready`).
// Sign-in is Google OAuth or an email magic link; both return to /malta, and the tab the link opened is sent back to the page
// the visitor left (returnAfterSignIn). Storage keys: sessionStorage auth_return_path (Google, same tab, 15 minutes),
// localStorage vm_email_return (email link, opens in a new tab, valid one hour). On sign-in it also sends a stored invite
// code to the RPC process_referral. Who uses it: almost every page and service of the map app, and admin.guard.ts.
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '@supabase/supabase-js';
import { supabase } from '@map/core/config/supabase.config';
import { peekReferral, clearReferral } from '@map/core/utils/referral.util';

/**
 * Read once, as this module loads: supabase-js takes the tokens out of the address bar after its own parse (a network
 * round trip later), so a check made by a page that starts afterwards can miss them. Only the tab a sign-in link opened
 * makes the return trip; the other tabs hear the same SIGNED_IN and must stay where they are.
 */
const OPENED_BY_SIGN_IN = typeof window !== 'undefined' && /access_token=/.test(window.location.hash);

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router     = inject(Router);

  readonly user             = signal<User | null>(null);
  readonly isLoggedIn       = computed(() => !!this.user());
  /** The signed-in id. Effects read this, not user(): Supabase replaces the user object on every auth event (token refresh,
   *  tab focus), and an effect on user() re-runs each time, wiping what the visitor was doing. */
  readonly userId           = computed(() => this.user()?.id ?? null);
  readonly showLoginModal   = signal(false);
  /** Why sign-in was asked for ("Sign in to post your photo"); null = the general pitch. */
  readonly loginReason      = signal<string | null>(null);

  // Computed helpers — Supabase stores display info in user_metadata
  readonly userDisplayName  = computed(() =>
    this.user()?.user_metadata?.['full_name'] ?? this.user()?.email ?? ''
  );
  readonly userPhotoURL     = computed(() =>
    this.user()?.user_metadata?.['avatar_url'] ?? ''
  );
  readonly userEmail        = computed(() => this.user()?.email ?? '');

  private static readonly RETURN_PATH_KEY = 'auth_return_path';
  /** The email link opens a new tab, which has no sessionStorage: its return path waits here, for an hour. */
  private static readonly EMAIL_RETURN_KEY = 'vm_email_return';
  private static readonly EMAIL_RETURN_MS = 60 * 60 * 1000;
  /** A Google sign-in given up at Google leaves its path behind; past this it is not followed. */
  private static readonly GOOGLE_RETURN_MS = 15 * 60 * 1000;
  private returnTripDone = false;

  private markReady!: () => void;
  /**
   * Settles once the stored session has been read (Supabase's first auth event). Before
   * that, `user()` is null for everyone, so anything deciding on it (a route guard on a
   * cold open) must wait for this rather than read a signed-in person as a guest.
   */
  // Never rejects and has no timeout: it settles only when Supabase fires its first auth event (or at once on the server).
  readonly ready = new Promise<void>(resolve => (this.markReady = resolve));

  private get redirectUrl(): string {
    return `${window.location.origin}/malta`;
  }

  constructor() {
    if (!isPlatformBrowser(this.platformId)) this.markReady();
    if (isPlatformBrowser(this.platformId)) {
      // Fires for every auth event (initial session, sign-in, token refresh, sign-out): each one replaces the user() object.
      supabase.auth.onAuthStateChange((event, session) => {
        this.user.set(session?.user ?? null);
        this.markReady();
        // INITIAL_SESSION too: when the link's tokens were parsed before this subscription existed, the session arrives as
        // INITIAL_SESSION and no SIGNED_IN follows. Both steps are no-ops when nothing is waiting (no code, no return path).
        if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session?.user) {
          void this.processReferral(session.user.id);
          this.returnAfterSignIn();
        }
      });
    }
  }

  // Remembers the current page for the return trip, then leaves the site. signInWithOAuth answers a refusal with { error }
  // instead of throwing, so it is thrown here for the form to show.
  async signInWithGoogle(): Promise<void> {
    sessionStorage.setItem(AuthService.RETURN_PATH_KEY,
      JSON.stringify({ path: window.location.pathname + window.location.search, at: Date.now() }));
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: this.redirectUrl },
    });
    if (error) throw error;
  }

  async sendEmailSignInLink(email: string, captchaToken?: string): Promise<void> {
    try {
      localStorage.setItem(AuthService.EMAIL_RETURN_KEY,
        JSON.stringify({ path: window.location.pathname + window.location.search, at: Date.now() }));
    } catch { /* private mode: the link lands on the map, as before */ }
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: this.redirectUrl,
        // Bot protection: when Turnstile is configured, Supabase (Auth → Attack
        // Protection) requires this token before it will send the magic-link email.
        ...(captchaToken ? { captchaToken } : {}),
      },
    });
    if (error) throw error;
  }

  /**
   * Where to go after signing in: the page the Google sign-in started on (this tab, within 15 minutes), or the one the
   * email link was asked for from (another tab, within the hour); null when neither is waiting. Both are read once.
   */
  private consumeReturnPath(): string | null {
    const fresh = (raw: string | null, maxAge: number): string | null => {
      try {
        const saved = raw ? JSON.parse(raw) as { path?: string; at?: number } : null;
        return saved?.path?.startsWith('/malta') && saved.at && Date.now() - saved.at < maxAge ? saved.path : null;
      } catch { return null; }
    };
    let google: string | null = null;
    let email: string | null = null;
    try {
      google = fresh(sessionStorage.getItem(AuthService.RETURN_PATH_KEY), AuthService.GOOGLE_RETURN_MS);
      sessionStorage.removeItem(AuthService.RETURN_PATH_KEY);
      email = fresh(localStorage.getItem(AuthService.EMAIL_RETURN_KEY), AuthService.EMAIL_RETURN_MS);
      localStorage.removeItem(AuthService.EMAIL_RETURN_KEY);
    } catch { /* storage blocked: stay on the map */ }
    return google || email;
  }

  // Once per page load, and only in the tab the sign-in link opened (see OPENED_BY_SIGN_IN). Deferred a tick: Supabase
  // calls this listener while it holds its own auth state, and navigating there re-enters it.
  private returnAfterSignIn(): void {
    if (!OPENED_BY_SIGN_IN || this.returnTripDone) return;
    this.returnTripDone = true;
    const path = this.consumeReturnPath();
    if (path && path !== window.location.pathname + window.location.search) {
      setTimeout(() => this.router.navigateByUrl(path, { replaceUrl: true }));
    }
  }

  currentSignedInUser(): User | null {
    return this.user();
  }

  async signOut(): Promise<void> {
    await supabase.auth.signOut();
  }

  openLoginModal(reason?: string): void {
    if (this.isLoggedIn()) return;
    this.loginReason.set(reason ?? null);
    this.showLoginModal.set(true);
  }

  closeLoginModal(): void {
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
  private async processReferral(_uid: string): Promise<void> {
    const ref = peekReferral();
    if (!ref) return;
    const { data, error } = await supabase.rpc('process_referral', { p_code: ref });
    // 'unauthenticated' means the session had not reached the request yet: not an answer about the code.
    if (!error && (data as { error?: string } | null)?.error !== 'unauthenticated') clearReferral();
  }
}
