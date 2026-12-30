import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { User } from '@supabase/supabase-js';
import { supabase } from '@map/core/config/supabase.config';
import { takeReferral } from '@map/core/utils/referral.util';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly user             = signal<User | null>(null);
  readonly isLoggedIn       = computed(() => !!this.user());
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

  private markReady!: () => void;
  /**
   * Settles once the stored session has been read (Supabase's first auth event). Before
   * that, `user()` is null for everyone, so anything deciding on it (a route guard on a
   * cold open) must wait for this rather than read a signed-in person as a guest.
   */
  readonly ready = new Promise<void>(resolve => (this.markReady = resolve));

  private get redirectUrl(): string {
    return `${window.location.origin}/malta`;
  }

  constructor() {
    if (!isPlatformBrowser(this.platformId)) this.markReady();
    if (isPlatformBrowser(this.platformId)) {
      supabase.auth.onAuthStateChange((event, session) => {
        this.user.set(session?.user ?? null);
        this.markReady();
        if (event === 'SIGNED_IN' && session?.user) {
          void this.processReferral(session.user.id);
        }
      });
    }
  }

  async signInWithGoogle(): Promise<void> {
    sessionStorage.setItem(AuthService.RETURN_PATH_KEY, window.location.pathname + window.location.search);
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: this.redirectUrl },
    });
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
   * Where to go after signing in: the page the Google sign-in started on (this tab), or the one
   * the email link was asked for from (another tab, within the hour); the map otherwise.
   */
  consumeReturnPath(): string {
    const path = sessionStorage.getItem(AuthService.RETURN_PATH_KEY);
    sessionStorage.removeItem(AuthService.RETURN_PATH_KEY);
    let emailPath: string | null = null;
    try {
      const raw = localStorage.getItem(AuthService.EMAIL_RETURN_KEY);
      localStorage.removeItem(AuthService.EMAIL_RETURN_KEY);
      const saved = raw ? JSON.parse(raw) as { path?: string; at?: number } : null;
      if (saved?.path?.startsWith('/malta') && saved.at && Date.now() - saved.at < AuthService.EMAIL_RETURN_MS) emailPath = saved.path;
    } catch { /* unreadable: the map */ }
    return path || emailPath || '/malta';
  }

  /** True when the URL contains Supabase auth tokens (magic link or OAuth redirect). */
  isEmailSignInLink(href: string): boolean {
    return href.includes('access_token=') || new URL(href).searchParams.has('code');
  }

  async completeEmailSignIn(_href: string): Promise<boolean> {
    // Supabase processes the URL hash/code automatically on createClient() init.
    const { data } = await supabase.auth.getSession();
    return !!data.session;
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
  private async processReferral(_uid: string): Promise<void> {
    const ref = takeReferral();
    if (!ref) return;
    await supabase.rpc('process_referral', { p_code: ref });
  }
}
