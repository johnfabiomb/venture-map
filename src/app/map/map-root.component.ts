// Wrapper of every map-app page: the router outlet plus everything that floats above pages (sign-in modal, welcome
// popup, XP toast, profile card, levels and edit-profile dialogs, install prompt). On first load it also rescues old
// links (?locationId, #/ hash routes, ?redirect) and stores an invite code (?ref=); the sign-in return trip is AuthService's.
// Reads: AuthService, UserDataService and the three small modal services; locations.json for legacy place links.
import { Component, DestroyRef, OnInit, PLATFORM_ID, effect, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { PwaPromptComponent } from '@map/layout/pwa-prompt/pwa-prompt.component';
import { AuthModalComponent } from '@map/layout/auth-modal/auth-modal.component';
import { WelcomePopupComponent } from '@map/layout/welcome-popup/welcome-popup.component';
import { AppModalComponent } from '@map/ui/modal/app-modal.component';
import { UserProfileCardComponent } from '@map/layout/user-profile-card/user-profile-card.component';
import { LevelsModalComponent } from '@map/layout/levels-modal/levels-modal.component';
import { EditProfileModalComponent } from '@map/ui/edit-profile-modal/edit-profile-modal.component';
import { XpToastComponent } from '@map/layout/xp-toast/xp-toast.component';
import { Location } from '@map/core/models';
import { locations } from '@assets/locations.json';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { ProfileModalService } from '@map/core/services/profile-modal.service';
import { LevelsModalService } from '@map/core/services/levels-modal.service';
import { EditProfileModalService } from '@map/core/services/edit-profile-modal.service';
import { rememberReferral } from '@map/core/utils/referral.util';
import { TOP_PLACES_PATH } from '@map/pages/top-places/top-places.year';

@Component({
  selector: 'app-map-root',
  standalone: true,
  imports: [
    RouterOutlet, CommonModule,
    PwaPromptComponent, AuthModalComponent, WelcomePopupComponent,
    AppModalComponent, UserProfileCardComponent, LevelsModalComponent,
    EditProfileModalComponent, XpToastComponent,
  ],
  template: `
    <router-outlet></router-outlet>

    <app-pwa-prompt></app-pwa-prompt>
    <app-auth-modal *ngIf="authService.showLoginModal()"></app-auth-modal>
    <app-welcome-popup></app-welcome-popup>

    <app-xp-toast />

    @if (profileModal.current(); as profile) {
      <app-modal maxWidth="280px" label="Explorer profile" (closeRequested)="profileModal.hide()">
        <app-user-profile-card
          [photoURL]="profile.photoURL"
          [displayName]="profile.displayName"
          [levelId]="profile.levelId"
          [levelLabel]="profile.levelLabel"
          [isAdmin]="profile.isAdmin"
          [roleLabel]="profile.roleLabel"
          [activeLabel]="profile.activeLabel"
          [levelClickable]="authService.isLoggedIn()"
          (levelClicked)="levelsModal.open()">
        </app-user-profile-card>
      </app-modal>
    }

    <app-levels-modal *ngIf="levelsModal.isOpen()" (closeRequested)="levelsModal.close()"></app-levels-modal>

    <app-edit-profile-modal
      *ngIf="editProfileModal.isOpen()"
      [isFirstLogin]="editProfileModal.mode() === 'first-login'"
      (saved)="editProfileModal.close()"
      (dismissed)="editProfileModal.close()">
    </app-edit-profile-modal>
  `,
})
export class MapRootComponent implements OnInit {
  private readonly platformId   = inject(PLATFORM_ID);
  private readonly router       = inject(Router);
  private readonly destroyRef   = inject(DestroyRef);
  readonly authService          = inject(AuthService);
  readonly profileModal         = inject(ProfileModalService);
  readonly levelsModal          = inject(LevelsModalService);
  readonly editProfileModal     = inject(EditProfileModalService);
  readonly userData             = inject(UserDataService);

  // A signed-in person without a display name gets the "first login" profile dialog at once.
  constructor() {
    effect(() => {
      if (this.userData.needsDisplayName()) {
        this.editProfileModal.open('first-login');
      }
    });
  }

  // Old hash-route paths (#/list ...) mapped to today's URLs; anything else keeps its old path.
  private readonly HASH_RENAMES: Record<string, string> = {
    '/list':  '/malta/list',
    '/trend': TOP_PLACES_PATH,  // the old "trend" list link opens the current 30 Places
    '/plan':  '/malta/plan',
  };

  // Browser only. The invite code is kept first, so a legacy place link (which ends the chain) can carry one too.
  // The sign-in return trip is AuthService's (returnAfterSignIn): it hears the sign-in itself instead of racing the URL.
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.captureReferralCode();
      // Resolve a legacy location link FIRST (it reads the param from the query OR the old
      // hash route), so it isn't lost when handleLegacyHashUrls async-rewrites the URL.
      if (this.handleLegacyLocationParams()) return;
      this.handleLegacyHashUrls();
      this.handleRedirectParam();
    }
  }

  // Old shared links use ?locationId=X or ?title=X (e.g. on the root "/"). We handle
  // them HERE — at app boot, reading the raw window.location.search — instead of waiting
  // for MapExploreComponent, because in-app browsers (Instagram/Facebook) drop the query
  // string on the internal "/" → "/malta" router redirect, so by the time MapExplore
  // runs the param is already gone. Reading the raw URL once at startup is immune to that.
  private handleLegacyLocationParams(): boolean {
    // The param may be in the real query (?title=…) or inside an old hash route
    // (#/malta?title=…) — read whichever is present.
    const hash = window.location.hash;
    const hashQuery = hash.includes('?') ? hash.slice(hash.indexOf('?')) : '';
    const params = new URLSearchParams(window.location.search || hashQuery);
    const locId = params.get('locationId');
    const rawTitle = params.get('title');
    if (!locId && !rawTitle) return false;

    const all = locations as Location[];
    let loc: Location | undefined;
    if (locId) {
      loc = all.find(l => l.id === parseInt(locId, 10));
    }
    if (!loc && rawTitle) {
      // Match by a slug-style normalisation. Titles in old links can be DOUBLE-encoded
      // (Instagram/Facebook re-encode the %), and contain Maltese letters (ħ, ġ, ż, ċ),
      // e.g. "Wied-il-Miela%25C4%25A7%2520Window" → "Wied il-Mielaħ Window" → "wied-il-mielah-window".
      const target = this.slugNorm(this.fullyDecode(rawTitle));
      loc = all.find(l => l.slug === target || this.slugNorm(l.title) === target);
    }
    if (!loc) return false;

    const backTo = params.get('backTo');
    this.router.navigate(['/malta/locations', loc.slug], {
      replaceUrl: true,
      queryParams: backTo ? { backTo } : {},
    });
    return true;
  }

  /** Decode a value that may have been percent-encoded more than once (in-app browsers). */
  private fullyDecode(s: string): string {
    let v = s;
    for (let i = 0; i < 3; i++) {
      try { const d = decodeURIComponent(v); if (d === v) break; v = d; } catch { break; }
    }
    return v;
  }

  /** Slug-style key: transliterate Maltese letters, lowercase, hyphenate — matches `slug`. */
  private slugNorm(s: string): string {
    return s
      .replace(/ħ/gi, 'h').replace(/ġ/gi, 'g').replace(/ż/gi, 'z').replace(/ċ/gi, 'c')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  // Keeps ?ref=CODE for the later sign-in (referral.util), then removes it from the address bar.
  private captureReferralCode(): void {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (!ref) return;
    rememberReferral(ref);
    params.delete('ref');
    const newSearch = params.toString();
    const newUrl = window.location.pathname + (newSearch ? '?' + newSearch : '') + window.location.hash;
    window.history.replaceState({}, '', newUrl);
  }

  private handleLegacyHashUrls(): void {
    const hash = window.location.hash;
    if (!hash.startsWith('#/')) return;
    const hashContent = hash.slice(1);
    const qIdx = hashContent.indexOf('?');
    const oldPath = qIdx === -1 ? hashContent : hashContent.slice(0, qIdx);
    const query   = qIdx === -1 ? '' : hashContent.slice(qIdx);
    const newUrl  = (this.HASH_RENAMES[oldPath] ?? oldPath) + query;
    this.router.navigateByUrl(newUrl, { replaceUrl: true });
  }

  // Legacy ?redirect=<path>, decoded as far as it was encoded (fullyDecode never throws on a stray "%"). Only a path on this site.
  private handleRedirectParam(): void {
    const redirect = new URLSearchParams(window.location.search).get('redirect');
    if (!redirect) return;
    const path = this.fullyDecode(redirect);
    if (path.startsWith('/') && !path.startsWith('//')) this.router.navigateByUrl(path, { replaceUrl: true });
  }
}
