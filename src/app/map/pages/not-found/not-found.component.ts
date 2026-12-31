// Page shown for any unknown address (the "**" route in map.routes.ts, and a place slug that does not exist).
// Seeds the search box from the last word of the address and lists up to 5 matching places from
// assets/locations.json. No Supabase, no storage.
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { locations } from '@assets/locations.json';
import { Location } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { searchLocations } from '@map/core/utils/location-search.util';
import { IconComponent } from '@map/ui/icon/icon.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';
import { CURRENT_TOP_YEAR, TOP_PLACES_PATH } from '@map/pages/top-places/top-places.year';

/**
 * What an address that leads nowhere shows: a way on, not a silent bounce to the map.
 * The search is seeded from the dead URL's last word, which is usually a mistyped or
 * renamed place ("/malta/locations/blue-grotta" finds the Blue Grotto).
 */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, TabBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="nf">
      <span class="nf__icon"><app-icon name="compass" [size]="30" /></span>
      <h1 class="nf__title">This page wandered off the map</h1>
      <p class="nf__sub">The link may be old or mistyped. Try finding the place instead.</p>

      <label class="nf__search">
        <app-icon name="search" [size]="17" />
        <input type="search" placeholder="Search a place in Malta" [ngModel]="query()" (ngModelChange)="query.set($event)" autocomplete="off">
      </label>

      @if (matches().length) {
        <ul class="nf__list">
          @for (loc of matches(); track loc.slug) {
            <li><a [routerLink]="['/malta/locations', loc.slug]"><img [src]="loc.thumb ?? loc.img" alt="" loading="lazy"> {{ loc.title }}</a></li>
          }
        </ul>
      } @else if (query().trim()) {
        <p class="nf__none">No place matches "{{ query() }}".</p>
      }

      <div class="nf__links">
        <a class="nf__btn nf__btn--primary" routerLink="/malta">Open the map</a>
        <a class="nf__btn" [routerLink]="topPlacesPath">30 Places {{ topPlacesYear }}</a>
      </div>
    </main>
    <app-tab-bar [fixed]="true" />
  `,
  styles: [`
    :host { display: block; min-height: 100dvh; background: var(--color-bg-light); }
    .nf { max-width: 460px; margin: 0 auto; padding: 56px 20px 120px; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .nf__icon { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: var(--color-charcoal); color: var(--color-primary); margin-bottom: 16px; }
    .nf__title { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; color: var(--color-text-base); }
    .nf__sub { margin: 6px 0 20px; font-size: 14px; color: var(--color-text-muted); }
    .nf__search {
      display: flex; align-items: center; gap: 10px; width: 100%; height: 48px; padding: 0 16px; box-sizing: border-box;
      border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-bg); color: var(--color-text-muted);
      &:focus-within { border-color: var(--color-primary); box-shadow: 0 0 0 3px var(--color-primary-shadow); }
      input { flex: 1; min-width: 0; border: none; outline: none; background: none; font: inherit; font-size: 16px; color: var(--color-text-base); }
    }
    .nf__list { list-style: none; width: 100%; margin: 10px 0 0; padding: 6px; box-sizing: border-box; border-radius: 16px; background: var(--color-bg); text-align: left; }
    .nf__list a { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 10px; color: var(--color-text-base); font-size: 14px; font-weight: 600; text-decoration: none; }
    .nf__list a:hover { background: var(--color-bg-muted); }
    .nf__list img { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; }
    .nf__none { margin: 12px 0 0; font-size: 13px; color: var(--color-text-muted); }
    .nf__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 24px; }
    .nf__btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--color-border); background: var(--color-bg); color: var(--color-text-base); font-size: 14px; font-weight: 600; text-decoration: none; }
    .nf__btn--primary { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-charcoal); }
  `],
})
export class NotFoundComponent implements OnInit {
  readonly topPlacesPath = TOP_PLACES_PATH;
  readonly topPlacesYear = CURRENT_TOP_YEAR;
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  readonly query = signal('');
  readonly matches = computed(() => searchLocations(locations as Location[], this.query(), 5));

  ngOnInit(): void {
    this.seo.setPage('not-found');
    // The address bar, not router.url: a missing place is shown here without changing the URL.
    const path = this.document.location?.pathname ?? this.router.url;
    const last = path.split(/[?#]/)[0].split('/').filter(Boolean).pop() ?? '';
    // Router.parseUrl falls back to "/" for a malformed escape, so an address that reaches this page is normally decodable here.
    const guess = decodeURIComponent(last).replace(/[-_]+/g, ' ').trim();
    if (guess && !['malta', 'locations', 'not found'].includes(guess.toLowerCase())) this.query.set(guess);
  }
}
