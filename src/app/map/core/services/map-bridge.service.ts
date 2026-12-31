// Shared state between the one persistent map (MapShellComponent) and the pages that swap inside its panel. It is NOT root-provided:
// MapShellComponent lists it in `providers`, so only the pages under the shell (routes inside "malta" with the shell) can inject it.
// Pages call one of the enter*Mode presets, then set signals; the map reads them. Map taps come back through the Subjects.
// Pure in-memory state: no storage, no network. The only data it reads is the bundled locations.json (for the Nearby list).
import { computed, ElementRef, inject, Injectable, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subject } from 'rxjs';
import { Experience, EventVenuePin, Location, MapPoint, MapSpot, Provider } from '@map/core/models';
import { PanelResize } from '@map/core/utils/panel-resize.util';
import { ExperiencePin } from '@map/core/utils/experience.utils';
import { closestPlaces, NEARBY_MAP_KM, NEARBY_MAP_LIMIT, NearbyPlace } from '@map/core/utils/nearby.util';
import { locations } from '@assets/locations.json';

export interface BackButton { label: string; accent?: boolean; }

/** Content layers toggleable on the explore map. */
export type MapLayer = 'gems' | 'experiences' | 'events' | 'spots';
export interface MapLayers { gems: boolean; experiences: boolean; events: boolean; spots: boolean; }

/**
 * When explorer spots show on the map: never, once the visitor zooms in past the whole-islands view
 * (the All view, like the promo pins, so the first look stays calm), or at every zoom (the Spots
 * chip, a spot's own page, adding one).
 */
export type SpotsShown = 'off' | 'zoomed' | 'always';

/** What the pick hint says unless a page picking a point says otherwise (Groups' meeting point is the original use). */
export const DEFAULT_PICK_LABEL = 'Tap the map to place the meeting point';

/**
 * "Found something here?": an empty point of the explore map someone tapped, and what is already
 * there: a spot close by (then the card offers to add to it rather than pin a copy), or a place.
 */
export interface TapCard {
  lat: number;
  lon: number;
  place: Location | null;
  spot: { spot: MapSpot; m: number } | null;
}

/** A photo picked on the map for a spot; the spot's page picks it up when it opens. */
export interface SpotPhotoDraft { spotId: string; file: File; at: number; }

interface MapRef {
  updateSize?(): void;
  refitRoute?(): void;
  setRoute?(points: MapPoint[]): void;
  drawAllRoutes?(): void;
  closeLocation?(): void;
  fitVisiblePins?(padding?: number[]): void;
}

/**
 * Scoped to MapShellComponent. Bridges the persistent map (owned by the shell)
 * with the swappable panel children (map-explore, location-list, coupons).
 *
 * Children inject this service, configure map inputs via signals, and subscribe
 * to map events via Subjects. The shell registers its ViewChild refs after init.
 */
