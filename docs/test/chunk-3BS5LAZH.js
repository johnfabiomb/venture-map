import {
  PlaceRowComponent
} from "./chunk-UJTKMRFP.js";
import {
  ShareButtonComponent
} from "./chunk-FEXEGS7K.js";
import {
  PanelShellComponent
} from "./chunk-3473WTT4.js";
import {
  SeoService
} from "./chunk-N3WPI5PE.js";
import {
  MapBridgeService
} from "./chunk-SPQJ5EUO.js";
import "./chunk-CEYSXXGT.js";
import {
  CommunityService
} from "./chunk-PQYL2CIA.js";
import {
  UserDataService,
  parseTrip,
  tripLink
} from "./chunk-FLEXE4U7.js";
import "./chunk-QKITVQ3R.js";
import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  AuthService,
  rememberReferral
} from "./chunk-KNQ7QBXY.js";
import {
  locations
} from "./chunk-U2MBTQKN.js";
import "./chunk-Y4H4IA7B.js";
import "./chunk-YYIJMTZJ.js";
import {
  AnalyticsService
} from "./chunk-E32Q5KN6.js";
import {
  takeUntilDestroyed
} from "./chunk-YOVHTHEQ.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-HL7C3TMQ.js";
import "./chunk-5HLY5KWO.js";
import "./chunk-IKFBBJ5V.js";
import {
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QTIQZLCA.js";
import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/map/features/trip/trip.component.ts
var _forTrack0 = ($index, $item) => $item.slug;
function TripComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 4);
    \u0275\u0275element(2, "app-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 6);
    \u0275\u0275text(4, "This list is empty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "The link may have been cut short. Ask for it again, or browse the places yourself.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function TripComponent_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(8, "Open the map");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 28);
  }
}
function TripComponent_Conditional_4_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " They're in Me, under Saved. ");
  }
}
function TripComponent_Conditional_4_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, " Saved on this phone. ");
    \u0275\u0275elementStart(1, "button", 16);
    \u0275\u0275listener("click", function TripComponent_Conditional_4_Conditional_3_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.auth.openLoginModal("Keep your saved places on every device"));
    });
    \u0275\u0275text(2, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " to keep them everywhere. ");
  }
}
function TripComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "app-icon", 15);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275template(4, TripComponent_Conditional_4_Conditional_3_Conditional_4_Template, 1, 0)(5, TripComponent_Conditional_4_Conditional_3_Conditional_5_Template, 4, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16)("stroke", 2.6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.justSaved() ? "Saved. " : "Already in your list. ", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.auth.isLoggedIn() ? 4 : 5);
  }
}
function TripComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function TripComponent_Conditional_4_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveAll());
    });
    \u0275\u0275element(1, "app-icon", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Save ", ctx_r1.unsaved().length === ctx_r1.places().length ? "all " + ctx_r1.places().length : "the " + ctx_r1.unsaved().length + " new", " to my list ");
  }
}
function TripComponent_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275element(1, "app-icon", 15);
    \u0275\u0275text(2, " All of these are in your saved places.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("stroke", 2.6);
  }
}
function TripComponent_Conditional_4_For_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275element(1, "app-icon", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", true);
  }
}
function TripComponent_Conditional_4_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-place-row", 14);
    \u0275\u0275template(1, TripComponent_Conditional_4_For_9_Conditional_1_Template, 2, 2, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const loc_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("location", loc_r6);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.userData.savedLocations().has(loc_r6.slug) ? 1 : -1);
  }
}
function TripComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "p", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, TripComponent_Conditional_4_Conditional_3_Template, 6, 4, "div", 9)(4, TripComponent_Conditional_4_Conditional_4_Template, 3, 2, "button", 10)(5, TripComponent_Conditional_4_Conditional_5_Template, 3, 2, "p", 11);
    \u0275\u0275elementStart(6, "app-share-btn", 12);
    \u0275\u0275listener("shared", function TripComponent_Conditional_4_Template_app_share_btn_shared_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onShared());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13);
    \u0275\u0275repeaterCreate(8, TripComponent_Conditional_4_For_9_Template, 2, 2, "app-place-row", 14, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.places().length, " ", ctx_r1.places().length === 1 ? "place" : "places", " in Malta, shared with you on the Malta Map.");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.justSaved() !== null && !ctx_r1.unsaved().length ? 3 : ctx_r1.unsaved().length ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275property("url", ctx_r1.shareUrl());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.places());
  }
}
var ALL = locations;
var BY_SLUG = new Map(ALL.map((l) => [l.slug, l]));
var KNOWN = new Set(BY_SLUG.keys());
var LIST_FIT_PADDING = [90, 70, 40, 50];
var TripComponent = class _TripComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.analytics = inject(AnalyticsService);
    this.seo = inject(SeoService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.bridge = inject(MapBridgeService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.slugs = signal([]);
    this.owner = signal(null);
    this.justSaved = signal(null);
    this.places = computed(() => this.slugs().map((s) => BY_SLUG.get(s)));
    this.unsaved = computed(() => this.slugs().filter((s) => !this.userData.savedLocations().has(s)));
    this.title = computed(() => this.owner() ? `${this.owner()}'s Malta list` : "A Malta list for you");
    this.shareUrl = computed(() => tripLink(this.slugs(), this.userData.referralCode()));
  }
  ngOnInit() {
    this.seo.setPage("trip");
    if (!this.isBrowser)
      return;
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        void this.router.navigate(["/malta/locations", loc.slug]);
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      this.slugs.set(parseTrip(q.get("p"), KNOWN));
      this.bridge.onlyPlaces.set(this.slugs().length ? this.slugs() : null);
      this.bridge.fitVisiblePins(LIST_FIT_PADDING);
      const by = q.get("by")?.trim() || null;
      if (by && !this.auth.isLoggedIn())
        rememberReferral(by);
      void this.loadOwner(by);
    });
  }
  loadOwner(code) {
    return __async(this, null, function* () {
      this.owner.set(null);
      if (!code)
        return;
      const p = yield this.community.passport({ code }).catch(() => null);
      if (p && p.author.id !== this.auth.user()?.id)
        this.owner.set(p.author.name.split(/\s+/)[0]);
    });
  }
  onShared() {
    this.analytics.event("trip_shared", { places: this.slugs().length });
  }
  saveAll() {
    const added = this.userData.saveLocations(this.slugs());
    this.justSaved.set(added);
    this.analytics.event("trip_saved", { places: added });
  }
  close() {
    void this.router.navigate(["/malta"]);
  }
  static {
    this.\u0275fac = function TripComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TripComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TripComponent, selectors: [["app-trip"]], decls: 5, vars: 3, consts: [[3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd", "title"], ["panelActions", "", 1, "trip-count"], [1, "trip-empty"], [1, "trip"], [1, "trip-empty__icon"], ["name", "map", 3, "size"], [1, "trip-empty__title"], ["type", "button", 1, "trip-btn", "trip-btn--primary", 3, "click"], [1, "trip-lead"], ["role", "status", 1, "trip-done"], ["type", "button", 1, "trip-btn", "trip-btn--primary", "trip-btn--wide"], [1, "trip-note"], ["shareTitle", "A Malta list for you", "label", "Send this list to a friend", 1, "trip-share", 3, "shared", "url"], [1, "trip-list"], [3, "location"], ["name", "check", 3, "size", "stroke"], ["type", "button", 3, "click"], ["type", "button", 1, "trip-btn", "trip-btn--primary", "trip-btn--wide", 3, "click"], ["name", "bookmark", 3, "size"], ["title", "In your saved places", 1, "trip-saved"], ["name", "bookmark", 3, "size", "filled"]], template: function TripComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function TripComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.close();
        })("dragStart", function TripComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function TripComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function TripComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function TripComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function TripComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function TripComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275elementStart(1, "span", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, TripComponent_Conditional_3_Template, 9, 1, "div", 2)(4, TripComponent_Conditional_4_Template, 10, 4, "div", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("title", ctx.title());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.places().length);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.places().length ? 3 : 4);
      }
    }, dependencies: [PanelShellComponent, PlaceRowComponent, IconComponent, ShareButtonComponent], styles: ["\n\n.trip-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: var(--radius-sm);\n  padding: 2px 10px;\n  flex-shrink: 0;\n}\n.trip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 12px 12px 80px;\n}\n.trip-lead[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  color: var(--color-text-muted);\n}\n.trip-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.trip-saved[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  flex-shrink: 0;\n  color: var(--color-primary-deep);\n}\n.trip-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 48px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n.trip-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n  box-shadow: 0 2px 10px var(--color-primary-shadow);\n}\n.trip-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.trip-done[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: var(--radius-xl);\n  background: #eef6ee;\n  color: #2f6b3a;\n  font-size: 13.5px;\n  line-height: 1.45;\n}\n.trip-done[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.trip-done[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 0;\n  font: inherit;\n  font-weight: 700;\n  color: inherit;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.trip-note[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 13px;\n  color: #2f6b3a;\n}\n.trip-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 56px 28px;\n  text-align: center;\n  font-size: 13.5px;\n  color: var(--color-text-muted);\n}\n.trip-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 260px;\n  line-height: 1.5;\n}\n.trip-empty[_ngcontent-%COMP%]   .trip-btn[_ngcontent-%COMP%] {\n  margin-top: 10px;\n}\n.trip-empty__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n}\n.trip-empty__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.trip-share[_ngcontent-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=trip.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TripComponent, { className: "TripComponent", filePath: "src/app/map/features/trip/trip.component.ts", lineNumber: 40 });
})();
export {
  TripComponent
};
//# sourceMappingURL=chunk-3BS5LAZH.js.map
