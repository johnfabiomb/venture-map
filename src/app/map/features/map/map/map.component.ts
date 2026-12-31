/**
 * MapComponent (selector app-map): the OpenLayers map of the whole Malta Map. It is declared once, in
 * MapShellComponent's template, which binds every @Input below from MapBridgeService signals and
 * forwards the @Output events back to it; pages never touch it directly.
 *
 * Data: all places come from the bundled assets/locations.json (no Supabase here); promo, spot,
 * nearby and draft pins arrive as inputs. Nothing is written (no localStorage, no tables).
 * Browser APIs: geolocation (LocationTracker, started at load), deviceorientation (compass).
 * Layers by zIndex: spot pins 8, places + clusters + experience/event pins 10, provider pins 15,
 * nearby pins 40, draft pin 45, route 50 and its labels 51, meeting point 60, GPS dot 200.
 * Below CLUSTER_ZOOM (12) places merge into one photo bubble per locality; experience and event
 * pins merge by screen distance (PIN_CLUSTER_PX). Tiles: see map-functions.ts.
 */
import { AfterViewInit, Component, EventEmitter, HostBinding, Input, NgZone, OnDestroy, Output, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser, NgIf } from '@angular/common';
import { fromLonLat, transformExtent } from 'ol/proj';
import OlMap from 'ol/Map';
import Feature, { FeatureLike } from 'ol/Feature';
import MapBrowserEvent from 'ol/MapBrowserEvent';
import { Point } from 'ol/geom';
import { Style, Icon, Circle as CircleStyle, Fill, Stroke } from 'ol/style';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import { boundingExtent, containsCoordinate } from 'ol/extent';

import { createMap, getCoordinatesfromLonLat, getCoordinatesfromPixel } from '@map/features/map/map/map-functions';
import { buildRouteFeatures, makePinCanvas, makePinStyle, ROUTE_COLORS } from '@map/core/utils/route-drawing';
import { PhotoPins } from '@map/core/utils/photo-pins';
import { NEARBY_FRAME_COUNT, NEARBY_FRAME_KM, NearbyPlace } from '@map/core/utils/nearby.util';
import { LocationTracker } from '@map/core/utils/location-tracker';
import { locations } from '@assets/locations.json';
import { Router } from '@angular/router';
import { Experience, EventVenuePin, Location, MapPoint, MapPointType, MapSpot, Provider } from '@map/core/models';
import { matchesFilter, FilterId } from '@map/core/utils/location-filter.util';
import { resolveProviderColor, activeDiscount } from '@map/core/utils/provider.utils';
import {
  ExperiencePin,
  experienceColor,
  experienceIcon,
  resolveExperienceDiscount,
} from '@map/core/utils/experience.utils';
import { EVENTS_ACCENT } from '@map/core/utils/event.utils';
import type { SpotsShown } from '@map/core/services/map-bridge.service';
import { FEATURES } from '../../../feature-flags';

// Pin canvases are drawn at 80 px and scaled with Icon.scale (see getIconSize / getLocalityScale), so one canvas serves every zoom.
const ICON_CANVAS_SIZE = 80;
const ICON_TAIL_H = 18;
const PROVIDER_PIN_SIZE = 80;
const CLUSTER_ZOOM = 12; // below this zoom → locality clusters; above → individual pins
const PROVIDER_PIN_CLUSTER_SCALE = 0.7; // scale multiplier applied to provider pins when clusters are visible
const PIN_CLUSTER_PX = 64; // overlay pins within this many screen px merge into a count cluster
/**
 * How far past the whole-islands view the mixed "All" view must be zoomed before promos join the
 * places, so the first look at the island is calm on every screen (on a phone that is zoom ~11).
 */
const PROMO_ZOOM_STEP = 0.8;
/** Fungus Rock (west) to Ta' Kalanka (east), Hal Far (south) to Wied il-Mielah (north), with a margin. */
const MALTA_ISLANDS = transformExtent([14.18, 35.80, 14.58, 36.09], 'EPSG:4326', 'EPSG:3857');
// [top, right, bottom, left]: room for the filter bar above, and for the pin photos, which reach
// ~25px past their point, so the outermost Gozo pins do not touch the edge of a 360px phone.
const MALTA_FIT_PADDING = [90, 40, 40, 40];
// The zoom every screen used to open at; still used while the map has no size yet.
const FALLBACK_START_ZOOM = 10.2;
// view.fit padding [top, right, bottom, left] for promo pin/cluster fits — extra top so pins
// (and their pills) clear the overlaid filter bar. One place to tweak it.
const PIN_FIT_PADDING = [150, 60, 80, 60];
// Base z-offset so promo (experience/event) pins + clusters always sit ABOVE the location
// pins/clusters in the shared cluster layer, while keeping their own latitude ordering.
const PROMO_Z_BASE = 1_000_000;
/** On-screen height of the open place's own photo pin (no route), in px. */
const HERO_PIN_PX = 56;
/** How far the photo pin and its name stand above the place's point, in px, so framing keeps them in view. */
const HERO_HEADROOM_PX = 100;
/** Half the width of its name label, which can reach past the pin's sides. */
const HERO_HALF_WIDTH_PX = 60;
// [top, right, bottom, left] when a place is framed with its neighbours: the top clears the Back
// button and the Nearby chip, the right the round map buttons, the bottom the panel, which overlaps
// the map by 20px on a phone. The place's own pin gets HERO_HEADROOM_PX on top of this.
const NEARBY_FRAME_PADDING = [60, 76, 50, 50];
// The Nearby view: small centred pins with names under them, the panel lowered on a phone.
const NEARBY_EXPLORE_PADDING = [70, 76, 60, 50];
/**
 * Room the preview card takes at the bottom of the map (its offset, its height and the tapped pin's
 * own size above its point): a tapped pin lower than this is brought up so the card never hides it.
 * Route tabs push the card up by another 44px.
 */
const NEARBY_PREVIEW_CLEARANCE_PX = 150;
const ROUTE_TABS_PX = 44;
/** From this map width (a desktop or tablet beside the panel) every close neighbour fits, so all are framed. */
const WIDE_MAP_PX = 700;
/** How close the map comes to a spot when its page opens. */
const SPOT_FOCUS_ZOOM = 16;
/** A press held this long without moving is a long press: "found something here?". */
const LONG_PRESS_MS = 550;
const LONG_PRESS_SLOP_PX = 8;

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [NgIf],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
})
export class MapComponent implements AfterViewInit, OnDestroy {
  public map!: OlMap;
  private maltaCoordinates = [14.363354400245052, 35.95195406978092];
  private clusterSource!: VectorSource;
  private clusterLayer!: VectorLayer<VectorSource>;
  private iconCache = new Map<string, HTMLCanvasElement>();
  private rawImageCache = new Map<string, HTMLImageElement>();
  private localityIconCache = new Map<string, HTMLCanvasElement>();
  private allFeatures: Feature[] = [];
  private filteredFeatures: Feature[] = [];
  private localityFeatures: Feature[] = [];

  private providerSource = new VectorSource();
  private providerLayer!: VectorLayer<VectorSource>;
  private providerCanvasCache = new Map<string, HTMLCanvasElement>();
  private providerImageCache = new Map<string, HTMLImageElement>();

  // Experience & event pins live in the cluster layer/source so they interleave with
  // location pins by latitude (separate layers can't z-order against each other in OL).
  private experienceFeatures: Feature[] = [];
  private experienceCanvasCache = new Map<string, HTMLCanvasElement>();
  private experienceImageCache = new Map<string, HTMLImageElement>();

  // Event pins (one per venue) — also live in the cluster layer/source.
  private eventFeatures: Feature[] = [];
  private eventCanvasCache = new Map<string, HTMLCanvasElement>();
  private eventImageCache = new Map<string, HTMLImageElement>();
  private pinClusterCanvasCache = new Map<string, HTMLCanvasElement>();
  private clusterCoverCache = new Map<string, HTMLImageElement>(); // decoded cluster cover images by src
  private clusterCoverLoading = new Set<string>();

  private routeSource = new VectorSource();
  private routeLabelSource = new VectorSource();
  private heroCanvasCache = new Map<number, HTMLCanvasElement>();
  // Drawn on first use, never at construction: the map component is also built while pages are
  // prerendered, where there is no canvas to draw on.
  private fallbackStyle?: Style;
  private get fallbackPinStyle(): Style {
    return this.fallbackStyle ??= makePinStyle('#F4A922');
  }
  private routeLayer?: VectorLayer<VectorSource>;
  private routeLabelLayer?: VectorLayer<VectorSource>;
  private nearbyPins?: PhotoPins<NearbyPlace>;
  private spotPins?: PhotoPins<MapSpot>;
  private spotImages = new Map<string, HTMLImageElement>();
  private spotList: MapSpot[] = [];
  private spotsMode: SpotsShown = 'off';
  private focusedSpot: { id: string; lat: number; lon: number } | null = null;
  private draftSource = new VectorSource();
  private draftPoint: { lat: number; lon: number } | null = null;
  private nearby: NearbyPlace[] = [];
  private nearbyHighlightId: number | null = null;
  private nearbyExplore = false;
  private meetingSource = new VectorSource();
  private currentLocation: Location | null = null;
  private hasRouteFeatures = false;
  private _pickModeActive = false;
  tracker: LocationTracker | null = null;
  compassMode = false;
  private absoluteHandler: ((e: Event) => void) | null = null;
  private relativeHandler: ((e: DeviceOrientationEvent) => void) | null = null;

  @Input() set selectedLocation(loc: Location | null) {
    if (loc === this._selectedLocation) return;
    this._selectedLocation = loc;
    if (!this.map) return;
    if (loc) {
      this.showLocation(loc);
    } else {
      this.clearRoute();
    }
  }
  get selectedLocation(): Location | null { return this._selectedLocation; }
  private _selectedLocation: Location | null = null;

  // Stored and consumed by refitRoute() — which fires ~300ms later via scheduleMapUpdate.
  private pendingFitPoint: { lat: number; lon: number } | null = null;
  @Input() set fitPoint(p: { lat: number; lon: number } | null) {
    this.pendingFitPoint = p;
  }
  @HostBinding('class.map-rotated') isRotated = false;

  @Input() set providerPins(providers: Provider[]) {
    this._providerPins = providers ?? [];
    if (this.map && FEATURES.PROMOTIONS) this.rebuildProviderLayer();
  }
  private _providerPins: Provider[] = [];

  @Input() set experiencePins(pins: ExperiencePin[]) {
    this._experiencePins = pins ?? [];
    if (this.map && FEATURES.PROMOTIONS) this.rebuildExperienceFeatures();
  }
  private _experiencePins: ExperiencePin[] = [];

