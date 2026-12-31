// Bottom navigation of the Malta Map. Used by map-shell (in the layout flow) and by the pages that
// scroll on their own (Explorers, Passport, Together: [fixed]="true"). Reads AuthService (avatar),
// UserDataService (level, admin flag) and NotificationService (unread badge on Me); the router URL
// decides the active tab. Routes: /malta, /malta/list, the current 30 Places list (TOP_PLACES_PATH), /malta/explorers, /malta/me.
// No storage.
import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { NotificationService } from '@map/core/services/notification.service';
import { IconComponent, IconName } from '@map/ui/icon/icon.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { TOP_PLACES_PATH } from '@map/pages/top-places/top-places.year';

type TabId = 'map' | 'places' | 'top' | 'explorers' | 'me';

interface Tab { id: TabId; label: string; icon: IconName; link: string; }

const TABS: readonly Tab[] = [
  { id: 'map',       label: 'Map',       icon: 'map',    link: '/malta' },
  { id: 'places',    label: 'Places',    icon: 'list',   link: '/malta/list' },
  { id: 'top',       label: 'Top 30',    icon: 'award',  link: TOP_PLACES_PATH },
  { id: 'explorers', label: 'Explorers', icon: 'users',  link: '/malta/explorers' },
  { id: 'me',        label: 'Me',        icon: 'user',   link: '/malta/me' },
];

/** Which tab a URL belongs to: the map tab owns everything that opens on the map. */
function tabFor(url: string): TabId {
  const path = url.split(/[?#]/)[0];
  if (path.startsWith('/malta/list')) return 'places';
  if (path.startsWith('/malta/30-places')) return 'top';
  if (/^\/malta\/(explorers|leaderboard|passport|together)(\/|$)/.test(path)) return 'explorers';
  if (/^\/malta\/(me|saved|notifications|admin|wrapped)(\/|$)/.test(path)) return 'me';
  return 'map';
}

/**
 * The one navigation of the map: five tabs, always in the same place. It replaced the
 * "Explore" pop-up menu, which hid the list, the rankings and your account behind a tap.
 * `fixed` pins it to the screen on pages that scroll (the 30 Places page, Explorers);
 * inside the map layout it sits in the flow under the map, where the footer was.
 */
@Component({
  selector: 'app-tab-bar',
  standalone: true,
  imports: [RouterLink, IconComponent, UserAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-fixed]': 'fixed()' },
  template: `
    <nav class="tabs" aria-label="Malta Map">
      @for (tab of tabs; track tab.id) {
        <a class="tab" [routerLink]="tab.link" [class.on]="active() === tab.id"
           [attr.aria-current]="active() === tab.id ? 'page' : null">
          <span class="tab__icon">
            @if (tab.id === 'me' && auth.isLoggedIn()) {
              <app-user-avatar [photoURL]="auth.userPhotoURL()" [displayName]="auth.userDisplayName()" size="xs"
                [level]="userData.levelInfo().id" [isAdmin]="userData.isAdmin()" [clickable]="false" />
            } @else {
              <app-icon [name]="tab.icon" [size]="22" [stroke]="active() === tab.id ? 2.3 : 1.8" />
            }
            @if (tab.id === 'me' && auth.isLoggedIn() && notifications.unreadCount() > 0) {
              <span class="tab__badge">{{ notifications.unreadCount() > 9 ? '9+' : notifications.unreadCount() }}</span>
            }
          </span>
          <span class="tab__label">{{ tab.label }}</span>
        </a>
      }
    </nav>
  `,
  styles: [`
    :host {
      display: block; position: relative; z-index: 400; flex-shrink: 0;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border-top: 1px solid rgba(0, 0, 0, 0.08);
      padding-bottom: env(safe-area-inset-bottom);
    }
    :host(.is-fixed) { position: fixed; left: 0; right: 0; bottom: 0; }
    .tabs { display: flex; max-width: 560px; height: 60px; margin: 0 auto; }
    .tab {
      flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
      color: var(--color-text-muted); text-decoration: none; -webkit-tap-highlight-color: transparent;
      transition: color var(--transition);
    }
    .tab:hover { color: var(--color-text-base); }
    .tab.on { color: var(--color-charcoal); }
    .tab__icon { position: relative; display: grid; place-items: center; height: 26px; }
    .tab.on .tab__icon::after {
      content: ''; position: absolute; top: -9px; left: 50%; width: 22px; height: 3px; margin-left: -11px;
      border-radius: 0 0 3px 3px; background: var(--color-primary);
    }
    .tab__label { font-size: 11px; font-weight: 600; letter-spacing: 0.01em; white-space: nowrap; }
    .tab.on .tab__label { font-weight: 700; }
    .tab__badge {
      position: absolute; top: -4px; right: -9px; min-width: 16px; height: 16px; padding: 0 4px;
      border-radius: 999px; background: #e5484d; color: #fff; border: 2px solid #fff;
      font-size: 9.5px; font-weight: 700; line-height: 12px; text-align: center; box-sizing: border-box;
    }
  `],
})
export class TabBarComponent {
  /** Pin to the bottom of the screen (pages that scroll) instead of sitting in the layout. */
  readonly fixed = input(false);

  readonly auth          = inject(AuthService);
  readonly userData      = inject(UserDataService);
  readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  readonly tabs = TABS;
  readonly active = signal<TabId>(tabFor(this.router.url));

  constructor() {
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      takeUntilDestroyed(inject(DestroyRef)),
    ).subscribe(e => this.active.set(tabFor(e.urlAfterRedirects)));
  }
}
