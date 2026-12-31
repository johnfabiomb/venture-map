/**
 * LocationListComponent: the Places tab at /malta/list. Lists all bundled places (assets/
 * locations.json) with a text search, filter chips (location-filter.util), three sorts and, when
 * FEATURES.PROMOTIONS is on, a deals banner and experience cards between places. Reads
 * CommunityService.ratings() (loaded here) and MapBridgeService.lastGps; writes bridge.reportGps
 * after "Near me". Navigates to /malta/locations/:slug?backTo=list. No localStorage.
 */
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { providers } from '@assets/providers.json';
import { SeoService } from '@map/core/services/seo.service';
import { CommunityService } from '@map/core/services/community.service';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { ExperienceCardComponent } from '@map/features/experiences/experience-card/experience-card.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { Difficulty, Experience, Location, PlaceRating, Provider } from '@map/core/models';
import { haversineKm } from '@map/core/utils/geo.utils';
import { matchesFilter, FilterId, FilterOption, FILTER_OPTIONS, formatArea, difficultyColor as getDifficultyColor } from '@map/core/utils/location-filter.util';
import { searchLocations } from '@map/core/utils/location-search.util';
import { isDiscountValid } from '@map/core/utils/provider.utils';
import { getAllExperiences, getExperiencePins, resolveExperienceDiscount } from '@map/core/utils/experience.utils';
import { FEATURES } from '../../../feature-flags';

// Row kinds in the list: places, and (when PROMOTIONS is on) experience cards interleaved after every 4th place.
type SortMode = 'distance' | 'rating' | 'alpha';
type ExperienceEntry = { experience: Experience; provider: Provider };
type LocationItem = { type: 'location'; data: Location; area: string; distance: string | null; rating: PlaceRating | null };
type ListItem = LocationItem | { type: 'experience'; data: ExperienceEntry };

const SORTS: { id: SortMode; label: string }[] = [
  { id: 'distance', label: 'Near me' },
  { id: 'rating',   label: 'Top rated' },
  { id: 'alpha',    label: 'A-Z' },
];

// Under 1 km as metres, under 10 km with one decimal, else whole km.
function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

@Component({
  selector: 'app-location-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, PanelShellComponent, IconComponent, ExperienceCardComponent],
  templateUrl: './location-list.component.html',
  styleUrl: './location-list.component.scss',
})
export class LocationListComponent implements OnInit {
  readonly allLocations = locations as Location[];
  readonly allProviders = providers as Provider[];
  readonly FEATURES = FEATURES;
  readonly sorts = SORTS;

  readonly filters: FilterOption[] = FEATURES.PROMOTIONS
    ? FILTER_OPTIONS
    : FILTER_OPTIONS.filter(f => f.id !== 'deals');

  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router     = inject(Router);
  private readonly seo        = inject(SeoService);
  private readonly community  = inject(CommunityService);
  readonly bridge             = inject(MapBridgeService);

  readonly activeFilter = signal<FilterId | null>(null);
  // Opens sorted by distance only when the map already has a GPS fix (the map's own tracker starts at load), else by rating.
  readonly sortMode     = signal<SortMode>(this.bridge.lastGps() ? 'distance' : 'rating');
  readonly searchQuery  = signal('');
  /** Asking the phone for a position, after the visitor tapped Near me (never before). */
  readonly locating     = signal(false);
  readonly locateFailed = signal(false);
  readonly gps          = this.bridge.lastGps;

  // Experiences whose (resolved) deal is still valid: drives the deal interleave + filter.
  private readonly activeExperiences = computed<ExperienceEntry[]>(() =>
    getAllExperiences(this.allProviders).filter(({ experience, provider }) => {
      const d = resolveExperienceDiscount(experience, provider);
      return !d || isDiscountValid(d);
    })
  );

  private readonly dealLocationIds = computed(() =>
    new Set<number>(
      this.activeExperiences().flatMap(({ experience }) =>
        experience.spots.flatMap(s => s.nearLocationIds ?? [])
      )
    )
  );

