// Soft sign-in invitation. Rendered once by map-root.component. Reads AuthService (isLoggedIn,
// showLoginModal) and the router (NavigationEnd). localStorage keys: vm_welcome_shown (set when it
// is shown, so once per device), vm_first_visit (timestamp of the first visit), vm_places_seen
// (JSON list of the last 10 place slugs opened). The sign-in itself is SignInFormComponent.
import { Component, DestroyRef, HostListener, OnInit, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { AuthService } from '@map/core/services/auth.service';
import { SignInFormComponent, FormState } from '@map/ui/sign-in-form/sign-in-form.component';
import { InAppBrowserService } from '@map/core/services/in-app-browser.service';
import { BenefitsListComponent } from '@map/ui/benefits-list/benefits-list.component';
import { readLocal, writeLocal } from '@map/core/utils/local-store.util';

@Component({
  selector: 'app-welcome-popup',
  standalone: true,
  imports: [CommonModule, SignInFormComponent, BenefitsListComponent],
  template: `
    <div *ngIf="visible()" class="wp-backdrop" (click)="dismiss()">
      <div class="wp-card" role="dialog" aria-modal="true" aria-labelledby="wp-title" (click)="$event.stopPropagation()">

        <!-- Welcome content: shown on default and IAB email-input states -->
        <ng-container *ngIf="formState() === 'default' || formState() === 'email-input'">
          <div class="wp-header">
            <img class="wp-photo" src="/assets/images/john-profile.webp" alt="John Montaño" width="52" height="52" style="flex-shrink:0">
          </div>
          <p class="wp-hey">Hey, I'm John</p>
          <h2 class="wp-title" id="wp-title">Enjoying the Malta Map?</h2>
          <p class="wp-sub">Sign in to post your photos, rate the places you've been and climb the rankings. It's free.</p>
          <app-benefits-list></app-benefits-list>
        </ng-container>

        <app-sign-in-form (stateChange)="formState.set($event)"></app-sign-in-form>

        <button *ngIf="formState() === 'default' || formState() === 'email-input'" class="wp-ghost" (click)="dismiss()">
          Maybe later
        </button>

      </div>
    </div>
  `,
  styles: [`
    .wp-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1200;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 20px;
      overflow-y: auto;
      animation: wpFadeIn 0.3s ease;
    }

    .wp-card {
      background: var(--color-bg);
      border-radius: 22px;
      padding: 36px 24px 26px;
      width: 100%;
      max-width: 340px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 4px 16px rgba(0, 0, 0, 0.1);
      animation: wpSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .wp-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 18px;
    }


    .wp-photo {
      width: 52px;
      height: 52px;
      border-radius: var(--radius-lg);
      object-fit: cover;
      object-position: center top;
      border: 2px solid var(--color-primary);
      box-shadow: 0 0 0 3px rgba(244, 169, 34, 0.15);
    }

    .wp-hey {
      margin: 0 0 4px;
      font-size: 13px;
      font-weight: 600;
      color: var(--color-primary);
      letter-spacing: 0.01em;
    }

    .wp-title {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 800;
      color: var(--color-text-base);
      letter-spacing: -0.4px;
      line-height: 1.2;
    }

    .wp-sub {
      margin: 0 0 20px;
      font-size: 12.5px;
      color: var(--color-text-muted);
      line-height: 1.5;
    }

    .wp-ghost {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      color: var(--color-text-muted);
      padding: 6px 0;
      transition: color var(--transition);
      &:hover { color: var(--color-text-secondary); }
    }

    @keyframes wpFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    @keyframes wpSlideUp {
      from { opacity: 0; transform: translateY(24px) scale(0.96); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

  `],
})
export class WelcomePopupComponent implements OnInit {
  private readonly auth        = inject(AuthService);
  private readonly iab         = inject(InAppBrowserService);
  private readonly platformId  = inject(PLATFORM_ID);

  readonly visible   = signal(false);
  readonly formState = signal<FormState>('default');
  private readonly STORAGE_KEY = 'vm_welcome_shown';
  private readonly SEEN_KEY    = 'vm_places_seen';
  private readonly FIRST_KEY   = 'vm_first_visit';

  /**
   * The pop-up asks for an account only once someone has shown they like the map:
   * a third place opened, or coming back more than 12 hours after the first visit.
   * Shown on the first page, it was a wall in front of what people came for.
   */
  private static readonly PLACES_BEFORE_ASKING = 3;
  private static readonly RETURN_AFTER_MS = 12 * 60 * 60 * 1000;

  // Pages people arrive at to READ (the 30 Places list is what the Instagram "30"
  // DM links to), and pages about the account itself: never interrupted.
  private static readonly QUIET_PATHS = ['/malta/30-places-2027', '/malta/30-places-2026', '/malta/me', '/privacy', '/cookies', '/about', '/contact', '/pay'];

  private readonly router     = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Initialize correct IAB state before first render so header/benefits stay visible
    if (isPlatformBrowser(this.platformId) && this.iab.isInAppBrowser()) {
      this.formState.set(this.iab.isAndroid() ? 'android-redirect' : 'email-input');
    }
    // Auto-dismiss when sign-in completes
    effect(() => {
      if (this.auth.isLoggedIn() && this.visible()) {
        this.visible.set(false);
      }
    });
  }

  // Ask rules: never when signed in, never again once shown (vm_welcome_shown), never on QUIET_PATHS; shown 2.5 s after the 3rd distinct place page, or on the second page of a visit made more than 12 h after the first.
  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const now = Date.now();
    const first = Number(readLocal(this.FIRST_KEY) ?? 0);
    if (!first) writeLocal(this.FIRST_KEY, String(now));
    const returning = !!first && now - first > WelcomePopupComponent.RETURN_AFTER_MS;
    let pagesThisVisit = 0;
    const onPage = (url: string) => {
      const path = url.split(/[?#]/)[0].replace(/\/$/, '');
      pagesThisVisit++;
      const placesSeen = this.notePlace(path);
      if (this.auth.isLoggedIn() || readLocal(this.STORAGE_KEY)) return;
      if (WelcomePopupComponent.QUIET_PATHS.some(q => path.startsWith(q))) return;
      const engaged = placesSeen >= WelcomePopupComponent.PLACES_BEFORE_ASKING;
      // A returning visitor is asked on their second page, never the one they landed on.
      if (engaged || (returning && pagesThisVisit >= 2)) this.showAfterDelay();
    };

    // The landing navigation has usually ended before this runs: count it from the URL.
    if (!this.router.getCurrentNavigation()) onPage(this.router.url);
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(onPage);
  }

  /** Remembers which places were opened (a few, on this device) and returns how many. */
  private notePlace(path: string): number {
    let seen: string[] = [];
    try { seen = JSON.parse(readLocal(this.SEEN_KEY) ?? '[]'); } catch { /* corrupt: start again */ }
    const slug = path.match(/^\/malta\/locations\/([^/]+)$/)?.[1];
    if (slug && !seen.includes(slug)) {
      seen = [...seen, slug].slice(-10);
      writeLocal(this.SEEN_KEY, JSON.stringify(seen));
    }
    return seen.length;
  }

  // The 2.5 s timer is not cleared when the component is destroyed (it lives in map-root, so it is only destroyed with the app).
  private showAfterDelay(): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.auth.isLoggedIn() || this.auth.showLoginModal() || readLocal(this.STORAGE_KEY)) return;
      this.visible.set(true);
      writeLocal(this.STORAGE_KEY, '1');
    }, 2500);
  }

  @HostListener('document:keydown.escape')
  dismiss(): void {
    this.visible.set(false);
  }
}