@Injectable()
export class MapBridgeService implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private getPanelEl?: () => ElementRef<HTMLDivElement> | undefined;
  private mapRef?: MapRef;

  // Created immediately; element + map refs registered lazily via closures
  readonly panel = new PanelResize(
    () => this.getPanelEl?.()?.nativeElement,
    () => this.mapRef,
    this.platformId,
  );

  ngOnDestroy(): void {
    this.panel.dispose();
  }

  // ── Map inputs (children write, shell binds to <app-map>) ──
  readonly filters          = signal<string[]>([]);
  /** Only these places on the map (a shared list); null shows them all. */
  readonly onlyPlaces       = signal<string[] | null>(null);
  readonly providerPins     = signal<Provider[]>([]);
  /** Experience pins on the explore map, one per experience spot (replaces provider self-pins). */
  readonly experiencePins   = signal<ExperiencePin[]>([]);
  /** Event pins on the map, one per venue (the events page sets these). */
  readonly eventVenuePins   = signal<EventVenuePin[]>([]);
  /** Which content types show on the explore map (single-select bar; all on by default). */
  readonly mapLayers        = signal<MapLayers>({ gems: true, experiences: true, events: true, spots: true });
  /** Whether location (gem) pins show. Explore follows mapLayers; the events/provider/experience pages turn it off. */
  readonly showGems         = signal(true);
  /** Whether promo pins cluster by proximity. The Events/Deals pages turn it off (show every pin). */
  readonly clusterPins      = signal(true);
  readonly selectedLocation = signal<Location | null>(null);
  /** When set, map fits view to the route (or location pin) AND this coordinate. Cleared by mode presets. */
  readonly fitPoint         = signal<{ lat: number; lon: number } | null>(null);
  /** -1 = all routes shown simultaneously; ≥0 = index of the single active route. */
  readonly activeRouteIndex = signal(-1);

  // ── Nearby places (place pages only) ───────────────────────
  /** The open place whose neighbours the map shows as small photo pins; null off place pages. */
  readonly nearbyOrigin     = signal<Location | null>(null);
  /** Its neighbours on the map and in the Nearby chip: one list, so the two always agree. */
  readonly nearby           = computed((): NearbyPlace[] => {
    const origin = this.nearbyOrigin();
    return origin ? closestPlaces(origin, locations as Location[], NEARBY_MAP_LIMIT, NEARBY_MAP_KM) : [];
  });
  /** The neighbour tapped on the map, previewed in a card over it. */
  readonly nearbyPreview    = signal<NearbyPlace | null>(null);
  /** The map zoomed out to the open place and all its neighbours, with their names. */
  readonly nearbyExplore    = signal(false);

  // ── Explorer spots ─────────────────────────────────────────
  readonly spotsShown       = signal<SpotsShown>('off');
  /** The spot whose page is open, brought into view and highlighted. */
  readonly focusSpot        = signal<{ id: string; lat: number; lon: number } | null>(null);
  /** A spot the map list does not hold (an admin opening someone's waiting spot), shown while its page is open. */
  readonly extraSpot        = signal<MapSpot | null>(null);
  /** Where a new spot is about to go: the tapped point, or the pin being placed. */
  readonly draftPin         = signal<{ lat: number; lon: number } | null>(null);
  /** Only the explore map asks "found something here?" when an empty point is tapped. */
  readonly tapToAdd         = signal(false);
  readonly tapCard          = signal<TapCard | null>(null);
  readonly spotPhotoDraft   = signal<SpotPhotoDraft | null>(null);
  readonly spotSelected$    = new Subject<MapSpot>();

  // ── Panel / UI state ───────────────────────────────────────
  readonly showFilterBar   = signal(false);
  readonly panelOpen       = signal(false);
  readonly mapOnly         = signal(false);
  readonly floatingBackBtn = signal<BackButton | null>(null);

  // ── Book Now hand-off ──────────────────────────────────────
  // Book Now shows the provider's coupon before leaving for their site. Google Maps
  // never goes through here: its buttons are plain links, open to everyone.
  readonly pendingNavUrl         = signal<string | null>(null);
  readonly interstitialProvider  = signal<Provider | null>(null);

  clearInterstitial(): void {
    this.pendingNavUrl.set(null);
    this.interstitialProvider.set(null);
  }

  // ── Meeting point pick mode ────────────────────────────────
  /** When true, map clicks emit coordPicked$ instead of selecting locations. */
  readonly pickMode             = signal(false);
  /** What the hint over the map says while pickMode is on. */
  readonly pickLabel            = signal(DEFAULT_PICK_LABEL);
  /** Marker position shown on map (set by form after pick, or by group detail). */
  readonly meetingPointMarker   = signal<{ lat: number; lon: number } | null>(null);

  // ── Spot pick mode ─────────────────────────────────────────
  /** When true, the user is selecting a location pin to set as group spot. */
  readonly spotPickMode         = signal(false);

  // ── Events: map → panels ───────────────────────────────────
  readonly locationSelected$    = new Subject<Location | null>();
  readonly providerPinSelected$ = new Subject<Provider>();
  /** Emitted when an experience pin is tapped on the map. */
  readonly experienceSelected$  = new Subject<Experience>();
  /** Emitted when an event venue pin is tapped on the map. */
  readonly eventVenueSelected$  = new Subject<EventVenuePin>();
  readonly gpsCoord$            = new Subject<{ lat: number; lon: number }>();
  /** The last GPS fix, for pages opened after it arrived (a Subject only tells those already listening). */
  readonly lastGps              = signal<{ lat: number; lon: number } | null>(null);
  /** Emitted when user taps the map while pickMode is true. */
  readonly coordPicked$           = new Subject<{ lat: number; lon: number }>();
  /** Emitted when the user taps the meeting point marker on the map. */
  readonly meetingPointClicked$   = new Subject<{ lat: number; lon: number }>();

  // ── Events: panels → shell ─────────────────────────────────
  readonly floatingBackBtnClicked$       = new Subject<void>();
  readonly scrollToTop$                  = new Subject<void>();

  // ── Shell registration (called in ngAfterViewInit) ─────────
  registerPanelGetter(fn: () => ElementRef<HTMLDivElement> | undefined): void {
    this.getPanelEl = fn;
  }

  registerMap(ref: MapRef): void { this.mapRef = ref; }

  destroy(): void { this.panel.destroy(); }

  // ── Map commands (children call) ───────────────────────────
  refitRoute():                        void { this.mapRef?.refitRoute?.(); }
  setRoute(points: MapPoint[]):        void { this.mapRef?.setRoute?.(points); }
  drawAllRoutes():                     void { this.mapRef?.drawAllRoutes?.(); }
  closeLocation(): void { this.mapRef?.closeLocation?.(); }
  updateSize():    void { this.mapRef?.updateSize?.(); }
  /** Frame the currently-visible pins. Deferred so the map's inputs reflect the new layer first. */
  fitVisiblePins(padding?: number[]): void {
    if (!isPlatformBrowser(this.platformId)) return;
    requestAnimationFrame(() => this.mapRef?.fitVisiblePins?.(padding));
  }

  // ── Panel helpers ──────────────────────────────────────────
  openPanel(): void {
    this.mapOnly.set(false);
    this.panel.expand();
  }

  // No caller anywhere (grep toggleMinimize): dead code.
  toggleMinimize(): void {
    if (this.panel.minimized()) {
      this.panel.expand();        // header-only → partial
    } else if (this.panel.fullscreen()) {
      this.panel.expand();        // full-sheet  → partial
    } else {
      this.panel.minimize();      // partial     → header-only
    }
  }

  // ── Mode presets ────────────────────────────────────────────
  // Each child component calls one of these instead of setting
  // a dozen bridge signals individually.

  /** /malta — map + filter bar, panel closed. Layer pins are owned by the explore effect. */
  // The first parameter is not used: the explore page sets the promo and event pins itself, through its own effect.
  enterExploreMode(_providers: Provider[], backBtn: BackButton | null = null): void {
    this.filters.set([]);
    this.selectedLocation.set(null);
    this.fitPoint.set(null);
    this.activeRouteIndex.set(-1);
    this.resetPlaceViews();
    this.showFilterBar.set(true);
    this.showGems.set(true); // explore effect refines this from mapLayers
    this.clusterPins.set(true);
    this.providerPins.set([]);
    this.panelOpen.set(false);
    this.mapOnly.set(false);
    this.floatingBackBtn.set(backBtn);
    this.clearInterstitial();
    this.tapToAdd.set(true);
  }

  /** /malta/locations/:slug — location detail, map follows the selected location */
  enterLocationMode(location: Location, backBtn: BackButton | null = null): void {
    this.filters.set([]);
    this.selectedLocation.set(location);
    this.fitPoint.set(null);
    this.activeRouteIndex.set(-1);
    this.resetPlaceViews();
    this.nearbyOrigin.set(location);
    this.showFilterBar.set(false);
    this.showGems.set(true);
    this.clusterPins.set(true);
    this.panelOpen.set(true);
    this.mapOnly.set(false);
    this.floatingBackBtn.set(backBtn);
    this.experiencePins.set([]);
    this.eventVenuePins.set([]);
    this.clearInterstitial();
    this.panel.expand();
    this.panel.blockInteractionBriefly();
  }

  /** /malta/list, /malta/deals, /malta/providers/:id — panel open, map shows all pins.
   *  Pass `location` to keep a location route visible on the map.
   *  Pass `fitPoint` to fit the view to the route + a specific coordinate (e.g. provider pin). */
  enterPanelMode(
    providerPins: Provider[],
    backBtn: BackButton | null = null,
    location: Location | null = null,
    fitPoint: { lat: number; lon: number } | null = null,
  ): void {
    this.filters.set([]);
    this.selectedLocation.set(location);
    this.fitPoint.set(fitPoint);
    this.resetPlaceViews();
    this.showFilterBar.set(false);
    this.showGems.set(true); // events/provider/experience pages override to false after calling this
    this.clusterPins.set(true); // Events/Deals pages override to false after calling this
    this.providerPins.set(providerPins);
    this.experiencePins.set([]);
    this.eventVenuePins.set([]);
    this.panelOpen.set(true);
    this.mapOnly.set(false);
    this.floatingBackBtn.set(backBtn);
    this.clearInterstitial();
    this.panel.expand();
  }

  /** Every mode starts with the whole map: no list filter, no neighbours, no preview, no spot in focus. */
  private resetPlaceViews(): void {
    this.onlyPlaces.set(null);
    this.nearbyOrigin.set(null);
    this.nearbyPreview.set(null);
    this.nearbyExplore.set(false);
    this.spotsShown.set('off');
    this.focusSpot.set(null);
    this.extraSpot.set(null);
    this.draftPin.set(null);
    this.tapToAdd.set(false);
    this.tapCard.set(null);
  }

  reportGps(coord: { lat: number; lon: number }): void {
    this.lastGps.set(coord);
    this.gpsCoord$.next(coord);
  }
}
