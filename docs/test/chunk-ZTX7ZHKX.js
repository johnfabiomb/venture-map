import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  AuthService
} from "./chunk-DLZ26VIF.js";
import {
  AnalyticsService
} from "./chunk-E32Q5KN6.js";
import {
  PLATFORM_ID,
  inject,
  input,
  isPlatformBrowser,
  output,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-QTIQZLCA.js";

// src/app/map/core/services/tips.service.ts
var STORE = "vm_tips_seen";
var SESSION = "vm_tip_this_visit";
var TipsService = class _TipsService {
  constructor() {
    this.analytics = inject(AnalyticsService);
    this.auth = inject(AuthService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.current = signal(null);
  }
  /** True when the tip is now showing; false when one already showed this visit, or this one ever did. */
  offer(id) {
    if (!this.isBrowser || this.current() || this.auth.showLoginModal())
      return false;
    try {
      if (sessionStorage.getItem(SESSION))
        return false;
      const seen = this.seen();
      if (seen[id])
        return false;
      seen[id] = Date.now();
      localStorage.setItem(STORE, JSON.stringify(seen));
      sessionStorage.setItem(SESSION, id);
    } catch {
      return false;
    }
    this.current.set(id);
    this.analytics.event("tip_shown", { tip: id });
    return true;
  }
  /** The tip's own button was used. */
  acted(id) {
    if (this.current() !== id)
      return;
    this.current.set(null);
    this.analytics.event("tip_action", { tip: id });
  }
  dismiss(id) {
    if (this.current() !== id)
      return;
    this.current.set(null);
    this.analytics.event("tip_dismissed", { tip: id });
  }
  /** The page holding the tip went away: hide it without counting a dismissal. */
  leave(id) {
    if (this.current() === id)
      this.current.set(null);
  }
  seen() {
    try {
      return JSON.parse(localStorage.getItem(STORE) ?? "{}");
    } catch {
      return {};
    }
  }
  static {
    this.\u0275fac = function TipsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TipsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TipsService, factory: _TipsService.\u0275fac, providedIn: "root" });
  }
};

// src/app/map/ui/tip-bubble/tip-bubble.component.ts
function TipBubbleComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function TipBubbleComponent_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acted.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.action());
  }
}
var TipBubbleComponent = class _TipBubbleComponent {
  constructor() {
    this.text = input.required();
    this.icon = input("sparkles");
    this.action = input(null);
    this.arrow = input("none");
    this.arrowSide = input("end");
    this.acted = output();
    this.dismissed = output();
  }
  static {
    this.\u0275fac = function TipBubbleComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TipBubbleComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TipBubbleComponent, selectors: [["app-tip-bubble"]], hostAttrs: ["role", "status"], hostVars: 2, hostBindings: function TipBubbleComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classMap("tip tip--" + ctx.arrow() + " tip--" + ctx.arrowSide());
      }
    }, inputs: { text: [1, "text"], icon: [1, "icon"], action: [1, "action"], arrow: [1, "arrow"], arrowSide: [1, "arrowSide"] }, outputs: { acted: "acted", dismissed: "dismissed" }, decls: 7, vars: 6, consts: [[1, "tip__icon"], [3, "name", "size"], [1, "tip__text"], ["type", "button", 1, "tip__action"], ["type", "button", "aria-label", "Got it", 1, "tip__close", 3, "click"], ["name", "close", 3, "size", "stroke"], ["type", "button", 1, "tip__action", 3, "click"]], template: function TipBubbleComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275element(1, "app-icon", 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "span", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, TipBubbleComponent_Conditional_4_Template, 2, 1, "button", 3);
        \u0275\u0275elementStart(5, "button", 4);
        \u0275\u0275listener("click", function TipBubbleComponent_Template_button_click_5_listener() {
          return ctx.dismissed.emit();
        });
        \u0275\u0275element(6, "app-icon", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("name", ctx.icon())("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.text());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.action() ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("size", 13)("stroke", 2.6);
      }
    }, dependencies: [IconComponent], styles: ['\n\n[_nghost-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 8px 9px 10px;\n  border-radius: var(--radius-xl);\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);\n  font-size: 13px;\n  line-height: 1.35;\n  animation: _ngcontent-%COMP%_tipIn 0.22s ease-out;\n}\n.tip--up[_nghost-%COMP%]::before, \n.tip--down[_nghost-%COMP%]::before {\n  content: "";\n  position: absolute;\n  border: 7px solid transparent;\n}\n.tip--end[_nghost-%COMP%]::before {\n  right: var(--tip-arrow-offset, 22px);\n}\n.tip--start[_nghost-%COMP%]::before {\n  left: var(--tip-arrow-offset, 22px);\n}\n.tip--up[_nghost-%COMP%]::before {\n  bottom: 100%;\n  border-bottom-color: var(--color-charcoal);\n}\n.tip--down[_nghost-%COMP%]::before {\n  top: 100%;\n  border-top-color: var(--color-charcoal);\n}\n.tip__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-shrink: 0;\n  color: var(--color-primary);\n}\n.tip__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.tip__action[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  min-height: 32px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.tip__close[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.12);\n  color: #fff;\n  cursor: pointer;\n}\n@keyframes _ngcontent-%COMP%_tipIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n/*# sourceMappingURL=tip-bubble.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TipBubbleComponent, { className: "TipBubbleComponent", filePath: "src/app/map/ui/tip-bubble/tip-bubble.component.ts", lineNumber: 53 });
})();

export {
  TipsService,
  TipBubbleComponent
};
//# sourceMappingURL=chunk-ZTX7ZHKX.js.map
