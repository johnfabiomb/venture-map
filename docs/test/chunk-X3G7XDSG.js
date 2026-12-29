import {
  NavigationService
} from "./chunk-T3YWNPXP.js";
import {
  events,
  getEventVenuePins,
  upcomingEvents
} from "./chunk-JGKEDGZR.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  SeoService
} from "./chunk-COSIHKUL.js";
import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  getExperiencePins
} from "./chunk-F6N7FLBJ.js";
import "./chunk-QG6YI6MV.js";
import {
  MapBridgeService
} from "./chunk-JVIUO4AB.js";
import {
  locations
} from "./chunk-U2MBTQKN.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-EV3GYCRN.js";
import {
  takeUntilDestroyed
} from "./chunk-RGFBAFU4.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import {
  DestroyRef,
  PLATFORM_ID,
  effect,
  inject,
  isPlatformBrowser,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent
} from "./chunk-DSIKVVGE.js";
import "./chunk-TWWAJFRB.js";

// src/app/map/features/map/explore/map-explore.component.ts
var MapExploreComponent = class _MapExploreComponent {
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
    });
  }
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
    if (backTo === "30-places-2026")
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapExploreComponent, { className: "MapExploreComponent", filePath: "src/app/map/features/map/explore/map-explore.component.ts", lineNumber: 23 });
})();
export {
  MapExploreComponent
};
//# sourceMappingURL=chunk-X3G7XDSG.js.map
