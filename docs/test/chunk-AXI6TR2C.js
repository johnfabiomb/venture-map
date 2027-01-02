import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  TOP_PLACES,
  TOP_PLACES_SIZE,
  TOP_PLACE_FILTERS,
  matchesTopPlaceFilter,
  resolveTopPlaces,
  topPlaceSlots
} from "./chunk-4JLDBDI5.js";
import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  difficultyColor
} from "./chunk-CGQMASCW.js";
import "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  AuthService
} from "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import "./chunk-QD6JTEKE.js";
import {
  CURRENT_TOP_YEAR,
  TOP_PLACES_PATH,
  topPlacesKey
} from "./chunk-7GAP36IM.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import {
  AnalyticsService
} from "./chunk-FEA5G2QH.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule,
  Scroll
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  DOCUMENT,
  DestroyRef,
  PLATFORM_ID,
  computed,
  effect,
  filter,
  inject,
  isPlatformBrowser,
  signal,
  take,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-V6RNGEAB.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/pages/top-places/top-places.state.ts
var TopPlacesState = class _TopPlacesState {
  constructor() {
    this._filter = signal("all");
    this.filter = this._filter.asReadonly();
    this._lastOpened = null;
  }
  setFilter(filter2) {
    this._filter.set(filter2);
  }
  rememberOpened(slug) {
    this._lastOpened = slug;
  }
  /** Returns the slug once, so a later fresh visit starts at the top. */
  takeLastOpened() {
    const slug = this._lastOpened;
    this._lastOpened = null;
    return slug;
  }
  static {
    this.\u0275fac = function TopPlacesState_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopPlacesState)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TopPlacesState, factory: _TopPlacesState.\u0275fac, providedIn: "root" });
  }
};

