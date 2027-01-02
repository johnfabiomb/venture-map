import {
  searchLocations
} from "./chunk-JM3KI47J.js";
import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  ExperienceCardComponent
} from "./chunk-TEZBL7QL.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  getAllExperiences,
  getExperiencePins,
  isDiscountValid,
  resolveExperienceDiscount
} from "./chunk-2WY2EEL5.js";
import {
  MapBridgeService,
  haversineKm
} from "./chunk-WFDKVOBO.js";
import {
  FILTER_OPTIONS,
  difficultyColor,
  formatArea,
  matchesFilter
} from "./chunk-CGQMASCW.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import "./chunk-QD6JTEKE.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import "./chunk-FEA5G2QH.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RRMHTLCD.js";
import {
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import "./chunk-2SLMQRIO.js";

// src/app/map/features/map/list/location-list.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _c1 = () => ({ backTo: "list" });
var _forTrack0 = ($index, $item) => $item.id;
function LocationListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function LocationListComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    \u0275\u0275element(1, "app-icon", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 13)("stroke", 2.5);
  }
}
function LocationListComponent_Conditional_8_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 18);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 14);
  }
}
function LocationListComponent_Conditional_8_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 19);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 14);
  }
}
function LocationListComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function LocationListComponent_Conditional_8_For_2_Template_button_click_0_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setSort(s_r4.id));
    });
    \u0275\u0275template(1, LocationListComponent_Conditional_8_For_2_Case_1_Template, 1, 1, "app-icon", 18)(2, LocationListComponent_Conditional_8_For_2_Case_2_Template, 1, 1, "app-icon", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const s_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.sortMode() === s_r4.id && (s_r4.id !== "distance" || !!ctx_r1.gps()));
    \u0275\u0275property("disabled", s_r4.id === "distance" && ctx_r1.locating());
    \u0275\u0275attribute("aria-pressed", ctx_r1.sortMode() === s_r4.id);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = s_r4.id) === "distance" ? 1 : tmp_14_0 === "rating" ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r4.id === "distance" && ctx_r1.locating() ? "Finding you..." : s_r4.label, " ");
  }
}
function LocationListComponent_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "Location is off for this site. Turn it on in your browser settings to see what is closest.");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, LocationListComponent_Conditional_8_For_2_Template, 4, 6, "button", 15, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, LocationListComponent_Conditional_8_Conditional_3_Template, 2, 0, "p", 16);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sorts);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.locateFailed() ? 3 : -1);
  }
}
function LocationListComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function LocationListComponent_For_11_Template_button_click_0_listener() {
      const f_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFilter(f_r6.id));
    });
    \u0275\u0275element(1, "app-icon", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("chip--deals", f_r6.id === "deals")("active", ctx_r1.activeFilter() === f_r6.id);
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeFilter() === f_r6.id);
    \u0275\u0275advance();
    \u0275\u0275property("name", f_r6.icon)("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r6.label, " ");
  }
}
function LocationListComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function LocationListComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.browseDeals());
    });
    \u0275\u0275elementStart(1, "span", 23)(2, "span", 24);
    \u0275\u0275element(3, "app-icon", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span")(5, "span", 26);
    \u0275\u0275text(6, "Local deals in Malta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 27);
    \u0275\u0275text(8, "Boat trips, activities and more with a discount code");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 28);
    \u0275\u0275text(10, "View all ");
    \u0275\u0275element(11, "app-icon", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(8);
    \u0275\u0275property("size", 13)("stroke", 2.5);
  }
}
function LocationListComponent_For_15_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275element(1, "app-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 12)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.ratingAvg.toFixed(1), " ");
  }
}
function LocationListComponent_For_15_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r9.distance);
  }
}
function LocationListComponent_For_15_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "hidden gem");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_For_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275element(1, "img", 32);
    \u0275\u0275elementStart(2, "span", 33)(3, "span", 34)(4, "span", 35);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, LocationListComponent_For_15_Conditional_0_Conditional_6_Template, 3, 3, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 37)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, LocationListComponent_For_15_Conditional_0_Conditional_10_Template, 2, 1, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 39)(12, "span", 40);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, LocationListComponent_For_15_Conditional_0_Conditional_14_Template, 2, 0, "span", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_17_0;
    const item_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c0, item_r9.data.slug))("queryParams", \u0275\u0275pureFunction0(15, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_13_0 = item_r9.data.thumb) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : item_r9.data.img, \u0275\u0275sanitizeUrl)("alt", item_r9.data.title);
    \u0275\u0275attribute("srcset", item_r9.data.thumb && item_r9.data.card ? item_r9.data.thumb + " 120w, " + item_r9.data.card + " 600w" : null);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r9.data.title);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_17_0 = item_r9.rating) ? 6 : -1, tmp_17_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r9.area);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.distance ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r1.difficultyColor(item_r9.data.difficulty));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r9.data.difficulty);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.data.hidden ? 14 : -1);
  }
}
function LocationListComponent_For_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-experience-card", 43);
    \u0275\u0275listener("selected", function LocationListComponent_For_15_Conditional_1_Template_app_experience_card_selected_0_listener() {
      \u0275\u0275restoreView(_r10);
      const item_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExperience(item_r9.data));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("experience", item_r9.data.experience)("provider", item_r9.data.provider);
  }
}
function LocationListComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, LocationListComponent_For_15_Conditional_0_Template, 15, 16, "a", 30)(1, LocationListComponent_For_15_Conditional_1_Template, 1, 2, "app-experience-card", 31);
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275conditional(item_r9.type === "location" ? 0 : 1);
  }
}
function LocationListComponent_ForEmpty_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "No deals available right now.");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_ForEmpty_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 44);
    \u0275\u0275listener("click", function LocationListComponent_ForEmpty_16_Conditional_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.searchQuery.set("");
      return \u0275\u0275resetView(ctx_r1.activeFilter.set(null));
    });
    \u0275\u0275text(3, "Show all places");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("No place matches", ctx_r1.searchQuery().trim() ? ' "' + ctx_r1.searchQuery().trim() + '"' : " this filter", ".");
  }
}
function LocationListComponent_ForEmpty_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, LocationListComponent_ForEmpty_16_Conditional_1_Template, 2, 0, "p")(2, LocationListComponent_ForEmpty_16_Conditional_2_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeFilter() === "deals" ? 1 : 2);
  }
}
var SORTS = [
  { id: "distance", label: "Near me" },
  { id: "rating", label: "Top rated" },
  { id: "alpha", label: "A-Z" }
];
function formatDistance(km) {
  return km < 1 ? `${Math.round(km * 1e3)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}
var LocationListComponent = class _LocationListComponent {
  constructor() {
    this.allLocations = locations;
    this.allProviders = providers;
    this.FEATURES = FEATURES;
    this.sorts = SORTS;
    this.filters = FEATURES.PROMOTIONS ? FILTER_OPTIONS : FILTER_OPTIONS.filter((f) => f.id !== "deals");
    this.platformId = inject(PLATFORM_ID);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.seo = inject(SeoService);
    this.community = inject(CommunityService);
    this.bridge = inject(MapBridgeService);
    this.activeFilter = signal(null);
    this.sortMode = signal(this.bridge.lastGps() ? "distance" : "rating");
    this.searchQuery = signal("");
    this.locating = signal(false);
    this.locateFailed = signal(false);
    this.gps = this.bridge.lastGps;
    this.activeExperiences = computed(() => getAllExperiences(this.allProviders).filter(({ experience, provider }) => {
      const d = resolveExperienceDiscount(experience, provider);
      return !d || isDiscountValid(d);
    }));
    this.dealLocationIds = computed(() => new Set(this.activeExperiences().flatMap(({ experience }) => experience.spots.flatMap((s) => s.nearLocationIds ?? []))));
    this.filteredLocations = computed(() => {
      const q = this.searchQuery().trim();
      const filter = this.activeFilter();
      const gps = this.gps();
      const mode = this.sortMode();
      const ratings = this.community.ratings();
      const dealIds = this.dealLocationIds();
      let list = q ? searchLocations(this.allLocations, q, this.allLocations.length) : [...this.allLocations];
      if (filter)
        list = list.filter((loc) => matchesFilter(loc, filter, { dealLocationIds: dealIds }));
      if (q)
        return list;
      if (mode === "distance" && gps) {
        return list.map((loc) => ({ loc, dist: haversineKm(gps.lat, gps.lon, loc.lat, loc.lon) })).sort((a, b) => a.dist - b.dist).map((x) => x.loc);
      }
      if (mode === "alpha")
        return list.sort((a, b) => a.title.localeCompare(b.title));
      const score = (loc) => {
        const r = ratings.get(loc.slug);
        return r && r.ratingAvg !== null && r.ratingCount > 0 ? 10 + r.ratingAvg + Math.min(r.ratingCount, 50) / 1e3 : loc.rating ?? 0;
      };
      return list.sort((a, b) => score(b) - score(a));
    });
    this.displayList = computed(() => {
      const locs = this.filteredLocations();
      const gps = this.gps();
      const ratings = this.community.ratings();
      const experiences = this.activeExperiences();
      if (this.activeFilter() === "deals") {
        return experiences.map((e) => ({ type: "experience", data: e }));
      }
      const toItem = (loc) => {
        const r = ratings.get(loc.slug);
        return {
          type: "location",
          data: loc,
          area: formatArea(loc),
          distance: gps ? formatDistance(haversineKm(gps.lat, gps.lon, loc.lat, loc.lon)) : null,
          rating: r && r.ratingAvg !== null && r.ratingCount > 0 ? r : null
        };
      };
      if (!FEATURES.PROMOTIONS || experiences.length === 0 || this.searchQuery().trim()) {
        return locs.map(toItem);
      }
      const result = [];
      let ei = 0;
      for (let i = 0; i < locs.length; i++) {
        result.push(toItem(locs[i]));
        if ((i + 1) % 4 === 0) {
          result.push({ type: "experience", data: experiences[ei % experiences.length] });
          ei++;
        }
      }
      return result;
    });
    this.count = computed(() => this.activeFilter() === "deals" ? this.activeExperiences().length : this.filteredLocations().length);
  }
  // Panel mode: the map keeps showing experience pins while the list is open. Loads CommunityService ratings; a tap on a pin opens the place with backTo=list.
  ngOnInit() {
    this.seo.setPage("list");
    if (!isPlatformBrowser(this.platformId))
      return;
    this.bridge.enterPanelMode([]);
    this.bridge.experiencePins.set(getExperiencePins(providers));
    void this.community.loadRatings();
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.router.navigate(["/malta/locations", loc.slug], { queryParams: { backTo: "list" } });
    });
  }
  toggleFilter(id) {
    this.activeFilter.update((current) => current === id ? null : id);
  }
  setSort(mode) {
    if (mode === "distance") {
      this.nearMe();
      return;
    }
    this.sortMode.set(mode);
  }
  /** Sort by distance, asking for the position only now, when the visitor asked for it. */
  nearMe() {
    this.locateFailed.set(false);
    if (this.gps()) {
      this.sortMode.set("distance");
      return;
    }
    if (!isPlatformBrowser(this.platformId) || !navigator.geolocation) {
      this.locateFailed.set(true);
      return;
    }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition((pos) => {
      this.locating.set(false);
      this.bridge.reportGps({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      this.sortMode.set("distance");
    }, () => {
      this.locating.set(false);
      this.locateFailed.set(true);
    }, { maximumAge: 6e4, timeout: 1e4 });
  }
  difficultyColor(difficulty) {
    return difficultyColor(difficulty);
  }
  openExperience(entry) {
    this.router.navigate(["/malta/experiences", entry.experience.id]);
  }
  browseDeals() {
    this.router.navigate(["/malta/deals"], { queryParams: { backTo: "list" } });
  }
  goToMap() {
    this.router.navigate(["/malta"]);
  }
  static {
    this.\u0275fac = function LocationListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocationListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationListComponent, selectors: [["app-location-list"]], decls: 17, vars: 7, consts: [["title", "Places in Malta", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], ["panelActions", "", 1, "list-count"], [1, "controls"], [1, "search-wrap"], ["name", "search", 1, "search-icon", 3, "size"], ["type", "search", "enterkeyhint", "search", "placeholder", "Search a place, an area, a cave...", "aria-label", "Search places", "autocomplete", "off", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "search-clear"], [1, "filter-chips"], ["type", "button", 1, "chip", 3, "chip--deals", "active"], [1, "location-list"], ["type", "button", 1, "deals-banner"], [1, "empty"], ["type", "button", "aria-label", "Clear search", 1, "search-clear", 3, "click"], ["name", "close", 3, "size", "stroke"], ["role", "group", "aria-label", "Sort places", 1, "sort-seg"], ["type", "button", 3, "active", "disabled"], [1, "locate-note"], ["type", "button", 3, "click", "disabled"], ["name", "locate", 3, "size"], ["name", "star", 3, "size"], ["type", "button", 1, "chip", 3, "click"], [3, "name", "size"], ["type", "button", 1, "deals-banner", 3, "click"], [1, "deals-banner__left"], [1, "deals-banner__icon"], ["name", "tag", 3, "size"], [1, "deals-banner__title"], [1, "deals-banner__sub"], [1, "deals-banner__cta"], ["name", "forward", 3, "size", "stroke"], [1, "loc-card", 3, "routerLink", "queryParams"], [3, "experience", "provider"], ["sizes", "72px", "loading", "lazy", "decoding", "async", 1, "loc-thumb", 3, "src", "alt"], [1, "loc-info"], [1, "loc-top"], [1, "loc-title"], ["title", "Rated by explorers", 1, "loc-rating"], [1, "loc-meta"], [1, "loc-distance"], [1, "loc-badges"], [1, "badge"], [1, "badge", "badge--hidden"], ["name", "star", 3, "size", "filled"], [3, "selected", "experience", "provider"], ["type", "button", 1, "empty__btn", 3, "click"]], template: function LocationListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function LocationListComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.goToMap();
        })("dragStart", function LocationListComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function LocationListComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function LocationListComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function LocationListComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function LocationListComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function LocationListComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275elementStart(1, "span", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "label", 3);
        \u0275\u0275element(5, "app-icon", 4);
        \u0275\u0275elementStart(6, "input", 5);
        \u0275\u0275listener("ngModelChange", function LocationListComponent_Template_input_ngModelChange_6_listener($event) {
          return ctx.searchQuery.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, LocationListComponent_Conditional_7_Template, 2, 2, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, LocationListComponent_Conditional_8_Template, 4, 1);
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275repeaterCreate(10, LocationListComponent_For_11_Template, 3, 8, "button", 8, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 9);
        \u0275\u0275template(13, LocationListComponent_Conditional_13_Template, 12, 3, "button", 10);
        \u0275\u0275repeaterCreate(14, LocationListComponent_For_15_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex, false, LocationListComponent_ForEmpty_16_Template, 3, 1, "div", 11);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.count());
        \u0275\u0275advance(3);
        \u0275\u0275property("size", 16);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.searchQuery());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchQuery() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.searchQuery().trim() ? 8 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filters);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.FEATURES.PROMOTIONS && ctx.activeFilter() !== "deals" && !ctx.searchQuery().trim() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.displayList());
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, PanelShellComponent, IconComponent, ExperienceCardComponent], styles: ['@charset "UTF-8";\n\n\n\n.list-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: var(--radius-sm);\n  padding: 2px 10px;\n  flex-shrink: 0;\n}\n.controls[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 5;\n  background: var(--color-bg);\n  border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n  padding: 10px 0 8px;\n}\n.search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  margin: 0 16px 8px;\n}\n.search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  color: var(--color-text-light);\n  pointer-events: none;\n}\n.search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  border-radius: 999px;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg-muted);\n  padding: 0 40px 0 36px;\n  font: inherit;\n  font-size: 16px;\n  color: var(--color-text-base);\n  outline: none;\n  transition: border-color var(--transition), background var(--transition);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n  font-size: 14px;\n}\n.search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-primary);\n  background: var(--color-bg);\n}\n.search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  display: none;\n}\n.search-clear[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8px;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: none;\n  background: #d1d5db;\n  color: #fff;\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  padding: 0;\n}\n.search-clear[_ngcontent-%COMP%]:hover {\n  background: var(--color-text-light);\n}\n.sort-seg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  margin: 0 16px 8px;\n  padding: 3px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n}\n.sort-seg[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  min-height: 34px;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n  cursor: pointer;\n  transition: background var(--transition), color var(--transition);\n}\n.sort-seg[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.sort-seg[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  cursor: progress;\n}\n.locate-note[_ngcontent-%COMP%] {\n  margin: -2px 16px 8px;\n  font-size: 12px;\n  line-height: 1.45;\n  color: #b45309;\n}\n.filter-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  padding: 0 16px 2px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.filter-chips[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.filter-chips[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-height: 32px;\n  font-family: inherit;\n}\n.deals-banner[_ngcontent-%COMP%] {\n  width: 100%;\n  font: inherit;\n  text-align: left;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #fffbeb 0%,\n      #fef3c7 100%);\n  border: 1.5px solid var(--color-primary);\n  border-radius: var(--radius-xl);\n  cursor: pointer;\n  transition: box-shadow var(--transition), transform var(--transition);\n}\n.deals-banner[_ngcontent-%COMP%]:active {\n  transform: scale(0.99);\n}\n@media (hover: hover) {\n  .deals-banner[_ngcontent-%COMP%]:hover {\n    box-shadow: 0 4px 16px var(--color-primary-shadow);\n  }\n}\n.deals-banner__left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.deals-banner__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.deals-banner__title[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #92400e;\n}\n.deals-banner__sub[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #b45309;\n  margin-top: 2px;\n}\n.deals-banner__cta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.location-list[_ngcontent-%COMP%] {\n  padding: 8px 12px 80px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.loc-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  background: var(--color-bg);\n  border-radius: var(--radius-lg);\n  padding: 10px;\n  cursor: pointer;\n  border: 1px solid rgba(0, 0, 0, 0.06);\n  color: inherit;\n  text-decoration: none;\n  transition: box-shadow var(--transition), transform var(--transition);\n}\n.loc-card[_ngcontent-%COMP%]:active {\n  transform: scale(0.99);\n}\n@media (hover: hover) {\n  .loc-card[_ngcontent-%COMP%]:hover {\n    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);\n    transform: translateY(-1px);\n  }\n}\n.loc-thumb[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: var(--radius-md);\n  object-fit: cover;\n  flex-shrink: 0;\n  background: var(--color-border);\n}\n.loc-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.loc-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.loc-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  line-height: 1.3;\n}\n.loc-rating[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.loc-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n.loc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.loc-distance[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--color-primary-deep);\n}\n.loc-distance[_ngcontent-%COMP%]::before {\n  content: "\\b7";\n  margin-right: 8px;\n  color: var(--color-text-light);\n  font-weight: 400;\n}\n.loc-rating[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  text-align: center;\n  color: var(--color-text-muted);\n  font-size: 14px;\n  padding: 40px 0;\n}\n.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.empty__btn[_ngcontent-%COMP%] {\n  min-height: 40px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  cursor: pointer;\n}\n/*# sourceMappingURL=location-list.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationListComponent, { className: "LocationListComponent", filePath: "src/app/map/features/map/list/location-list.component.ts", lineNumber: 54 });
})();
export {
  LocationListComponent
};
//# sourceMappingURL=chunk-IMDAKJDR.js.map
