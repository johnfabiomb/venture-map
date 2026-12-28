import {
  PanelShellComponent
} from "./chunk-ORTCMMCX.js";
import {
  difficultyColor,
  getIslandLabel
} from "./chunk-T6DMK5BZ.js";
import {
  SeoService
} from "./chunk-6DZDZTD4.js";
import {
  MapBridgeService
} from "./chunk-JVIUO4AB.js";
import {
  UserDataService
} from "./chunk-6CUX5LFG.js";
import "./chunk-AZW3AVPC.js";
import "./chunk-YLTD74ZE.js";
import {
  IconComponent
} from "./chunk-RZKKEL7X.js";
import {
  AuthService
} from "./chunk-KHXE5ETO.js";
import {
  locations
} from "./chunk-L5U6MHPG.js";
import "./chunk-5FMFH5XE.js";
import {
  takeUntilDestroyed
} from "./chunk-RGFBAFU4.js";
import {
  Router,
  RouterLink
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import "./chunk-7RV5UTLD.js";
import {
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-DSIKVVGE.js";
import "./chunk-TWWAJFRB.js";

// src/app/map/features/saved-places/saved-places.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _c1 = () => ({ backTo: "saved" });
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
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function SavedPlacesComponent_Conditional_4_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.authService.openLoginModal("Keep your saved places on every device"));
    });
    \u0275\u0275element(1, "app-icon", 12);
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
function SavedPlacesComponent_Conditional_4_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.islandLabel(loc_r4));
  }
}
function SavedPlacesComponent_Conditional_4_For_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1, "hidden gem");
    \u0275\u0275elementEnd();
  }
}
function SavedPlacesComponent_Conditional_4_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10);
    \u0275\u0275element(1, "img", 13);
    \u0275\u0275elementStart(2, "div", 14)(3, "div", 15)(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17)(7, "span", 18);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, SavedPlacesComponent_Conditional_4_For_3_Conditional_9_Template, 2, 1, "span", 19)(10, SavedPlacesComponent_Conditional_4_For_3_Conditional_10_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const loc_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c0, loc_r4.slug))("queryParams", \u0275\u0275pureFunction0(12, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_13_0 = loc_r4.thumb) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : loc_r4.img, \u0275\u0275sanitizeUrl)("alt", loc_r4.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(loc_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r1.difficultyColor(loc_r4.difficulty));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(loc_r4.difficulty);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.islandLabel(loc_r4) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(loc_r4.hidden ? 10 : -1);
  }
}
function SavedPlacesComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SavedPlacesComponent_Conditional_4_Conditional_0_Template, 7, 1, "button", 8);
    \u0275\u0275elementStart(1, "div", 9);
    \u0275\u0275repeaterCreate(2, SavedPlacesComponent_Conditional_4_For_3_Template, 11, 13, "a", 10, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.authService.isLoggedIn() ? 0 : -1);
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
  difficultyColor(d) {
    return difficultyColor(d);
  }
  islandLabel(loc) {
    return getIslandLabel(loc);
  }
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SavedPlacesComponent, selectors: [["app-saved-places"]], decls: 5, vars: 2, consts: [["title", "Saved Places", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], ["panelActions", "", 1, "list-count"], [1, "empty-state"], [1, "empty-state__icon"], ["name", "bookmark", 3, "size"], [1, "empty-state__title"], [1, "empty-state__sub"], [1, "empty-state__btn", 3, "click"], ["type", "button", 1, "saved-note"], [1, "location-list"], [1, "loc-card", 3, "routerLink", "queryParams"], ["type", "button", 1, "saved-note", 3, "click"], ["name", "info", 3, "size"], ["loading", "lazy", 1, "loc-thumb", 3, "src", "alt"], [1, "loc-info"], [1, "loc-top"], [1, "loc-title"], [1, "loc-badges"], [1, "badge"], [1, "badge", "badge--island"], [1, "badge", "badge--hidden"]], template: function SavedPlacesComponent_Template(rf, ctx) {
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
        \u0275\u0275template(3, SavedPlacesComponent_Conditional_3_Template, 9, 1, "div", 2)(4, SavedPlacesComponent_Conditional_4_Template, 4, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.savedLocations().length);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.savedLocations().length ? 3 : 4);
      }
    }, dependencies: [RouterLink, PanelShellComponent, IconComponent], styles: ["\n\n.list-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: var(--radius-sm);\n  padding: 2px 10px;\n  flex-shrink: 0;\n}\n.location-list[_ngcontent-%COMP%] {\n  padding: 8px 12px 80px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.loc-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  background: var(--color-bg);\n  border-radius: var(--radius-lg);\n  padding: 10px;\n  cursor: pointer;\n  border: 1px solid rgba(0, 0, 0, 0.06);\n  transition: box-shadow var(--transition), transform var(--transition);\n}\n.loc-card[_ngcontent-%COMP%]:active {\n  transform: scale(0.99);\n}\n@media (hover: hover) {\n  .loc-card[_ngcontent-%COMP%]:hover {\n    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);\n    transform: translateY(-1px);\n  }\n}\n.loc-thumb[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: var(--radius-md);\n  object-fit: cover;\n  flex-shrink: 0;\n  background: var(--color-border);\n}\n.loc-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.loc-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.loc-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  line-height: 1.3;\n}\n.loc-rating[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.loc-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 64px 32px 48px;\n  gap: 8px;\n}\n.empty-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  margin-bottom: 8px;\n}\n.empty-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.empty-state__sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-text-muted);\n  line-height: 1.5;\n  max-width: 240px;\n}\n.empty-state__btn[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 10px 24px;\n  background: var(--color-primary);\n  color: #fff;\n  border: none;\n  border-radius: var(--radius-lg);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background var(--transition);\n}\n.empty-state__btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.loc-card[_ngcontent-%COMP%] {\n  color: inherit;\n  text-decoration: none;\n}\n.saved-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: calc(100% - 32px);\n  margin: 12px 16px 0;\n  padding: 10px 12px;\n  border: none;\n  border-radius: var(--radius-lg);\n  background: #fdf6e7;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  color: var(--color-text-secondary);\n  text-align: left;\n}\n.saved-note[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.saved-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n/*# sourceMappingURL=saved-places.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SavedPlacesComponent, { className: "SavedPlacesComponent", filePath: "src/app/map/features/saved-places/saved-places.component.ts", lineNumber: 22 });
})();
export {
  SavedPlacesComponent
};
//# sourceMappingURL=chunk-IWLZPMMH.js.map
