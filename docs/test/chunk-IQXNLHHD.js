import {
  PhotoViewerComponent
} from "./chunk-L473CABA.js";
import {
  StarRatingComponent
} from "./chunk-IDQK52T7.js";
import {
  GroupsSectionComponent
} from "./chunk-5KWHFNUD.js";
import {
  ConfirmPopupComponent
} from "./chunk-INTOVBAY.js";
import "./chunk-ZDHEJDNI.js";
import {
  EventCardComponent
} from "./chunk-A5SPC6B4.js";
import {
  InteractionTrackingService
} from "./chunk-GQCNI2TX.js";
import {
  OnTopDirective,
  PostAuthorComponent,
  PostMenuComponent
} from "./chunk-IPMYNSAL.js";
import {
  ImageGalleryComponent
} from "./chunk-VHHYTVRD.js";
import {
  ShareButtonComponent
} from "./chunk-FEXEGS7K.js";
import {
  topPlaceNumber
} from "./chunk-XDH5434V.js";
import {
  TipBubbleComponent,
  TipsService
} from "./chunk-7D6Z3QL4.js";
import {
  NavigationService
} from "./chunk-PXMQHZGV.js";
import {
  events,
  getEventsNearLocation
} from "./chunk-ZQEILWWZ.js";
import {
  ExperienceCardComponent
} from "./chunk-VBM7CZXD.js";
import {
  PanelShellComponent
} from "./chunk-3473WTT4.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  SeoService
} from "./chunk-N3WPI5PE.js";
import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  getExperiencePins,
  getExperiencesNearLocation
} from "./chunk-Q3B5AC6F.js";
import {
  HALF_DAY_EXTRA,
  HALF_DAY_KM,
  MapBridgeService,
  closestPlaces,
  formatKm,
  googleMapsPinUrl,
  haversineM
} from "./chunk-SPQJ5EUO.js";
import {
  difficultyColor,
  fmtStatCount,
  formatArea
} from "./chunk-CEYSXXGT.js";
import "./chunk-QWBC2233.js";
import "./chunk-BVJTUVKL.js";
import {
  CommunityService
} from "./chunk-PQYL2CIA.js";
import {
  UserDataService
} from "./chunk-FLEXE4U7.js";
import "./chunk-QKITVQ3R.js";
import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  AuthService
} from "./chunk-KNQ7QBXY.js";
import {
  locations
} from "./chunk-U2MBTQKN.js";
import {
  CommunityError,
  MapPointType
} from "./chunk-Y4H4IA7B.js";
import "./chunk-YYIJMTZJ.js";
import {
  AnalyticsService
} from "./chunk-E32Q5KN6.js";
import {
  takeUntilDestroyed
} from "./chunk-YOVHTHEQ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel
} from "./chunk-OE7RBGAM.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-HL7C3TMQ.js";
import "./chunk-5HLY5KWO.js";
import "./chunk-IKFBBJ5V.js";
import {
  CommonModule,
  DOCUMENT,
  DestroyRef,
  EventEmitter,
  Injector,
  NgIf,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  isPlatformBrowser,
  output,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction4,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuerySignal
} from "./chunk-QTIQZLCA.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/ui/action-sheet/action-sheet.component.ts
var _c0 = ["*"];
function ActionSheetComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle());
  }
}
var ActionSheetComponent = class _ActionSheetComponent {
  constructor() {
    this.heading = input.required();
    this.subtitle = input("");
    this.closed = output();
  }
  onEscape() {
    this.closed.emit();
  }
  static {
    this.\u0275fac = function ActionSheetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ActionSheetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActionSheetComponent, selectors: [["app-action-sheet"]], hostBindings: function ActionSheetComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function ActionSheetComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { heading: [1, "heading"], subtitle: [1, "subtitle"] }, outputs: { closed: "closed" }, ngContentSelectors: _c0, decls: 9, vars: 3, consts: [["appOnTop", "", 1, "as", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "as__sheet", 3, "click"], [1, "as__title"], [1, "as__sub"], [1, "as__items"], ["type", "button", 1, "as__cancel", 3, "click"]], template: function ActionSheetComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_div_click_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_div_click_1_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(2, "p", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, ActionSheetComponent_Conditional_4_Template, 2, 1, "p", 3);
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275projection(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 5);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_button_click_7_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275text(8, "Cancel");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.heading());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.heading());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.subtitle() ? 4 : -1);
      }
    }, dependencies: [OnTopDirective], styles: ["\n\n.as[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9600;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n.as__sheet[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  background: #fff;\n  border-radius: 18px 18px 0 0;\n  padding: 16px 14px calc(10px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_asUp 0.18s ease;\n}\n@keyframes _ngcontent-%COMP%_asUp {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n.as__title[_ngcontent-%COMP%] {\n  margin: 0 4px;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.as__sub[_ngcontent-%COMP%] {\n  margin: 3px 4px 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.as__items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-top: 12px;\n}\n.as__cancel[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  min-height: 46px;\n  border: none;\n  background: none;\n  border-radius: 12px;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n/*# sourceMappingURL=action-sheet.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActionSheetComponent, { className: "ActionSheetComponent", filePath: "src/app/map/ui/action-sheet/action-sheet.component.ts", lineNumber: 42 });
})();

