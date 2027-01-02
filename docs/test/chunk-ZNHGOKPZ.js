import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  searchLocations
} from "./chunk-JM3KI47J.js";
import "./chunk-CGQMASCW.js";
import "./chunk-3BPSI5JX.js";
import "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import "./chunk-QD6JTEKE.js";
import {
  CURRENT_TOP_YEAR,
  TOP_PLACES_PATH
} from "./chunk-7GAP36IM.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import "./chunk-2SL27FRV.js";
import "./chunk-YIJX2KKE.js";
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
  DOCUMENT,
  computed,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import "./chunk-2SLMQRIO.js";

// src/app/map/pages/not-found/not-found.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.slug;
function NotFoundComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 14);
    \u0275\u0275element(2, "img", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const loc_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c0, loc_r1.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_12_0 = loc_r1.thumb) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : loc_r1.img, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", loc_r1.title, "");
  }
}
function NotFoundComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 8);
    \u0275\u0275repeaterCreate(1, NotFoundComponent_Conditional_10_For_2_Template, 4, 5, "li", null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.matches());
  }
}
function NotFoundComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('No place matches "', ctx_r1.query(), '".');
  }
}
var NotFoundComponent = class _NotFoundComponent {
  constructor() {
    this.topPlacesPath = TOP_PLACES_PATH;
    this.topPlacesYear = CURRENT_TOP_YEAR;
    this.seo = inject(SeoService);
    this.router = inject(Router);
    this.document = inject(DOCUMENT);
    this.query = signal("");
    this.matches = computed(() => searchLocations(locations, this.query(), 5));
  }
  ngOnInit() {
    this.seo.setPage("not-found");
    const path = this.document.location?.pathname ?? this.router.url;
    const last = path.split(/[?#]/)[0].split("/").filter(Boolean).pop() ?? "";
    const guess = decodeURIComponent(last).replace(/[-_]+/g, " ").trim();
    if (guess && !["malta", "locations", "not found"].includes(guess.toLowerCase()))
      this.query.set(guess);
  }
  static {
    this.\u0275fac = function NotFoundComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NotFoundComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotFoundComponent, selectors: [["app-not-found"]], decls: 18, vars: 7, consts: [[1, "nf"], [1, "nf__icon"], ["name", "compass", 3, "size"], [1, "nf__title"], [1, "nf__sub"], [1, "nf__search"], ["name", "search", 3, "size"], ["type", "search", "placeholder", "Search a place in Malta", "autocomplete", "off", 3, "ngModelChange", "ngModel"], [1, "nf__list"], [1, "nf__none"], [1, "nf__links"], ["routerLink", "/malta", 1, "nf__btn", "nf__btn--primary"], [1, "nf__btn", 3, "routerLink"], [3, "fixed"], [3, "routerLink"], ["alt", "", "loading", "lazy", 3, "src"]], template: function NotFoundComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "main", 0)(1, "span", 1);
        \u0275\u0275element(2, "app-icon", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "h1", 3);
        \u0275\u0275text(4, "This page wandered off the map");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275text(6, "The link may be old or mistyped. Try finding the place instead.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "label", 5);
        \u0275\u0275element(8, "app-icon", 6);
        \u0275\u0275elementStart(9, "input", 7);
        \u0275\u0275listener("ngModelChange", function NotFoundComponent_Template_input_ngModelChange_9_listener($event) {
          return ctx.query.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, NotFoundComponent_Conditional_10_Template, 3, 0, "ul", 8)(11, NotFoundComponent_Conditional_11_Template, 2, 1, "p", 9);
        \u0275\u0275elementStart(12, "div", 10)(13, "a", 11);
        \u0275\u0275text(14, "Open the map");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "a", 12);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(17, "app-tab-bar", 13);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("size", 30);
        \u0275\u0275advance(6);
        \u0275\u0275property("size", 17);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.query());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.matches().length ? 10 : ctx.query().trim() ? 11 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275property("routerLink", ctx.topPlacesPath);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1("30 Places ", ctx.topPlacesYear, "");
        \u0275\u0275advance();
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [RouterLink, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, IconComponent, TabBarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.nf[_ngcontent-%COMP%] {\n  max-width: 460px;\n  margin: 0 auto;\n  padding: 56px 20px 120px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.nf__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  margin-bottom: 16px;\n}\n.nf__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: -0.01em;\n  color: var(--color-text-base);\n}\n.nf__sub[_ngcontent-%COMP%] {\n  margin: 6px 0 20px;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.nf__search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  height: 48px;\n  padding: 0 16px;\n  box-sizing: border-box;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  color: var(--color-text-muted);\n}\n.nf__search[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.nf__search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  outline: none;\n  background: none;\n  font: inherit;\n  font-size: 16px;\n  color: var(--color-text-base);\n}\n.nf__list[_ngcontent-%COMP%] {\n  list-style: none;\n  width: 100%;\n  margin: 10px 0 0;\n  padding: 6px;\n  box-sizing: border-box;\n  border-radius: 16px;\n  background: var(--color-bg);\n  text-align: left;\n}\n.nf__list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n  border-radius: 10px;\n  color: var(--color-text-base);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.nf__list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.nf__list[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  object-fit: cover;\n}\n.nf__none[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.nf__links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 10px;\n  margin-top: 24px;\n}\n.nf__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  padding: 0 20px;\n  border-radius: 999px;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.nf__btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n/*# sourceMappingURL=not-found.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotFoundComponent, { className: "NotFoundComponent", filePath: "src/app/map/pages/not-found/not-found.component.ts", lineNumber: 76 });
})();
export {
  NotFoundComponent
};
//# sourceMappingURL=chunk-ZNHGOKPZ.js.map