  @Input() set eventPins(pins: EventVenuePin[]) {
    this._eventPins = pins ?? [];
    if (this.map && FEATURES.PROMOTIONS) this.rebuildEventFeatures();
  }
  private _eventPins: EventVenuePin[] = [];

  /** Gems layer toggle — when false the location/cluster pins are hidden (overlay pins stay). */
  @Input() set showGems(v: boolean) {
    this._showGems = v;
    if (this.map) this.refreshLayer();
  }
  private _showGems = true;

  /** When false, promo pins render individually (no proximity clustering) — Events/Deals pages. */
  @Input() set clusterPins(v: boolean) {
    this._clusterPins = v;
    if (this.map) this.refreshLayer();
  }
  private _clusterPins = true;

  @Input() set activeFilters(filters: string[]) {
    this._filters = filters;
    this.applyFilters();
  }
  private _filters: string[] = [];

  /** Only these places on the map (a shared list), or null for all of them. */
  @Input() set onlyPlaces(slugs: string[] | null) {
    this._onlyPlaces = slugs ? new Set(slugs) : null;
    this.applyFilters();
  }
  private _onlyPlaces: Set<string> | null = null;

  private applyFilters(): void {
    const filters = this._filters;
    const only = this._onlyPlaces;
    if (filters.length === 1 && filters[0] === 'deals') {
      this.filteredFeatures = [];
    } else {
      this.filteredFeatures = this.allFeatures.filter(f => {
        const location = f.get('location') as Location;
        return (!only || only.has(location.slug))
          && (!filters.length || filters.some(flt => matchesFilter(location, flt as FilterId)));
      });
    }
    this.localityIconCache.clear();
    this.refreshLayer();
    // Framing is handled by fitVisiblePins(), triggered explicitly when the user taps a
    // filter chip — so we don't fight the zoom-to-location animation during navigation.
  }

  /** Fits the view to whatever pins are currently visible (gems + experiences + events, and spots when they show at every zoom). */
  fitVisiblePins(padding = PIN_FIT_PADDING): void {
    if (!this.map) return;
    const coords: number[][] = [];
    if (this._showGems) {
      for (const f of this.filteredFeatures) coords.push((f.getGeometry() as Point).getCoordinates());
    }
    for (const p of this._experiencePins) coords.push(getCoordinatesfromLonLat(p.spot.lon, p.spot.lat));
    for (const pin of this._eventPins) coords.push(getCoordinatesfromLonLat(pin.lon, pin.lat));
    if (this.spotsMode === 'always') for (const s of this.spotList) coords.push(getCoordinatesfromLonLat(s.lon, s.lat));
    if (coords.length === 0) return;
    this.map.getView().fit(boundingExtent(coords), {
      padding,
      duration: 500,
      maxZoom: 15,
    });
  }

  /** The open place's neighbours, nearest first (the bridge's list, shared with the Nearby chip). */
  @Input() set nearbyPlaces(places: NearbyPlace[]) {
    this.nearby = places ?? [];
    this.nearbyPins?.setItems(this.nearby);
  }

  /** The neighbour previewed in the card over the map. */
  @Input() set nearbyHighlight(id: number | null) {
    this.nearbyHighlightId = id;
    this.nearbyPins?.setHighlight(id === null ? null : String(id));
  }

  /** Zoomed out to the place and all its neighbours, with their names. */
  @Input() set exploreNearby(on: boolean) {
    if (on === this.nearbyExplore) return;
    this.nearbyExplore = on;
    if (!this.map) return;
    this.nearbyPins?.setNamed(on);
    this.refitRoute();
  }

  /** Explorer spots, most important first (a clash keeps the earlier one). */
  @Input() set spots(list: MapSpot[]) {
    this.spotList = list ?? [];
    this.spotPins?.setItems(this.spotList);
  }

  @Input() set spotsShown(mode: SpotsShown) {
    this.spotsMode = mode;
    this.updateSpotPins();
  }

  /** The spot whose page is open: brought into view, highlighted and named. */
  @Input() set focusSpot(spot: { id: string; lat: number; lon: number } | null) {
    const changed = spot?.id !== this.focusedSpot?.id;
    this.focusedSpot = spot;
    this.spotPins?.setHighlight(spot?.id ?? null);
    if (spot && changed && this.map) this.focusOn(spot);
  }

  /** Where a new spot is about to be added (the tapped point, or the pin being placed). */
  /** Where a new spot will go. Brought into view when it lands off screen (from a photo's location or the phone's GPS). */
  @Input() set draftPin(p: { lat: number; lon: number } | null) {
    this.draftPoint = p;
    if (!this.map) return;
    this.drawDraftPin();
    if (p && !containsCoordinate(this.map.getView().calculateExtent(), getCoordinatesfromLonLat(p.lon, p.lat))) this.focusOn(p);
  }

  @Input() set pickModeActive(v: boolean) {
    this._pickModeActive = v;
    if (this.map) {
      (this.map.getTargetElement() as HTMLElement).style.cursor = v ? 'crosshair' : '';
    }
  }

  @Input() set meetingPointMarker(p: { lat: number; lon: number } | null) {
    this._meetingPoint = p;
    if (this.map) this.drawMeetingPoint(p);
  }
  private _meetingPoint: { lat: number; lon: number } | null = null;

  @Output() locationSelected = new EventEmitter<Location | null>();
  /** An empty part of the map was tapped, here. */
  @Output() mapTapped = new EventEmitter<{ lat: number; lon: number }>();
  /** Held down (or right-clicked) on the map, here. */
  @Output() mapLongPress = new EventEmitter<{ lat: number; lon: number }>();
  @Output() spotSelected = new EventEmitter<MapSpot>();
  @Output() gpsCoord = new EventEmitter<{ lat: number; lon: number }>();
  @Output() providerPinSelected = new EventEmitter<Provider>();
  @Output() experienceSelected = new EventEmitter<Experience>();
  @Output() eventVenueSelected = new EventEmitter<EventVenuePin>();
  @Output() controlTapped = new EventEmitter<void>();
  @Output() coordPicked        = new EventEmitter<{ lat: number; lon: number }>();
  @Output() meetingPointTapped = new EventEmitter<{ lat: number; lon: number }>();
  @Output() nearbySelected     = new EventEmitter<NearbyPlace>();

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly router = inject(Router);

  /**
   * Builds the map once the template exists (skipped while prerendering: no browser). Layers are
   * ordered by zIndex, not by the order they are added. "moveend" re-runs refreshLayer (the whole
   * cluster source is refilled after every pan or zoom) and the nearby/spot pin layout.
   */
  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;
    this.map = createMap(
      getCoordinatesfromLonLat(this.maltaCoordinates[0], this.maltaCoordinates[1]),
      FALLBACK_START_ZOOM,
      'ol-map'
    );
    // One fixed zoom fitted a phone and left the islands a third of a desktop screen.
    this.fitMalta(0);

    this.setupClusterLayer();
    this.setupProviderLayer();
    this.setupExperienceLayer();
    this.setupLocationLayer();
    this.setupRouteLayer();
    this.setupNearbyPins();
    this.setupSpotPins();
    this.map.addLayer(new VectorLayer({ source: this.draftSource, zIndex: 45 }));
    this.setupMeetingLayer();
    this.setupLongPress();
    this.preloadIcons();
    requestAnimationFrame(() => this.map.updateSize());

    this.map.on('moveend', () => {
      this.refreshLayer();
      this.nearbyPins?.layout();
      this.updateSpotPins();
    });
    this.map.getView().on('change:rotation', () => {
      const rotated = Math.abs(this.map.getView().getRotation()) > 0.001;
      if (rotated !== this.isRotated) {
        this.ngZone.run(() => { this.isRotated = rotated; });
      }
    });

    // One handler for every pin kind: the tapped feature's "type" property picks the @Output to emit; a tap on nothing (or on the draft pin) is a mapTapped.
    this.map.on('click', (evt: MapBrowserEvent<UIEvent>) => {
      const [lon, lat] = getCoordinatesfromPixel(evt.coordinate);

      if (this._pickModeActive) {
        this.coordPicked.emit({ lat, lon });
        return;
      }

      // hitTolerance gives taps a few px of slop so a click near a pin (or on a
      // transparent part of a cluster's photo/count canvas) still registers — the promo
      // clusters used to silently miss on their transparent areas.
      // A pin a layout pass hid is not drawn, so it must not catch the tap either.
      const feature = this.map.forEachFeatureAtPixel(evt.pixel, (f: FeatureLike) => f, {
        hitTolerance: 8, layerFilter: l => l.getVisible(),
      });
      if (!feature || feature.get('type') === 'draft-pin') { this.mapTapped.emit({ lat, lon }); return; }

      if (feature.get('type') === 'nearby-pin') {
        this.keepAbovePreview((feature.getGeometry() as Point).getCoordinates());
        this.nearbySelected.emit(feature.get('item'));
        return;
      }

      if (feature.get('type') === 'spot-pin') {
        this.spotSelected.emit(feature.get('item'));
        return;
      }

      if (feature.get('type') === 'meeting-point') {
        this.meetingPointTapped.emit(feature.get('meetingPoint'));
        return;
      }

      if (feature.get('type') === 'provider-pin') {
        this.providerPinSelected.emit(feature.get('provider'));
        return;
      }

      if (feature.get('type') === 'experience-pin') {
        this.experienceSelected.emit(feature.get('experience'));
        return;
      }

      if (feature.get('type') === 'event-pin') {
        this.eventVenueSelected.emit(feature.get('venuePin'));
        return;
      }

      // Both cluster kinds — location localities and event/experience proximity groups —
      // expand identically: frame the members, then land at/above CLUSTER_ZOOM (where
      // nothing re-clusters). One shared path so promo clusters behave exactly like the
      // location clusters that already work. Members live under 'features' (locality) or
      // 'members' (promo).
      const type = feature.get('type');
      if (type === 'locality-cluster' || type === 'pin-cluster') {
        this.zoomToCluster(feature.get('features') ?? feature.get('members'));
        return;
      }

      const location = feature.get('location');
      if (location) this.clickon(location);
      else this.mapTapped.emit({ lat, lon });
    });

    this.map.on('pointermove', (evt: MapBrowserEvent<UIEvent>) => {
      const hit = this.map.hasFeatureAtPixel(evt.pixel, { hitTolerance: 8 });
      (this.map.getTargetElement() as HTMLElement).style.cursor = hit ? 'pointer' : '';
    });

