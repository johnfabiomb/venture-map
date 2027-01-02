import {
  PaoIconComponent,
  loadJson,
  saveJson
} from "./chunk-5COYPIDI.js";
import {
  effect,
  input,
  output,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-V6RNGEAB.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/pao-reply-drafts.ts
var KEY = "pao.panel.replyDrafts";
var KEEP_DAYS = 30;
var KEEP_MAX = 200;
function loadStored() {
  const all = loadJson(KEY, {});
  const oldest = Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1e3;
  const fresh = Object.entries(all).filter(([, d]) => typeof d?.at === "number" && d.at >= oldest).sort(([, a], [, b]) => b.at - a.at).slice(0, KEEP_MAX);
  return Object.fromEntries(fresh);
}
var PaoReplyDrafts = class _PaoReplyDrafts {
  constructor() {
    this.store = signal(loadStored());
  }
  /** The open tab; option 1 until the person picks 2. */
  tab(id) {
    return this.store()[id]?.tab ?? 1;
  }
  setTab(id, tab) {
    this.update(id, (d) => __spreadProps(__spreadValues({}, d), { tab }));
  }
  /** What the person typed in this tab, or undefined if they have not touched it. */
  edit(id, tab) {
    const d = this.store()[id];
    return tab === 1 ? d?.e1 : d?.e2;
  }
  /** What the box shows: their text if they wrote in this tab, else the Mac's suggestion. */
  text(id, tab, suggestion) {
    return this.edit(id, tab) ?? suggestion ?? "";
  }
  setEdit(id, tab, value) {
    this.update(id, (d) => tab === 1 ? __spreadProps(__spreadValues({}, d), { e1: value }) : __spreadProps(__spreadValues({}, d), { e2: value }));
  }
  /** Back to the Mac's suggestion for this tab. */
  restore(id, tab) {
    this.update(id, (d) => {
      const next = __spreadValues({}, d);
      if (tab === 1)
        delete next.e1;
      else
        delete next.e2;
      return next;
    });
  }
  update(id, change) {
    this.store.update((all) => {
      const current = all[id] ?? { tab: 1, at: 0 };
      return __spreadProps(__spreadValues({}, all), { [id]: __spreadProps(__spreadValues({}, change(current)), { at: Date.now() }) });
    });
    saveJson(KEY, this.store());
  }
  static {
    this.\u0275fac = function PaoReplyDrafts_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoReplyDrafts)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaoReplyDrafts, factory: _PaoReplyDrafts.\u0275fac });
  }
};

// src/app/pao-panel/ui/pao-sheet.component.ts
var _c0 = ["dlg"];
var _c1 = ["*"];
function PaoSheetComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.subtitle());
  }
}
var PaoSheetComponent = class _PaoSheetComponent {
  constructor() {
    this.open = input.required();
    this.title = input.required();
    this.subtitle = input("");
    this.variant = input("sheet");
    this.closed = output();
    this.dialog = viewChild("dlg");
    effect(() => {
      const el = this.dialog()?.nativeElement;
      if (!el)
        return;
      if (this.open()) {
        if (!el.open)
          el.showModal();
      } else if (el.open)
        el.close();
    });
  }
  close() {
    this.dialog()?.nativeElement.close();
  }
  onBackdrop(event) {
    if (event.target === this.dialog()?.nativeElement)
      this.close();
  }
  static {
    this.\u0275fac = function PaoSheetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoSheetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoSheetComponent, selectors: [["app-pao-sheet"]], viewQuery: function PaoSheetComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.dialog, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { open: [1, "open"], title: [1, "title"], subtitle: [1, "subtitle"], variant: [1, "variant"] }, outputs: { closed: "closed" }, ngContentSelectors: _c1, decls: 12, vars: 6, consts: [["dlg", ""], [1, "sheet", 3, "click", "close"], [1, "panel"], [1, "bar"], [1, "bar__text"], [1, "bar__title"], [1, "bar__sub"], ["type", "button", "aria-label", "Cerrar", 1, "bar__close", 3, "click"], ["name", "x", 3, "size"], [1, "body"]], template: function PaoSheetComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "dialog", 1, 0);
        \u0275\u0275listener("click", function PaoSheetComponent_Template_dialog_click_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onBackdrop($event));
        })("close", function PaoSheetComponent_Template_dialog_close_0_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closed.emit());
        });
        \u0275\u0275elementStart(2, "div", 2)(3, "header", 3)(4, "div", 4)(5, "h2", 5);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, PaoSheetComponent_Conditional_7_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 7);
        \u0275\u0275listener("click", function PaoSheetComponent_Template_button_click_8_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close());
        });
        \u0275\u0275element(9, "app-pao-icon", 8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 9);
        \u0275\u0275projection(11);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("sheet--full", ctx.variant() === "full");
        \u0275\u0275attribute("aria-label", ctx.title());
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.title());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.subtitle() ? 7 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("size", 22);
      }
    }, dependencies: [PaoIconComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: contents;\n}\ndialog.sheet[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  width: 100%;\n  height: 100%;\n  max-width: none;\n  max-height: none;\n  background: transparent;\n  color: var(--color-text-base);\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n}\ndialog.sheet[open][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\ndialog.sheet[_ngcontent-%COMP%]::backdrop {\n  background: rgba(17, 24, 39, 0.55);\n}\n.panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-height: min(90dvh, 760px);\n  background: var(--color-bg);\n  border-radius: 18px 18px 0 0;\n  box-shadow: var(--shadow-panel);\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  animation: _ngcontent-%COMP%_rise 0.22s ease-out;\n}\n@keyframes _ngcontent-%COMP%_rise {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .panel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 6px 2px 18px;\n  flex: none;\n}\n.bar__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.bar__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 700;\n  line-height: 1.3;\n  color: inherit;\n}\n.bar__sub[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.bar__close[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 50%;\n  background: none;\n  color: inherit;\n  cursor: pointer;\n}\n.bar__close[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.body[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 4px 18px 18px;\n}\ndialog.sheet--full[open][_ngcontent-%COMP%] {\n  align-items: stretch;\n}\n.sheet--full[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%] {\n  max-height: none;\n  height: 100%;\n  border-radius: 0;\n  background: var(--color-charcoal);\n  color: #fff;\n}\n.sheet--full[_ngcontent-%COMP%]   .bar[_ngcontent-%COMP%] {\n  padding-top: calc(6px + env(safe-area-inset-top, 0px));\n}\n.sheet--full[_ngcontent-%COMP%]   .bar__sub[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n}\n.sheet--full[_ngcontent-%COMP%]   .bar__close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n}\n.sheet--full[_ngcontent-%COMP%]   .body[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n@media (min-width: 720px) {\n  dialog.sheet[_ngcontent-%COMP%]:not(.sheet--full)[open] {\n    align-items: center;\n  }\n  dialog.sheet[_ngcontent-%COMP%]:not(.sheet--full)   .panel[_ngcontent-%COMP%] {\n    width: 480px;\n    border-radius: var(--radius-xl);\n    max-height: 86dvh;\n  }\n}\n/*# sourceMappingURL=pao-sheet.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoSheetComponent, { className: "PaoSheetComponent", filePath: "src/app/pao-panel/ui/pao-sheet.component.ts", lineNumber: 85 });
})();

export {
  PaoReplyDrafts,
  PaoSheetComponent
};
//# sourceMappingURL=chunk-UNKBXL7O.js.map
