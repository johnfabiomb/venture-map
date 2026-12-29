import {
  difficultyColor,
  getIslandLabel
} from "./chunk-T6DMK5BZ.js";
import {
  RouterLink
} from "./chunk-LCEUBFXA.js";
import {
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-DSIKVVGE.js";

// src/app/map/ui/place-row/place-row.component.ts
var _c0 = ["*"];
var _c1 = (a0) => ["/malta/locations", a0];
var _c2 = (a0) => ({ backTo: a0 });
function PlaceRowComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.island());
  }
}
function PlaceRowComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1, "hidden gem");
    \u0275\u0275elementEnd();
  }
}
var PlaceRowComponent = class _PlaceRowComponent {
  constructor() {
    this.location = input.required();
    this.backTo = input(null);
    this.color = computed(() => difficultyColor(this.location().difficulty));
    this.island = computed(() => getIslandLabel(this.location()));
  }
  static {
    this.\u0275fac = function PlaceRowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlaceRowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceRowComponent, selectors: [["app-place-row"]], inputs: { location: [1, "location"], backTo: [1, "backTo"] }, ngContentSelectors: _c0, decls: 11, vars: 14, consts: [[1, "pr", 3, "routerLink", "queryParams"], ["loading", "lazy", 1, "pr__thumb", 3, "src", "alt"], [1, "pr__info"], [1, "pr__title"], [1, "pr__badges"], [1, "badge"], [1, "badge", "badge--island"], [1, "badge", "badge--hidden"]], template: function PlaceRowComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "a", 0);
        \u0275\u0275element(1, "img", 1);
        \u0275\u0275elementStart(2, "span", 2)(3, "span", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 4)(6, "span", 5);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, PlaceRowComponent_Conditional_8_Template, 2, 1, "span", 6)(9, PlaceRowComponent_Conditional_9_Template, 2, 0, "span", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275projection(10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c1, ctx.location().slug))("queryParams", ctx.backTo() ? \u0275\u0275pureFunction1(12, _c2, ctx.backTo()) : null);
        \u0275\u0275advance();
        \u0275\u0275property("src", (tmp_2_0 = ctx.location().thumb) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : ctx.location().img, \u0275\u0275sanitizeUrl)("alt", ctx.location().title);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.location().title);
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("background", ctx.color());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.location().difficulty);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.island() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location().hidden ? 9 : -1);
      }
    }, dependencies: [RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.pr[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 10px;\n  background: var(--color-bg);\n  border-radius: var(--radius-lg);\n  border: 1px solid rgba(0, 0, 0, 0.06);\n  color: inherit;\n  text-decoration: none;\n  cursor: pointer;\n  transition: box-shadow var(--transition), transform var(--transition);\n}\n.pr[_ngcontent-%COMP%]:active {\n  transform: scale(0.99);\n}\n@media (hover: hover) {\n  .pr[_ngcontent-%COMP%]:hover {\n    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);\n    transform: translateY(-1px);\n  }\n}\n.pr__thumb[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: var(--radius-md);\n  object-fit: cover;\n  flex-shrink: 0;\n  background: var(--color-border);\n}\n.pr__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.pr__title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  line-height: 1.3;\n}\n.pr__badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n/*# sourceMappingURL=place-row.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceRowComponent, { className: "PlaceRowComponent", filePath: "src/app/map/ui/place-row/place-row.component.ts", lineNumber: 42 });
})();

export {
  PlaceRowComponent
};
//# sourceMappingURL=chunk-T2ZKHBXT.js.map