// src/app/map/features/community/place-community/place-community.component.ts
var _c02 = ["fileInput"];
var _c1 = ["section"];
var _c2 = ["rateBox"];
var _c3 = ["draftBox"];
var _forTrack0 = ($index, $item) => $item.id;
function PlaceCommunityComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275element(1, "app-icon", 15);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", true);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r2.summary.ratingAvg.toFixed(1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", d_r2.summary.ratingCount, ")");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275element(1, "app-icon", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r2.summary.visitCount, " been here");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275element(1, "app-icon", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", d_r2.summary.photoCount, " ", d_r2.summary.photoCount === 1 ? "photo" : "photos", "");
  }
}
function PlaceCommunityComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275template(1, PlaceCommunityComponent_Conditional_7_Conditional_1_Template, 6, 4, "span", 13)(2, PlaceCommunityComponent_Conditional_7_Conditional_2_Template, 3, 2, "span", 14)(3, PlaceCommunityComponent_Conditional_7_Conditional_3_Template, 3, 3, "span", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r2 = ctx;
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r2.summary.ratingAvg !== null ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r2.summary.visitCount ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r2.summary.photoCount ? 3 : -1);
  }
}
function PlaceCommunityComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "span")(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "span");
    \u0275\u0275text(2, "Couldn't load what explorers shared.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 19);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.load());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "app-icon", 41);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Verified visit ");
    \u0275\u0275elementStart(4, "span", 42);
    \u0275\u0275text(5, "Your photo was approved");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tip-bubble", 47);
    \u0275\u0275listener("acted", function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_0_Template_app_tip_bubble_acted_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.rateFromTip());
    })("dismissed", function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_0_Template_app_tip_bubble_dismissed_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.tips.dismiss("rate-after-visit"));
    });
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r3.visitReward(), " XP");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.markVisited());
    });
    \u0275\u0275text(1, " Check in now ");
    \u0275\u0275template(2, PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_5_Conditional_2_Template, 2, 1, "span", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r3.busy() === "visit");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.visitReward() ? 2 : -1);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_0_Template, 1, 0, "app-tip-bubble", 43);
    \u0275\u0275elementStart(1, "div", 26);
    \u0275\u0275element(2, "app-icon", 44);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PlaceCommunityComponent_Conditional_10_Conditional_11_Conditional_5_Template, 3, 2, "button", 45);
    \u0275\u0275elementStart(6, "button", 46);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_11_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.unmarkVisited());
    });
    \u0275\u0275text(7, "Undo");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r3.tips.current() === "rate-after-visit" ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.mine().onsite ? "Checked in here" : "You've been here");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.mine().onsite && ctx_r3.near() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.busy() === "visit");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.markVisited());
    });
    \u0275\u0275element(1, "app-icon", 51);
    \u0275\u0275elementStart(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PlaceCommunityComponent_Conditional_10_Conditional_12_Conditional_4_Template, 2, 1, "span", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r3.busy() === "visit");
    \u0275\u0275advance();
    \u0275\u0275property("name", ctx_r3.near() ? "pin" : "footprints")("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.near() ? "I'm here now" : "I've been here");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r3.visitReward()) ? 4 : -1, tmp_10_0);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275element(1, "app-icon", 52);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r10 = ctx;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", n_r10 === 1 ? "Your photo is" : n_r10 + " of your photos are", " waiting for approval.", ctx_r3.mine().verified ? "" : " Once approved, the place counts as your verified visit.", "");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29, 3);
    \u0275\u0275element(2, "img", 53);
    \u0275\u0275elementStart(3, "div", 54)(4, "input", 55);
    \u0275\u0275listener("ngModelChange", function PlaceCommunityComponent_Conditional_10_Conditional_14_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.photoCaption.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 56)(6, "button", 46);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_14_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.cancelPhoto());
    });
    \u0275\u0275text(7, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 57);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_14_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.postPhoto());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx.preview, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r3.photoCaption());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy() === "photo");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy() === "photo");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.busy() === "photo" ? "Posting..." : "Post photo", " ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r12 = ctx;
    \u0275\u0275classProp("pc__notice--error", n_r12.error);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r12.text);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r3.xp()("place_rated"), " XP");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_23_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" ", ctx_r3.bodyLeft(), " more characters for +", ctx_r3.xp()("place_reviewed"), " XP ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_23_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" Nice, that's a review worth +", ctx_r3.xp()("place_reviewed"), " XP ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "textarea", 59);
    \u0275\u0275listener("ngModelChange", function PlaceCommunityComponent_Conditional_10_Conditional_23_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.draftBody.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 56)(3, "span", 60);
    \u0275\u0275template(4, PlaceCommunityComponent_Conditional_10_Conditional_23_Conditional_4_Template, 1, 2)(5, PlaceCommunityComponent_Conditional_10_Conditional_23_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 61)(7, "button", 62);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_23_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.cancelReview());
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 57);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_23_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.submitReview());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r3.draftBody());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.bodyLeft() > 0 && ctx_r3.xp()("place_reviewed") ? 4 : ctx_r3.xp()("place_reviewed") ? 5 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r3.busy() === "review" || ctx_r3.draftRating() < 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.busy() === "review" ? "Posting..." : ((tmp_9_0 = ctx_r3.mine()) == null ? null : tmp_9_0.review) ? "Update" : "Post", " ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const r_r15 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('"', r_r15.body, '"');
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275template(1, PlaceCommunityComponent_Conditional_10_Conditional_24_Conditional_1_Template, 2, 1, "p", 63);
    \u0275\u0275elementStart(2, "button", 19);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_24_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.writing.set(true));
    });
    \u0275\u0275element(3, "app-icon", 64);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r16 = \u0275\u0275storeLet(\u0275\u0275nextContext(2).mine().review);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r16.body ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r16.body ? "Edit your review" : "Add a few words", " ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275element(1, "app-icon", 52);
    \u0275\u0275text(2, " Waiting");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275element(1, "app-icon", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275element(1, "app-icon", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r19.likeCount, "");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 66);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Template_button_click_0_listener() {
      const \u0275$index_196_r18 = \u0275\u0275restoreView(_r17).$index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.viewerIndex.set(\u0275$index_196_r18));
    });
    \u0275\u0275element(1, "img", 67);
    \u0275\u0275template(2, PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_2_Template, 3, 1, "span", 68)(3, PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_3_Template, 2, 1, "span", 69)(4, PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Conditional_4_Template, 3, 3, "span", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r19 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("pc__thumb--waiting", p_r19.pending);
    \u0275\u0275attribute("aria-label", p_r19.pending ? "Your photo, waiting for approval" : "Photo by " + p_r19.author.name);
    \u0275\u0275advance();
    \u0275\u0275property("src", p_r19.thumbUrl, \u0275\u0275sanitizeUrl)("alt", p_r19.caption || "Photo of " + ctx_r3.title() + " by " + p_r19.author.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r19.pending ? 2 : p_r19.featured ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r19.likeCount ? 4 : -1);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, PlaceCommunityComponent_Conditional_10_Conditional_25_For_2_Template, 5, 7, "button", 65, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const d_r20 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r20.photos);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_26_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.choosePhoto());
    });
    \u0275\u0275element(1, "app-icon", 74);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PlaceCommunityComponent_Conditional_10_Conditional_26_Conditional_4_Template, 2, 1, "span", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Be the first to share a photo of ", ctx_r3.title(), "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r3.photoReward()) ? 4 : -1, tmp_8_0);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275element(1, "app-icon", 87);
    \u0275\u0275text(2, " Verified visit");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 2.4);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 83);
    \u0275\u0275element(1, "app-icon", 88);
    \u0275\u0275text(2, " Been here");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 2.6);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1, "edited");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r24);
      const r_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.toggleLike("review", r_r23));
    });
    \u0275\u0275element(1, "app-icon", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", r_r23.liked);
    \u0275\u0275attribute("aria-pressed", r_r23.liked)("aria-label", r_r23.liked ? "Unlike" : "Like");
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", r_r23.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r23.likeCount ? r_r23.likeCount : "Helpful", " ");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275element(1, "app-icon", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r23.likeCount, " found it helpful");
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 75)(1, "div", 76);
    \u0275\u0275element(2, "app-post-author", 77);
    \u0275\u0275elementStart(3, "button", 78);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Template_button_click_3_listener() {
      const r_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.openMenu("review", r_r23));
    });
    \u0275\u0275element(4, "app-icon", 79);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 80);
    \u0275\u0275element(6, "app-star-rating", 81);
    \u0275\u0275template(7, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_7_Template, 3, 2, "span", 82)(8, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_8_Template, 3, 2, "span", 83)(9, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_9_Template, 2, 0, "span", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 84);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_12_Template, 3, 7, "button", 85)(13, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Conditional_13_Template, 3, 3, "span", 86);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r23 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", r_r23.author)("at", r_r23.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", r_r23.rating)("size", 13);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r23.verified ? 7 : r_r23.visited ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(r_r23.edited ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r23.body);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r23.author.id !== ctx_r3.myId() ? 12 : r_r23.likeCount ? 13 : -1);
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 39);
    \u0275\u0275repeaterCreate(1, PlaceCommunityComponent_Conditional_10_Conditional_27_For_2_Template, 14, 9, "li", 75, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.reviews());
  }
}
function PlaceCommunityComponent_Conditional_10_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "No reviews yet. Been here? Tell the next explorer what it's like.");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 20)(2, "button", 21);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_10_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.choosePhoto());
    });
    \u0275\u0275element(3, "app-icon", 18);
    \u0275\u0275elementStart(4, "span", 22)(5, "span", 23);
    \u0275\u0275text(6, "Add your photo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, PlaceCommunityComponent_Conditional_10_Conditional_9_Template, 2, 1, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, PlaceCommunityComponent_Conditional_10_Conditional_10_Template, 6, 1, "div", 26)(11, PlaceCommunityComponent_Conditional_10_Conditional_11_Template, 8, 5)(12, PlaceCommunityComponent_Conditional_10_Conditional_12_Template, 5, 5, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PlaceCommunityComponent_Conditional_10_Conditional_13_Template, 4, 3, "p", 28)(14, PlaceCommunityComponent_Conditional_10_Conditional_14_Template, 10, 5, "div", 29)(15, PlaceCommunityComponent_Conditional_10_Conditional_15_Template, 2, 3, "p", 30);
    \u0275\u0275elementStart(16, "div", 31, 2)(18, "div", 32)(19, "span", 33);
    \u0275\u0275text(20);
    \u0275\u0275template(21, PlaceCommunityComponent_Conditional_10_Conditional_21_Template, 2, 1, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "app-star-rating", 35);
    \u0275\u0275listener("picked", function PlaceCommunityComponent_Conditional_10_Template_app_star_rating_picked_22_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.pickRating($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, PlaceCommunityComponent_Conditional_10_Conditional_23_Template, 11, 4, "div", 36)(24, PlaceCommunityComponent_Conditional_10_Conditional_24_Template, 5, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, PlaceCommunityComponent_Conditional_10_Conditional_25_Template, 3, 0, "div", 37)(26, PlaceCommunityComponent_Conditional_10_Conditional_26_Template, 5, 3, "button", 38)(27, PlaceCommunityComponent_Conditional_10_Conditional_27_Template, 3, 0, "ul", 39)(28, PlaceCommunityComponent_Conditional_10_Conditional_28_Template, 2, 0, "p", 40);
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_19_0;
    let tmp_21_0;
    const ctx_r3 = \u0275\u0275nextContext();
    const d_r25 = \u0275\u0275storeLet(ctx_r3.data());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy() === "photo");
    \u0275\u0275advance();
    \u0275\u0275property("size", 19);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.photoVerifies() ? "Counts as your visit once approved" : "Show the next explorer what it is like");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r3.photoReward()) ? 9 : -1, tmp_8_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r3.mine()) == null ? null : tmp_9_0.verified) ? 10 : ((tmp_9_0 = ctx_r3.mine()) == null ? null : tmp_9_0.visited) ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_10_0 = (tmp_10_0 = ctx_r3.mine()) == null ? null : tmp_10_0.pendingPhotos) ? 13 : -1, tmp_10_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = ctx_r3.photoDraft()) ? 14 : -1, tmp_11_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = ctx_r3.notice()) ? 15 : -1, tmp_12_0);
    \u0275\u0275advance();
    \u0275\u0275classProp("pc__rate--called", ctx_r3.rateCalled());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_14_0 = ctx_r3.mine()) == null ? null : tmp_14_0.review) ? "Your rating" : "Rate this place", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_15_0 = ctx_r3.mine()) == null ? null : tmp_15_0.review) && ctx_r3.xp()("place_rated") ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r3.draftRating())("editable", true)("size", 26);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.writing() ? 23 : ((tmp_19_0 = ctx_r3.mine()) == null ? null : tmp_19_0.review) ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r25.photos.length ? 25 : 26);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.reviews().length ? 27 : !ctx_r3.writing() && !((tmp_21_0 = ctx_r3.mine()) == null ? null : tmp_21_0.review) ? 28 : -1);
  }
}
function PlaceCommunityComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 90);
    \u0275\u0275listener("indexChange", function PlaceCommunityComponent_Conditional_11_Template_app_photo_viewer_indexChange_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.viewerIndex.set($event));
    })("closed", function PlaceCommunityComponent_Conditional_11_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.viewerIndex.set(null));
    })("liked", function PlaceCommunityComponent_Conditional_11_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleLike("photo", $event));
    })("menu", function PlaceCommunityComponent_Conditional_11_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openMenu("photo", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("photos", ctx_r3.data().photos)("index", ctx_r3.viewerIndex())("myId", ctx_r3.myId());
  }
}
function PlaceCommunityComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 91);
    \u0275\u0275listener("deleted", function PlaceCommunityComponent_Conditional_12_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.deletePost());
    })("reported", function PlaceCommunityComponent_Conditional_12_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r27);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.reportPost($event));
    })("closed", function PlaceCommunityComponent_Conditional_12_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r28 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("noun", ctx_r3.menuNoun())("canDelete", m_r28.own || ctx_r3.isAdmin())("canReport", !m_r28.own);
  }
}
var ONSITE_M = 400;
var REVIEW_XP_CHARS = 40;
var PlaceCommunityComponent = class _PlaceCommunityComponent {
  constructor() {
    this.slug = input.required();
    this.title = input.required();
    this.lat = input.required();
    this.lon = input.required();
    this.userLat = input(null);
    this.userLon = input(null);
    this.community = inject(CommunityService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.platformId = inject(PLATFORM_ID);
    this.injector = inject(Injector);
    this.fileInput = viewChild("fileInput");
    this.sectionEl = viewChild("section");
    this.rateEl = viewChild("rateBox");
    this.draftEl = viewChild("draftBox");
    this.data = signal(null);
    this.loading = signal(true);
    this.failed = signal(false);
    this.busy = signal(null);
    this.notice = signal(null);
    this.draftRating = signal(0);
    this.draftBody = signal("");
    this.writing = signal(false);
    this.photoDraft = signal(null);
    this.photoCaption = signal("");
    this.viewerIndex = signal(null);
    this.menu = signal(null);
    this.rateCalled = signal(false);
    this.isAdmin = this.userData.isAdmin;
    this.myId = computed(() => this.auth.user()?.id ?? null);
    this.near = computed(() => {
      const la = this.userLat(), lo = this.userLon();
      return la !== null && lo !== null && haversineM(la, lo, this.lat(), this.lon()) <= ONSITE_M;
    });
    this.xp = computed(() => {
      const m = new Map(this.community.rules().map((r) => [r.action, r.xp]));
      return (action) => m.get(action) ?? 0;
    });
    this.bodyLeft = computed(() => Math.max(0, REVIEW_XP_CHARS - this.draftBody().trim().length));
    this.mine = computed(() => this.data()?.mine ?? null);
    this.tips = inject(TipsService);
    this.photoReward = computed(() => {
      const x = this.xp(), m = this.mine();
      const photo = !m || m.photoXpLeft > 0 ? x("photo_posted") : 0;
      if (m && (m.verified || m.pendingPhotos > 0))
        return photo;
      return photo + (m?.visited ? 0 : x("place_visited")) + x("place_visit_verified");
    });
    this.visitReward = computed(() => {
      const x = this.xp(), m = this.mine();
      if (m?.visited)
        return m.onsite || !this.near() ? 0 : x("place_visited_onsite");
      return x("place_visited") + (this.near() ? x("place_visited_onsite") : 0);
    });
    this.rateReward = computed(() => this.mine()?.review ? 0 : this.xp()("place_rated"));
    this.photoVerifies = computed(() => {
      const m = this.mine();
      return !m || !m.verified && !m.pendingPhotos;
    });
    this.reviews = computed(() => (this.data()?.reviews ?? []).filter((r) => r.body.trim()));
    this.menuNoun = computed(() => this.menu()?.type ?? "photo");
    this.loadSeq = 0;
    this.loadedSlug = null;
    if (isPlatformBrowser(this.platformId))
      void this.community.loadRules();
    effect(() => {
      const slug = this.slug();
      this.auth.user()?.id;
      untracked(() => void this.load(slug));
    });
  }
  ngOnDestroy() {
    clearTimeout(this.noticeTimer);
    clearTimeout(this.rateTimer);
    this.tips.leave("rate-after-visit");
    const draft = this.photoDraft();
    if (draft)
      URL.revokeObjectURL(draft.preview);
  }
  /** Scrolls the section into view: what the bar's actions just did shows here. */
  reveal() {
    this.scrollTo(this.sectionEl(), "start");
  }
  load() {
    return __async(this, arguments, function* (slug = this.slug()) {
      if (!isPlatformBrowser(this.platformId))
        return;
      const seq = ++this.loadSeq;
      this.failed.set(false);
      if (this.loadedSlug !== slug) {
        this.data.set(null);
        this.loading.set(true);
        this.writing.set(false);
        this.cancelPhoto();
      }
      try {
        const data = yield this.community.getPlace(slug);
        if (seq !== this.loadSeq)
          return;
        this.loadedSlug = slug;
        this.data.set(data);
        const review = data.mine?.review;
        if (!this.writing()) {
          this.draftRating.set(review?.rating ?? 0);
          this.draftBody.set(review?.body ?? "");
        }
      } catch {
        if (seq === this.loadSeq)
          this.failed.set(true);
      } finally {
        if (seq === this.loadSeq)
          this.loading.set(false);
      }
    });
  }
  // ── Been here ──────────────────────────────────────────────────────────────
  markVisited() {
    return __async(this, null, function* () {
      if (!this.signedIn(`Sign in to mark ${this.title()} as visited`))
        return;
      this.busy.set("visit");
      try {
        const coords = yield this.locate();
        const { onsite } = yield this.community.markVisited(this.slug(), coords);
        this.say(onsite ? "Checked in on the spot. Enjoy it!" : "Marked as visited.");
        yield this.load();
        if (!this.mine()?.review)
          this.tips.offer("rate-after-visit");
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  unmarkVisited() {
    return __async(this, null, function* () {
      this.busy.set("visit");
      try {
        const { verified } = yield this.community.unmarkVisited(this.slug());
        if (verified)
          this.say("Your approved photo shows you were here, so this visit stays.");
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  /**
   * The map's GPS fix when it has one; otherwise ask the browser (the visitor just
   * tapped "I've been here", so a location prompt makes sense). No fix in 6 s, or a
   * refusal, still marks the visit, just without the on-site bonus.
   */
  locate() {
    const la = this.userLat(), lo = this.userLon();
    if (la !== null && lo !== null)
      return Promise.resolve({ lat: la, lon: lo });
    if (!navigator.geolocation)
      return Promise.resolve(null);
    return new Promise((resolve) => navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }), () => resolve(null), { enableHighAccuracy: true, timeout: 6e3, maximumAge: 12e4 }));
  }
  // ── Review ─────────────────────────────────────────────────────────────────
  /** "Rate it" from the bar: brings the stars into view and points at them. */
  rateFromTip() {
    this.tips.acted("rate-after-visit");
    this.startRating();
  }
  startRating() {
    if (!this.signedIn(`Sign in to rate ${this.title()}`))
      return;
    clearTimeout(this.rateTimer);
    this.rateCalled.set(true);
    this.rateTimer = setTimeout(() => this.rateCalled.set(false), 1600);
    this.scrollTo(this.rateEl(), "center");
  }
  pickRating(n) {
    if (!this.signedIn(`Sign in to rate ${this.title()}`))
      return;
    this.draftRating.set(n);
    this.writing.set(true);
  }
  cancelReview() {
    const review = this.mine()?.review;
    this.draftRating.set(review?.rating ?? 0);
    this.draftBody.set(review?.body ?? "");
    this.writing.set(false);
  }
  submitReview() {
    return __async(this, null, function* () {
      if (!this.signedIn(`Sign in to review ${this.title()}`))
        return;
      if (this.draftRating() < 1) {
        this.say("Tap the stars to rate it first.", true);
        return;
      }
      this.busy.set("review");
      try {
        yield this.community.postReview(this.slug(), this.draftRating(), this.draftBody());
        this.writing.set(false);
        this.say("Thanks! Your review is up.");
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  // ── Photos ─────────────────────────────────────────────────────────────────
  choosePhoto() {
    if (!this.signedIn(`Sign in to post your photo of ${this.title()}`))
      return;
    this.fileInput()?.nativeElement.click();
  }
  onPhotoPicked(e) {
    const el = e.target;
    const file = el.files?.[0];
    el.value = "";
    if (!file)
      return;
    if (!file.type.startsWith("image/")) {
      this.say("That is not a photo.", true);
      return;
    }
    const old = this.photoDraft();
    if (old)
      URL.revokeObjectURL(old.preview);
    this.photoDraft.set({ file, preview: URL.createObjectURL(file) });
    this.photoCaption.set("");
    afterNextRender(() => this.scrollTo(this.draftEl(), "center"), { injector: this.injector });
  }
  cancelPhoto() {
    const draft = this.photoDraft();
    if (draft)
      URL.revokeObjectURL(draft.preview);
    this.photoDraft.set(null);
  }
  postPhoto() {
    return __async(this, null, function* () {
      const draft = this.photoDraft();
      if (!draft)
        return;
      this.busy.set("photo");
      const reward = this.photoReward();
      try {
        const { pending } = yield this.community.uploadPhoto(this.slug(), draft.file, this.photoCaption());
        this.cancelPhoto();
        if (!pending)
          this.say("Photo posted. Thanks for sharing it!");
        else
          this.say(`Thanks for sharing it!${reward ? ` +${reward} XP once it is approved.` : ""}`, false, 6e3);
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  // ── Likes, menu ────────────────────────────────────────────────────────────
  toggleLike(type, item) {
    return __async(this, null, function* () {
      if (!this.signedIn("Sign in to like posts"))
        return;
      if (item.author.id === this.myId()) {
        this.say("That's your own post.", true);
        return;
      }
      const before = { liked: item.liked, likeCount: item.likeCount };
      this.patch(type, item.id, { liked: !before.liked, likeCount: before.likeCount + (before.liked ? -1 : 1) });
      try {
        this.patch(type, item.id, yield this.community.toggleLike(type, item.id));
      } catch (e) {
        this.patch(type, item.id, before);
        this.fail(e);
      }
    });
  }
  openMenu(type, item) {
    if (!this.signedIn("Sign in to report a post"))
      return;
    this.menu.set({ type, id: item.id, own: item.author.id === this.myId() });
  }
  deletePost() {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      this.viewerIndex.set(null);
      try {
        yield this.community.deletePost(m.type, m.id);
        if (m.type === "review" && m.own)
          this.cancelReview();
        this.say(m.type === "photo" ? "Photo deleted." : "Review deleted.");
        yield this.load();
      } catch (e) {
        this.fail(e);
      }
    });
  }
  reportPost(reason) {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      try {
        yield this.community.report(m.type, m.id, reason);
        this.say("Thanks, I will take a look.");
      } catch (e) {
        this.fail(e);
      }
    });
  }
  // ── Helpers ────────────────────────────────────────────────────────────────
  patch(type, id, change) {
    const d = this.data();
    if (!d)
      return;
    this.data.set(type === "photo" ? __spreadProps(__spreadValues({}, d), { photos: d.photos.map((p) => p.id === id ? __spreadValues(__spreadValues({}, p), change) : p) }) : __spreadProps(__spreadValues({}, d), { reviews: d.reviews.map((r) => r.id === id ? __spreadValues(__spreadValues({}, r), change) : r) }));
  }
  signedIn(reason) {
    if (this.auth.isLoggedIn())
      return true;
    this.auth.openLoginModal(reason);
    return false;
  }
  say(text, error = false, ms = error ? 5e3 : 3500) {
    clearTimeout(this.noticeTimer);
    this.notice.set({ text, error });
    this.noticeTimer = setTimeout(() => this.notice.set(null), ms);
  }
  scrollTo(el, block) {
    el?.nativeElement.scrollIntoView({ behavior: "smooth", block });
  }
  fail(e) {
    if (e instanceof CommunityError && e.code === "unauthenticated") {
      this.auth.openLoginModal();
      return;
    }
    this.say(e instanceof CommunityError ? e.message : "Something went wrong. Try again.", true);
  }
  static {
    this.\u0275fac = function PlaceCommunityComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlaceCommunityComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceCommunityComponent, selectors: [["app-place-community"]], viewQuery: function PlaceCommunityComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.fileInput, _c02, 5);
        \u0275\u0275viewQuerySignal(ctx.sectionEl, _c1, 5);
        \u0275\u0275viewQuerySignal(ctx.rateEl, _c2, 5);
        \u0275\u0275viewQuerySignal(ctx.draftEl, _c3, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(4);
      }
    }, inputs: { slug: [1, "slug"], title: [1, "title"], lat: [1, "lat"], lon: [1, "lon"], userLat: [1, "userLat"], userLon: [1, "userLon"] }, decls: 13, vars: 4, consts: [["section", ""], ["fileInput", ""], ["rateBox", ""], ["draftBox", ""], ["aria-labelledby", "pc-title", 1, "pc"], ["type", "file", "accept", "image/*", "hidden", "", 3, "change"], [1, "pc__head"], ["id", "pc-title", 1, "pc__title"], [1, "pc__summary"], ["aria-hidden", "true", 1, "pc__skeleton"], [1, "pc__error"], [3, "photos", "index", "myId"], [3, "noun", "canDelete", "canReport"], [1, "pc__stat", "pc__stat--rating"], [1, "pc__stat"], ["name", "star", 3, "size", "filled"], [1, "pc__muted"], ["name", "footprints", 3, "size"], ["name", "camera", 3, "size"], ["type", "button", 1, "pc__link", 3, "click"], [1, "pc__actions"], ["type", "button", 1, "pc__btn", "pc__btn--primary", "pc__btn--photo", 3, "click", "disabled"], [1, "pc__btn-text"], [1, "pc__btn-label"], [1, "pc__btn-sub"], [1, "pc__xp", "pc__xp--end"], [1, "pc__visited"], ["type", "button", 1, "pc__btn", 3, "disabled"], [1, "pc__waiting"], [1, "pc__draft"], ["role", "status", 1, "pc__notice", 3, "pc__notice--error"], [1, "pc__rate"], [1, "pc__rate-row"], [1, "pc__rate-label"], [1, "pc__xp", "pc__xp--soft"], [3, "picked", "value", "editable", "size"], [1, "pc__write"], [1, "pc__grid"], ["type", "button", 1, "pc__empty"], [1, "pc__reviews"], [1, "pc__muted", "pc__nudge"], ["name", "shield", 3, "size"], [1, "pc__visited-sub"], ["icon", "star", "text", "How was it? Rate it for the next explorer.", "action", "Rate it"], ["name", "checkCircle", 3, "size"], ["type", "button", 1, "pc__chip", "pc__chip--gold", 3, "disabled"], ["type", "button", 1, "pc__link", "pc__link--quiet", 3, "click", "disabled"], ["icon", "star", "text", "How was it? Rate it for the next explorer.", "action", "Rate it", 3, "acted", "dismissed"], ["type", "button", 1, "pc__chip", "pc__chip--gold", 3, "click", "disabled"], [1, "pc__xp"], ["type", "button", 1, "pc__btn", 3, "click", "disabled"], [3, "name", "size"], ["name", "clock", 3, "size"], ["alt", "Your photo", 1, "pc__draft-img", 3, "src"], [1, "pc__draft-side"], ["type", "text", "maxlength", "200", "placeholder", "Say something about it (optional)", 1, "pc__input", 3, "ngModelChange", "ngModel"], [1, "pc__row"], ["type", "button", 1, "pc__btn", "pc__btn--primary", "pc__btn--sm", 3, "click", "disabled"], ["role", "status", 1, "pc__notice"], ["rows", "3", "maxlength", "1000", "placeholder", "What should the next explorer know? Best time, the path, where to park...", 1, "pc__input", "pc__textarea", 3, "ngModelChange", "ngModel"], [1, "pc__hint"], [1, "pc__row-end"], ["type", "button", 1, "pc__link", "pc__link--quiet", 3, "click"], [1, "pc__mine", "text-multiline"], ["name", "edit", 3, "size"], ["type", "button", 1, "pc__thumb", 3, "pc__thumb--waiting"], ["type", "button", 1, "pc__thumb", 3, "click"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], [1, "pc__thumb-wait"], ["title", "In the place's gallery", 1, "pc__thumb-pick"], [1, "pc__thumb-likes"], ["name", "sparkles", 3, "size"], ["name", "heart", 3, "size", "filled"], ["type", "button", 1, "pc__empty", 3, "click"], ["name", "image", 3, "size"], [1, "pc__review"], [1, "pc__review-top"], [3, "author", "at"], ["type", "button", "aria-label", "More", 1, "pc__icon-btn", 3, "click"], ["name", "more", 3, "size"], [1, "pc__review-meta"], [3, "value", "size"], ["title", "An approved photo shows they were here", 1, "pc__been"], [1, "pc__been"], [1, "pc__review-body", "text-multiline"], ["type", "button", 1, "pc__like", 3, "on"], [1, "pc__like", "pc__like--own"], ["name", "shield", 3, "size", "stroke"], ["name", "check", 3, "size", "stroke"], ["type", "button", 1, "pc__like", 3, "click"], [3, "indexChange", "closed", "liked", "menu", "photos", "index", "myId"], [3, "deleted", "reported", "closed", "noun", "canDelete", "canReport"]], template: function PlaceCommunityComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 4, 0)(2, "input", 5, 1);
        \u0275\u0275listener("change", function PlaceCommunityComponent_Template_input_change_2_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPhotoPicked($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "header", 6)(5, "h2", 7);
        \u0275\u0275text(6, "From explorers");
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, PlaceCommunityComponent_Conditional_7_Template, 4, 3, "div", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, PlaceCommunityComponent_Conditional_8_Template, 4, 0, "div", 9)(9, PlaceCommunityComponent_Conditional_9_Template, 5, 0, "div", 10)(10, PlaceCommunityComponent_Conditional_10_Template, 29, 19);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, PlaceCommunityComponent_Conditional_11_Template, 1, 3, "app-photo-viewer", 11)(12, PlaceCommunityComponent_Conditional_12_Template, 1, 3, "app-post-menu", 12);
      }
      if (rf & 2) {
        let tmp_2_0;
        let tmp_4_0;
        let tmp_5_0;
        \u0275\u0275advance(7);
        \u0275\u0275conditional((tmp_2_0 = ctx.data()) ? 7 : -1, tmp_2_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 8 : ctx.failed() ? 9 : ctx.data() ? 10 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.viewerIndex() !== null && ((tmp_4_0 = ctx.data()) == null ? null : tmp_4_0.photos == null ? null : tmp_4_0.photos.length) ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_5_0 = ctx.menu()) ? 12 : -1, tmp_5_0);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, IconComponent, StarRatingComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent, TipBubbleComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.pc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 0 6px;\n  border-top: 1px solid var(--color-border);\n}\n.pc__head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.pc__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.pc__summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 14px;\n}\n.pc__stat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  color: var(--color-text-secondary);\n}\n.pc__stat--rating[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.pc__stat--rating[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.pc__muted[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-size: 12px;\n}\n.pc__skeleton[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pc__skeleton[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_pcPulse 1.2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_pcPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.pc__error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.pc__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pc__btn[_ngcontent-%COMP%] {\n  flex: 1 1 150px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 52px;\n  padding: 6px 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: background var(--transition), transform var(--transition);\n}\n.pc__btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pc__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.pc__btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  border-color: var(--color-charcoal);\n  color: #fff;\n}\n.pc__btn--sm[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  min-height: 36px;\n  padding: 0 14px;\n  font-size: 13px;\n}\n.pc__btn--photo[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n  justify-content: flex-start;\n  gap: 11px;\n  min-height: 58px;\n  padding: 8px 12px 8px 18px;\n  text-align: left;\n}\n.pc__btn--photo[_ngcontent-%COMP%]   .pc__btn-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.pc__btn-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  opacity: 0.72;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.pc__xp--end[_ngcontent-%COMP%] {\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.pc__btn-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  min-width: 0;\n  line-height: 1.15;\n}\n.pc__btn-label[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.pc__btn-text[_ngcontent-%COMP%]   .pc__xp[_ngcontent-%COMP%] {\n  padding: 1px 6px;\n  font-size: 10.5px;\n}\n.pc__xp[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n}\n.pc__xp--soft[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n}\n.pc__link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  align-self: flex-start;\n  border: none;\n  background: none;\n  padding: 4px 0;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n}\n.pc__link[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.pc__link--quiet[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-weight: 500;\n}\n.pc__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 32px;\n  padding: 0 10px;\n  border-radius: 999px;\n  border: none;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pc__chip--gold[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  color: #fff;\n}\n.pc__icon-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  color: var(--color-text-muted);\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pc__icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.pc__visited[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  min-height: 44px;\n  padding: 6px 12px 6px 14px;\n  border-radius: 999px;\n  background: #eef6ee;\n  color: #2f6b3a;\n  font-size: 14px;\n  font-weight: 600;\n}\n.pc__visited[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n}\n.pc__visited-sub[_ngcontent-%COMP%] {\n  margin-left: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  opacity: 0.8;\n}\n.pc__waiting[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin: -4px 0 0;\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--color-text-secondary);\n}\n.pc__waiting[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.pc__notice[_ngcontent-%COMP%] {\n  margin: -4px 0 0;\n  font-size: 13px;\n  color: #2f6b3a;\n}\n.pc__notice--error[_ngcontent-%COMP%] {\n  color: var(--color-danger, #c0392b);\n}\n.pc__draft[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 10px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n}\n.pc__draft-img[_ngcontent-%COMP%] {\n  width: 92px;\n  height: 92px;\n  object-fit: cover;\n  border-radius: var(--radius-md);\n  flex-shrink: 0;\n}\n.pc__draft-side[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pc__input[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 16px;\n}\n.pc__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.pc__textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.45;\n}\n.pc__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.pc__row-end[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n  margin-left: auto;\n}\n.pc__hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.pc__rate[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  transition: box-shadow 0.3s ease;\n}\n.pc__rate--called[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 2px var(--color-primary), 0 0 0 6px var(--color-primary-shadow);\n}\n.pc__rate-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px 12px;\n}\n.pc__rate-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  white-space: nowrap;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.pc__write[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pc__mine[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  font-style: italic;\n}\n.pc__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pc__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1;\n  padding: 0;\n  border: none;\n  cursor: zoom-in;\n  border-radius: var(--radius-md);\n  overflow: hidden;\n  background: var(--color-bg-muted);\n}\n.pc__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.25s ease;\n}\n.pc__thumb[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.pc__thumb--waiting[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  opacity: 0.72;\n}\n.pc__thumb-wait[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 6px;\n  top: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 7px 2px 5px;\n  border-radius: 999px;\n  background: rgba(21, 23, 28, 0.78);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.pc__thumb-pick[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 6px;\n  top: 6px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pc__thumb-likes[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 6px;\n  bottom: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 6px;\n  border-radius: 999px;\n  background: rgba(0, 0, 0, 0.55);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 600;\n}\n.pc__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  min-height: 72px;\n  padding: 12px 16px;\n  border: 1.5px dashed var(--color-border);\n  border-radius: var(--radius-xl);\n  background: none;\n  color: var(--color-text-muted);\n  font: inherit;\n  font-size: 13.5px;\n  text-align: left;\n  cursor: pointer;\n}\n.pc__empty[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-primary);\n  color: var(--color-text-secondary);\n}\n.pc__reviews[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pc__review[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--color-border);\n}\n.pc__review[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.pc__review-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pc__review-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.pc__been[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 11px;\n  font-weight: 600;\n  color: #2f6b3a;\n}\n.pc__review-body[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.pc__like[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 10px;\n  border-radius: 999px;\n  border: none;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pc__like.on[_ngcontent-%COMP%] {\n  background: #fdeef3;\n  color: #d6336c;\n}\n.pc__like--own[_ngcontent-%COMP%] {\n  cursor: default;\n  color: #d6336c;\n  background: #fdeef3;\n}\n.pc__nudge[_ngcontent-%COMP%] {\n  margin: 0;\n}\n/*# sourceMappingURL=place-community.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceCommunityComponent, { className: "PlaceCommunityComponent", filePath: "src/app/map/features/community/place-community/place-community.component.ts", lineNumber: 38 });
})();

// src/app/map/features/locations/location-detail/location-detail.component.ts
var _c03 = (a0) => ["/malta/locations", a0];
var _c12 = (a0) => ({ p: a0 });
var _c22 = (a0, a1, a2, a3) => ({ slug: a0, title: a1, lat: a2, lon: a3 });
var _forTrack02 = ($index, $item) => $item.url;
var _forTrack1 = ($index, $item) => $item.location.id;
var _forTrack2 = ($index, $item) => $item.experience.id;
var _forTrack3 = ($index, $item) => $item.id;
function LocationDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "span", 15);
    \u0275\u0275text(2, "Leave your route?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 16)(4, "button", 17);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelClose());
    });
    \u0275\u0275text(5, "Stay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 18);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmClose());
    });
    \u0275\u0275text(7, "Leave");
    \u0275\u0275elementEnd()()();
  }
}
function LocationDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 19);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275text(3, " You're close to this spot. Starting your walk? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21)(5, "button", 22);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissNearbyPrompt());
    });
    \u0275\u0275text(6, "Just exploring");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 23);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activateHikingMode());
    });
    \u0275\u0275text(8, "I'm heading there");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
  }
}
function LocationDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2, " Route active: closing will ask first");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25)(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "30 Places in Malta 2026");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.seriesNumber < 10 ? "0" + ctx_r1.seriesNumber : ctx_r1.seriesNumber);
  }
}
function LocationDetailComponent_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-confirm-popup", 34);
    \u0275\u0275listener("confirmed", function LocationDetailComponent_Conditional_4_Conditional_6_Template_app_confirm_popup_confirmed_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmUnsave());
    })("cancelled", function LocationDetailComponent_Conditional_4_Conditional_6_Template_app_confirm_popup_cancelled_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmingUnsave = false);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("danger", true);
  }
}
function LocationDetailComponent_Conditional_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tip-bubble", 35);
    \u0275\u0275listener("acted", function LocationDetailComponent_Conditional_4_Conditional_8_Template_app_tip_bubble_acted_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveFromTip());
    })("dismissed", function LocationDetailComponent_Conditional_4_Conditional_8_Template_app_tip_bubble_dismissed_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tips.dismiss("save-place"));
    });
    \u0275\u0275elementEnd();
  }
}
function LocationDetailComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, LocationDetailComponent_Conditional_4_Conditional_1_Template, 5, 1, "a", 25);
    \u0275\u0275elementStart(2, "div", 26)(3, "div", 27)(4, "button", 28);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_4_Template_button_click_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSaveClick($event));
    });
    \u0275\u0275element(5, "app-icon", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, LocationDetailComponent_Conditional_4_Conditional_6_Template, 1, 1, "app-confirm-popup", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-share-btn", 31);
    \u0275\u0275listener("shared", function LocationDetailComponent_Conditional_4_Template_app_share_btn_shared_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onShared());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, LocationDetailComponent_Conditional_4_Conditional_8_Template, 1, 0, "app-tip-bubble", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.seriesNumber ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("hero__tool--on", ctx_r1.isSaved);
    \u0275\u0275attribute("aria-pressed", ctx_r1.isSaved)("aria-label", ctx_r1.isSaved ? "Saved. Tap to remove" : "Save this place");
    \u0275\u0275advance();
    \u0275\u0275property("size", 17)("filled", ctx_r1.isSaved);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.confirmingUnsave ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("round", true)("url", ctx_r1.shareUrl)("shareTitle", ctx_r1.location.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tips.current() === "save-place" ? 8 : -1);
  }
}
function LocationDetailComponent_Conditional_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275element(1, "app-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r7 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("size", 13)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r7.ratingAvg.toFixed(1), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", r_r7.ratingCount, ")");
  }
}
function LocationDetailComponent_Conditional_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275element(1, "app-icon", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, " views");
  }
}
function LocationDetailComponent_Conditional_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1, "hidden gem");
    \u0275\u0275elementEnd();
  }
}
function LocationDetailComponent_Conditional_7_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatTag(tag_r8));
  }
}
function LocationDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 36);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, LocationDetailComponent_Conditional_7_Conditional_4_Template, 5, 4, "span", 37);
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LocationDetailComponent_Conditional_7_Conditional_7_Template, 3, 2, "span", 39)(8, LocationDetailComponent_Conditional_7_Conditional_8_Template, 2, 0, "span", 40);
    \u0275\u0275repeaterCreate(9, LocationDetailComponent_Conditional_7_For_10_Template, 2, 1, "span", 41, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.area, "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.rating()) ? 4 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.difficultyColor(ctx_r1.location.difficulty));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.location.difficulty);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = ctx_r1.views()) ? 7 : -1, tmp_7_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.location.hidden ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.displayTags);
  }
}
function LocationDetailComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "span", 44);
    \u0275\u0275text(2, "Found by");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "app-post-author", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("author", ctx);
  }
}
function LocationDetailComponent_Conditional_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 50);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_11_For_5_Template_a_click_0_listener() {
      const pin_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onGoogleMapsOpened(pin_r10));
    });
    \u0275\u0275elementStart(1, "span", 51);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52)(4, "span", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 54);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "app-icon", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pin_r10 = ctx.$implicit;
    \u0275\u0275property("href", pin_r10.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pin_r10.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pin_r10.hint);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275element(1, "app-icon", 56);
    \u0275\u0275text(2, " The walking path is drawn on the map. Google Maps only shows the pin.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 10)(1, "h3", 46);
    \u0275\u0275element(2, "app-icon", 47);
    \u0275\u0275text(3, " Getting there");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, LocationDetailComponent_Conditional_11_For_5_Template, 9, 5, "a", 48, _forTrack02);
    \u0275\u0275template(6, LocationDetailComponent_Conditional_11_Conditional_6_Template, 3, 1, "p", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.startPins);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.pathDrawn ? 6 : -1);
  }
}
function LocationDetailComponent_Conditional_12_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 61);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_12_For_6_Template_a_click_0_listener() {
      const n_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRecommendation(n_r12.location));
    });
    \u0275\u0275element(1, "img", 62);
    \u0275\u0275elementStart(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 64);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const n_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c03, n_r12.location.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_13_0 = (tmp_13_0 = n_r12.location.card) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : n_r12.location.thumb) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : n_r12.location.img, \u0275\u0275sanitizeUrl)("alt", n_r12.location.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatKm(n_r12.km));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r12.location.title);
  }
}
function LocationDetailComponent_Conditional_12_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 65);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_12_Conditional_7_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onHalfDay());
    });
    \u0275\u0275elementStart(1, "span", 66);
    \u0275\u0275element(2, "app-icon", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 67)(4, "span", 68);
    \u0275\u0275text(5, "Make a half day of it");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 69);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "app-icon", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(6, _c12, ctx_r1.halfDay.slugs));
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate3("", ctx_r1.location == null ? null : ctx_r1.location.title, " and ", ctx_r1.halfDay.count - 1 === 1 ? "1 more place" : ctx_r1.halfDay.count - 1 + " more places", " within ", ctx_r1.halfDayKm, " km, as a list to save or send");
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function LocationDetailComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11)(1, "h3", 46);
    \u0275\u0275element(2, "app-icon", 57);
    \u0275\u0275text(3, " Also near here");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 58);
    \u0275\u0275repeaterCreate(5, LocationDetailComponent_Conditional_12_For_6_Template, 6, 7, "a", 59, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LocationDetailComponent_Conditional_12_Conditional_7_Template, 9, 8, "a", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.alsoNear);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.halfDay ? 7 : -1);
  }
}
function LocationDetailComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-place-community", 12);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("slug", ctx_r1.location.slug)("title", ctx_r1.location.title)("lat", ctx_r1.location.lat)("lon", ctx_r1.location.lon)("userLat", ctx_r1.userLat)("userLon", ctx_r1.userLon);
  }
}
function LocationDetailComponent_Conditional_14_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-experience-card", 74);
    \u0275\u0275listener("selected", function LocationDetailComponent_Conditional_14_For_5_Template_app_experience_card_selected_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.experienceSelected.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r15 = ctx.$implicit;
    \u0275\u0275property("experience", e_r15.experience)("provider", e_r15.provider);
  }
}
function LocationDetailComponent_Conditional_14_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-event-card", 75);
    \u0275\u0275listener("selected", function LocationDetailComponent_Conditional_14_For_7_Template_app_event_card_selected_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.eventSelected.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("event", ev_r17)("now", ctx_r1.now);
  }
}
function LocationDetailComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13)(1, "h3", 46);
    \u0275\u0275element(2, "app-icon", 71);
    \u0275\u0275text(3, " Around this spot");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, LocationDetailComponent_Conditional_14_For_5_Template, 1, 2, "app-experience-card", 72, _forTrack2);
    \u0275\u0275repeaterCreate(6, LocationDetailComponent_Conditional_14_For_7_Template, 1, 2, "app-event-card", 73, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.nearbyExperiences);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.nearbyEvents);
  }
}
function LocationDetailComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 14)(1, "h3", 46);
    \u0275\u0275element(2, "app-icon", 76);
    \u0275\u0275text(3, " Explore together ");
    \u0275\u0275elementStart(4, "span", 77);
    \u0275\u0275text(5, "New");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "app-groups-section", 78);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(4);
    \u0275\u0275property("lockedLocation", \u0275\u0275pureFunction4(2, _c22, ctx_r1.location.slug, ctx_r1.location.title, ctx_r1.location.lat, ctx_r1.location.lon));
  }
}
function LocationDetailComponent_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tip-bubble", 90);
    \u0275\u0275listener("acted", function LocationDetailComponent_Conditional_16_Conditional_2_Template_app_tip_bubble_acted_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.photoFromTip());
    })("dismissed", function LocationDetailComponent_Conditional_16_Conditional_2_Template_app_tip_bubble_dismissed_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tips.dismiss("onsite-photo"));
    });
    \u0275\u0275elementEnd();
  }
}
function LocationDetailComponent_Conditional_16_Conditional_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function LocationDetailComponent_Conditional_16_Conditional_17_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function LocationDetailComponent_Conditional_16_Conditional_17_Conditional_20_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx, " XP");
  }
}
function LocationDetailComponent_Conditional_16_Conditional_17_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 99);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Conditional_17_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.beenHereVisit());
    });
    \u0275\u0275elementStart(1, "span", 93);
    \u0275\u0275element(2, "app-icon", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 95)(4, "span", 96);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 97);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, LocationDetailComponent_Conditional_16_Conditional_17_Conditional_20_Conditional_8_Template, 2, 1, "span", 101);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_10_0;
    \u0275\u0275nextContext();
    const pc_r22 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", (pc_r22 == null ? null : pc_r22.near()) ? "pin" : "footprints")("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((pc_r22 == null ? null : pc_r22.near()) ? (pc_r22 == null ? null : (tmp_8_0 = pc_r22.mine()) == null ? null : tmp_8_0.visited) ? "Check in now" : "I'm here now" : "Just mark it visited");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((pc_r22 == null ? null : pc_r22.near()) ? "You are on the spot" : "No photo needed");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = pc_r22 == null ? null : pc_r22.visitReward()) ? 8 : -1, tmp_10_0);
  }
}
function LocationDetailComponent_Conditional_16_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "app-action-sheet", 91);
    \u0275\u0275listener("closed", function LocationDetailComponent_Conditional_16_Conditional_17_Template_app_action_sheet_closed_1_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sheet = null);
    });
    \u0275\u0275elementStart(2, "button", 92);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Conditional_17_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.beenHerePhoto());
    });
    \u0275\u0275elementStart(3, "span", 93);
    \u0275\u0275element(4, "app-icon", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 95)(6, "span", 96);
    \u0275\u0275text(7, "Add your photo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 97);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, LocationDetailComponent_Conditional_16_Conditional_17_Conditional_10_Template, 2, 1, "span", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 99);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Conditional_17_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.beenHereRate());
    });
    \u0275\u0275elementStart(12, "span", 93);
    \u0275\u0275element(13, "app-icon", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 95)(15, "span", 96);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 97);
    \u0275\u0275text(18, "Stars, and a tip for the next explorer");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, LocationDetailComponent_Conditional_16_Conditional_17_Conditional_19_Template, 2, 1, "span", 101);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, LocationDetailComponent_Conditional_16_Conditional_17_Conditional_20_Template, 9, 5, "button", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_8_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const pc_r23 = \u0275\u0275storeLet(ctx_r1.placeCommunity());
    \u0275\u0275advance();
    \u0275\u0275property("heading", "Been to " + ctx_r1.location.title + "?");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(((tmp_7_0 = pc_r23 == null ? null : pc_r23.photoVerifies()) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : true) ? "Counts as your visit once approved" : "Show the next explorer what it is like");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = pc_r23 == null ? null : pc_r23.photoReward()) ? 10 : -1, tmp_8_0);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((pc_r23 == null ? null : (tmp_10_0 = pc_r23.mine()) == null ? null : tmp_10_0.review) ? "Change your rating" : "Rate it");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_11_0 = pc_r23 == null ? null : pc_r23.rateReward()) ? 19 : -1, tmp_11_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(pc_r23 == null ? null : (tmp_12_0 = pc_r23.mine()) == null ? null : tmp_12_0.visited) || (pc_r23 == null ? null : pc_r23.near()) && !(pc_r23 == null ? null : (tmp_12_0 = pc_r23.mine()) == null ? null : tmp_12_0.onsite) ? 20 : -1);
  }
}
function LocationDetailComponent_Conditional_16_Conditional_18_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 109);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Conditional_18_For_11_Template_a_click_0_listener() {
      const pin_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.mapsChoice(pin_r26));
    });
    \u0275\u0275elementStart(1, "span", 93);
    \u0275\u0275element(2, "app-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 95)(4, "span", 96);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 97);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "app-icon", 106);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pin_r26 = ctx.$implicit;
    \u0275\u0275property("href", pin_r26.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pin_r26.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pin_r26.hint);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_16_Conditional_18_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 108);
    \u0275\u0275element(1, "app-icon", 56);
    \u0275\u0275text(2, " The walking path is drawn on this map. Google Maps only shows the pin.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_16_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-action-sheet", 104);
    \u0275\u0275listener("closed", function LocationDetailComponent_Conditional_16_Conditional_18_Template_app_action_sheet_closed_0_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sheet = null);
    });
    \u0275\u0275elementStart(1, "a", 105);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Conditional_18_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.mapsChoice(ctx_r1.spotPin));
    });
    \u0275\u0275elementStart(2, "span", 93);
    \u0275\u0275element(3, "app-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 95)(5, "span", 96);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 97);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "app-icon", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(10, LocationDetailComponent_Conditional_16_Conditional_18_For_11_Template, 9, 5, "a", 107, _forTrack02);
    \u0275\u0275template(12, LocationDetailComponent_Conditional_16_Conditional_18_Conditional_12_Template, 3, 1, "p", 108);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.spotPin.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.spotPin.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.spotPin.hint);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.startPins);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.pathDrawn ? 12 : -1);
  }
}
function LocationDetailComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 79);
    \u0275\u0275template(2, LocationDetailComponent_Conditional_16_Conditional_2_Template, 1, 0, "app-tip-bubble", 80);
    \u0275\u0275elementStart(3, "button", 81);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openBeenHere());
    });
    \u0275\u0275element(4, "app-icon", 82);
    \u0275\u0275elementStart(5, "span", 83)(6, "span", 84);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 85);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "a", 86);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_16_Template_a_click_10_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMapsClick($event));
    });
    \u0275\u0275element(11, "app-icon", 87);
    \u0275\u0275elementStart(12, "span", 83)(13, "span", 84);
    \u0275\u0275text(14, "Google Maps");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 85);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(17, LocationDetailComponent_Conditional_16_Conditional_17_Template, 21, 9, "app-action-sheet", 88)(18, LocationDetailComponent_Conditional_16_Conditional_18_Template, 13, 6, "app-action-sheet", 89);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const been_r27 = ctx_r1.beenHere();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tips.current() === "onsite-photo" ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18)("stroke", 2.2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(been_r27.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(been_r27.hint);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.spotPin.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17)("stroke", 2.2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.startPins.length ? "Spot or start point" : "Exact spot");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sheet === "been" ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sheet === "maps" ? 18 : -1);
  }
}
var ALSO_NEAR = 6;
var SAVE_TIP_AFTER_MS = 1e4;
var ONSITE_M2 = 400;
var HIDDEN_TAGS = /* @__PURE__ */ new Set(["gozo", "comino", "easy", "hard", "hidden"]);
var LocationDetailComponent = class _LocationDetailComponent {
  constructor() {
    this.location = null;
    this.userLat = null;
    this.userLon = null;
    this.activeRouteIndex = -1;
    this.askBeenHere = false;
    this.close = new EventEmitter();
    this.experienceSelected = new EventEmitter();
    this.eventSelected = new EventEmitter();
    this.userDataService = inject(UserDataService);
    this.community = inject(CommunityService);
    this.tracking = inject(InteractionTrackingService);
    this.features = FEATURES;
    this.difficultyColor = difficultyColor;
    this.formatKm = formatKm;
    this.halfDayKm = HALF_DAY_KM;
    this.seriesNumber = null;
    this.area = "";
    this.displayTags = [];
    this.slug = signal(null);
    this.rating = computed(() => {
      const slug = this.slug();
      const r = slug ? this.community.ratings().get(slug) : void 0;
      return r && r.ratingAvg !== null && r.ratingCount > 0 ? r : null;
    });
    this.views = computed(() => {
      const slug = this.slug();
      const total = slug ? this.tracking.aggregateStatsFor(slug)?.totalViews ?? 0 : 0;
      return total >= 50 ? fmtStatCount(total) : null;
    });
    this.placeCommunity = viewChild(PlaceCommunityComponent);
    this.foundBy = computed(() => this.placeCommunity()?.data()?.foundBy ?? null);
    this.beenHere = computed(() => {
      const pc = this.placeCommunity();
      const photo = pc?.photoReward() ?? 0;
      const rate = pc?.rateReward() ?? 0;
      const q = this.community.quest();
      const quest = q && !q.done && q.slugs.includes(this.slug() ?? "") ? q.xp : 0;
      return {
        label: pc?.mine()?.visited ? "Share your visit" : "Been here?",
        hint: quest ? `Quest photo \xB7 +${photo + quest} XP` : photo ? `Add your photo \xB7 +${photo} XP` : rate ? `Rate it \xB7 +${rate} XP` : "Photo or review"
      };
    });
    this.ownImages = signal([]);
    this.gallery = computed(() => {
      const own = this.ownImages();
      const picked = this.placeCommunity()?.data()?.featured ?? [];
      return {
        src: [...own, ...picked.map((p) => p.url)],
        credits: [...own.map(() => null), ...picked.map((p) => `Photo by ${p.author.name}`)]
      };
    });
    this.sheet = null;
    this.confirmingUnsave = false;
    this.platformId = inject(PLATFORM_ID);
    this.document = inject(DOCUMENT);
    this.confirmingClose = false;
    this.nearbyMode = false;
    this.showNearbyPrompt = false;
    this.alsoNear = [];
    this.halfDay = null;
    this.nearbyExperiences = [];
    this.nearbyEvents = [];
    this.now = /* @__PURE__ */ new Date();
    this.prevLocationId = null;
    this.dismissedNearby = false;
    this.spotPin = null;
    this.startPins = [];
    this.pathDrawn = false;
    this.prevRouteIndex = null;
    this.analyticsService = inject(AnalyticsService);
    this.tips = inject(TipsService);
  }
  get isSaved() {
    return !!this.location?.slug && this.userDataService.isLocationSaved(this.location.slug);
  }
  /** Saving needs no account: a guest's places are kept on the phone and merged in when they sign in. */
  onSaveClick(e) {
    e.stopPropagation();
    if (!this.location?.slug)
      return;
    if (this.isSaved) {
      this.confirmingUnsave = true;
      clearTimeout(this.unsaveTimer);
      this.unsaveTimer = setTimeout(() => {
        this.confirmingUnsave = false;
      }, 4e3);
    } else {
      this.userDataService.toggleSaveLocation(this.location.slug);
      this.tracking.trackLocation(this.location.slug, "saved");
      this.tips.acted("save-place");
    }
  }
  onShared() {
    if (!this.location)
      return;
    this.tracking.trackLocation(this.location.slug, "shared");
    void this.userDataService.awardXp("place_shared", this.location.slug, "Shared a place");
  }
  confirmUnsave() {
    if (!this.location?.slug)
      return;
    clearTimeout(this.unsaveTimer);
    this.confirmingUnsave = false;
    this.userDataService.toggleSaveLocation(this.location.slug);
  }
  getActiveMapPoints() {
    const loc = this.location;
    if (!loc)
      return [];
    if (loc.routes && loc.routes.length >= 2) {
      const idx = this.activeRouteIndex >= 0 ? this.activeRouteIndex : 0;
      return loc.routes[idx]?.mapPoints ?? [];
    }
    return loc.mapPoints ?? [];
  }
  ngOnChanges() {
    const location = this.location;
    if (location && location.id !== this.prevLocationId) {
      this.prevLocationId = location.id;
      this.scheduleSaveTip();
      this.confirmingClose = false;
      this.sheet = this.askBeenHere ? "been" : null;
      this.nearbyMode = false;
      this.showNearbyPrompt = false;
      this.dismissedNearby = false;
      this.alsoNear = closestPlaces(location, locations, ALSO_NEAR);
      const hop = this.alsoNear.filter((n) => n.km <= HALF_DAY_KM).slice(0, HALF_DAY_EXTRA);
      this.halfDay = hop.length ? { slugs: [location, ...hop.map((n) => n.location)].map((l) => l.slug).join(","), count: hop.length + 1 } : null;
      this.slug.set(location.slug);
      this.ownImages.set(location.images?.length ? location.images : [location.img]);
      this.seriesNumber = topPlaceNumber(location.id);
      this.area = formatArea(location);
      this.displayTags = location.tags.filter((t) => !HIDDEN_TAGS.has(t)).slice(0, 3);
      if (FEATURES.PROMOTIONS) {
        this.nearbyExperiences = getExperiencesNearLocation(location, providers).slice(0, 2);
        this.nearbyEvents = FEATURES.EVENTS ? getEventsNearLocation(location, events, this.now, 1) : [];
      } else {
        this.nearbyExperiences = [];
        this.nearbyEvents = [];
      }
      if (isPlatformBrowser(this.platformId)) {
        const srcs = location.images?.length ? location.images : [location.img];
        srcs.forEach((src) => {
          new Image().src = src;
        });
        void this.community.loadRatings();
        void this.community.loadQuest();
      }
      this.prevRouteIndex = null;
    }
    if (location && this.activeRouteIndex !== this.prevRouteIndex) {
      this.prevRouteIndex = this.activeRouteIndex;
      this.buildGoogleMapsPins(location);
    }
    this.checkProximity();
    this.offerOnsiteTip();
  }
  /** Someone who has read a place for a while without saving it hears that it can be kept. */
  scheduleSaveTip() {
    clearTimeout(this.saveTipTimer);
    this.tips.leave("save-place");
    if (!isPlatformBrowser(this.platformId))
      return;
    this.saveTipTimer = setTimeout(() => {
      if (!this.isSaved && !this.sheet)
        this.tips.offer("save-place");
    }, SAVE_TIP_AFTER_MS);
  }
  /** Standing at the place (within what counts as on the spot): the photo they could take now earns XP. */
  offerOnsiteTip() {
    const loc = this.location;
    if (!loc || this.userLat === null || this.userLon === null)
      return;
    if (haversineM(this.userLat, this.userLon, loc.lat, loc.lon) <= ONSITE_M2)
      this.tips.offer("onsite-photo");
  }
  saveFromTip() {
    this.tips.acted("save-place");
    if (this.location?.slug && !this.isSaved) {
      this.userDataService.toggleSaveLocation(this.location.slug);
      this.tracking.trackLocation(this.location.slug, "saved");
    }
  }
  /** Straight from the tap, so the phone still lets the photo picker open. */
  photoFromTip() {
    this.tips.acted("onsite-photo");
    this.beenHerePhoto();
  }
  requestClose(onLeave) {
    this.pendingLeave = onLeave;
    if (this.nearbyMode) {
      this.confirmingClose = true;
    } else {
      this.executeLeave();
    }
  }
  confirmClose() {
    this.confirmingClose = false;
    this.executeLeave();
  }
  cancelClose() {
    this.confirmingClose = false;
    this.pendingLeave = void 0;
  }
  executeLeave() {
    if (this.pendingLeave) {
      const action = this.pendingLeave;
      this.pendingLeave = void 0;
      action();
    } else {
      this.close.emit();
    }
  }
  activateHikingMode() {
    this.nearbyMode = true;
    this.showNearbyPrompt = false;
  }
  dismissNearbyPrompt() {
    this.dismissedNearby = true;
    this.showNearbyPrompt = false;
  }
  get shareUrl() {
    if (!this.location)
      return "";
    const origin = isPlatformBrowser(this.platformId) ? this.document.location.origin : "https://johnfabiomb.com";
    return `${origin}/malta/locations/${this.location.slug}`;
  }
  onGoogleMapsOpened(pin) {
    this.analyticsService.event("navigate_to_point", { location_title: this.location?.title, point_type: pin.pointType });
  }
  /** One place to go opens Google Maps straight away; a car park or kayak start as well asks which. */
  onMapsClick(e) {
    if (!this.startPins.length) {
      this.onGoogleMapsOpened(this.spotPin);
      return;
    }
    e.preventDefault();
    this.sheet = "maps";
  }
  /** The link itself opens Google Maps (a real link, so a phone hands it to the app). */
  mapsChoice(pin) {
    this.onGoogleMapsOpened(pin);
    this.sheet = null;
  }
  openBeenHere() {
    this.sheet = "been";
    this.analyticsService.event("been_here_opened", { location_title: this.location?.title });
  }
  /** Straight from the tap, so the phone still lets the photo picker open. */
  beenHerePhoto() {
    this.sheet = null;
    this.placeCommunity()?.choosePhoto();
  }
  beenHereRate() {
    this.sheet = null;
    this.placeCommunity()?.startRating();
  }
  beenHereVisit() {
    this.sheet = null;
    const pc = this.placeCommunity();
    if (!pc)
      return;
    pc.reveal();
    void pc.markVisited();
  }
  /**
   * With several routes and none picked, every route's start is offered, labelled by its
   * route; a start two routes share is offered once. A place with no destination point
   * still gets its own map pin, so no page is ever without the button.
   */
  buildGoogleMapsPins(loc) {
    const routes = loc.routes ?? [];
    const sets = routes.length >= 2 && this.activeRouteIndex < 0 ? routes.map((route) => ({ points: route.mapPoints, route })) : [{ points: this.getActiveMapPoints(), route: null }];
    const offered = (p) => p.showButton !== false;
    const spot = sets.flatMap((s) => s.points).find((p) => p.type === MapPointType.Destination && offered(p)) ?? loc;
    this.spotPin = {
      label: loc.title,
      hint: "Pinned on the exact spot",
      url: googleMapsPinUrl(spot.lat, spot.lon),
      pointType: MapPointType.Destination
    };
    const starts = /* @__PURE__ */ new Map();
    for (const { points, route } of sets) {
      for (const point of points.filter((p) => p.type === MapPointType.Parking && offered(p))) {
        const key = `${point.lat},${point.lon}`;
        const seen = starts.get(key) ?? { point, routes: [] };
        if (route)
          seen.routes.push(route);
        starts.set(key, seen);
      }
    }
    this.startPins = [...starts.values()].map(({ point, routes: via }) => ({
      label: point.label,
      hint: via.length === 1 ? `${via[0].label} \xB7 start point` : "Start point",
      url: googleMapsPinUrl(point.lat, point.lon),
      pointType: point.type
    }));
    this.pathDrawn = sets.some((s) => s.points.some((p) => p.type === MapPointType.Waypoint));
  }
  /** The card is a real link (so it opens in a new tab and shows its URL); this only records the tap. */
  onRecommendation(loc) {
    this.analyticsService.event("recommendation_click", { from_location: this.location?.title, to_location: loc.title, via: "panel" });
  }
  onHalfDay() {
    this.analyticsService.event("half_day_plan", { from_location: this.location?.title, places: this.halfDay?.count });
  }
  formatTag(tag) {
    return tag.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  ngOnDestroy() {
    clearTimeout(this.unsaveTimer);
    clearTimeout(this.saveTipTimer);
    this.tips.leave("save-place");
    this.tips.leave("onsite-photo");
  }
  checkProximity() {
    const location = this.location;
    if (!location || this.userLat === null || this.nearbyMode || this.dismissedNearby)
      return;
    const active = this.getActiveMapPoints();
    const points = active.length ? active : [location];
    this.showNearbyPrompt = points.some((p) => haversineM(this.userLat, this.userLon, p.lat, p.lon) <= 500);
  }
  static {
    this.\u0275fac = function LocationDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocationDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationDetailComponent, selectors: [["app-location-detail"]], viewQuery: function LocationDetailComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.placeCommunity, PlaceCommunityComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { location: "location", userLat: "userLat", userLon: "userLon", activeRouteIndex: "activeRouteIndex", askBeenHere: "askBeenHere" }, outputs: { close: "close", experienceSelected: "experienceSelected", eventSelected: "eventSelected" }, features: [\u0275\u0275NgOnChangesFeature], decls: 17, vars: 15, consts: [[1, "confirm-banner"], [1, "nearby-banner"], [1, "hiking-active"], [1, "hero"], [1, "hero__bar"], [3, "src", "credits"], [1, "facts"], [1, "px-2"], [1, "description", 3, "innerHTML"], [1, "found-by"], [1, "getting"], [1, "also"], [3, "slug", "title", "lat", "lon", "userLat", "userLon"], [1, "nearby"], [1, "exploring-section"], [1, "confirm-text"], [1, "confirm-actions"], [1, "confirm-stay", 3, "click"], [1, "confirm-leave", 3, "click"], [1, "nearby-banner__text"], ["name", "pin", 3, "size"], [1, "nearby-banner__actions"], [1, "nearby-btn", "nearby-btn--stay", 3, "click"], [1, "nearby-btn", "nearby-btn--start", 3, "click"], ["name", "footprints", 3, "size"], ["routerLink", "/malta/30-places-2026", 1, "hero__series"], [1, "hero__tools"], [1, "hero__save"], ["type", "button", 1, "hero__tool", 3, "click"], ["name", "bookmark", 3, "size", "filled"], ["message", "Remove from saved?", "confirmLabel", "Remove", "cancelLabel", "Keep", 3, "danger"], [3, "shared", "round", "url", "shareTitle"], ["icon", "bookmark", "arrow", "up", "text", "Save it so you don't lose it. Your saved places wait for you in Me.", "action", "Save", 1, "tip-save"], [1, "hero__series-num"], ["message", "Remove from saved?", "confirmLabel", "Remove", "cancelLabel", "Keep", 3, "confirmed", "cancelled", "danger"], ["icon", "bookmark", "arrow", "up", "text", "Save it so you don't lose it. Your saved places wait for you in Me.", "action", "Save", 1, "tip-save", 3, "acted", "dismissed"], [1, "facts__area"], ["title", "Rated by explorers", 1, "facts__rating"], [1, "badge"], [1, "facts__muted"], [1, "badge", "badge--hidden"], [1, "facts__tag"], ["name", "star", 3, "size", "filled"], ["name", "eye", 3, "size"], [1, "found-by__label"], [3, "author"], [1, "section-title"], ["name", "navigation", 3, "size"], ["target", "_blank", "rel", "noopener", 1, "getting__pin", 3, "href"], [1, "getting__note"], ["target", "_blank", "rel", "noopener", 1, "getting__pin", 3, "click", "href"], [1, "getting__icon"], [1, "getting__text"], [1, "getting__label"], [1, "getting__hint"], ["name", "external", 1, "getting__ext", 3, "size"], ["name", "route", 3, "size"], ["name", "compass", 3, "size"], [1, "also__row"], [1, "also__card", 3, "routerLink"], ["routerLink", "/malta/trip", 1, "also__plan", 3, "queryParams"], [1, "also__card", 3, "click", "routerLink"], ["loading", "lazy", "width", "120", "height", "150", 1, "also__img", 3, "src", "alt"], [1, "also__dist"], [1, "also__name"], ["routerLink", "/malta/trip", 1, "also__plan", 3, "click", "queryParams"], [1, "also__plan-icon"], [1, "also__plan-text"], [1, "also__plan-label"], [1, "also__plan-hint"], ["name", "forward", 1, "also__plan-go", 3, "size"], ["name", "ticket", 3, "size"], [3, "experience", "provider"], [3, "event", "now"], [3, "selected", "experience", "provider"], [3, "selected", "event", "now"], ["name", "users", 3, "size"], [1, "exploring-new-badge"], [3, "lockedLocation"], [1, "dock"], ["icon", "camera", "arrow", "down", "arrowSide", "start", "text", "You're here! Add a photo and earn XP.", "action", "Add a photo", 1, "tip-onsite"], ["type", "button", 1, "dock__been", 3, "click"], ["name", "camera", 3, "size", "stroke"], [1, "dock__text"], [1, "dock__label"], [1, "dock__hint"], ["target", "_blank", "rel", "noopener", 1, "dock__maps", 3, "click", "href"], ["name", "navigation", 3, "size", "stroke"], ["subtitle", "Share it with the next explorer.", 3, "heading"], ["heading", "Open in Google Maps", "subtitle", "Where do you want to go?"], ["icon", "camera", "arrow", "down", "arrowSide", "start", "text", "You're here! Add a photo and earn XP.", "action", "Add a photo", 1, "tip-onsite", 3, "acted", "dismissed"], ["subtitle", "Share it with the next explorer.", 3, "closed", "heading"], ["type", "button", 1, "sheet-item", "sheet-item--lead", 3, "click"], [1, "sheet-item__icon"], ["name", "camera", 3, "size"], [1, "sheet-item__text"], [1, "sheet-item__label"], [1, "sheet-item__hint"], [1, "sheet-item__xp"], ["type", "button", 1, "sheet-item", 3, "click"], ["name", "star", 3, "size"], [1, "sheet-item__xp", "sheet-item__xp--soft"], ["type", "button", 1, "sheet-item"], [3, "name", "size"], ["heading", "Open in Google Maps", "subtitle", "Where do you want to go?", 3, "closed"], ["target", "_blank", "rel", "noopener", 1, "sheet-item", "sheet-item--lead", 3, "click", "href"], ["name", "external", 1, "sheet-item__ext", 3, "size"], ["target", "_blank", "rel", "noopener", 1, "sheet-item", 3, "href"], [1, "sheet-note"], ["target", "_blank", "rel", "noopener", 1, "sheet-item", 3, "click", "href"]], template: function LocationDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, LocationDetailComponent_Conditional_0_Template, 8, 0, "div", 0)(1, LocationDetailComponent_Conditional_1_Template, 9, 1, "div", 1)(2, LocationDetailComponent_Conditional_2_Template, 3, 1, "div", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275template(4, LocationDetailComponent_Conditional_4_Template, 9, 12, "div", 4);
        \u0275\u0275declareLet(5);
        \u0275\u0275element(6, "app-image-gallery", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, LocationDetailComponent_Conditional_7_Template, 11, 8, "div", 6);
        \u0275\u0275elementStart(8, "div", 7);
        \u0275\u0275element(9, "div", 8);
        \u0275\u0275template(10, LocationDetailComponent_Conditional_10_Template, 4, 1, "div", 9)(11, LocationDetailComponent_Conditional_11_Template, 7, 2, "section", 10)(12, LocationDetailComponent_Conditional_12_Template, 8, 2, "section", 11)(13, LocationDetailComponent_Conditional_13_Template, 1, 6, "app-place-community", 12)(14, LocationDetailComponent_Conditional_14_Template, 8, 1, "section", 13)(15, LocationDetailComponent_Conditional_15_Template, 7, 7, "section", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, LocationDetailComponent_Conditional_16_Template, 19, 11);
      }
      if (rf & 2) {
        let tmp_9_0;
        \u0275\u0275conditional(ctx.confirmingClose ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showNearbyPrompt ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.nearbyMode ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.location ? 4 : -1);
        const g_r28 = ctx.gallery();
        \u0275\u0275advance(2);
        \u0275\u0275property("src", g_r28.src)("credits", g_r28.credits);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location ? 7 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", ctx.location == null ? null : ctx.location.description, \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_9_0 = ctx.foundBy()) ? 10 : -1, tmp_9_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.startPins.length || ctx.pathDrawn ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.alsoNear.length ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.nearbyExperiences.length || ctx.nearbyEvents.length ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features.GROUPS && ctx.location ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location && ctx.spotPin ? 16 : -1);
      }
    }, dependencies: [RouterLink, ImageGalleryComponent, ExperienceCardComponent, EventCardComponent, ShareButtonComponent, ConfirmPopupComponent, ActionSheetComponent, GroupsSectionComponent, IconComponent, PlaceCommunityComponent, TipBubbleComponent, PostAuthorComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.confirm-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  background: #fff8ec;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-lg);\n  padding: 10px 14px;\n  margin-bottom: 12px;\n}\n.confirm-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #92400e;\n}\n.confirm-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.confirm-stay[_ngcontent-%COMP%] {\n  height: 32px;\n  padding: 0 14px;\n  border-radius: var(--radius-md);\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  cursor: pointer;\n}\n.confirm-stay[_ngcontent-%COMP%]:hover {\n  background: var(--color-border);\n}\n.confirm-leave[_ngcontent-%COMP%] {\n  height: 32px;\n  padding: 0 14px;\n  border-radius: var(--radius-md);\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  background: var(--color-primary);\n  color: #fff;\n  cursor: pointer;\n}\n.confirm-leave[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.nearby-banner[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-lg);\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.nearby-banner__text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #92400e;\n  line-height: 1.45;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n}\n.nearby-banner__text[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.nearby-banner__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.nearby-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 34px;\n  border-radius: var(--radius-md);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  border: none;\n  transition: opacity var(--transition);\n}\n.nearby-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.85;\n}\n.nearby-btn--stay[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n}\n.nearby-btn--start[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: #fff;\n}\n.hiking-active[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: #92400e;\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-md);\n  padding: 8px 12px;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.hiking-active[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  padding-top: 10px;\n}\n.hero__bar[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 6;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 40px;\n  padding: 0 16px 10px;\n}\n.hero__series[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  padding: 4px 11px 4px 4px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  text-decoration: none;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.hero__tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: auto;\n}\n.hero__save[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n}\n.tip-save[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% - 2px);\n  left: 16px;\n  right: 16px;\n  z-index: 7;\n  --tip-arrow-offset: 61px;\n}\n.tip-onsite[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 14px;\n  right: 14px;\n  --tip-arrow-offset: 36px;\n}\n.hero__tool[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 999px;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  cursor: pointer;\n  transition:\n    background var(--transition),\n    color var(--transition),\n    border-color var(--transition);\n}\n.hero__tool[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n}\n.hero__tool--on[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.hero__series-num[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12px;\n  font-weight: 800;\n}\n.facts[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 6px 10px;\n  padding: 4px 20px 0;\n  font-size: 12.5px;\n  color: var(--color-text-secondary);\n}\n.facts[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  text-transform: capitalize;\n}\n.facts__area[_ngcontent-%COMP%], \n.facts__rating[_ngcontent-%COMP%], \n.facts__muted[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.facts__area[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.facts__rating[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.facts__rating[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.facts__muted[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-weight: 500;\n}\n.facts__tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  background: var(--color-bg-muted);\n  border-radius: 999px;\n  padding: 2px 9px;\n}\n.px-2[_ngcontent-%COMP%] {\n  padding: 16px 20px 8px;\n}\n.description[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: var(--color-text-secondary);\n  line-height: 1.65;\n  margin-bottom: 6px;\n}\n.found-by[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 4px 0 14px;\n  padding: 8px 12px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n}\n.found-by__label[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--color-text-muted);\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0 0 10px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.section-title[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.getting[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 14px 0 22px;\n}\n.getting__pin[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 52px;\n  padding: 8px 14px 8px 10px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  background: var(--color-bg);\n  color: inherit;\n  text-decoration: none;\n  transition: background var(--transition), border-color var(--transition);\n}\n.getting__pin[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n  border-color: var(--color-primary);\n}\n.getting__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.getting__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.getting__label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.getting__hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.getting__ext[_ngcontent-%COMP%] {\n  color: var(--color-text-light);\n  flex-shrink: 0;\n}\n.getting__note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n.nearby[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 24px;\n}\n.dock[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 16px;\n  padding: 10px 14px;\n  background: rgba(255, 255, 255, 0.94);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border-top: 1px solid var(--color-border);\n}\n.dock__been[_ngcontent-%COMP%], \n.dock__maps[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  min-height: 50px;\n  padding: 6px 14px;\n  border-radius: 999px;\n  font: inherit;\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: background var(--transition), transform var(--transition);\n}\n.dock__been[_ngcontent-%COMP%]:active, \n.dock__maps[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.dock__been[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%], \n.dock__maps[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.dock__been[_ngcontent-%COMP%] {\n  flex: 1.35 1 0;\n  border: none;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  box-shadow: 0 2px 10px var(--color-primary-shadow);\n}\n.dock__been[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.dock__maps[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n}\n.dock__maps[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n}\n.dock__maps[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.dock__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.15;\n}\n.dock__label[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dock__maps[_ngcontent-%COMP%]   .dock__label[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.dock__hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  opacity: 0.72;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n@media (max-width: 400px) {\n  .dock[_ngcontent-%COMP%] {\n    padding-left: 10px;\n    padding-right: 10px;\n    gap: 6px;\n  }\n  .dock__been[_ngcontent-%COMP%], \n   .dock__maps[_ngcontent-%COMP%] {\n    gap: 7px;\n    padding-left: 10px;\n    padding-right: 10px;\n  }\n}\n.sheet-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-height: 58px;\n  padding: 8px 14px 8px 10px;\n  border: 1px solid var(--color-border);\n  border-radius: 14px;\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  text-align: left;\n  text-decoration: none;\n  cursor: pointer;\n  box-sizing: border-box;\n  transition: background var(--transition), border-color var(--transition);\n}\n.sheet-item[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n  border-color: var(--color-primary);\n}\n.sheet-item--lead[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.sheet-item__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.sheet-item--lead[_ngcontent-%COMP%]   .sheet-item__icon[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.sheet-item__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sheet-item__label[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n}\n.sheet-item__hint[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.sheet-item__ext[_ngcontent-%COMP%] {\n  color: var(--color-text-light);\n  flex-shrink: 0;\n}\n.sheet-item__xp[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.sheet-item__xp--soft[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n}\n.sheet-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 4px 4px 0;\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n.sheet-note[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.also[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.also__row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  overflow-x: auto;\n  scroll-snap-type: x proximity;\n  scrollbar-width: none;\n  margin: 0 -16px;\n  padding: 2px 16px 4px;\n}\n.also__row[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.also__card[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 0 0 120px;\n  scroll-snap-align: start;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  color: inherit;\n  text-decoration: none;\n}\n.also__img[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 150px;\n  object-fit: cover;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-muted);\n}\n.also__dist[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  padding: 3px 7px;\n  border-radius: 999px;\n  background: rgba(17, 24, 39, 0.72);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 600;\n}\n.also__name[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.3;\n  color: var(--color-text-base);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.also__plan[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 12px;\n  padding: 12px 14px;\n  border: 1px solid var(--color-cream-line);\n  border-radius: var(--radius-xl);\n  background: var(--color-cream);\n  color: inherit;\n  text-decoration: none;\n  transition: border-color var(--transition);\n}\n.also__plan[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-primary);\n}\n.also__plan-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.also__plan-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.also__plan-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.also__plan-hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  line-height: 1.35;\n  color: var(--color-warm-muted);\n}\n.also__plan-go[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.exploring-section[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.exploring-new-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: 4px;\n  padding: 2px 6px;\n  animation: deals-pulse 2.4s ease-in-out infinite;\n}\n.exploring-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  text-decoration: none;\n  margin-bottom: 8px;\n  transition: box-shadow var(--transition), border-color var(--transition);\n}\n.exploring-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-sm);\n  border-color: var(--color-primary);\n}\n.exploring-card__photo[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n  border: 1.5px solid var(--color-border);\n}\n.exploring-card__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.exploring-card__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.exploring-card__meta[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.confirm-banner[_ngcontent-%COMP%], \n.nearby-banner[_ngcontent-%COMP%], \n.hiking-active[_ngcontent-%COMP%] {\n  margin: 12px 16px 0;\n}\n/*# sourceMappingURL=location-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationDetailComponent, { className: "LocationDetailComponent", filePath: "src/app/map/features/locations/location-detail/location-detail.component.ts", lineNumber: 57 });
})();

