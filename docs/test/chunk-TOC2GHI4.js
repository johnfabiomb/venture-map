import {
  PaoReloadButtonComponent
} from "./chunk-QMUCJLVB.js";
import {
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-V6RNGEAB.js";

// src/app/pao-panel/ui/pao-screen-head.component.ts
var _c0 = ["*"];
function PaoScreenHeadComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.sub());
  }
}
var PaoScreenHeadComponent = class _PaoScreenHeadComponent {
  constructor() {
    this.title = input.required();
    this.sub = input("");
    this.reload = input.required();
  }
  static {
    this.\u0275fac = function PaoScreenHeadComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoScreenHeadComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoScreenHeadComponent, selectors: [["app-pao-screen-head"]], inputs: { title: [1, "title"], sub: [1, "sub"], reload: [1, "reload"] }, ngContentSelectors: _c0, decls: 8, vars: 3, consts: [[1, "head"], [1, "head__text"], [1, "head__title"], [1, "head__sub"], [1, "head__actions"], [3, "target"]], template: function PaoScreenHeadComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, PaoScreenHeadComponent_Conditional_4_Template, 2, 1, "p", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275projection(6);
        \u0275\u0275element(7, "app-pao-reload", 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.title());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.sub() ? 4 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("target", ctx.reload());
      }
    }, dependencies: [PaoReloadButtonComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n.head__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.head__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.head__sub[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 13.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n.head__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n}\n/*# sourceMappingURL=pao-screen-head.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoScreenHeadComponent, { className: "PaoScreenHeadComponent", filePath: "src/app/pao-panel/ui/pao-screen-head.component.ts", lineNumber: 35 });
})();

export {
  PaoScreenHeadComponent
};
//# sourceMappingURL=chunk-TOC2GHI4.js.map
