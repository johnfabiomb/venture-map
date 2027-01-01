/**
 * MapSearchComponent: the full-screen search dialog opened from the filter bar's Search pill.
 * Reads the bundled assets/locations.json and MapBridgeService.lastGps (for distances); writes an
 * analytics event (search_select). A tap or Enter navigates to /malta/locations/:slug. Closes on
 * backdrop tap, the close button or Escape.
 */
import { ChangeDetectionStrategy, Component, ElementRef, HostListener, computed, inject, output, signal, viewChild, afterNextRender } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { locations } from '@assets/locations.json';
import { Location } from '@map/core/models';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { searchLocations } from '@map/core/utils/location-search.util';
import { formatArea } from '@map/core/utils/location-filter.util';
import { haversineKm } from '@map/core/utils/geo.utils';
import { CURRENT_TOP_YEAR, TopPlacesYear, topPlaceNumber } from '@map/pages/top-places/top-places.data';
import { IconComponent } from '@map/ui/icon/icon.component';

// Search runs over the bundled places only (assets/locations.json): no server call.
const ALL = locations as Location[];
const inListOrder = (year: TopPlacesYear) => ALL.filter(l => topPlaceNumber(l.id, year) !== null)
  .sort((a, b) => (topPlaceNumber(a.id, year) ?? 0) - (topPlaceNumber(b.id, year) ?? 0));
/** Shown before anything is typed: the series people arrive looking for. The current list's revealed places first,
 *  topped up from the 2026 series while fewer than six are out (a list revealed one by one starts empty). */
const SUGGESTED = [...new Set([...inListOrder(CURRENT_TOP_YEAR), ...inListOrder(2026)])].slice(0, 6);

interface Row { location: Location; area: string; km: string | null; }

/**
 * Find a place by typing. Opened from the search pill on the map; results are the
 * places themselves (title, area, distance when the map has a GPS fix) and a tap
 * opens the place page, exactly as tapping its pin would.
 */
@Component({
  selector: 'app-map-search',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ms__backdrop" (click)="closed.emit()"></div>
    <div class="ms" role="dialog" aria-label="Search places">
      <label class="ms__field">
        <app-icon name="search" [size]="18" />
        <input #input type="search" enterkeyhint="search" autocomplete="off" placeholder="Search a place, an area, a cave..."
          [ngModel]="query()" (ngModelChange)="query.set($event); active.set(0)" (keydown)="onKey($event)">
        <button type="button" class="ms__close" (click)="closed.emit()" aria-label="Close search"><app-icon name="close" [size]="18" /></button>
      </label>

      @if (!query().trim()) {
        <p class="ms__label">30 places to visit in Malta</p>
      }
      @if (rows().length) {
        <ul class="ms__list" role="listbox">
          @for (r of rows(); track r.location.slug; let i = $index) {
            <li role="option" [attr.aria-selected]="i === active()">
              <button type="button" class="ms__row" [class.on]="i === active()" (click)="open(r.location)" (mouseenter)="active.set(i)">
                <img [src]="r.location.thumb ?? r.location.img" alt="" loading="lazy">
                <span class="ms__text">
                  <span class="ms__title">{{ r.location.title }}</span>
                  <span class="ms__area">{{ r.area }}</span>
                </span>
                @if (r.km) { <span class="ms__km">{{ r.km }} km</span> }
              </button>
            </li>
          }
        </ul>
      } @else {
        <p class="ms__none">No place matches "{{ query() }}". Try a town, or words like cave, beach, tower.</p>
      }
    </div>
  `,
  styles: [`
    :host { position: fixed; inset: 0; z-index: 1200; display: flex; justify-content: center; align-items: flex-start; }
    .ms__backdrop { position: absolute; inset: 0; background: rgba(10, 11, 14, 0.35); animation: msFade 0.15s ease; }
    @keyframes msFade { from { opacity: 0; } }
    .ms {
      position: relative; width: min(520px, calc(100vw - 16px)); margin-top: max(8px, env(safe-area-inset-top));
      max-height: calc(100dvh - 90px); display: flex; flex-direction: column;
      background: var(--color-bg); border-radius: 20px; box-shadow: 0 16px 48px rgba(0, 0, 0, 0.25); overflow: hidden;
      animation: msDrop 0.18s ease;
    }
    @keyframes msDrop { from { opacity: 0; transform: translateY(-8px); } }
    .ms__field {
      display: flex; align-items: center; gap: 10px; padding: 0 8px 0 16px; height: 56px; flex-shrink: 0;
      border-bottom: 1px solid var(--color-border); color: var(--color-text-muted);
      input { flex: 1; min-width: 0; border: none; outline: none; background: none; font: inherit; font-size: 16px; color: var(--color-text-base); }
      input::-webkit-search-cancel-button { display: none; }
    }
    .ms__close { display: grid; place-items: center; width: 40px; height: 40px; border: none; border-radius: 50%; background: none; color: var(--color-text-muted); cursor: pointer; }
    .ms__label { margin: 12px 16px 2px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-text-light); }
    .ms__list { list-style: none; margin: 0; padding: 6px; overflow-y: auto; }
    .ms__row {
      display: flex; align-items: center; gap: 12px; width: 100%; padding: 8px; border: none; border-radius: 12px;
      background: none; cursor: pointer; text-align: left; font: inherit;
      &.on { background: var(--color-bg-muted); }
      img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; flex-shrink: 0; background: var(--color-bg-muted); }
    }
    .ms__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    .ms__title { font-size: 14.5px; font-weight: 600; color: var(--color-text-base); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ms__area { font-size: 12px; color: var(--color-text-muted); }
    .ms__km { font-size: 12px; font-weight: 700; color: var(--color-primary-deep); flex-shrink: 0; }
    .ms__none { margin: 0; padding: 20px 16px 24px; font-size: 13.5px; color: var(--color-text-muted); }
  `],
})
export class MapSearchComponent {
  readonly closed = output<void>();

  private readonly router    = inject(Router);
  private readonly bridge    = inject(MapBridgeService);
  private readonly analytics = inject(AnalyticsService);
  private readonly input     = viewChild<ElementRef<HTMLInputElement>>('input');

  readonly query  = signal('');
  readonly active = signal(0);

  // Typed query: up to 12 matches ranked by searchLocations. Empty query: SUGGESTED. Distance shows only when the map already has a GPS fix (bridge.lastGps).
  readonly rows = computed<Row[]>(() => {
    const q = this.query().trim();
    const found = q ? searchLocations(ALL, q, 12) : SUGGESTED;
    const gps = this.bridge.lastGps();
    return found.map(location => ({
      location,
      area: formatArea(location),
      km: gps ? haversineKm(gps.lat, gps.lon, location.lat, location.lon).toFixed(1) : null,
    }));
  });

  constructor() {
    afterNextRender(() => this.input()?.nativeElement.focus());
  }

  open(location: Location): void {
    this.analytics.event('search_select', { query: this.query().trim(), location_title: location.title });
    this.closed.emit();
    void this.router.navigate(['/malta/locations', location.slug]);
  }

  onKey(e: KeyboardEvent): void {
    const n = this.rows().length;
    if (e.key === 'ArrowDown' && n) { e.preventDefault(); this.active.set((this.active() + 1) % n); }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); this.active.set((this.active() - 1 + n) % n); }
    else if (e.key === 'Enter' && n) { e.preventDefault(); this.open(this.rows()[this.active()].location); }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closed.emit(); }
}
