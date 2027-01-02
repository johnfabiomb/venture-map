import {
  PaoIconComponent,
  PaoPanelService
} from "./chunk-5COYPIDI.js";
import {
  computed,
  inject,
  input,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate
} from "./chunk-V6RNGEAB.js";

// src/app/pao-panel/ui/pao-reload-button.component.ts
function PaoReloadButtonComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 1);
  }
}
function PaoReloadButtonComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 2);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 20);
  }
}
var LABELS = {
  comments: "Buscar comentarios nuevos",
  daily: "Actualizar n\xFAmeros e ideas",
  state: "Actualizar ahora"
};
var PaoReloadButtonComponent = class _PaoReloadButtonComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.target = input.required();
    this.busy = computed(() => this.panel.isReloading(this.target()));
    this.stopped = computed(() => this.target() !== "state" && this.panel.stopAll());
    this.disabled = computed(() => this.busy() || this.stopped());
    this.label = computed(() => this.stopped() ? "Todo est\xE1 parado" : LABELS[this.target()]);
  }
  static {
    this.\u0275fac = function PaoReloadButtonComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoReloadButtonComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoReloadButtonComponent, selectors: [["app-pao-reload"]], inputs: { target: [1, "target"] }, decls: 3, vars: 5, consts: [["type", "button", 1, "rl", 3, "click", "disabled", "title"], ["aria-hidden", "true", 1, "rl__spin"], ["name", "refresh", 3, "size"]], template: function PaoReloadButtonComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "button", 0);
        \u0275\u0275listener("click", function PaoReloadButtonComponent_Template_button_click_0_listener() {
          return ctx.panel.reload(ctx.target());
        });
        \u0275\u0275template(1, PaoReloadButtonComponent_Conditional_1_Template, 1, 0, "span", 1)(2, PaoReloadButtonComponent_Conditional_2_Template, 1, 1, "app-pao-icon", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("disabled", ctx.disabled())("title", ctx.label());
        \u0275\u0275attribute("aria-busy", ctx.busy())("aria-label", ctx.label());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.busy() ? 1 : 2);
      }
    }, dependencies: [PaoIconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n  flex: none;\n}\n.rl[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1.5px solid var(--color-border);\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  transition: var(--transition);\n}\n.rl[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--color-text-light);\n  color: var(--color-text-base);\n}\n.rl[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n.rl__spin[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border: 2.5px solid var(--color-border);\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_rl-spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_rl-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .rl__spin[_ngcontent-%COMP%] {\n    animation-duration: 2s;\n  }\n}\n/*# sourceMappingURL=pao-reload-button.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoReloadButtonComponent, { className: "PaoReloadButtonComponent", filePath: "src/app/pao-panel/ui/pao-reload-button.component.ts", lineNumber: 44 });
})();

export {
  PaoReloadButtonComponent
};
//# sourceMappingURL=chunk-QMUCJLVB.js.map