// src/app/map/features/locations/location-page/location-page.component.ts
function LocationPageComponent_app_location_detail_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-location-detail", 2);
    \u0275\u0275listener("close", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_close_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    })("experienceSelected", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_experienceSelected_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExperience($event));
    })("eventSelected", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_eventSelected_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEvent($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("location", ctx_r1.location)("userLat", ctx_r1.userLat)("userLon", ctx_r1.userLon)("activeRouteIndex", ctx_r1.bridge.activeRouteIndex())("askBeenHere", ctx_r1.askBeenHere);
  }
}
var LocationPageComponent = class _LocationPageComponent {
  constructor() {
    this.location = null;
    this.userLat = null;
    this.userLon = null;
    this.askBeenHere = false;
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.nav = inject(NavigationService);
    this.destroyRef = inject(DestroyRef);
    this.platformId = inject(PLATFORM_ID);
    this.seo = inject(SeoService);
    this.userData = inject(UserDataService);
    this.bridge = inject(MapBridgeService);
    this.tracking = inject(InteractionTrackingService);
  }
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const gps = this.bridge.lastGps();
      if (gps) {
        this.userLat = gps.lat;
        this.userLon = gps.lon;
      }
      this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.navigateBack());
      this.bridge.providerPinSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((p) => this.router.navigate(["/malta/providers", p.id], {
        queryParams: this.buildProviderParams()
      }));
      this.bridge.gpsCoord$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((coord) => {
        this.userLat = coord.lat;
        this.userLon = coord.lon;
      });
      this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
        if (loc)
          this.router.navigate(["/malta/locations", loc.slug]);
      });
    }
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => this.loadLocation(params.get("slug") ?? ""));
  }
  loadLocation(slug) {
    const numId = parseInt(slug, 10);
    this.location = isNaN(numId) ? locations.find((l) => l.slug === slug || l.slugAliases?.includes(slug)) ?? null : locations.find((l) => l.id === numId) ?? null;
    if (!this.location) {
      this.router.navigate(["/not-found"], { skipLocationChange: true });
      return;
    }
    if (slug !== this.location.slug) {
      this.router.navigate(["/malta/locations", this.location.slug], { replaceUrl: true, queryParamsHandling: "preserve" });
      return;
    }
    this.seo.updateMetaData(this.location);
    if (!isPlatformBrowser(this.platformId))
      return;
    this.askBeenHere = this.route.snapshot.queryParamMap.get("been") === "1";
    if (this.askBeenHere) {
      this.router.navigate([], { relativeTo: this.route, queryParams: { been: null }, queryParamsHandling: "merge", replaceUrl: true });
    }
    void this.userData.awardXp("location_viewed", this.location.slug);
    this.tracking.trackLocation(this.location.slug, "viewed");
    this.bridge.enterLocationMode(this.location, this.resolveBackBtn());
    this.showExperiencePins();
  }
  onClose() {
    this.navigateBack();
  }
  openEvent(event) {
    this.router.navigate(["/malta/events"], { queryParams: { venue: event.venue } });
  }
  openExperience(experience) {
    this.router.navigate(["/malta/experiences", experience.id], {
      queryParams: this.buildProviderParams()
    });
  }
  buildProviderParams() {
    const params = {
      fromLocation: this.location.slug,
      backTo: "location"
    };
    const upstream = this.route.snapshot.queryParamMap.get("backTo");
    if (upstream)
      params["locationBackTo"] = upstream;
    return params;
  }
  navigateBack() {
    this.nav.back(this.route.snapshot.queryParamMap);
  }
  resolveBackBtn() {
    const backTo = this.route.snapshot.queryParamMap.get("backTo");
    if (backTo === "30-places-2026")
      return { label: "Back to list", accent: true };
    if (backTo === "list")
      return { label: "Back", accent: true };
    return { label: "Back" };
  }
  showExperiencePins() {
    this.bridge.providerPins.set([]);
    this.bridge.experiencePins.set(getExperiencePins(providers));
  }
  static {
    this.\u0275fac = function LocationPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocationPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationPageComponent, selectors: [["app-location-page"]], decls: 2, vars: 2, consts: [[3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd", "title"], [3, "location", "userLat", "userLon", "activeRouteIndex", "askBeenHere", "close", "experienceSelected", "eventSelected", 4, "ngIf"], [3, "close", "experienceSelected", "eventSelected", "location", "userLat", "userLon", "activeRouteIndex", "askBeenHere"]], template: function LocationPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function LocationPageComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.onClose();
        })("dragStart", function LocationPageComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function LocationPageComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function LocationPageComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function LocationPageComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function LocationPageComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function LocationPageComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275template(1, LocationPageComponent_app_location_detail_1_Template, 1, 5, "app-location-detail", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275property("title", (tmp_0_0 = ctx.location == null ? null : ctx.location.title) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.location);
      }
    }, dependencies: [CommonModule, NgIf, PanelShellComponent, LocationDetailComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n/*# sourceMappingURL=location-page.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationPageComponent, { className: "LocationPageComponent", filePath: "src/app/map/features/locations/location-page/location-page.component.ts", lineNumber: 49 });
})();
export {
  LocationPageComponent
};
//# sourceMappingURL=chunk-IQXNLHHD.js.map
