import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  computed,
  input,
  output,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate
} from "./chunk-QTIQZLCA.js";

// src/app/map/ui/star-rating/star-rating.component.ts
function StarRatingComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275listener("click", function StarRatingComponent_Conditional_0_For_2_Template_button_click_0_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.picked.emit(n_r2));
    });
    \u0275\u0275element(1, "app-icon", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", n_r2 <= ctx_r2.shown());
    \u0275\u0275attribute("aria-checked", n_r2 === ctx_r2.shown())("aria-label", n_r2 + (n_r2 === 1 ? " star" : " stars"));
    \u0275\u0275advance();
    \u0275\u0275property("size", ctx_r2.size())("filled", n_r2 <= ctx_r2.shown())("stroke", 1.6);
  }
}
function StarRatingComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 0);
    \u0275\u0275repeaterCreate(1, StarRatingComponent_Conditional_0_For_2_Template, 2, 7, "button", 2, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.five);
  }
}
function StarRatingComponent_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275element(1, "app-icon", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", n_r4 <= ctx_r2.shown());
    \u0275\u0275advance();
    \u0275\u0275property("size", ctx_r2.size())("filled", n_r4 <= ctx_r2.shown())("stroke", 1.6);
  }
}
function StarRatingComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275repeaterCreate(1, StarRatingComponent_Conditional_1_For_2_Template, 2, 5, "span", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r2.label());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.five);
  }
}
var StarRatingComponent = class _StarRatingComponent {
  constructor() {
    this.value = input(0);
    this.editable = input(false);
    this.size = input(14);
    this.picked = output();
    this.five = [1, 2, 3, 4, 5];
    this.shown = computed(() => Math.round(this.value() ?? 0));
    this.label = computed(() => `${this.value() ?? 0} out of 5 stars`);
  }
  static {
    this.\u0275fac = function StarRatingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StarRatingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StarRatingComponent, selectors: [["app-star-rating"]], inputs: { value: [1, "value"], editable: [1, "editable"], size: [1, "size"] }, outputs: { picked: "picked" }, decls: 2, vars: 1, consts: [["role", "radiogroup", "aria-label", "Your rating", 1, "stars", "stars--edit"], ["role", "img", 1, "stars"], ["type", "button", "role", "radio", 1, "star", 3, "on"], ["type", "button", "role", "radio", 1, "star", 3, "click"], ["name", "star", 3, "size", "filled", "stroke"], [1, "star", 3, "on"], [1, "star"]], template: function StarRatingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, StarRatingComponent_Conditional_0_Template, 3, 0, "span", 0)(1, StarRatingComponent_Conditional_1_Template, 3, 1, "span", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.editable() ? 0 : 1);
      }
    }, dependencies: [IconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n}\n.stars[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 2px;\n}\n.star[_ngcontent-%COMP%] {\n  display: inline-flex;\n  color: var(--color-border);\n}\n.star.on[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\nbutton.star[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 4px;\n  margin: -2px;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: transform var(--transition);\n}\nbutton.star[_ngcontent-%COMP%]:active {\n  transform: scale(0.88);\n}\n.stars--edit[_ngcontent-%COMP%] {\n  gap: 6px;\n}\n/*# sourceMappingURL=star-rating.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StarRatingComponent, { className: "StarRatingComponent", filePath: "src/app/map/ui/star-rating/star-rating.component.ts", lineNumber: 45 });
})();

export {
  StarRatingComponent
};
//# sourceMappingURL=chunk-IDQK52T7.js.map