// src/app/map/pages/top-places/top-places.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _c1 = (a0) => ({ backTo: a0 });
var _forTrack0 = ($index, $item) => $item.num;
var _forTrack1 = ($index, $item) => $item.id;
function TopPlacesComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 1);
    \u0275\u0275element(1, "app-icon", 31);
    \u0275\u0275elementStart(2, "span", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "app-icon", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", ctx_r0.currentPath);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("This is the ", ctx_r0.year, " list. ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("See the new 30 places for ", ctx_r0.currentYear, "");
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function TopPlacesComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " The spots I filmed in 2026, from sea caves and hidden coves to clifftop sunsets most visitors never find. Every one is pinned on the map, one tap from Google Maps. ");
  }
}
function TopPlacesComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Thirty new places for ", ctx_r0.year, ", none of them on last year's list. I reveal them one by one as I film them, and each one opens here the day it is out, pinned on the map and one tap from Google Maps. ");
  }
}
function TopPlacesComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Thirty new places for ", ctx_r0.year, ", none of them on last year's list, filmed through the year. Every one is pinned on the map, one tap from Google Maps. ");
  }
}
function TopPlacesComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " new places");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "li")(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " revealed");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.size);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.places.length);
  }
}
function TopPlacesComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " places");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "li")(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " hidden gems");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "li")(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " islands");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.stats.places);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.stats.hidden);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.stats.islands);
  }
}
function TopPlacesComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function TopPlacesComponent_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scrollToList());
    });
    \u0275\u0275text(1);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 41);
    \u0275\u0275element(3, "line", 42)(4, "polyline", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.revealing ? "See the list" : "See the 30 places", " ");
  }
}
function TopPlacesComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 44);
    \u0275\u0275element(2, "rect", 45)(3, "circle", 46)(4, "circle", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Follow the reveals ");
    \u0275\u0275elementEnd();
  }
}
function TopPlacesComponent_Conditional_39_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function TopPlacesComponent_Conditional_39_For_3_Template_button_click_0_listener() {
      const f_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectFilter(f_r4.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("is-active", ctx_r0.filter() === f_r4.id);
    \u0275\u0275attribute("aria-pressed", ctx_r0.filter() === f_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r4.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r4.count);
  }
}
function TopPlacesComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 22)(1, "div", 48);
    \u0275\u0275repeaterCreate(2, TopPlacesComponent_Conditional_39_For_3_Template, 4, 5, "button", 49, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.filters);
  }
}
function TopPlacesComponent_Conditional_41_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 52)(1, "span", 54);
    \u0275\u0275element(2, "app-icon", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 55)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 56);
    \u0275\u0275element(9, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("You've been to ", ctx_r0.done(), " of ", ctx_r0.places.length, "", ctx_r0.revealing ? " revealed so far" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.done() === ctx_r0.places.length ? "All of them. Share your Malta Passport." : ctx_r0.done() ? "Each one is a stamp on your Malta Passport." : "Open a place you have been to and tap Been here.");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.done() / ctx_r0.places.length * 100, "%");
  }
}
function TopPlacesComponent_Conditional_41_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "span", 54);
    \u0275\u0275element(2, "app-icon", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 55)(4, "strong");
    \u0275\u0275text(5, "How many of the 30 have you been to?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Tick them off on your free Malta Passport.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 57);
    \u0275\u0275listener("click", function TopPlacesComponent_Conditional_41_Conditional_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.signIn());
    });
    \u0275\u0275text(9, "Start mine");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
  }
}
function TopPlacesComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TopPlacesComponent_Conditional_41_Conditional_0_Template, 10, 7, "a", 52)(1, TopPlacesComponent_Conditional_41_Conditional_1_Template, 10, 1, "div", 53);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.auth.isLoggedIn() ? 0 : 1);
  }
}
function TopPlacesComponent_For_46_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 63);
    \u0275\u0275text(1, "Hidden gem");
    \u0275\u0275elementEnd();
  }
}
function TopPlacesComponent_For_46_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275element(1, "app-icon", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const v_r8 = ctx;
    \u0275\u0275classProp("is-verified", v_r8.verified);
    \u0275\u0275attribute("aria-label", v_r8.verified ? "You have been here, photo approved" : "You have been here");
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("stroke", 3);
  }
}
function TopPlacesComponent_For_46_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 58)(1, "a", 59);
    \u0275\u0275listener("click", function TopPlacesComponent_For_46_Conditional_0_Template_a_click_1_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onOpen(p_r7));
    });
    \u0275\u0275elementStart(2, "figure", 60);
    \u0275\u0275element(3, "img", 61);
    \u0275\u0275elementStart(4, "span", 62);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, TopPlacesComponent_For_46_Conditional_0_Conditional_6_Template, 2, 0, "span", 63)(7, TopPlacesComponent_For_46_Conditional_0_Conditional_7_Template, 2, 5, "span", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 65)(9, "h2", 66);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 67);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 68);
    \u0275\u0275element(14, "span", 69);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const p_r7 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("id", "place-" + p_r7.slug);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c0, p_r7.slug))("queryParams", \u0275\u0275pureFunction1(15, _c1, ctx_r0.backTo));
    \u0275\u0275advance(2);
    \u0275\u0275property("src", p_r7.image, \u0275\u0275sanitizeUrl)("alt", p_r7.name + ", " + p_r7.area);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.rank);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r7.hidden ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = ctx_r0.visitOf(p_r7)) ? 7 : -1, tmp_19_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.area);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r0.difficultyColor(p_r7));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.difficultyLabel(p_r7), " ");
  }
}
function TopPlacesComponent_For_46_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "div", 72)(2, "div", 73)(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "app-icon", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 65)(7, "h2", 66);
    \u0275\u0275text(8, "Coming soon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 67);
    \u0275\u0275text(10, "Revealed on Instagram");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Number " + s_r9.num + ", not revealed yet");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r9.rank);
    \u0275\u0275advance();
    \u0275\u0275property("size", 30)("stroke", 1.6);
  }
}
function TopPlacesComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TopPlacesComponent_For_46_Conditional_0_Template, 16, 17, "li", 58)(1, TopPlacesComponent_For_46_Conditional_1_Template, 11, 4, "li");
  }
  if (rf & 2) {
    let tmp_10_0;
    const s_r9 = ctx.$implicit;
    \u0275\u0275conditional((tmp_10_0 = s_r9.place) ? 0 : 1, tmp_10_0);
  }
}
function TopPlacesComponent_Conditional_65_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 77)(1, "span", 30);
    \u0275\u0275element(2, "app-icon", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4, "What's on in Malta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 33);
    \u0275\u0275text(6, "Parties, pool days and live nights, by date, with tickets.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
  }
}
function TopPlacesComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 75)(1, "span", 30);
    \u0275\u0275element(2, "app-icon", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4, "Exclusive deals");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 33);
    \u0275\u0275text(6, "Discounts from local partners I trust: watersports, boat trips and more.");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, TopPlacesComponent_Conditional_65_Conditional_7_Template, 7, 1, "a", 77);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.features.EVENTS ? 7 : -1);
  }
}
function TopPlacesComponent_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2", 79);
    \u0275\u0275text(3, "A brand new list of 30");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 80);
    \u0275\u0275text(5, "Thirty places that are not on this one, pinned on the same map.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 81);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("New for ", ctx_r0.currentYear, "");
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLink", ctx_r0.currentPath);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("See the ", ctx_r0.currentYear, " list");
  }
}
function TopPlacesComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2", 79);
    \u0275\u0275text(3, "Every place, on Instagram");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 80);
    \u0275\u0275text(5, "Follow along: each of the 30 opens here the day I post it.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 14);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(7, "svg", 44);
    \u0275\u0275element(8, "rect", 45)(9, "circle", 46)(10, "circle", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Follow @johnfabiomb ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Filming all through ", ctx_r0.year, "");
  }
}
var BUILT = /* @__PURE__ */ new Map();
function placesOf(year) {
  let places = BUILT.get(year);
  if (!places)
    BUILT.set(year, places = resolveTopPlaces(TOP_PLACES[year], locations));
  return places;
}
var FILTERS_FROM = 10;
var DIFFICULTY_LABEL = {
  easy: "Easy access",
  moderate: "Some walking",
  hard: "Hard to reach"
};
var TopPlacesComponent = class _TopPlacesComponent {
  // seo.setTrendPage feeds the page title and structured data. In the browser: restore the scroll position after a trip to a place, and reload the visitor's visits (community.loadMyVisits) on every sign-in or out.
  constructor() {
    this.router = inject(Router);
    this.seo = inject(SeoService);
    this.analytics = inject(AnalyticsService);
    this.state = inject(TopPlacesState);
    this.document = inject(DOCUMENT);
    this.destroyRef = inject(DestroyRef);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.community = inject(CommunityService);
    this.auth = inject(AuthService);
    this.features = FEATURES;
    this.year = inject(ActivatedRoute).snapshot.data["year"] ?? CURRENT_TOP_YEAR;
    this.archived = this.year !== CURRENT_TOP_YEAR;
    this.currentYear = CURRENT_TOP_YEAR;
    this.currentPath = TOP_PLACES_PATH;
    this.backTo = topPlacesKey(this.year);
    this.places = placesOf(this.year);
    this.size = TOP_PLACES_SIZE;
    this.revealing = this.places.length < TOP_PLACES_SIZE;
    this.filter = this.state.filter;
    this.filters = this.places.length < FILTERS_FROM ? [] : TOP_PLACE_FILTERS.map((f) => __spreadProps(__spreadValues({}, f), { count: this.places.filter((p) => matchesTopPlaceFilter(p, f.id)).length })).filter((f) => f.count > 0);
    this.activeFilter = computed(() => this.filters.length ? this.filter() : "all");
    this.slots = topPlaceSlots(this.places);
    this.visible = computed(() => {
      const f = this.activeFilter();
      return f === "all" ? this.slots : this.slots.filter((s) => s.place && matchesTopPlaceFilter(s.place, f));
    });
    this.kicker = this.year === 2026 ? "The complete list \xB7 all 30 revealed" : this.revealing ? `The ${this.year} list \xB7 revealed one by one` : `The ${this.year} list \xB7 30 new places`;
    this.summary = computed(() => {
      const n = this.places.length;
      if (this.activeFilter() !== "all")
        return `${this.visible().length} of ${n} places`;
      if (this.year === 2026)
        return `All ${n}, in the order of the 2026 series`;
      if (!this.revealing)
        return `All ${n} of the ${this.year} list`;
      return n ? `${n} of ${TOP_PLACES_SIZE} revealed, the rest open one by one` : `All ${TOP_PLACES_SIZE} open one by one, as I film them`;
    });
    this.done = computed(() => {
      const mine = this.community.myVisits();
      return this.places.filter((p) => mine.has(p.slug)).length;
    });
    this.stats = {
      places: this.places.length,
      hidden: this.places.filter((p) => p.hidden).length,
      islands: new Set(this.places.map((p) => p.island)).size
    };
    this.seo.setTrendPage(this.year, this.places);
    if (this.isBrowser) {
      this.restoreScrollAfterNavigation();
      effect(() => {
        this.auth.userId();
        untracked(() => void this.community.loadMyVisits());
      });
    }
  }
  visitOf(place) {
    return this.community.myVisits().get(place.slug);
  }
  signIn() {
    this.auth.openLoginModal("Track the 30 places you have been to");
  }
  difficultyLabel(place) {
    return DIFFICULTY_LABEL[place.difficulty];
  }
  difficultyColor(place) {
    return difficultyColor(place.difficulty);
  }
  selectFilter(id) {
    if (id === this.filter())
      return;
    this.state.setFilter(id);
    this.analytics.event("top_places_filter", { filter: id, list_year: this.year });
    const list = this.document.getElementById("places");
    if (list && list.getBoundingClientRect().top < 0) {
      list.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  scrollToList() {
    this.document.getElementById("places")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onOpen(place) {
    this.state.rememberOpened(place.slug);
    this.analytics.event("top_place_click", {
      position: place.num,
      list_year: this.year,
      location_title: place.location.title,
      location_id: place.location.id
    });
  }
  /**
   * The router scrolls to the top on every forward navigation (in-memory scrolling).
   * Waiting for its `Scroll` event and then bringing the last opened card into view
   * is what makes "Back to list" land where the visitor left. Browser back/forward
   * carries its own saved position, which the router restores, so leave that alone.
   */
  restoreScrollAfterNavigation() {
    this.router.events.pipe(filter((e) => e instanceof Scroll), take(1), takeUntilDestroyed(this.destroyRef)).subscribe((e) => {
      const slug = this.state.takeLastOpened();
      if (!slug || e.position)
        return;
      requestAnimationFrame(() => this.document.getElementById(`place-${slug}`)?.scrollIntoView({ block: "center" }));
    });
  }
  static {
    this.\u0275fac = function TopPlacesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopPlacesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopPlacesComponent, selectors: [["app-top-places"]], decls: 70, vars: 16, consts: [[1, "tp"], [1, "tp-newer", 3, "routerLink"], [1, "tp-hero"], ["routerLink", "/malta", 1, "tp-hero__back"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "15 18 9 12 15 6"], [1, "tp-hero__inner"], [1, "tp-kicker"], [1, "tp-hero__title"], [1, "tp-hero__year"], [1, "tp-hero__lead"], [1, "tp-stats"], [1, "tp-hero__ctas"], ["type", "button", 1, "tp-btn", "tp-btn--primary"], ["href", "https://www.instagram.com/johnfabiomb/", "target", "_blank", "rel", "noopener", 1, "tp-btn", "tp-btn--primary"], ["routerLink", "/malta", 1, "tp-btn", "tp-btn--ghost"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"], ["x1", "9", "y1", "3", "x2", "9", "y2", "18"], ["x1", "15", "y1", "6", "x2", "15", "y2", "21"], ["href", "https://www.instagram.com/johnfabiomb/", "target", "_blank", "rel", "noopener", 1, "tp-byline"], ["src", "assets/landing/john-badge-2026-12.jpg", "alt", "", "width", "36", "height", "36"], ["aria-label", "Filter the places", 1, "tp-filters"], ["id", "places", 1, "tp-list"], [1, "tp-list__summary"], [1, "tp-grid"], ["aria-labelledby", "tp-more-title", 1, "tp-more"], ["id", "tp-more-title", 1, "tp-section-title"], [1, "tp-more__grid"], ["routerLink", "/malta/passport", 1, "tp-tile"], [1, "tp-tile__icon"], ["name", "award", 3, "size"], [1, "tp-tile__label"], [1, "tp-tile__desc"], ["routerLink", "/malta/explorers", 1, "tp-tile"], ["name", "camera", 3, "size"], [1, "tp-next"], [3, "fixed"], [1, "tp-newer__text"], ["name", "forward", 3, "size"], ["type", "button", 1, "tp-btn", "tp-btn--primary", 3, "click"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["points", "19 12 12 19 5 12"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x", "2", "y", "2", "width", "20", "height", "20", "rx", "5"], ["cx", "12", "cy", "12", "r", "4"], ["cx", "17.5", "cy", "6.5", "r", "1", "fill", "currentColor"], [1, "tp-filters__row"], ["type", "button", 1, "tp-chip", 3, "is-active"], ["type", "button", 1, "tp-chip", 3, "click"], [1, "tp-chip__count"], ["routerLink", "/malta/passport", 1, "tp-progress"], [1, "tp-progress", "tp-progress--guest"], [1, "tp-progress__icon"], [1, "tp-progress__text"], ["aria-hidden", "true", 1, "tp-progress__bar"], ["type", "button", 1, "tp-progress__cta", 3, "click"], [3, "id"], [1, "tp-card", 3, "click", "routerLink", "queryParams"], [1, "tp-card__media"], ["loading", "lazy", "decoding", "async", "width", "600", "height", "750", 3, "src", "alt"], [1, "tp-card__num"], [1, "tp-card__gem"], [1, "tp-card__been", 3, "is-verified"], [1, "tp-card__body"], [1, "tp-card__name"], [1, "tp-card__area"], [1, "tp-card__level"], [1, "tp-card__dot"], [1, "tp-card__been"], ["name", "check", 3, "size", "stroke"], ["role", "img", 1, "tp-card", "tp-card--locked"], [1, "tp-card__media", "tp-card__locked"], ["name", "lock", 3, "size", "stroke"], ["routerLink", "/malta/deals", 1, "tp-tile"], ["name", "tag", 3, "size"], ["routerLink", "/malta/events", 1, "tp-tile"], ["name", "ticket", 3, "size"], [1, "tp-next__title"], [1, "tp-next__text"], [1, "tp-btn", "tp-btn--primary", 3, "routerLink"]], template: function TopPlacesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, TopPlacesComponent_Conditional_1_Template, 7, 5, "a", 1);
        \u0275\u0275elementStart(2, "header", 2)(3, "a", 3);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(4, "svg", 4);
        \u0275\u0275element(5, "polyline", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " Map ");
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(7, "div", 6)(8, "p", 7);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "h1", 8);
        \u0275\u0275text(11, "30 places to visit");
        \u0275\u0275element(12, "br");
        \u0275\u0275text(13, "in Malta ");
        \u0275\u0275elementStart(14, "span", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "p", 10);
        \u0275\u0275template(17, TopPlacesComponent_Conditional_17_Template, 1, 0)(18, TopPlacesComponent_Conditional_18_Template, 1, 1)(19, TopPlacesComponent_Conditional_19_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "ul", 11);
        \u0275\u0275template(21, TopPlacesComponent_Conditional_21_Template, 8, 2)(22, TopPlacesComponent_Conditional_22_Template, 12, 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 12);
        \u0275\u0275template(24, TopPlacesComponent_Conditional_24_Template, 5, 1, "button", 13)(25, TopPlacesComponent_Conditional_25_Template, 6, 0, "a", 14);
        \u0275\u0275elementStart(26, "a", 15);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(27, "svg", 16);
        \u0275\u0275element(28, "polygon", 17)(29, "line", 18)(30, "line", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275text(31, " Open the map ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(32, "a", 20);
        \u0275\u0275element(33, "img", 21);
        \u0275\u0275elementStart(34, "span");
        \u0275\u0275text(35, "Filmed by ");
        \u0275\u0275elementStart(36, "strong");
        \u0275\u0275text(37, "John Monta\xF1o");
        \u0275\u0275elementEnd();
        \u0275\u0275text(38, " \xB7 @johnfabiomb");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(39, TopPlacesComponent_Conditional_39_Template, 4, 0, "nav", 22);
        \u0275\u0275elementStart(40, "main", 23);
        \u0275\u0275template(41, TopPlacesComponent_Conditional_41_Template, 2, 1);
        \u0275\u0275elementStart(42, "p", 24);
        \u0275\u0275text(43);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "ol", 25);
        \u0275\u0275repeaterCreate(45, TopPlacesComponent_For_46_Template, 2, 1, null, null, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "section", 26)(48, "h2", 27);
        \u0275\u0275text(49, "Plan your day out");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 28)(51, "a", 29)(52, "span", 30);
        \u0275\u0275element(53, "app-icon", 31);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "span", 32);
        \u0275\u0275text(55, "Your Malta Passport");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "span", 33);
        \u0275\u0275text(57, "A stamp for every place you have been to. Share it as a story and see how much of Malta your friends have explored.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "a", 34)(59, "span", 30);
        \u0275\u0275element(60, "app-icon", 35);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "span", 32);
        \u0275\u0275text(62, "Explorers' photos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "span", 33);
        \u0275\u0275text(64, "Photos and reviews from people who went, and who has explored the most of Malta.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(65, TopPlacesComponent_Conditional_65_Template, 8, 2);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(66, "footer", 36);
        \u0275\u0275template(67, TopPlacesComponent_Conditional_67_Template, 8, 3)(68, TopPlacesComponent_Conditional_68_Template, 12, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(69, "app-tab-bar", 37);
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.archived ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("tp-hero--2027", ctx.year === 2027);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.kicker);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.year);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.year === 2026 ? 17 : ctx.revealing ? 18 : 19);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.revealing ? 21 : 22);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.places.length ? 24 : 25);
        \u0275\u0275advance(15);
        \u0275\u0275conditional(ctx.filters.length ? 39 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.places.length ? 41 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.summary());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.visible());
        \u0275\u0275advance(8);
        \u0275\u0275property("size", 20);
        \u0275\u0275advance(7);
        \u0275\u0275property("size", 20);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.features.PROMOTIONS ? 65 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.archived ? 67 : 68);
        \u0275\u0275advance(2);
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [RouterModule, RouterLink, IconComponent, TabBarComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.tp[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  padding-bottom: calc(60px + env(safe-area-inset-bottom));\n  background: var(--color-cream);\n  color: var(--color-charcoal);\n  overflow-x: hidden;\n}\n.tp-newer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  background: var(--color-primary);\n  color: #1a1205;\n  font-size: 14px;\n  line-height: 1.35;\n  text-decoration: none;\n}\n.tp-newer__text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.tp-newer[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.tp-newer[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--color-charcoal);\n  outline-offset: -3px;\n}\n.tp-kicker[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--color-primary);\n}\n.tp-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 13px 22px;\n  border-radius: 999px;\n  border: 2px solid transparent;\n  font: inherit;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    transform var(--transition),\n    background var(--transition),\n    box-shadow var(--transition);\n}\n.tp-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.tp-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.tp-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: #1a1205;\n  box-shadow: 0 10px 26px var(--color-primary-shadow);\n}\n.tp-btn--primary[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-deep);\n}\n.tp-btn--ghost[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.5);\n  color: #fff;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.tp-btn--ghost[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.tp-section-title[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  font-size: clamp(22px, 3vw, 28px);\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n.tp-hero[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: min(88dvh, 760px);\n  display: flex;\n  align-items: flex-end;\n  padding: 72px 20px 40px;\n  color: #fff;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(21, 23, 28, 0.25) 0%,\n      rgba(21, 23, 28, 0.35) 40%,\n      rgba(21, 23, 28, 0.92) 100%),\n    url("./media/fomm.webp") center 40%/cover no-repeat,\n    var(--color-charcoal);\n}\n.tp-hero--2027[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(21, 23, 28, 0.15) 0%,\n      rgba(21, 23, 28, 0.5) 45%,\n      rgba(21, 23, 28, 0.94) 100%),\n    url("./media/blue-grotto-5.webp") 70% 40%/cover no-repeat,\n    var(--color-charcoal);\n}\n@media (min-aspect-ratio: 1/1) {\n  .tp-hero--2027[_ngcontent-%COMP%] {\n    background:\n      linear-gradient(\n        180deg,\n        rgba(21, 23, 28, 0.1) 0%,\n        rgba(21, 23, 28, 0.35) 45%,\n        rgba(21, 23, 28, 0.92) 100%),\n      url("./media/blue-grotto-wide.webp") 45% 45%/cover no-repeat,\n      var(--color-charcoal);\n  }\n}\n.tp-hero__back[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 8px 14px 8px 10px;\n  border-radius: 999px;\n  background: rgba(21, 23, 28, 0.45);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  color: #fff;\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background var(--transition);\n}\n.tp-hero__back[_ngcontent-%COMP%]:hover {\n  background: rgba(21, 23, 28, 0.7);\n}\n.tp-hero__inner[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1180px;\n  margin: 0 auto;\n}\n.tp-hero__title[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  font-size: clamp(40px, 9vw, 76px);\n  font-weight: 900;\n  line-height: 0.98;\n  letter-spacing: -0.035em;\n  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);\n}\n.tp-hero__year[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  white-space: nowrap;\n}\n.tp-hero__lead[_ngcontent-%COMP%] {\n  max-width: 560px;\n  margin: 0 0 22px;\n  font-size: clamp(15px, 2vw, 18px);\n  line-height: 1.55;\n  color: rgba(255, 255, 255, 0.86);\n}\n.tp-hero__ctas[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-bottom: 26px;\n}\n.tp-stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 22px;\n  margin: 0 0 26px;\n  padding: 0;\n  list-style: none;\n  font-size: 14px;\n  color: rgba(255, 255, 255, 0.75);\n}\n.tp-stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  font-size: 22px;\n  font-weight: 800;\n  color: #fff;\n}\n.tp-byline[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13.5px;\n  color: rgba(255, 255, 255, 0.8);\n  text-decoration: none;\n}\n.tp-byline[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 2px solid var(--color-primary);\n}\n.tp-byline[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.tp-byline[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  text-decoration: underline;\n}\n.tp-filters[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  background: rgba(251, 247, 239, 0.92);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--color-cream-line);\n}\n.tp-filters__row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  max-width: 1180px;\n  margin: 0 auto;\n  padding: 12px 20px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.tp-filters__row[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.tp-chip[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: 999px;\n  border: 1px solid var(--color-cream-line);\n  background: #fff;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-charcoal);\n  cursor: pointer;\n  transition:\n    background var(--transition),\n    border-color var(--transition),\n    color var(--transition);\n}\n.tp-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-primary);\n}\n.tp-chip__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--color-warm-muted);\n}\n.tp-chip.is-active[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  border-color: var(--color-charcoal);\n  color: #fff;\n}\n.tp-chip.is-active[_ngcontent-%COMP%]   .tp-chip__count[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.tp-progress[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto 1fr auto;\n  align-items: center;\n  column-gap: 14px;\n  row-gap: 10px;\n  margin: 0 0 16px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--color-charcoal);\n  color: #fff;\n  text-decoration: none;\n}\n.tp-progress__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  background: rgba(244, 169, 34, 0.16);\n  color: var(--color-primary);\n}\n.tp-progress__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  font-size: 13px;\n  color: #cfc8bb;\n}\n.tp-progress__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #fff;\n  letter-spacing: -0.01em;\n}\n.tp-progress__bar[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  height: 6px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n.tp-progress__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  min-width: 6px;\n  border-radius: inherit;\n  background: var(--color-primary);\n  transition: width 0.4s ease;\n}\n.tp-progress__cta[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  border: none;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: #1a1205;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 800;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.tp-progress__cta[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-deep);\n}\n.tp-list[_ngcontent-%COMP%] {\n  max-width: 1180px;\n  margin: 0 auto;\n  padding: 18px 20px 8px;\n  scroll-margin-top: 0;\n}\n.tp-list__summary[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  color: var(--color-warm-muted);\n}\n.tp-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 14px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n@media (min-width: 720px) {\n  .tp-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n}\n@media (min-width: 1040px) {\n  .tp-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 22px;\n  }\n}\n.tp-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  scroll-margin: 80px 0;\n}\n.tp-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  border-radius: 16px;\n  overflow: hidden;\n  background: #fff;\n  color: inherit;\n  text-decoration: none;\n  box-shadow: 0 1px 2px rgba(21, 23, 28, 0.06), 0 6px 18px rgba(21, 23, 28, 0.06);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.tp-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 2px 4px rgba(21, 23, 28, 0.06), 0 14px 32px rgba(21, 23, 28, 0.14);\n}\n.tp-card[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.tp-card[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--color-primary);\n  outline-offset: 2px;\n}\n.tp-card__media[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0;\n  aspect-ratio: 4/5;\n  overflow: hidden;\n  background: var(--color-cream-line);\n}\n.tp-card__media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.4s ease;\n}\n.tp-card__media[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 45%;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(0, 0, 0, 0.45),\n      transparent);\n  pointer-events: none;\n}\n.tp-card__num[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  left: 12px;\n  z-index: 1;\n  font-size: clamp(30px, 5vw, 40px);\n  font-weight: 900;\n  line-height: 1;\n  letter-spacing: -0.04em;\n  color: #fff;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);\n}\n.tp-card__gem[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  z-index: 1;\n  padding: 4px 9px;\n  border-radius: 999px;\n  background: rgba(21, 23, 28, 0.55);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n.tp-card__been[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  bottom: 10px;\n  z-index: 1;\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #fff;\n  color: #2f6b3a;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);\n}\n.tp-card__been.is-verified[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.tp-card--locked[_ngcontent-%COMP%] {\n  box-shadow: none;\n  border: 1px dashed var(--color-cream-line);\n  background: transparent;\n}\n.tp-card--locked[_ngcontent-%COMP%]:hover {\n  transform: none;\n  box-shadow: none;\n}\n.tp-card--locked[_ngcontent-%COMP%]   .tp-card__name[_ngcontent-%COMP%] {\n  color: var(--color-warm-muted);\n}\n.tp-card__locked[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  background:\n    radial-gradient(\n      120% 90% at 50% 100%,\n      rgba(244, 169, 34, 0.16),\n      transparent 60%),\n    var(--color-charcoal);\n  color: rgba(255, 255, 255, 0.55);\n}\n.tp-card__locked[_ngcontent-%COMP%]::after {\n  display: none;\n}\n.tp-card__locked[_ngcontent-%COMP%]   .tp-card__num[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  text-shadow: none;\n}\n.tp-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px 14px;\n}\n.tp-card__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n}\n.tp-card__area[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-warm-muted);\n}\n.tp-card__level[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-charcoal);\n}\n.tp-card__dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.tp-more[_ngcontent-%COMP%] {\n  max-width: 1180px;\n  margin: 0 auto;\n  padding: 48px 20px 8px;\n}\n.tp-more__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 12px;\n}\n.tp-tile[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  grid-template-rows: auto auto;\n  column-gap: 14px;\n  row-gap: 4px;\n  align-items: start;\n  padding: 18px;\n  border-radius: 16px;\n  border: 1px solid var(--color-cream-line);\n  background: #fff;\n  color: inherit;\n  text-decoration: none;\n  transition:\n    border-color var(--transition),\n    transform var(--transition),\n    box-shadow var(--transition);\n}\n.tp-tile[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-primary);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 24px rgba(21, 23, 28, 0.08);\n}\n.tp-tile__icon[_ngcontent-%COMP%] {\n  grid-row: span 2;\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n}\n.tp-tile__label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n}\n.tp-tile__desc[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-warm-muted);\n}\n.tp-next[_ngcontent-%COMP%] {\n  margin: 48px 20px 32px;\n  padding: 44px 24px;\n  border-radius: 24px;\n  background: var(--color-charcoal);\n  color: #fff;\n  text-align: center;\n}\n@media (min-width: 1220px) {\n  .tp-next[_ngcontent-%COMP%] {\n    max-width: 1180px;\n    margin-inline: auto;\n  }\n}\n.tp-next__title[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-size: clamp(26px, 4vw, 36px);\n  font-weight: 900;\n  letter-spacing: -0.02em;\n}\n.tp-next__text[_ngcontent-%COMP%] {\n  margin: 0 0 22px;\n  font-size: 15px;\n  color: rgba(255, 255, 255, 0.75);\n}\n/*# sourceMappingURL=top-places.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopPlacesComponent, { className: "TopPlacesComponent", filePath: "src/app/map/pages/top-places/top-places.component.ts", lineNumber: 56 });
})();
export {
  TopPlacesComponent
};
//# sourceMappingURL=chunk-AXI6TR2C.js.map
