import {
  PaoPanelService
} from "./chunk-5COYPIDI.js";
import {
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";

// src/app/pao-panel/ui/pao-health-card.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function PaoHealthCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 2);
    \u0275\u0275text(1, "Estado");
    \u0275\u0275elementEnd();
  }
}
function PaoHealthCardComponent_For_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1.detail);
  }
}
function PaoHealthCardComponent_For_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1, "Dato de antes de que el Mac dejara de responder.");
    \u0275\u0275elementEnd();
  }
}
function PaoHealthCardComponent_For_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function PaoHealthCardComponent_For_8_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const item_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.review(item_r1));
    });
    \u0275\u0275text(1, " Pedirle a Claude que lo revise ");
    \u0275\u0275elementEnd();
  }
}
function PaoHealthCardComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7);
    \u0275\u0275element(1, "span", 4);
    \u0275\u0275elementStart(2, "div", 8)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PaoHealthCardComponent_For_8_Conditional_5_Template, 2, 1, "span")(6, PaoHealthCardComponent_For_8_Conditional_6_Template, 2, 0, "em");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, PaoHealthCardComponent_For_8_Conditional_7_Template, 2, 0, "button", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275classProp("hc__row--stale", item_r1.stale);
    \u0275\u0275advance();
    \u0275\u0275classMap("dot dot--" + item_r1.level);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.detail ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.stale ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.reviewText && item_r1.level !== "ok" ? 7 : -1);
  }
}
var SUMMARY = {
  ok: "Todo en orden",
  warn: "Hay avisos",
  bad: "Hay problemas",
  unknown: "Sin datos todav\xEDa"
};
var PaoHealthCardComponent = class _PaoHealthCardComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.summary = computed(() => SUMMARY[this.panel.healthLevel()]);
    this.flat = input(false, { transform: booleanAttribute });
    this.asked = output();
  }
  review(item) {
    if (!item.reviewText)
      return;
    this.panel.askClaude(item.reviewText);
    this.asked.emit();
  }
  static {
    this.\u0275fac = function PaoHealthCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoHealthCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoHealthCardComponent, selectors: [["app-pao-health-card"]], inputs: { flat: [1, "flat"] }, outputs: { asked: "asked" }, decls: 9, vars: 7, consts: [["aria-labelledby", "hc-title", 1, "hc"], [1, "hc__head"], ["id", "hc-title", 1, "hc__title"], [1, "hc__sum"], [1, "dot"], [1, "hc__list"], [1, "hc__row", 3, "hc__row--stale"], [1, "hc__row"], [1, "hc__text"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", "hc__ask"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", "hc__ask", 3, "click"]], template: function PaoHealthCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1);
        \u0275\u0275template(2, PaoHealthCardComponent_Conditional_2_Template, 2, 0, "h2", 2);
        \u0275\u0275elementStart(3, "span", 3);
        \u0275\u0275element(4, "span", 4);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "ul", 5);
        \u0275\u0275repeaterCreate(7, PaoHealthCardComponent_For_8_Template, 8, 8, "li", 6, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("hc--flat", ctx.flat());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.flat() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275attribute("id", ctx.flat() ? "hc-title" : null);
        \u0275\u0275advance();
        \u0275\u0275classMap("dot dot--" + ctx.panel.healthLevel());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1("", ctx.summary(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.panel.healthItems());
      }
    }, styles: ["\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.hc[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n}\n.hc--flat[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: none;\n}\n.hc--flat[_ngcontent-%COMP%]   .hc__head[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.hc__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.hc__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.hc__sum[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.dot[_ngcontent-%COMP%] {\n  display: inline-block;\n  flex: none;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--color-text-light);\n}\n.dot--ok[_ngcontent-%COMP%] {\n  background: var(--color-success);\n}\n.dot--warn[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n}\n.dot--bad[_ngcontent-%COMP%] {\n  background: var(--color-danger);\n}\n.dot--unknown[_ngcontent-%COMP%] {\n  background: var(--color-text-light);\n}\n.hc__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.hc__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  gap: 4px 10px;\n  align-items: start;\n  padding: 10px 0;\n  border-top: 1px solid var(--color-border);\n}\n.hc__row[_ngcontent-%COMP%]:first-child {\n  border-top: 0;\n}\n.hc__row--stale[_ngcontent-%COMP%] {\n  opacity: 0.65;\n}\n.hc__row[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  margin-top: 5px;\n}\n.hc__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  font-size: 13.5px;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n.hc__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.hc__text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--color-text-secondary);\n}\n.hc__text[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.hc__ask[_ngcontent-%COMP%] {\n  grid-column: 2;\n  justify-self: start;\n  min-height: 44px;\n  justify-content: center;\n}\n/*# sourceMappingURL=pao-health-card.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoHealthCardComponent, { className: "PaoHealthCardComponent", filePath: "src/app/pao-panel/ui/pao-health-card.component.ts", lineNumber: 54 });
})();

export {
  PaoHealthCardComponent
};
//# sourceMappingURL=chunk-4ECMNEMX.js.map
