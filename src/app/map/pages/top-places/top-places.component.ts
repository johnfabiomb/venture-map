// TopPlacesComponent: a 30 Places page, one per year (route data.year): /malta/30-places-2027 is the current list,
// linked from the tab bar, the landing page and the sitemap; /malta/30-places-2026 stays for the links Instagram and
// ManyChat automations still send (noindex, with a banner to the 2027 list). Neither URL ever moves. A list being
// revealed one by one shows its missing numbers as locked cards. Reads the year's
// editorial list (top-places.data.ts) joined with assets/locations.json, and the signed-in visitor's visited places
// (CommunityService.myVisits, loaded from Supabase) for the ticks and the progress card. Writes analytics events
// (top_places_filter, top_place_click, with the year) and TopPlacesState. Cards link to
// /malta/locations/:slug?backTo=30-places-<year>.
import { Component, DestroyRef, PLATFORM_ID, computed, effect, inject, untracked } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule, Scroll } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, take } from 'rxjs';
import { locations } from '@assets/locations.json';
import { Location } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { PlaceVisit } from '@map/core/models';
import { difficultyColor } from '@map/core/utils/location-filter.util';
import { FEATURES } from '../../feature-flags';
import {
  CURRENT_TOP_YEAR, TOP_PLACES, TOP_PLACES_PATH, TOP_PLACES_SIZE, TOP_PLACE_FILTERS, TopPlace, TopPlaceFilterId,
  TopPlaceSlot, TopPlacesYear, matchesTopPlaceFilter, resolveTopPlaces, topPlaceSlots, topPlacesKey,
} from './top-places.data';
import { TopPlacesState } from './top-places.state';
import { IconComponent } from '@map/ui/icon/icon.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';

// Each year's list is built once, on first use. An entry whose id is missing from locations.json is dropped with a console warning.
const BUILT = new Map<TopPlacesYear, TopPlace[]>();
function placesOf(year: TopPlacesYear): TopPlace[] {
  let places = BUILT.get(year);
  if (!places) BUILT.set(year, places = resolveTopPlaces(TOP_PLACES[year], locations as Location[]));
  return places;
}

// On a list still being revealed, a filter hides the locked numbers and leaves two or three cards, which is noise; the
// filters come in once a third of the list is out.
const FILTERS_FROM = 10;

const DIFFICULTY_LABEL: Record<TopPlace['difficulty'], string> = {
  easy: 'Easy access',
  moderate: 'Some walking',
  hard: 'Hard to reach',
};