  // Order: a typed search keeps its match order; otherwise Near me (needs a fix), A-Z, or Top rated (explorer ratings first, then the editorial rating).
  readonly filteredLocations = computed(() => {
    const q = this.searchQuery().trim();
    const filter = this.activeFilter();
    const gps = this.gps();
    const mode = this.sortMode();
    const ratings = this.community.ratings();
    const dealIds = this.dealLocationIds();

    // A typed search is already ordered by how well each place matches; keep that order.
    let list = q ? searchLocations(this.allLocations, q, this.allLocations.length) : [...this.allLocations];
    if (filter) list = list.filter(loc => matchesFilter(loc, filter, { dealLocationIds: dealIds }));
    if (q) return list;

    if (mode === 'distance' && gps) {
      return list
        .map(loc => ({ loc, dist: haversineKm(gps.lat, gps.lon, loc.lat, loc.lon) }))
        .sort((a, b) => a.dist - b.dist)
        .map(x => x.loc);
    }
    if (mode === 'alpha') return list.sort((a, b) => a.title.localeCompare(b.title));
    // Explorers' ratings lead; places nobody has rated yet follow in the editorial order.
    const score = (loc: Location) => {
      const r = ratings.get(loc.slug);
      return r && r.ratingAvg !== null && r.ratingCount > 0 ? 10 + r.ratingAvg + Math.min(r.ratingCount, 50) / 1000 : (loc.rating ?? 0);
    };
    return list.sort((a, b) => score(b) - score(a));
  });

  readonly displayList = computed((): ListItem[] => {
    const locs = this.filteredLocations();
    const gps = this.gps();
    const ratings = this.community.ratings();
    const experiences = this.activeExperiences();

    if (this.activeFilter() === 'deals') {
      return experiences.map(e => ({ type: 'experience' as const, data: e }));
    }

    const toItem = (loc: Location): LocationItem => {
      const r = ratings.get(loc.slug);
      return {
        type: 'location',
        data: loc,
        area: formatArea(loc),
        distance: gps ? formatDistance(haversineKm(gps.lat, gps.lon, loc.lat, loc.lon)) : null,
        rating: r && r.ratingAvg !== null && r.ratingCount > 0 ? r : null,
      };
    };

    if (!FEATURES.PROMOTIONS || experiences.length === 0 || this.searchQuery().trim()) {
      return locs.map(toItem);
    }

    const result: ListItem[] = [];
    let ei = 0;
    for (let i = 0; i < locs.length; i++) {
      result.push(toItem(locs[i]));
      if ((i + 1) % 4 === 0) {
        result.push({ type: 'experience', data: experiences[ei % experiences.length] });
        ei++;
      }
    }
    return result;
  });

  readonly count = computed(() => this.activeFilter() === 'deals'
    ? this.activeExperiences().length
    : this.filteredLocations().length);

  // Panel mode: the map keeps showing experience pins while the list is open. Loads CommunityService ratings; a tap on a pin opens the place with backTo=list.
  ngOnInit(): void {
    this.seo.setPage('list');

    if (!isPlatformBrowser(this.platformId)) return;

    this.bridge.enterPanelMode([]);
    this.bridge.experiencePins.set(getExperiencePins(providers as Provider[]));
    void this.community.loadRatings();

    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => {
        if (loc) this.router.navigate(['/malta/locations', loc.slug], { queryParams: { backTo: 'list' } });
      });
  }

  toggleFilter(id: FilterId): void {
    this.activeFilter.update(current => current === id ? null : id);
  }

  setSort(mode: SortMode): void {
    if (mode === 'distance') { this.nearMe(); return; }
    this.sortMode.set(mode);
  }

  /** Sort by distance, asking for the position only now, when the visitor asked for it. */
  nearMe(): void {
    this.locateFailed.set(false);
    if (this.gps()) { this.sortMode.set('distance'); return; }
    if (!isPlatformBrowser(this.platformId) || !navigator.geolocation) { this.locateFailed.set(true); return; }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.locating.set(false);
        this.bridge.reportGps({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        this.sortMode.set('distance');
      },
      () => { this.locating.set(false); this.locateFailed.set(true); },
      { maximumAge: 60000, timeout: 10000 },
    );
  }

  difficultyColor(difficulty: Difficulty): string { return getDifficultyColor(difficulty); }

  openExperience(entry: ExperienceEntry): void {
    this.router.navigate(['/malta/experiences', entry.experience.id]);
  }

  browseDeals(): void { this.router.navigate(['/malta/deals'], { queryParams: { backTo: 'list' } }); }
  goToMap(): void { this.router.navigate(['/malta']); }
}