    // If selectedLocation was set before the map finished initializing, show it now.
    if (this._selectedLocation) this.showLocation(this._selectedLocation);
    if (this.focusedSpot) this.focusOn(this.focusedSpot);
    this.drawDraftPin();
  }

  // An open place hides every other pin (the cluster layer) and draws only its own route or hero pin.
  private showLocation(location: Location): void {
    if (!location) return;
    this.currentLocation = location;
    this.clusterLayer.setVisible(false);
    this.drawRoute(location);
    this.nearbyPins?.layout();
  }

  closeLocation(): void {
    this.router.navigate(['/malta']);
  }

  /** Shows both islands whole in this map's box; false while the map has no size yet. */
  private fitMalta(duration: number): boolean {
    if (this.wholeMaltaZoom() === undefined) return false;
    this.map.getView().fit(MALTA_ISLANDS, { padding: MALTA_FIT_PADDING, duration });
    return true;
  }

  /** The zoom at which both islands fit this map's box, so "zoomed in" means the same on every screen. */
  private wholeMaltaZoom(): number | undefined {
    const size = this.map.getSize();
    if (!size || size[0] < 100 || size[1] < 100) return undefined;
    const [top, right, bottom, left] = MALTA_FIT_PADDING;
    const view = this.map.getView();
    return view.getZoomForResolution(view.getResolutionForExtent(MALTA_ISLANDS, [size[0] - left - right, size[1] - top - bottom]));
  }

  // ── Icon preloading ───────────────────────────────────────

  // Starts loading the thumbnail of every place in locations.json at map start; each image that arrives drops the caches built from the placeholder and redraws.
  private preloadIcons(): void {
    // Only cache the loaded bitmap here. The teardrop pin canvas is built lazily at
    // render time in individualPinStyle — building eagerly inside onload/decode is too
    // early in Safari: drawImage() paints the white backing but not the photo, and that
    // blank pin gets cached for the session.
    (locations as Location[]).forEach(location => {
      this.loadPinImage(location.thumb || location.img, img => {
        this.rawImageCache.set(location.img, img);
        this.iconCache.delete(String(location.id)); // force rebuild from the ready bitmap
        this.localityIconCache.clear();
        this.clusterLayer.changed();
        this.heroCanvasCache.delete(location.id);
        this.routeSource.changed();
        this.nearbyPins?.refresh();
      });
    });
  }

  // ── Cluster layer setup ───────────────────────────────────

  private setupClusterLayer(): void {
    this.allFeatures = locations.map(location =>
      new Feature({
        geometry: new Point(getCoordinatesfromLonLat(location.lon, location.lat)),
        location,
      })
    );
    this.filteredFeatures = [...this.allFeatures];

    this.clusterSource = new VectorSource();
    this.clusterLayer = new VectorLayer({
      source: this.clusterSource,
      style: (feature: FeatureLike) => this.featureStyle(feature),
      zIndex: 10,
    });
    this.map.addLayer(this.clusterLayer);
    this.refreshLayer();
  }

  // Rebuilds the cluster layer: locality vs individual gem pins by zoom, plus
  // proximity-clustered overlay pins (which re-cluster as you zoom, so it runs every refresh).
  // Runs on every "moveend" (see ngAfterViewInit).
  private refreshLayer(): void {
    if (!this.clusterSource || !this.map) return;
    const zoom = this.map.getView().getZoom() ?? 10;
    const shouldCluster = zoom < CLUSTER_ZOOM;
    this.clusterSource.clear();
    if (this._showGems) {
      if (shouldCluster) {
        this.buildLocalityFeatures();
        this.clusterSource.addFeatures(this.localityFeatures);
      } else {
        this.clusterSource.addFeatures(this.filteredFeatures);
      }
    }
    // Overlay pins follow the same single-level model as gems: a proximity count cluster
    // only below CLUSTER_ZOOM, individual pins above it (so a tap on a cluster expands
    // straight to its pins — never a nested smaller cluster). The Events/Deals pages turn
    // clustering off entirely (clusterPins=false) to show every pin individually.
    // In the mixed view (gems on) promo pins wait until the visitor zooms in; a page or chip
    // that shows only experiences/events (gems off) keeps them at every zoom.
    const promoVisible = !this._showGems || zoom >= (this.wholeMaltaZoom() ?? FALLBACK_START_ZOOM) + PROMO_ZOOM_STEP;
    if (FEATURES.PROMOTIONS && promoVisible) {
      const addPromo = (feats: Feature[], kind: 'event' | 'experience') =>
        this.clusterSource.addFeatures(
          this._clusterPins && shouldCluster ? this.clusterNearbyPins(feats, kind) : feats,
        );
      if (this.experienceFeatures.length) addPromo(this.experienceFeatures, 'experience');
      if (this.eventFeatures.length) addPromo(this.eventFeatures, 'event');
    }
  }

  // Greedy proximity clustering for overlay pins at the current resolution.
  // Returns individual features for singletons, or a 'pin-cluster' feature with a count.
  private clusterNearbyPins(features: Feature[], kind: 'event' | 'experience'): Feature[] {
    const res = this.map.getView().getResolution() ?? 1;
    const dist = PIN_CLUSTER_PX * res;
    const out: Feature[] = [];
    const used = new Set<number>();
    for (let i = 0; i < features.length; i++) {
      if (used.has(i)) continue;
      used.add(i);
      const ci = (features[i].getGeometry() as Point).getCoordinates();
      const group = [features[i]];
      for (let j = i + 1; j < features.length; j++) {
        if (used.has(j)) continue;
        const cj = (features[j].getGeometry() as Point).getCoordinates();
        if (Math.hypot(ci[0] - cj[0], ci[1] - cj[1]) <= dist) { group.push(features[j]); used.add(j); }
      }
      if (group.length === 1) { out.push(features[i]); continue; }
      const cx = group.reduce((s, f) => s + (f.getGeometry() as Point).getCoordinates()[0], 0) / group.length;
      const cy = group.reduce((s, f) => s + (f.getGeometry() as Point).getCoordinates()[1], 0) / group.length;
      const count = kind === 'event'
        ? group.reduce((s, f) => s + (f.get('venuePin') as EventVenuePin).events.length, 0)
        : group.length;
      const image = this.clusterRepImage(group, kind);
      this.ensureClusterCover(image);
      // Use a real member's icon (events are all tickets; experiences vary by activity).
      const icon = kind === 'event' ? '🎟️' : experienceIcon(group[0].get('experience') as Experience);
      out.push(new Feature({ geometry: new Point([cx, cy]), type: 'pin-cluster', kind, count, members: group, image, icon }));
    }
    return out;
  }

  // Expand ANY cluster (location locality or event/experience proximity group) to its
  // individual pins in a single tap: frame the members, then guarantee the final zoom is
  // at or above CLUSTER_ZOOM — where nothing re-clusters — so a wide cluster can't land
  // back below the threshold and re-form a smaller cluster. Single member → centre on it.
  private zoomToCluster(members: Feature[]): void {
    const view = this.map.getView();
    const coords = members.map(f => (f.getGeometry() as Point).getCoordinates());
    const settle = () => {
      const z = view.getZoom() ?? 0;
      if (z < CLUSTER_ZOOM) view.animate({ zoom: CLUSTER_ZOOM, duration: 200 });
    };
    if (coords.length === 1) {
      view.animate({ center: coords[0], zoom: Math.max(view.getZoom() ?? CLUSTER_ZOOM, CLUSTER_ZOOM), duration: 400 });
      return;
    }
    view.fit(boundingExtent(coords), { padding: [80, 80, 80, 80], duration: 400, maxZoom: 15, callback: settle });
  }

  // Representative cover for a cluster: soonest event's poster, or any experience image.
  private clusterRepImage(group: Feature[], kind: 'event' | 'experience'): string | null {
    if (kind === 'event') {
      const all = group.flatMap(f => (f.get('venuePin') as EventVenuePin).events);
      const minStart = (e: { dates: { start: string | null }[] }) =>
        e.dates.map(d => d.start).filter((s): s is string => !!s).sort()[0] ?? '￿';
      const soonest = [...all].sort((a, b) => minStart(a).localeCompare(minStart(b)))[0];
      return soonest?.image ?? null;
    }
    const withImg = group.map(f => f.get('experience') as Experience).find(e => e.coverImage);
    return withImg?.coverImage ?? null;
  }

  private ensureClusterCover(src: string | null): void {
    if (!src || this.clusterCoverCache.has(src) || this.clusterCoverLoading.has(src)) return;
    this.clusterCoverLoading.add(src);
    this.loadPinImage(src, img => {
      this.clusterCoverCache.set(src, img);
      this.clusterCoverLoading.delete(src);
      this.clusterLayer.changed();
    });
  }

  // One feature per locality, positioned at centroid, with highest-id location as representative
  private buildLocalityFeatures(): void {
    const groups = new Map<string, Feature[]>();
    for (const f of this.filteredFeatures) {
      const key: string = f.get('location').locality ?? 'Other';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(f);
    }

    this.localityFeatures = [];
    for (const [locality, features] of groups) {
      const coords = features.map(f => (f.getGeometry() as Point).getCoordinates());
      const cx = coords.reduce((s, c) => s + c[0], 0) / coords.length;
      const cy = coords.reduce((s, c) => s + c[1], 0) / coords.length;

      const rep = features.find(f => f.get('location').clusterPriority)
        ?? features.reduce((a, b) =>
          b.get('location').id > a.get('location').id ? b : a
        );

      this.localityFeatures.push(new Feature({
        geometry: new Point([cx, cy]),
        type: 'locality-cluster',
        locality,
        features,
        img: rep.get('location').img,
        count: features.length,
      }));
    }
  }

  // ── Style dispatch ────────────────────────────────────────

  private featureStyle(feature: FeatureLike): Style {
    const type = feature.get('type');
    if (type === 'locality-cluster') return this.localityClusterStyle(feature);
    if (type === 'pin-cluster') return this.pinClusterStyle(feature);
    if (type === 'experience-pin') return this.experiencePinStyle(feature);
    if (type === 'event-pin') return this.eventPinStyle(feature);
    return this.individualPinStyle(feature);
  }

  // ── Shared pin-style helpers (provider/experience/event/cluster pins share this) ──
  /** Zoom-aware scale for the overlay pin family (matches the locality cluster sizing). */
  private pinScale(): number {
    const zoom = this.map.getView().getZoom() ?? 10;
    return zoom < CLUSTER_ZOOM
      ? this.getLocalityScale(zoom) * PROVIDER_PIN_CLUSTER_SCALE
      : this.getIconSize(zoom) / ICON_CANVAS_SIZE;
  }

  /** A bottom-anchored Icon style with latitude-based z-index (so pins interleave by position). */
  private pinIconStyle(canvas: HTMLCanvasElement, feature: FeatureLike): Style {
    const coords = (feature.getGeometry() as Point).getCoordinates();
    return new Style({
      image: new Icon({
        img: canvas,
        size: [canvas.width, canvas.height],
        scale: this.pinScale(),
        anchor: [0.5, 1.0],
        anchorXUnits: 'fraction',
        anchorYUnits: 'fraction',
      }),
      // Above location pins/clusters; latitude keeps southern promo pins in front of northern ones.
      zIndex: PROMO_Z_BASE - Math.round(coords[1] / 1000),
    });
  }

  /** Loads + decodes a pin image, calling back once it's canvas-ready (Safari-safe deferral). */
  // onReady can run twice (img.onload and decode() both call done()); every caller only fills a cache and redraws, so a repeat is harmless.
  private loadPinImage(src: string, onReady: (img: HTMLImageElement) => void): void {
    const img = new Image();
    const done = () => { if (img.naturalWidth) onReady(img); };
    img.onload = done;
    img.src = src;
    img.decode?.().then(done).catch(() => { /* onload covers it */ });
  }

  // Cluster pin: a cover photo (with type badge) + the count pill above; icon disc until the image loads.
  private buildPinClusterCanvas(count: number, kind: 'event' | 'experience', icon: string, img?: HTMLImageElement): HTMLCanvasElement {
    const color = kind === 'event' ? EVENTS_ACCENT : '#0ea5e9';
    const label = `${count} ${kind === 'event' ? 'events' : 'experiences'}`;
    let pin: HTMLCanvasElement;
    if (img) {
      pin = this.buildCirclePin(img, PROVIDER_PIN_SIZE, '#fff');
      this.addEmojiBadge(pin, icon);
    } else {
      pin = this.buildEmojiTeardropPin(color, icon, 0.5);
    }
    return this.buildPillPin(pin, label, true, color);
  }

  private pinClusterStyle(feature: FeatureLike): Style {
    const kind: 'event' | 'experience' = feature.get('kind');
    const count: number = feature.get('count');
    const icon: string = feature.get('icon');
    const src: string | null = feature.get('image');
    const img = src ? this.clusterCoverCache.get(src) : undefined;
    const ready = img?.complete && img.naturalWidth ? img : undefined;

    const key = `${kind}-${count}-${icon}-${ready ? src : 'icon'}`;
    let canvas = this.pinClusterCanvasCache.get(key);
    if (!canvas) {
      canvas = this.buildPinClusterCanvas(count, kind, icon, ready);
      if (ready || !src) this.pinClusterCanvasCache.set(key, canvas); // don't cache the loading state
    }
    return this.pinIconStyle(canvas, feature);
  }

  // Style function of a place pin: runs for every visible pin on each render. Shows a grey dot until the photo bitmap has loaded.
  private individualPinStyle(feature: FeatureLike): Style {
    const location = feature.get('location');
    const zoom = this.map.getView().getZoom() ?? 10;
    const iconSize = this.getIconSize(zoom);

    let canvas = this.iconCache.get(String(location.id));
    if (!canvas) {
      // Build the teardrop lazily from the loaded bitmap — deferred to render
      // time so Safari has decoded it. Guarded like the cluster canvas; until
      // the image is ready we fall through to the neutral placeholder below and
      // re-render once preloadIcons' onReady fires clusterLayer.changed().
      const rawImg = this.rawImageCache.get(location.img);
      if (rawImg?.complete && rawImg.naturalWidth) {
        const pin = this.buildTeardropPin(rawImg, ICON_CANVAS_SIZE, '#fff');
        canvas = location.showLabel ? this.buildPillPin(pin, location.title) : pin;
        this.iconCache.set(String(location.id), canvas);
      }
    }

    if (canvas) {
      const coords = (feature.getGeometry() as Point).getCoordinates();
      return new Style({
        image: new Icon({
          img: canvas,
          size: [canvas.width, canvas.height],
          scale: iconSize / ICON_CANVAS_SIZE,
          anchor: [0.5, 1.0],
          anchorXUnits: 'fraction',
          anchorYUnits: 'fraction',
        }),
        zIndex: -Math.round(coords[1] / 1000),
      });
    }

    return new Style({
      image: new CircleStyle({
        radius: iconSize / 2,
        fill: new Fill({ color: '#d1d5db' }),
        stroke: new Stroke({ color: 'white', width: 2 }),
      }),
    });
  }

  private localityClusterStyle(feature: FeatureLike): Style {
    const img: string = feature.get('img');
    const count: number = feature.get('count');
    const locality: string = feature.get('locality');
    const key = `${img}|${count}|${locality}`;

    let canvas = this.localityIconCache.get(key);
    if (!canvas) {
      canvas = this.buildLocalityCanvas(img, count, locality);
      this.localityIconCache.set(key, canvas);
    }

    const zoom = this.map.getView().getZoom() ?? 10;
    const scale = this.getLocalityScale(zoom);
    const circleCenter = 42; // CY in buildLocalityCanvas
    return new Style({
      image: new Icon({
        img: canvas,
        size: [canvas.width, canvas.height],
        scale,
        anchor: [0.5, circleCenter / canvas.height],
        anchorXUnits: 'fraction',
        anchorYUnits: 'fraction',
      }),
      zIndex: 10,
    });
  }

  // Draws: circular photo + count badge (bottom-right) + locality name pill below
  private buildLocalityCanvas(imgSrc: string, count: number, locality: string): HTMLCanvasElement {
    const R = 36;
    const CX = 50;
    const CY = 42; // circle center Y (top padding for shadow)
    const W = 100;
    const pillH = 22;
    const pillGap = 7;
    const H = CY + R + pillGap + pillH + 4;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;

    // Shadow + white backing circle
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.arc(CX, CY, R + 2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.restore();

    // Photo clipped to circle
    const rawImg = this.rawImageCache.get(imgSrc);
    if (rawImg?.complete && rawImg.naturalWidth) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.clip();
      const side = R * 2;
      const scale = Math.max(side / rawImg.naturalWidth, side / rawImg.naturalHeight);
      const sw = side / scale;
      const sh = side / scale;
      const sx = (rawImg.naturalWidth - sw) / 2;
      const sy = (rawImg.naturalHeight - sh) / 2;
      ctx.drawImage(rawImg, sx, sy, sw, sh, CX - R, CY - R, side, side);
      ctx.restore();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fillStyle = '#d1d5db';
      ctx.fill();
      ctx.restore();
    }

    // White border ring
    ctx.beginPath();
    ctx.arc(CX, CY, R + 2, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Count badge (bottom-right of circle)
    const badgeR = count > 9 ? 13 : 11;
    const badgeX = CX + R - 2;
    const badgeY = CY + R - 2;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = '#F4A922';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = `bold ${count > 9 ? 10 : 11}px Roboto, sans-serif`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(count), badgeX, badgeY + 0.5);

    // Locality name pill
    ctx.font = '600 11px Roboto, sans-serif';
    const textW = ctx.measureText(locality).width;
    const pillW = Math.min(textW + 16, W - 4);
    const pillX = CX - pillW / 2;
    const pillY = CY + R + pillGap;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.14)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = '#fff';
    this.fillRoundRect(ctx, pillX, pillY, pillW, pillH, 11);
    ctx.restore();

    ctx.fillStyle = '#374151';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(locality, CX, pillY + pillH / 2, pillW - 8);

    return canvas;
  }

  // ── Provider pin layer ────────────────────────────────────

  private setupProviderLayer(): void {
    this.providerLayer = new VectorLayer({
      source: this.providerSource,
      style: (f: FeatureLike) => this.providerPinStyle(f),
      zIndex: 15,
    });
    this.map.addLayer(this.providerLayer);
    if (this._providerPins.length && FEATURES.PROMOTIONS) this.rebuildProviderLayer();
  }

  // Builds a provider's full pin canvas — photo circle (with group/emoji badge)
  // or emoji/group fallback, plus the deal pill. Called synchronously for emoji
  // pins, and lazily at render time for photo pins once the cover is decoded.
  private buildProviderCanvas(p: Provider, img?: HTMLImageElement): HTMLCanvasElement {
    const savings = activeDiscount(p.discount)?.shortLabel;
    const label = savings ?? p.mapLabel ?? 'Deal';
    const pillColor = p.category === 'group' ? '#D4900A' : (savings ? '#D4A017' : undefined);

    let pin: HTMLCanvasElement;
    if (img) {
      pin = this.buildCirclePin(img, PROVIDER_PIN_SIZE, p.pinBorderColor ?? '#fff');
      if (p.category === 'group') {
        this.addGroupIconOverlay(pin);
      } else if (p.emoji) {
        this.addEmojiBadge(pin, p.emoji);
      }
    } else {
      pin = p.category === 'group'
        ? this.buildGroupFallbackPin()
        : this.buildProviderEmojiPin(p);
    }
    return this.buildPillPin(pin, label, true, pillColor);
  }

  private rebuildProviderLayer(): void {
    this.providerSource.clear();
    for (const p of this._providerPins) {
      if (!p.lat || !p.lon) continue;
      this.providerSource.addFeature(new Feature({
        geometry: new Point(getCoordinatesfromLonLat(p.lon, p.lat)),
        type: 'provider-pin',
        provider: p,
      }));
      if (this.providerCanvasCache.has(p.id)) continue;

      if (p.coverImage) {
        // Defer the canvas build to render time (providerPinStyle) so the cover
        // photo is only drawn once Safari has decoded it — same fix as preloadIcons.
        this.loadPinImage(p.coverImage, img => {
          this.providerImageCache.set(p.id, img);
          this.providerCanvasCache.delete(p.id);
          this.providerLayer.changed();
        });
      } else {
        // No photo → no decode race; build synchronously.
        this.providerCanvasCache.set(p.id, this.buildProviderCanvas(p));
      }
    }
  }

  private providerPinStyle(feature: FeatureLike): Style {
    const provider = feature.get('provider');
    let canvas = this.providerCanvasCache.get(provider.id);
    if (!canvas && provider.coverImage) {
      // Build lazily from the decoded cover bitmap — deferred for Safari, which
      // paints nothing if drawImage runs before the image is canvas-ready.
      const img = this.providerImageCache.get(provider.id);
      if (img?.complete && img.naturalWidth) {
        canvas = this.buildProviderCanvas(provider, img);
        this.providerCanvasCache.set(provider.id, canvas);
      }
    }
    const zoom = this.map.getView().getZoom() ?? 10;
    const scale = zoom < CLUSTER_ZOOM
      ? this.getLocalityScale(zoom) * PROVIDER_PIN_CLUSTER_SCALE
      : this.getIconSize(zoom) / ICON_CANVAS_SIZE;
    if (!canvas) {
      const r = Math.round(36 * scale);
      return new Style({ image: new CircleStyle({ radius: r, fill: new Fill({ color: resolveProviderColor(provider) }), stroke: new Stroke({ color: '#fff', width: 2 }) }) });
    }
    return new Style({
      image: new Icon({
        img: canvas,
        size: [canvas.width, canvas.height],
        scale,
        anchor: [0.5, 1.0],
        anchorXUnits: 'fraction',
        anchorYUnits: 'fraction',
      }),
    });
  }

  // Emoji fallback — teardrop shape with amber fill, no photo
  private buildProviderEmojiPin(provider: Provider): HTMLCanvasElement {
    return this.buildEmojiTeardropPin(resolveProviderColor(provider), provider.emoji ?? '🏷️');
  }

  // Coloured teardrop pin with a centred emoji — shared by provider and experience pins.
  // fontScale controls the emoji size relative to the pin width.
  private buildEmojiTeardropPin(color: string, emoji: string, fontScale = 0.38): HTMLCanvasElement {
    const W = PROVIDER_PIN_SIZE;
    const tailH = Math.round(W * ICON_TAIL_H / ICON_CANVAS_SIZE);
    const H = W + tailH;
    const cx = W / 2, cy = W / 2;
    const r = W / 2 - 2;
    const tailAngle = Math.PI / 8;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const pc = canvas.getContext('2d')!;

    pc.save();
    pc.shadowColor = 'rgba(0,0,0,0.22)';
    pc.shadowBlur = 8;
    pc.shadowOffsetY = 3;
    pc.beginPath();
    pc.arc(cx, cy, r, Math.PI / 2 + tailAngle, Math.PI / 2 - tailAngle, false);
    pc.lineTo(cx, H - 1);
    pc.closePath();
    pc.fillStyle = color;
    pc.fill();
    pc.restore();

    pc.beginPath();
    pc.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
    pc.strokeStyle = '#fff';
    pc.lineWidth = 3;
    pc.stroke();

    pc.font = `${Math.round(W * fontScale)}px serif`;
    pc.textAlign = 'center';
    pc.textBaseline = 'middle';
    // Re-centre by the glyph's actual ink box: iOS gives some emoji (e.g. 🎟️) an
    // asymmetric left bearing that otherwise pushes them off-centre / out of the pin.
    const m = pc.measureText(emoji);
    const dx = Number.isFinite(m.actualBoundingBoxLeft) && Number.isFinite(m.actualBoundingBoxRight)
      ? (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2
      : 0;
    pc.fillText(emoji, cx + dx, cy + 1);

    return canvas;
  }

  // Blends a hex colour toward white (amount 0–1) for the softer experience pins.
  private lightenColor(hex: string, amount: number): string {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return hex;
    const n = parseInt(m[1], 16);
    const mix = (c: number) => Math.round(c + (255 - c) * amount);
    return `rgb(${mix((n >> 16) & 255)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
  }

  // ── Experience pin layer ──────────────────────────────────
  // Mirrors the provider layer but draws one pin per experience spot. Icon-only
  // (coloured emoji teardrop) until an experience gets a coverImage, then a photo
  // circle with the activity-type icon badged in the corner.

  private setupExperienceLayer(): void {
    // No separate layer — features go into the cluster layer (see rebuildExperienceFeatures).
    if (this._experiencePins.length && FEATURES.PROMOTIONS) this.rebuildExperienceFeatures();
    if (this._eventPins.length && FEATURES.PROMOTIONS) this.rebuildEventFeatures();
  }

  private buildExperienceCanvas(experience: Experience, provider: Provider, img?: HTMLImageElement): HTMLCanvasElement {
    const discount = resolveExperienceDiscount(experience, provider);
    const savings = discount?.shortLabel;
    const label = savings ?? 'Deal';
    const pillColor = savings ? '#D4A017' : undefined;

    let canvas: HTMLCanvasElement;
    if (img) {
      canvas = this.buildCirclePin(img, PROVIDER_PIN_SIZE, '#fff');
      this.addEmojiBadge(canvas, experienceIcon(experience));
    } else {
      // Softer (lightened) brand colour + a larger icon for the icon-only pins.
      const fill = this.lightenColor(experienceColor(provider), 0.55);
      canvas = this.buildEmojiTeardropPin(fill, experienceIcon(experience), 0.52);
    }
    return this.buildPillPin(canvas, label, true, pillColor);
  }

  private rebuildExperienceFeatures(): void {
    this.experienceFeatures = [];
    for (const pin of this._experiencePins) {
      const { experience, spot } = pin;
      this.experienceFeatures.push(new Feature({
        geometry: new Point(getCoordinatesfromLonLat(spot.lon, spot.lat)),
        type: 'experience-pin',
        experience,
        provider: pin.provider,
      }));
      if (this.experienceCanvasCache.has(experience.id)) continue;

      if (experience.coverImage) {
        // Defer canvas build until the cover is decoded (Safari paints nothing otherwise).
        this.loadPinImage(experience.coverImage, img => {
          this.experienceImageCache.set(experience.id, img);
          this.experienceCanvasCache.delete(experience.id);
          this.clusterLayer.changed();
        });
      } else {
        // Icon-only → no decode race; build synchronously.
        this.experienceCanvasCache.set(experience.id, this.buildExperienceCanvas(experience, pin.provider));
      }
    }
    this.refreshLayer();
  }

  private experiencePinStyle(feature: FeatureLike): Style {
    const experience: Experience = feature.get('experience');
    const provider: Provider = feature.get('provider');
    let canvas = this.experienceCanvasCache.get(experience.id);
    if (!canvas && experience.coverImage) {
      const img = this.experienceImageCache.get(experience.id);
      if (img?.complete && img.naturalWidth) {
        canvas = this.buildExperienceCanvas(experience, provider, img);
        this.experienceCanvasCache.set(experience.id, canvas);
      }
    }
    if (!canvas) {
      // Neutral placeholder dot while the cover photo decodes.
      const coords = (feature.getGeometry() as Point).getCoordinates();
      const r = Math.round(36 * this.pinScale());
      return new Style({
        image: new CircleStyle({ radius: r, fill: new Fill({ color: this.lightenColor(experienceColor(provider), 0.55) }), stroke: new Stroke({ color: '#fff', width: 2 }) }),
        zIndex: -Math.round(coords[1] / 1000),
      });
    }
    return this.pinIconStyle(canvas, feature);
  }

  // ── Event venue pins ──────────────────────────────────────
  // One pin per venue: a photo circle (the next event's poster) with a 🎟️ badge,
  // falling back to a ticket disc until the local image decodes.

  private eventKey(pin: EventVenuePin): string { return pin.venue || `${pin.lat},${pin.lon}`; }

  private buildEventCanvas(pin: EventVenuePin, img?: HTMLImageElement): HTMLCanvasElement {
    const n = pin.events.length;
    const label = `${n} event${n === 1 ? '' : 's'}`; // ticket lives in the corner badge, not the pill
    let canvas: HTMLCanvasElement;
    if (img) {
      canvas = this.buildCirclePin(img, PROVIDER_PIN_SIZE, '#fff');
      this.addEmojiBadge(canvas, '🎟️');
    } else {
      canvas = this.buildEmojiTeardropPin(EVENTS_ACCENT, '🎟️', 0.5);
    }
    return this.buildPillPin(canvas, label, true, EVENTS_ACCENT);
  }

  private rebuildEventFeatures(): void {
    this.eventFeatures = this._eventPins.map(pin => new Feature({
      geometry: new Point(getCoordinatesfromLonLat(pin.lon, pin.lat)),
      type: 'event-pin',
      venuePin: pin,
    }));
    for (const pin of this._eventPins) {
      const key = this.eventKey(pin);
      const src = pin.events[0]?.image;
      if (!src || this.eventCanvasCache.has(key) || this.eventImageCache.has(key)) continue;
      // Defer the photo build until the image decodes (local asset → no CORS taint).
      this.loadPinImage(src, img => {
        this.eventImageCache.set(key, img);
        this.clusterLayer.changed();
      });
    }
    this.refreshLayer();
  }

  private eventPinStyle(feature: FeatureLike): Style {
    const pin: EventVenuePin = feature.get('venuePin');
    const key = this.eventKey(pin);
    let canvas = this.eventCanvasCache.get(key);
    if (!canvas) {
      const img = this.eventImageCache.get(key);
      const ready = img?.complete && img.naturalWidth ? img : undefined;
      canvas = this.buildEventCanvas(pin, ready);
      if (ready) this.eventCanvasCache.set(key, canvas); // cache only the final photo pin
    }
    return this.pinIconStyle(canvas, feature);
  }

  // Wraps any pin canvas with a label pill above it (shared by location + provider pins).
  // large=true uses a bigger font so provider pills match the cluster label size visually.
  private buildPillPin(pin: HTMLCanvasElement, label: string, large = false, bgColor?: string): HTMLCanvasElement {
    const PILL_H = large ? 28 : 22, PILL_GAP = large ? 7 : 6, TOP_PAD = 4;
    const font = large ? '600 17px Roboto, sans-serif' : '600 11px Roboto, sans-serif';
    const probe = document.createElement('canvas').getContext('2d')!;
    probe.font = font;
    const pillW = Math.min(probe.measureText(label).width + 18, large ? 180 : 140);
    const cw = Math.max(pin.width, pillW + 8);
    const ch = TOP_PAD + PILL_H + PILL_GAP + pin.height;

    const composite = document.createElement('canvas');
    composite.width = cw;
    composite.height = ch;
    const ctx = composite.getContext('2d')!;

    const pillX = cw / 2 - pillW / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.14)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = bgColor ?? '#fff';
    this.fillRoundRect(ctx, pillX, TOP_PAD, pillW, PILL_H, large ? 14 : 11);
    ctx.restore();

    ctx.font = font;
    ctx.fillStyle = bgColor ? '#fff' : '#374151';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cw / 2, TOP_PAD + PILL_H / 2, pillW - 8);

    ctx.drawImage(pin, (cw - pin.width) / 2, TOP_PAD + PILL_H + PILL_GAP);
    return composite;
  }

  private buildCirclePin(img: HTMLImageElement, size: number, borderColor: string): HTMLCanvasElement {
    const W = size, H = size;
    const pad = 2;
    const cr = Math.round(W * 0.22); // corner radius — ~22% gives a squircle look

    const pin = document.createElement('canvas');
    pin.width = W;
    pin.height = H;
    const pc = pin.getContext('2d')!;

    pc.save();
    pc.shadowColor = 'rgba(0,0,0,0.22)';
    pc.shadowBlur = 8;
    pc.shadowOffsetY = 3;
    pc.beginPath();
    pc.roundRect(pad, pad, W - pad * 2, H - pad * 2, cr);
    pc.fillStyle = '#fff';
    pc.fill();
    pc.restore();

    pc.save();
    pc.beginPath();
    pc.roundRect(pad + 2, pad + 2, W - (pad + 2) * 2, H - (pad + 2) * 2, Math.max(1, cr - 2));
    pc.clip();
    pc.drawImage(img, 0, 0, W, H);
    pc.restore();

    pc.beginPath();
    pc.roundRect(pad + 0.5, pad + 0.5, W - (pad * 2) - 1, H - (pad * 2) - 1, cr);
    pc.strokeStyle = borderColor;
    pc.lineWidth = 3;
    pc.stroke();

    return pin;
  }

  // ── Shared pin builder ────────────────────────────────────
  // Used by location pins (size=80, border='#fff').
  private buildTeardropPin(img: HTMLImageElement, size: number, borderColor: string): HTMLCanvasElement {
    const tailH = Math.round(size * ICON_TAIL_H / ICON_CANVAS_SIZE);
    const W = size, H = size + tailH;
    const cx = W / 2, cy = W / 2;
    const r = W / 2 - 2;
    const tailAngle = Math.PI / 8;

    const pin = document.createElement('canvas');
    pin.width = W;
    pin.height = H;
    const pc = pin.getContext('2d')!;

    pc.save();
    pc.shadowColor = 'rgba(0,0,0,0.22)';
    pc.shadowBlur = 8;
    pc.shadowOffsetY = 3;
    pc.beginPath();
    pc.arc(cx, cy, r, Math.PI / 2 + tailAngle, Math.PI / 2 - tailAngle, false);
    pc.lineTo(cx, H - 1);
    pc.closePath();
    pc.fillStyle = '#fff';
    pc.fill();
    pc.restore();

    pc.beginPath();
    pc.arc(cx, cy, r, Math.PI / 2 + tailAngle, Math.PI / 2 - tailAngle, false);
    pc.lineTo(cx, H - 1);
    pc.closePath();
    pc.strokeStyle = 'rgba(0,0,0,0.10)';
    pc.lineWidth = 1;
    pc.stroke();

    pc.save();
    pc.beginPath();
    pc.arc(cx, cy, r - 2, 0, Math.PI * 2);
    pc.clip();
    pc.drawImage(img, 0, 0, W, W);
    pc.restore();

    pc.beginPath();
    pc.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
    pc.strokeStyle = borderColor;
    pc.lineWidth = 3;
    pc.stroke();

    return pin;
  }

  private addEmojiBadge(pin: HTMLCanvasElement, emoji: string): void {
    const W = PROVIDER_PIN_SIZE;
    const cx = W / 2, cy = W / 2;
    const r = W / 2 - 2;
    const badgeR = Math.round(W * 0.15);
    const bx = Math.round(cx + r * Math.cos(Math.PI / 4));
    const by = Math.round(cy + r * Math.sin(Math.PI / 4));

    const pc = pin.getContext('2d')!;
    pc.save();
    pc.shadowColor = 'rgba(0,0,0,0.18)';
    pc.shadowBlur = 4;
    pc.shadowOffsetY = 1;
    pc.beginPath();
    pc.arc(bx, by, badgeR, 0, Math.PI * 2);
    pc.fillStyle = '#fff';
    pc.fill();
    pc.restore();

    pc.font = `${Math.round(W * 0.18)}px serif`;
    pc.textAlign = 'center';
    pc.textBaseline = 'middle';
    // Centre by the glyph's actual ink box — iOS gives some emoji (🎟️) a left bearing.
    const m = pc.measureText(emoji);
    const dx = Number.isFinite(m.actualBoundingBoxLeft) && Number.isFinite(m.actualBoundingBoxRight)
      ? (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2
      : 0;
    pc.fillText(emoji, bx + dx, by + 1);
  }

  // Draws a dark scrim + white "users" SVG icon over an existing pin canvas (group pins).
  private addGroupIconOverlay(pin: HTMLCanvasElement): void {
    const W  = PROVIDER_PIN_SIZE;
    const cx = W / 2, cy = W / 2;
    const pad = 2;
    const cr  = Math.round(W * 0.22); // must match buildCirclePin
    const pc  = pin.getContext('2d')!;

    // Scrim clipped to the same squircle shape as the image
    pc.save();
    pc.beginPath();
    pc.roundRect(pad + 2, pad + 2, W - (pad + 2) * 2, W - (pad + 2) * 2, Math.max(1, cr - 2));
    pc.fillStyle = 'rgba(0, 0, 0, 0.45)';
    pc.fill();
    pc.restore();

    // "Users" icon (Feather-style, 24×24 viewBox) centered in the circle
    const iconSize = Math.round(W * 0.52);
    const scale    = iconSize / 24;
    const tx       = cx - 12 * scale;
    const ty       = cy - 11 * scale;

    pc.save();
    pc.translate(tx, ty);
    pc.scale(scale, scale);
    pc.strokeStyle = '#ffffff';
    pc.lineWidth   = 2.2 / scale;
    pc.lineCap     = 'round';
    pc.lineJoin    = 'round';

    // Primary person (left group)
    pc.stroke(new Path2D('M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'));
    const head = new Path2D(); head.arc(9, 7, 4, 0, Math.PI * 2); pc.stroke(head);
    // Secondary person (right, slightly behind)
    pc.stroke(new Path2D('M23 21v-2a4 4 0 0 0-3-3.87'));
    pc.stroke(new Path2D('M16 3.13a4 4 0 0 1 0 7.75'));

    pc.restore();
  }

  // Fallback group pin when no spot image is available — amber teardrop + users icon.
  private buildGroupFallbackPin(): HTMLCanvasElement {
    const W = PROVIDER_PIN_SIZE;
    const tailH = Math.round(W * ICON_TAIL_H / ICON_CANVAS_SIZE);
    const H = W + tailH;
    const cx = W / 2, cy = W / 2;
    const r  = W / 2 - 2;
    const tailAngle = Math.PI / 8;

    const canvas = document.createElement('canvas');
    canvas.width  = W;
    canvas.height = H;
    const pc = canvas.getContext('2d')!;

    // Teardrop shape filled with brand amber
    pc.save();
    pc.shadowColor   = 'rgba(0,0,0,0.22)';
    pc.shadowBlur    = 8;
    pc.shadowOffsetY = 3;
    pc.beginPath();
    pc.arc(cx, cy, r, Math.PI / 2 + tailAngle, Math.PI / 2 - tailAngle, false);
    pc.lineTo(cx, H - 1);
    pc.closePath();
    pc.fillStyle = '#F4A922';
    pc.fill();
    pc.restore();

    pc.beginPath();
    pc.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
    pc.strokeStyle = '#fff';
    pc.lineWidth   = 3;
    pc.stroke();

    // Users icon centered
    const iconSize = Math.round(W * 0.52);
    const scale    = iconSize / 24;
    const tx       = cx - 12 * scale;
    const ty       = cy - 11 * scale;

    pc.save();
    pc.translate(tx, ty);
    pc.scale(scale, scale);
    pc.strokeStyle = '#fff';
    pc.lineWidth   = 2.2 / scale;
    pc.lineCap     = 'round';
    pc.lineJoin    = 'round';

    pc.stroke(new Path2D('M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'));
    const head = new Path2D(); head.arc(9, 7, 4, 0, Math.PI * 2); pc.stroke(head);
    pc.stroke(new Path2D('M23 21v-2a4 4 0 0 0-3-3.87'));
    pc.stroke(new Path2D('M16 3.13a4 4 0 0 1 0 7.75'));

    pc.restore();
    return canvas;
  }

  private fillRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();
  }

  // Stepped scale of a locality bubble per zoom: 0.52 at the whole-islands view, 1.0 above zoom 12.
  private getLocalityScale(zoom: number): number {
    if (zoom <= 10.5) return 0.52;
    if (zoom <= 11) return 0.62;
    if (zoom <= 11.5) return 0.74;
    if (zoom <= 12) return 0.86;
    return 1.0;
  }

  // Stepped size in px of a single place pin per zoom (14 px dot at the whole-islands view, 52 px once zoomed in); the Icon scale is size / ICON_CANVAS_SIZE.
  private getIconSize(zoom: number): number {
    if (zoom <= 10.8) return 14;
    if (zoom <= 11.5) return 30;
    if (zoom <= 12.3) return 35;
    if (zoom <= 13.3) return 35;
    return 52;
  }

  // ── Route layer ───────────────────────────────────────────

  private setupRouteLayer(): void {
    this.routeLayer = new VectorLayer({ source: this.routeSource, zIndex: 50 });
    // Labels on a separate decluttered layer — OL auto-hides overlapping text while icons always show
    this.routeLabelLayer = new VectorLayer({ source: this.routeLabelSource, zIndex: 51, declutter: true });
    this.map.addLayer(this.routeLayer);
    this.map.addLayer(this.routeLabelLayer);
  }

  /** The open place's neighbours: under the route (zIndex 50), which their layout keeps clear anyway. */
  private setupNearbyPins(): void {
    this.nearbyPins = new PhotoPins<NearbyPlace>(this.map, {
      type: 'nearby-pin',
      zIndex: 40,
      key: n => String(n.location.id),
      lonLat: n => [n.location.lon, n.location.lat],
      name: n => n.location.title,
      image: n => {
        const img = this.rawImageCache.get(n.location.img);
        return img?.complete && img.naturalWidth ? img : undefined;
      },
      obstacles: () => [this.routeLayer!, this.routeLabelLayer!],
    });
    this.nearbyPins.setNamed(this.nearbyExplore);
    this.nearbyPins.setHighlight(this.nearbyHighlightId === null ? null : String(this.nearbyHighlightId));
    this.nearbyPins.setItems(this.nearby);
  }

  /**
   * Explorer spots: under the place pins (zIndex 10) and laid out to stay clear of them, so the
   * map's own places stay the heroes. A spot still waiting for approval (only its author sees
   * it) has a dashed grey ring and a clock.
   */
  private setupSpotPins(): void {
    this.spotPins = new PhotoPins<MapSpot>(this.map, {
      type: 'spot-pin',
      zIndex: 8,
      key: s => s.id,
      lonLat: s => [s.lon, s.lat],
      name: s => s.title,
      image: s => this.spotImage(s),
      look: s => (s.pending ? { ring: '#9ca3af', waiting: true } : { ring: '#fff' }),
      obstacles: () => [this.clusterLayer],
    });
    this.spotPins.setHighlight(this.focusedSpot?.id ?? null);
    this.spotPins.setItems(this.spotList);
    this.updateSpotPins();
  }

  /** A spot's thumbnail from the photo server, loaded once; the pin redraws when it arrives. */
  private spotImage(spot: MapSpot): HTMLImageElement | undefined {
    let img = this.spotImages.get(spot.id);
    if (!img) {
      img = new Image();
      img.crossOrigin = 'anonymous';  // the photo server allows any origin; keeps the map canvas clean
      img.onload = () => this.spotPins?.refresh();
      img.src = spot.thumbUrl;
      this.spotImages.set(spot.id, img);
    }
    return img.complete && img.naturalWidth ? img : undefined;
  }

  // Spots show in mode "always", or in mode "zoomed" past the same zoom where promo pins join (wholeMaltaZoom + PROMO_ZOOM_STEP). Called on moveend and when the mode input changes.
  private updateSpotPins(): void {
    if (!this.spotPins || !this.map) return;
    const zoom = this.map.getView().getZoom() ?? 10;
    const visible = this.spotsMode === 'always'
      || (this.spotsMode === 'zoomed' && zoom >= (this.wholeMaltaZoom() ?? FALLBACK_START_ZOOM) + PROMO_ZOOM_STEP);
    this.spotPins.setVisible(visible);
    if (visible) this.spotPins.layout();
  }

  // Animates to a point and zooms in to at least SPOT_FOCUS_ZOOM; never zooms out.
  private focusOn(spot: { lat: number; lon: number }): void {
    const view = this.map.getView();
    view.animate({ center: getCoordinatesfromLonLat(spot.lon, spot.lat), zoom: Math.max(view.getZoom() ?? 0, SPOT_FOCUS_ZOOM), duration: 500 });
  }

  /** The point a new spot will go: an orange pin, above everything but the route. */
  private drawDraftPin(): void {
    this.draftSource.clear();
    if (!this.draftPoint) return;
    const pin = new Feature({ geometry: new Point(getCoordinatesfromLonLat(this.draftPoint.lon, this.draftPoint.lat)), type: 'draft-pin' });
    pin.setStyle(this.fallbackPinStyle);
    this.draftSource.addFeature(pin);
  }

  /**
   * A press held still on the map (a phone) or a right click (a computer): "found something
   * here?". OpenLayers has no long press of its own; a move or a second finger cancels it.
   */
  private setupLongPress(): void {
    const viewport = this.map.getViewport();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let start: { x: number; y: number } | null = null;
    const cancel = () => { clearTimeout(timer); timer = undefined; start = null; };
    const fire = (clientX: number, clientY: number) => {
      const rect = viewport.getBoundingClientRect();
      const coord = this.map.getCoordinateFromPixel([clientX - rect.left, clientY - rect.top]);
      if (!coord) return;
      const [lon, lat] = getCoordinatesfromPixel(coord);
      this.ngZone.run(() => this.mapLongPress.emit({ lat, lon }));
    };
    viewport.addEventListener('pointerdown', (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !e.isPrimary || this._pickModeActive) { cancel(); return; }
      cancel();
      start = { x: e.clientX, y: e.clientY };
      timer = setTimeout(() => { if (start) fire(start.x, start.y); cancel(); }, LONG_PRESS_MS);
    });
    viewport.addEventListener('pointermove', (e: PointerEvent) => {
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > LONG_PRESS_SLOP_PX) cancel();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => viewport.addEventListener(t, cancel));
    viewport.addEventListener('contextmenu', (e: MouseEvent) => {
      e.preventDefault();
      if (!this._pickModeActive) fire(e.clientX, e.clientY);
    });
  }

  private setupMeetingLayer(): void {
    this.map.addLayer(new VectorLayer({ source: this.meetingSource, zIndex: 60 }));
    if (this._meetingPoint) this.drawMeetingPoint(this._meetingPoint);
  }

  private drawMeetingPoint(p: { lat: number; lon: number } | null): void {
    this.meetingSource.clear();
    if (!p) return;
    const pin = makePinCanvas('#F4A922');
    const composite = this.buildPillPin(pin, 'Meeting point');
    const marker = new Feature({
      geometry: new Point(getCoordinatesfromLonLat(p.lon, p.lat)),
      type: 'meeting-point',
      meetingPoint: p,
    });
    marker.setStyle(new Style({
      image: new Icon({
        img: composite,
        size: [composite.width, composite.height],
        scale: 1,
        anchor: [0.5, 1.0],
        anchorXUnits: 'fraction',
        anchorYUnits: 'fraction',
      }),
    }));
    this.meetingSource.addFeature(marker);
  }

  private drawRoute(location: Location): void {
    this.routeSource.clear();
    this.routeLabelSource.clear();
    if (location.routes && location.routes.length >= 2) {
      this.drawAllRoutesForLocation(location);
    } else {
      const points = location.mapPoints ?? [];
      const { graphics, labels } = buildRouteFeatures(points);
      this.hasRouteFeatures = graphics.length > 0;
      if (this.hasRouteFeatures) {
        this.routeSource.addFeatures(graphics);
        this.routeLabelSource.addFeatures(labels);
      } else {
        this.routeSource.addFeature(this.heroPin(location));
      }
    }
  }

  private drawAllRoutesForLocation(location: Location): void {
    let anyFeatures = false;
    const route0Last = location.routes![0].mapPoints.at(-1);
    // Draw in reverse order so route 0 is added last and renders on top.
    // When paths overlap (e.g. identical routes), the primary route (0) stays visible.
    [...location.routes!].reverse().forEach((route, reversedI) => {
      const i = location.routes!.length - 1 - reversedI;
      const color = ROUTE_COLORS[i % ROUTE_COLORS.length];
      const thisLast = route.mapPoints.at(-1);
      const sharedDest = i > 0 && !!thisLast && !!route0Last
        && thisLast.lon === route0Last.lon && thisLast.lat === route0Last.lat;
      const { graphics, labels } = buildRouteFeatures(route.mapPoints, { lineColor: color, skipEndPin: sharedDest, skipSegmentColors: true });
      if (graphics.length > 0) {
        this.routeSource.addFeatures(graphics);
        anyFeatures = true;
      }
      this.routeLabelSource.addFeatures(labels);
    });
    this.hasRouteFeatures = anyFeatures;
    if (!anyFeatures) {
      this.routeSource.addFeature(this.heroPin(location));
    }
  }

  drawAllRoutes(): void {
    if (!this.currentLocation) return;
    this.routeSource.clear();
    this.routeLabelSource.clear();
    this.drawAllRoutesForLocation(this.currentLocation);
    this.nearbyPins?.layout();
    if (this.hasRouteFeatures) {
      this.map.getView().fit(this.routeSource.getExtent(), {
        padding: [90, 70, 80, 40], duration: 450, maxZoom: 15,
      });
    }
  }

  private clearRoute(): void {
    this.routeSource.clear();
    this.routeLabelSource.clear();
    this.currentLocation = null;
    this.hasRouteFeatures = false;
    this.clusterLayer.setVisible(true);
    if (!this.compassMode) {
      this.map.getView().animate({ rotation: 0, duration: 400 });
    }
  }

  setRoute(points: MapPoint[]): void {
    this.routeSource.clear();
    this.routeLabelSource.clear();
    const { graphics, labels } = buildRouteFeatures(points);
    this.hasRouteFeatures = graphics.length > 0;
    if (this.hasRouteFeatures) {
      this.routeSource.addFeatures(graphics);
      this.routeLabelSource.addFeatures(labels);
      this.map.getView().fit(this.routeSource.getExtent(), {
        padding: [90, 70, 80, 40], duration: 450, maxZoom: 15,
      });
    } else if (this.currentLocation) {
      this.routeSource.addFeature(this.heroPin(this.currentLocation));
    }
    this.nearbyPins?.layout();
  }

  /**
   * Re-frames the open place. Order: a pending fitPoint (route plus that point), the Nearby view,
   * the route itself when it has one, else the place with its closest neighbours (two on a phone,
   * every one within NEARBY_FRAME_KM when the map is at least WIDE_MAP_PX wide), else the place
   * centred at zoom 14. Called by the shell (map-bridge refitRoute) and by PanelResize after a drag.
   */
  refitRoute(): void {
    if (!this.currentLocation) return;
    if (this.pendingFitPoint) {
      const p = this.pendingFitPoint;
      this.pendingFitPoint = null;
      this.fitRouteAndPoint(p.lat, p.lon);
      return;
    }
    if (this.nearbyExplore && this.nearby.length) {
      this.fitWithNeighbours(this.nearby, NEARBY_EXPLORE_PADDING);
      return;
    }
    if (this.hasRouteFeatures) {
      // The route is the hero: framed on its own, neighbours show where they fall around it.
      this.map.getView().fit(this.routeSource.getExtent(), {
        padding: [90, 70, 80, 40],
        duration: 450,
        maxZoom: 15,
      });
      return;
    }
    // A place with no route is framed with its closest neighbours, so it never sits alone on an
    // empty map: the nearest two on a phone, every one that close where the map is wide. With
    // none close by it is centred, a little low so its pin and name clear the Back button.
    const wide = (this.map.getSize()?.[0] ?? 0) >= WIDE_MAP_PX;
    const near = this.nearby.filter(n => n.km <= NEARBY_FRAME_KM);
    const close = wide ? near : near.slice(0, NEARBY_FRAME_COUNT);
    if (close.length) {
      this.fitWithNeighbours(close, NEARBY_FRAME_PADDING);
    } else {
      const [x, y] = this.getLocationMapCoordinates(this.currentLocation);
      const view = this.map.getView();
      const lift = (HERO_HEADROOM_PX / 2) * (view.getResolutionForZoom(14) ?? 0);
      view.animate({ center: [x, y + lift], zoom: 14, duration: 450 });
    }
  }

  /** Brings a tapped pin up out of the way of the preview card that is about to open over the map's bottom. */
  private keepAbovePreview(coord: number[]): void {
    const size = this.map.getSize();
    const view = this.map.getView();
    const pixel = this.map.getPixelFromCoordinate(coord);
    const center = view.getCenter();
    const res = view.getResolution();
    if (!size || !pixel || !center || !res) return;
    const tabs = (this.currentLocation?.routes?.length ?? 0) >= 2 ? ROUTE_TABS_PX : 0;
    const lowest = size[1] - NEARBY_PREVIEW_CLEARANCE_PX - tabs;
    if (pixel[1] <= lowest) return;
    view.animate({ center: [center[0], center[1] - (pixel[1] - lowest) * res], duration: 300 });
  }

  /** Frames the open place (its route, or its pin) together with these neighbours. */
  private fitWithNeighbours(neighbours: NearbyPlace[], padding: number[]): void {
    const view = this.map.getView();
    const coords = neighbours.map(n => getCoordinatesfromLonLat(n.location.lon, n.location.lat));
    let hero: number[] | null = null;
    if (this.hasRouteFeatures) {
      const [x1, y1, x2, y2] = this.routeSource.getExtent();
      coords.push([x1, y1], [x2, y2]);
    } else if (this.currentLocation) {
      hero = this.getLocationMapCoordinates(this.currentLocation);
      coords.push(hero);
    }
    let extent = boundingExtent(coords);
    // The photo pin and its name stand ~100px above the point and reach ~60px to each side:
    // pixels, whose size on the map depends on the zoom the fit picks. Reserve them at the
    // resolution the fit lands on (two passes, since the reserve itself widens the frame a little).
    const size = this.map.getSize();
    if (hero && size) {
      const [top, right, bottom, left] = padding;
      const box = [size[0] - left - right, size[1] - top - bottom];
      const floor = view.getResolutionForZoom(15);
      for (let i = 0; i < 2; i++) {
        const res = Math.max(view.getResolutionForExtent(extent, box), floor);
        const up = hero[1] + HERO_HEADROOM_PX * res, half = HERO_HALF_WIDTH_PX * res;
        extent = boundingExtent([...coords, [hero[0] - half, up], [hero[0] + half, up]]);
      }
    }
    view.fit(extent, { padding, duration: 450, maxZoom: 15 });
  }

  /**
   * The open place's own pin when it has no route: its photo in a gold ring with its name, the
   * same pin the map uses everywhere but larger, so it reads as the place against its neighbours.
   * The plain orange pin stands in until the photo is decoded.
   */
  private heroPin(location: Location): Feature {
    const pin = new Feature({ geometry: new Point(this.getLocationMapCoordinates(location)), type: 'hero-pin' });
    pin.setStyle(() => {
      let canvas = this.heroCanvasCache.get(location.id);
      if (!canvas) {
        const img = this.rawImageCache.get(location.img);
        if (!img?.complete || !img.naturalWidth) return this.fallbackPinStyle;
        canvas = this.buildPillPin(this.buildTeardropPin(img, ICON_CANVAS_SIZE, '#F4A922'), location.title, true);
        this.heroCanvasCache.set(location.id, canvas);
      }
      return new Style({
        image: new Icon({
          img: canvas,
          size: [canvas.width, canvas.height],
          scale: HERO_PIN_PX / ICON_CANVAS_SIZE,
          anchor: [0.5, 1.0],
          anchorXUnits: 'fraction',
          anchorYUnits: 'fraction',
        }),
        zIndex: 10,
      });
    });
    return pin;
  }

  fitRouteAndPoint(lat: number, lon: number): void {
    const providerCoord = fromLonLat([lon, lat]) as [number, number];
    if (this.hasRouteFeatures) {
      const re = this.routeSource.getExtent();
      const extent = boundingExtent([[re[0], re[1]], [re[2], re[3]], providerCoord]);
      this.map.getView().fit(extent, { padding: [80, 40, 80, 40], duration: 600, maxZoom: 15 });
    } else if (this.currentLocation) {
      const locCoord = fromLonLat([this.currentLocation.lon, this.currentLocation.lat]) as [number, number];
      const extent = boundingExtent([locCoord, providerCoord]);
      this.map.getView().fit(extent, { padding: [80, 80, 80, 80], maxZoom: 15, duration: 600 });
    } else {
      this.map.getView().animate({ center: providerCoord, zoom: 14, duration: 450 });
    }
  }

  // ── GPS location layer ────────────────────────────────────

  // GPS dot layer. The watch starts at load only when the visitor has already allowed location for the site; a first
  // visit never meets a location prompt before seeing a pin: the prompt comes from the locate button (locateMe).
  private setupLocationLayer(): void {
    const source = new VectorSource();
    this.map.addLayer(new VectorLayer({ source, zIndex: 200 }));
    this.tracker = new LocationTracker(source, this.map, {
      showHeadingCone: true,
      followZoom: 15,
      onPositionUpdate: (lat, lon) => this.gpsCoord.emit({ lat, lon }),
    });
    void this.startTrackerIfAllowed();
    this.setupCompass();
  }

  /** Starts the GPS watch at once when location is already allowed (Permissions API); otherwise waits for a tap. */
  private async startTrackerIfAllowed(): Promise<void> {
    const status = await navigator.permissions?.query({ name: 'geolocation' as PermissionName }).catch(() => null);
    if (status?.state === 'granted' && this.tracker && !this.tracker.isWatching) this.tracker.start();
  }

  // Releases the GPS tracker and the orientation listeners. The OpenLayers map itself is not disposed (no setTarget(null)).
  ngOnDestroy(): void {
    this.tracker?.destroy();
    this.setCompassListeners(false);
    clearTimeout(this.locationDeniedTimer);
  }

  // ── Compass ───────────────────────────────────────────────

  // Builds the two orientation handlers: deviceorientationabsolute (Android) and deviceorientation (iOS
  // webkitCompassHeading, else alpha when no absolute event came in the last 200 ms). They are attached only while
  // compass mode is on (setCompassListeners), so the sensors and change detection rest while the visitor just looks.
  private setupCompass(): void {
    let lastAbsoluteTs = 0;

    // `heading` is a compass heading: degrees clockwise from north.
    const applyHeading = (heading: number) => {
      if (!this.compassMode) return;
      this.map.getView().setRotation(-(heading * Math.PI) / 180);
    };

    // The W3C alpha grows counter-clockwise, so the clockwise compass heading is 360 - alpha. (Passing alpha as is
    // turned the map the right way only facing north or south, mirrored facing east or west.)
    const absoluteHandler = (e: Event) => {
      const oe = e as DeviceOrientationEvent;
      if (oe.alpha == null) return;
      lastAbsoluteTs = Date.now();
      applyHeading(360 - oe.alpha);
    };

    const relativeHandler = (e: DeviceOrientationEvent) => {
      if ((e as any).webkitCompassHeading != null) {
        applyHeading((e as any).webkitCompassHeading);   // iOS: already clockwise from north
      } else if (Date.now() - lastAbsoluteTs > 200 && e.alpha != null) {
        applyHeading(360 - e.alpha);
      }
    };

    this.absoluteHandler = absoluteHandler;
    this.relativeHandler = relativeHandler;
  }

  private compassListening = false;

  /** Attaches or removes the orientation listeners (idempotent). */
  private setCompassListeners(on: boolean): void {
    if (on === this.compassListening || !this.absoluteHandler || !this.relativeHandler) return;
    this.compassListening = on;
    if (on) {
      window.addEventListener('deviceorientationabsolute' as any, this.absoluteHandler, true);
      window.addEventListener('deviceorientation', this.relativeHandler, true);
    } else {
      window.removeEventListener('deviceorientationabsolute' as any, this.absoluteHandler, true);
      window.removeEventListener('deviceorientation', this.relativeHandler, true);
    }
  }

  // Compass button. Compass on: turn off and face north. Map rotated by hand: face north. Otherwise ask the iOS motion permission (no-op elsewhere) and turn compass mode on.
  async toggleCompass(): Promise<void> {
    this.controlTapped.emit();
    if (this.compassMode) {
      this.compassMode = false;
      this.setCompassListeners(false);
      this.map.getView().animate({ rotation: 0, duration: 300 });
      return;
    }
    if (this.isRotated) {
      this.map.getView().animate({ rotation: 0, duration: 300 });
      return;
    }
    const iosRequest = (DeviceOrientationEvent as any).requestPermission;
    if (typeof iosRequest === 'function') {
      const state = await iosRequest().catch(() => 'denied');
      if (state !== 'granted') return;
    }
    this.compassMode = true;
    this.setCompassListeners(true);
  }

  // ── Public API ────────────────────────────────────────────

  updateSize(): void {
    this.map?.updateSize();
  }

  locationDenied = false;
  private locationDeniedTimer?: ReturnType<typeof setTimeout>;

  // Locate button: uses the tracker's last fix, else a one-off getCurrentPosition (the browser's location prompt on a
  // first visit). Once a position comes back the watch starts, so the dot keeps following; a refusal shows the
  // "location denied" toast for 4 s.
  locateMe(): void {
    this.controlTapped.emit();
    const last = this.tracker?.lastCoord;
    if (last) {
      this.fitGpsAndLocation(last);
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const coord = this.tracker?.lastCoord
          ?? fromLonLat([pos.coords.longitude, pos.coords.latitude]) as [number, number];
        this.fitGpsAndLocation(coord);
        this.gpsCoord.emit({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        if (this.tracker && !this.tracker.isWatching) this.tracker.start();
      }, () => this.showLocationDenied());
    } else {
      this.showLocationDenied();
    }
  }

  // With a place open, frames you and the place together; otherwise centres on you at zoom 15.
  private fitGpsAndLocation(gpsCoord: [number, number]): void {
    if (this.selectedLocation) {
      const locCoord = fromLonLat([this.selectedLocation.lon, this.selectedLocation.lat]) as [number, number];
      const extent = boundingExtent([gpsCoord, locCoord]);
      this.map.getView().fit(extent, { padding: [80, 80, 80, 80], maxZoom: 15, duration: 600 });
    } else {
      this.map.getView().animate({ center: gpsCoord, zoom: 15, duration: 400 });
    }
  }

  private showLocationDenied(): void {
    this.locationDenied = true;
    clearTimeout(this.locationDeniedTimer);
    this.locationDeniedTimer = setTimeout(() => { this.locationDenied = false; }, 4000);
  }

  clickon(data: Location): void {
    this.locationSelected.emit(data);
  }

  // ── Helpers ───────────────────────────────────────────────

  // A place's anchor: the Destination point of its first route (or its last map point), else its own lat/lon.
  private getLocationMapCoordinates(location: Location): number[] {
    const points = location.routes?.[0]?.mapPoints ?? location.mapPoints;
    if (points?.length) {
      const dest = points.find(p => p.type === MapPointType.Destination) ?? points[points.length - 1];
      return getCoordinatesfromLonLat(dest.lon, dest.lat);
    }
    return getCoordinatesfromLonLat(location.lon, location.lat);
  }

  private getMaltaViewCoordinates(): number[] {
    return getCoordinatesfromLonLat(this.maltaCoordinates[0], this.maltaCoordinates[1]);
  }
}
