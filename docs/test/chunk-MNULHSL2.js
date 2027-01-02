import {
  PaoIconComponent
} from "./chunk-5COYPIDI.js";
import {
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-V6RNGEAB.js";

// src/app/pao-panel/ui/pao-empty.component.ts
function PaoEmptyComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 1);
  }
}
function PaoEmptyComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 2);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const g_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("name", g_r1)("size", 28);
  }
}
function PaoEmptyComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.body());
  }
}
var PaoEmptyComponent = class _PaoEmptyComponent {
  constructor() {
    this.mode = input("empty");
    this.icon = input(null);
    this.title = input("");
    this.text = input("");
    this.glyph = computed(() => this.mode() === "waiting" ? "clock" : this.icon());
    this.heading = computed(() => {
      switch (this.mode()) {
        case "loading":
          return "Cargando\u2026";
        case "waiting":
          return "Esperando al Mac";
        default:
          return this.title();
      }
    });
    this.body = computed(() => this.mode() === "waiting" ? "Todav\xEDa no ha enviado nada. En cuanto lo haga, aparecer\xE1 aqu\xED." : this.mode() === "loading" ? "" : this.text());
  }
  static {
    this.\u0275fac = function PaoEmptyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoEmptyComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoEmptyComponent, selectors: [["app-pao-empty"]], inputs: { mode: [1, "mode"], icon: [1, "icon"], title: [1, "title"], text: [1, "text"] }, decls: 7, vars: 5, consts: [[1, "empty"], ["aria-hidden", "true", 1, "spin"], [3, "name", "size"]], template: function PaoEmptyComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275declareLet(0);
        \u0275\u0275elementStart(1, "div", 0);
        \u0275\u0275template(2, PaoEmptyComponent_Conditional_2_Template, 1, 0, "span", 1)(3, PaoEmptyComponent_Conditional_3_Template, 1, 2, "app-pao-icon", 2);
        \u0275\u0275elementStart(4, "strong");
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, PaoEmptyComponent_Conditional_6_Template, 2, 1, "p");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const g_r3 = \u0275\u0275storeLet(ctx.glyph());
        \u0275\u0275advance();
        \u0275\u0275attribute("role", ctx.mode() === "empty" ? null : "status");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode() === "loading" ? 2 : g_r3 ? 3 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.heading());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.body() ? 6 : -1);
      }
    }, dependencies: [PaoIconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n  padding: 28px 18px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  color: var(--color-text-muted);\n  font-size: 14px;\n}\nstrong[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n  font-size: 15px;\n}\np[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 34ch;\n}\n.spin[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  border: 2.5px solid var(--color-border);\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .spin[_ngcontent-%COMP%] {\n    animation-duration: 2s;\n  }\n}\n/*# sourceMappingURL=pao-empty.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoEmptyComponent, { className: "PaoEmptyComponent", filePath: "src/app/pao-panel/ui/pao-empty.component.ts", lineNumber: 45 });
})();

export {
  PaoEmptyComponent
};
//# sourceMappingURL=chunk-MNULHSL2.js.map