@Component({
  selector: 'app-top-places',
  standalone: true,
  imports: [RouterModule, IconComponent, TabBarComponent],
  templateUrl: './top-places.component.html',
  styleUrl: './top-places.component.scss',
})
export class TopPlacesComponent {
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);
  private readonly state = inject(TopPlacesState);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly community = inject(CommunityService);
  readonly auth = inject(AuthService);

  readonly features = FEATURES;
  /** Which list this page shows (route data), and whether a newer one has replaced it. */
  readonly year: TopPlacesYear = inject(ActivatedRoute).snapshot.data['year'] ?? CURRENT_TOP_YEAR;
  readonly archived = this.year !== CURRENT_TOP_YEAR;
  readonly currentYear = CURRENT_TOP_YEAR;
  readonly currentPath = TOP_PLACES_PATH;
  /** `?backTo=` on the cards, so the place page's "Back to list" returns to this year's page. */
  readonly backTo = topPlacesKey(this.year);
  readonly places = placesOf(this.year);
  readonly size = TOP_PLACES_SIZE;
  /** A list being revealed one by one (the current year's, until all of its places are out). */
  readonly revealing = this.places.length < TOP_PLACES_SIZE;
  readonly filter = this.state.filter;

  readonly filters = this.places.length < FILTERS_FROM ? [] : TOP_PLACE_FILTERS
    .map(f => ({ ...f, count: this.places.filter(p => matchesTopPlaceFilter(p, f.id)).length }))
    .filter(f => f.count > 0);

  /** The filter in force: the remembered one (shared by every year's page) only while this page offers filters. */
  private readonly activeFilter = computed<TopPlaceFilterId>(() => this.filters.length ? this.filter() : 'all');

  /** All filter: every number, locked ones included. Any other filter: only the places it matches. */
  private readonly slots = topPlaceSlots(this.places);
  readonly visible = computed<TopPlaceSlot[]>(() => {
    const f = this.activeFilter();
    return f === 'all' ? this.slots : this.slots.filter(s => s.place && matchesTopPlaceFilter(s.place, f));
  });

  readonly kicker = this.year === 2026 ? 'The complete list · all 30 revealed'
    : this.revealing ? `The ${this.year} list · revealed one by one` : `The ${this.year} list · 30 new places`;

  /** The line above the cards: what the visitor is looking at. */
  readonly summary = computed(() => {
    const n = this.places.length;
    if (this.activeFilter() !== 'all') return `${this.visible().length} of ${n} places`;
    if (this.year === 2026) return `All ${n}, in the order of the 2026 series`;
    if (!this.revealing) return `All ${n} of the ${this.year} list`;
    return n ? `${n} of ${TOP_PLACES_SIZE} revealed, the rest open one by one` : `All ${TOP_PLACES_SIZE} open one by one, as I film them`;
  });

  /** How many of the 30 the signed-in explorer has marked as visited (their Malta Passport stamps). */
  readonly done = computed(() => {
    const mine = this.community.myVisits();
    return this.places.filter(p => mine.has(p.slug)).length;
  });

  readonly stats = {
    places: this.places.length,
    hidden: this.places.filter(p => p.hidden).length,
    islands: new Set(this.places.map(p => p.island)).size,
  };

  // seo.setTrendPage feeds the page title and structured data. In the browser: restore the scroll position after a trip to a place, and reload the visitor's visits (community.loadMyVisits) on every sign-in or out.
  constructor() {
    this.seo.setTrendPage(this.year, this.places);
    if (this.isBrowser) {
      this.restoreScrollAfterNavigation();
      // Signing in (or out) on this page swaps whose ticks the cards show.
      effect(() => {
        this.auth.userId();
        untracked(() => void this.community.loadMyVisits());
      });
    }
  }

  visitOf(place: TopPlace): PlaceVisit | undefined {
    return this.community.myVisits().get(place.slug);
  }

  signIn(): void {
    this.auth.openLoginModal('Track the 30 places you have been to');
  }

  difficultyLabel(place: TopPlace): string {
    return DIFFICULTY_LABEL[place.difficulty];
  }

  difficultyColor(place: TopPlace): string {
    return difficultyColor(place.difficulty);
  }

  selectFilter(id: TopPlaceFilterId): void {
    if (id === this.filter()) return;
    this.state.setFilter(id);
    this.analytics.event('top_places_filter', { filter: id, list_year: this.year });

    // Once the visitor has scrolled into the list, a filter change would leave them
    // looking at a random spot mid-list; bring the first result back into view.
    const list = this.document.getElementById('places');
    if (list && list.getBoundingClientRect().top < 0) {
      list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToList(): void {
    this.document.getElementById('places')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onOpen(place: TopPlace): void {
    this.state.rememberOpened(place.slug);
    this.analytics.event('top_place_click', {
      position: place.num,
      list_year: this.year,
      location_title: place.location.title,
      location_id: place.location.id,
    });
  }

  /**
   * The router scrolls to the top on every forward navigation (in-memory scrolling).
   * Waiting for its `Scroll` event and then bringing the last opened card into view
   * is what makes "Back to list" land where the visitor left. Browser back/forward
   * carries its own saved position, which the router restores, so leave that alone.
   */
  private restoreScrollAfterNavigation(): void {
    this.router.events.pipe(
      filter((e): e is Scroll => e instanceof Scroll),
      take(1),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(e => {
      const slug = this.state.takeLastOpened();
      if (!slug || e.position) return;
      requestAnimationFrame(() =>
        this.document.getElementById(`place-${slug}`)?.scrollIntoView({ block: 'center' }));
    });
  }
}
