import {
  events,
  getEventVenuePins,
  upcomingEvents
} from "./chunk-UTM6DRQ3.js";
import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  NavigationService
} from "./chunk-ZIKM2YN6.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  SeoService
} from "./chunk-H2HBA2VS.js";
import {
  getExperiencePins
} from "./chunk-H5POPVJJ.js";
import {
  MapBridgeService
} from "./chunk-53LBJKO4.js";
import "./chunk-CGQMASCW.js";
import "./chunk-QD6JTEKE.js";
import "./chunk-4CG2YBOQ.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import {
  isTopPlacesKey
} from "./chunk-7GAP36IM.js";
import {
  takeUntilDestroyed
} from "./chunk-VBEFZ6GR.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-4VTL5EBL.js";
import {
  DestroyRef,
  PLATFORM_ID,
  effect,
  inject,
  isPlatformBrowser,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent
} from "./chunk-RMIAQS63.js";
import "./chunk-TWWAJFRB.js";

// src/app/map/features/map/explore/map-explore.component.ts
var MapExploreComponent = class _MapExploreComponent {
  // Effect: turns the bridge's mapLayers (set by the filter chips) into what the map shows. Past events drop out once, at construction (the list is not re-evaluated while the page stays open).
  constructor() {
    this.mapProviders = providers.filter((p) => p.showOnMap && p.lat && p.lon);
    this.platformId = inject(PLATFORM_ID);
    this.destroyRef = inject(DestroyRef);
    this.seo = inject(SeoService);
    this.bridge = inject(MapBridgeService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.nav = inject(NavigationService);
    const allProviders = providers;
    const allEvents = upcomingEvents(events, /* @__PURE__ */ new Date());
    effect(() => {
      const layers = this.bridge.mapLayers();
      this.bridge.showGems.set(layers.gems);
      this.bridge.experiencePins.set(layers.experiences ? getExperiencePins(allProviders) : []);
      this.bridge.eventVenuePins.set(layers.events && FEATURES.EVENTS ? getEventVenuePins(allEvents) : []);
      this.bridge.spotsShown.set(!layers.spots ? "off" : layers.gems ? "zoomed" : "always");
    });
  }
  // Order: legacy-URL redirects first (they return early), then explore mode and the subscriptions. Taps on experience/event/provider pins are handled by the shell, not here.
  ngOnInit() {
    this.seo.setPage("map");
    if (!isPlatformBrowser(this.platformId))
      return;
    const params = this.route.snapshot.queryParamMap;
    const locId = params.get("locationId") ? parseInt(params.get("locationId"), 10) : null;
    const title = params.get("title");
    const backTo = params.get("backTo");
    if (locId) {
      const loc = locations.find((l) => l.id === locId) ?? null;
      if (loc) {
        const queryParams = backTo ? { backTo } : {};
        this.router.navigate(["/malta/locations", loc.slug], { replaceUrl: true, queryParams });
        return;
      }
    }
    if (title) {
      const loc = locations.find((l) => encodeURIComponent(l.title) === title || encodeURIComponent(l.title.replace(" ", "-")) === title) ?? null;
      if (loc) {
        const queryParams = backTo ? { backTo } : {};
        this.router.navigate(["/malta/locations", loc.slug], { replaceUrl: true, queryParams });
        return;
      }
    }
    this.bridge.enterExploreMode(this.mapProviders, this.resolveBackBtn(backTo));
    this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.nav.back(params));
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.router.navigate(["/malta/locations", loc.slug]);
    });
  }
  resolveBackBtn(backTo) {
    if (isTopPlacesKey(backTo))
      return { label: "Back to list", accent: true };
    if (backTo === "list")
      return { label: "Back", accent: true };
    return null;
  }
  static {
    this.\u0275fac = function MapExploreComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapExploreComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapExploreComponent, selectors: [["app-map-explore"]], decls: 0, vars: 0, template: function MapExploreComponent_Template(rf, ctx) {
    }, styles: ["\n\n/*# sourceMappingURL=map-explore.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapExploreComponent, { className: "MapExploreComponent", filePath: "src/app/map/features/map/explore/map-explore.component.ts", lineNumber: 33 });
})();
export {
  MapExploreComponent
};
//# sourceMappingURL=chunk-RXL6UXBI.js.map
