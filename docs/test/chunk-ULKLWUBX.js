import {
  PlaceRowComponent
} from "./chunk-VUR73F7B.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  MapBridgeService
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
import {
  UserDataService,
  tripLink
} from "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  AuthService
} from "./chunk-ZXRMPE5C.js";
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
import {
  AnalyticsService
} from "./chunk-FEA5G2QH.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  Router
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
  ɵɵtextInterpolate
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/saved-places/saved-places.component.ts
var _forTrack0 = ($index, $item) => $item.slug;
function SavedPlacesComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275element(2, "app-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275text(4, "No saved places yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 6);
    \u0275\u0275text(6, "Tap the bookmark on any place to keep it here for later.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function SavedPlacesComponent_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.browseAll());
    });
    \u0275\u0275text(8, "Browse places");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 30);
  }
}
function SavedPlacesComponent_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function SavedPlacesComponent_Conditional_4_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.authService.openLoginModal("Keep your saved places on every device"));
    });
    \u0275\u0275element(1, "app-icon", 17);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Saved on this phone only. ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " to keep them everywhere.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function SavedPlacesComponent_Conditional_4_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-place-row", 15);
  }
  if (rf & 2) {
    const loc_r5 = ctx.$implicit;
    \u0275\u0275property("location", loc_r5);
  }
}
function SavedPlacesComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, SavedPlacesComponent_Conditional_4_Conditional_0_Template, 7, 1, "button", 8);
    \u0275\u0275elementStart(1, "button", 9);
    \u0275\u0275listener("click", function SavedPlacesComponent_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.shareList());
    });
    \u0275\u0275elementStart(2, "span", 10);
    \u0275\u0275element(3, "app-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 12)(5, "strong");
    \u0275\u0275text(6, "Share this list");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Send it to who you travel with. It opens on the map.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 13);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 14);
    \u0275\u0275repeaterCreate(12, SavedPlacesComponent_Conditional_4_For_13_Template, 1, 1, "app-place-row", 15, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.authService.isLoggedIn() ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.copied() ? "Copied" : "Share");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.savedLocations());
  }
}
var SavedPlacesComponent = class _SavedPlacesComponent {
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.bridge = inject(MapBridgeService);
    this.authService = inject(AuthService);
    this.userDataService = inject(UserDataService);
    this.savedLocations = computed(() => {
      const slugs = this.userDataService.savedLocations();
      return locations.filter((loc) => loc.slug && slugs.has(loc.slug));
    });
    this.seo = inject(SeoService);
    this.analytics = inject(AnalyticsService);
    this.copied = signal(false);
  }
  /** A link that opens this list on a friend's map, with a "Save all"; signed in, it is also your invitation. */
  shareList() {
    return __async(this, null, function* () {
      const places = this.savedLocations();
      const url = tripLink(places.map((l) => l.slug), this.userDataService.referralCode());
      const text = `My Malta list: ${places.length} ${places.length === 1 ? "place" : "places"} on the Malta Map`;
      try {
        if (navigator.share)
          yield navigator.share({ title: "My Malta list", text, url });
        else {
          yield navigator.clipboard.writeText(url);
          this.copied.set(true);
          setTimeout(() => this.copied.set(false), 2e3);
        }
        this.analytics.event("trip_shared", { places: places.length });
      } catch {
      }
    });
  }
  ngOnInit() {
    this.seo.setPage("saved");
    if (!isPlatformBrowser(this.platformId))
      return;
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.router.navigate(["/malta/locations", loc.slug], { queryParams: { backTo: "saved" } });
    });
  }
  // The panel's Back arrow: despite the name it goes to the Me page, where this list is opened from.
  goToMap() {
    this.router.navigate(["/malta/me"]);
  }
  browseAll() {
    this.router.navigate(["/malta/list"]);
  }
  static {
    this.\u0275fac = function SavedPlacesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SavedPlacesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SavedPlacesComponent, selectors: [["app-saved-places"]], decls: 5, vars: 2, consts: [["title", "Saved Places", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], ["panelActions", "", 1, "list-count"], [1, "empty-state"], [1, "empty-state__icon"], ["name", "bookmark", 3, "size"], [1, "empty-state__title"], [1, "empty-state__sub"], [1, "empty-state__btn", 3, "click"], ["type", "button", 1, "saved-note"], ["type", "button", 1, "saved-share", 3, "click"], [1, "saved-share__icon"], ["name", "share", 3, "size"], [1, "saved-share__text"], [1, "saved-share__cta"], [1, "location-list"], ["backTo", "saved", 3, "location"], ["type", "button", 1, "saved-note", 3, "click"], ["name", "info", 3, "size"]], template: function SavedPlacesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function SavedPlacesComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.goToMap();
        })("dragStart", function SavedPlacesComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function SavedPlacesComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function SavedPlacesComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function SavedPlacesComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function SavedPlacesComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function SavedPlacesComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275elementStart(1, "span", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, SavedPlacesComponent_Conditional_3_Template, 9, 1, "div", 2)(4, SavedPlacesComponent_Conditional_4_Template, 14, 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.savedLocations().length);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.savedLocations().length ? 3 : 4);
      }
    }, dependencies: [PanelShellComponent, IconComponent, PlaceRowComponent], styles: ["\n\n.list-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: var(--radius-sm);\n  padding: 2px 10px;\n  flex-shrink: 0;\n}\n.location-list[_ngcontent-%COMP%] {\n  padding: 8px 12px 80px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 64px 32px 48px;\n  gap: 8px;\n}\n.empty-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  margin-bottom: 8px;\n}\n.empty-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.empty-state__sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-text-muted);\n  line-height: 1.5;\n  max-width: 240px;\n}\n.empty-state__btn[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 10px 24px;\n  background: var(--color-primary);\n  color: #fff;\n  border: none;\n  border-radius: var(--radius-lg);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background var(--transition);\n}\n.empty-state__btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.saved-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: calc(100% - 32px);\n  margin: 12px 16px 0;\n  padding: 10px 12px;\n  border: none;\n  border-radius: var(--radius-lg);\n  background: #fdf6e7;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  color: var(--color-text-secondary);\n  text-align: left;\n}\n.saved-note[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.saved-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.saved-share[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: calc(100% - 24px);\n  margin: 12px 12px 0;\n  padding: 12px 14px;\n  border: none;\n  border-radius: var(--radius-xl);\n  background: var(--color-charcoal);\n  color: #fff;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n.saved-share__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--color-primary);\n}\n.saved-share__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.72);\n}\n.saved-share__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #fff;\n}\n.saved-share__cta[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12.5px;\n  font-weight: 700;\n}\n/*# sourceMappingURL=saved-places.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SavedPlacesComponent, { className: "SavedPlacesComponent", filePath: "src/app/map/features/saved-places/saved-places.component.ts", lineNumber: 29 });
})();
export {
  SavedPlacesComponent
};
//# sourceMappingURL=chunk-ULKLWUBX.js.map
