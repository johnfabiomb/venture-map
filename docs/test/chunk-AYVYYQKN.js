import {
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";

// src/app/pao-panel/ui/pao-command-status.component.ts
function PaoCommandStatusComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r1.result);
  }
}
function PaoCommandStatusComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "span", 2);
    \u0275\u0275elementStart(2, "span", 3)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PaoCommandStatusComponent_Conditional_0_Conditional_5_Template, 2, 1, "span", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("cs--new", c_r1.status === "new")("cs--done", c_r1.status === "done")("cs--failed", c_r1.status === "failed");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r1.what(), ": ", ctx_r1.label(), "");
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r1.result ? 5 : -1);
  }
}
function describe(c) {
  switch (c.kind) {
    case "comment_approve":
      return `Publicar opci\xF3n ${String(c.payload["option"] ?? "")}`.trim();
    case "comment_force":
      return "Publicar de todas formas";
    case "comment_skip":
      return "No responder";
    case "comment_self":
      return "Lo respondo yo";
    case "comment_reopen":
      return "Volver a la lista";
    case "comment_edit":
      return "Guardar cambios";
    case "refresh":
      return "Actualizar";
    case "job_pause":
      return "Pausar";
    case "job_resume":
      return "Reanudar";
    case "job_run":
      return "Correr ahora";
    case "idea_feedback":
      return "Tu opini\xF3n";
    case "stop_all":
      return "Parar todo";
    case "resume_all":
      return "Reanudar todo";
    case "chat_new":
      return "Nuevo chat";
    case "order":
      return "Orden";
    default:
      return "Mensaje";
  }
}
var LABELS = { new: "En cola", done: "Hecho", failed: "Fall\xF3" };
function statusLabel(c) {
  if (c.status === "new" && (c.kind === "comment_approve" || c.kind === "comment_force"))
    return "Publicando";
  return LABELS[c.status];
}
var PaoCommandStatusComponent = class _PaoCommandStatusComponent {
  constructor() {
    this.command = input();
    this.what = computed(() => {
      const c = this.command();
      return c ? describe(c) : "";
    });
    this.label = computed(() => {
      const c = this.command();
      return c ? statusLabel(c) : "";
    });
  }
  static {
    this.\u0275fac = function PaoCommandStatusComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoCommandStatusComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoCommandStatusComponent, selectors: [["app-pao-command-status"]], inputs: { command: [1, "command"] }, decls: 1, vars: 1, consts: [["role", "status", 1, "cs", 3, "cs--new", "cs--done", "cs--failed"], ["role", "status", 1, "cs"], [1, "cs__dot"], [1, "cs__text"], [1, "cs__result"]], template: function PaoCommandStatusComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PaoCommandStatusComponent_Conditional_0_Template, 6, 9, "div", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.command()) ? 0 : -1, tmp_0_0);
      }
    }, styles: ["\n\n.cs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  font-size: 13px;\n  line-height: 1.35;\n  border: 1px solid transparent;\n}\n.cs__dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  margin-top: 5px;\n  flex: none;\n  background: currentColor;\n}\n.cs__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.cs__result[_ngcontent-%COMP%] {\n  font-weight: 400;\n  opacity: 0.9;\n}\n.cs--new[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n  background: var(--color-warning-bg);\n  border-color: var(--color-warning-border);\n}\n.cs--new[_ngcontent-%COMP%]   .cs__dot[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cs-pulse 1.4s ease-in-out infinite;\n}\n.cs--done[_ngcontent-%COMP%] {\n  color: var(--color-success);\n  background: var(--color-success-bg);\n  border-color: var(--color-success-border);\n}\n.cs--failed[_ngcontent-%COMP%] {\n  color: var(--color-danger-dark);\n  background: var(--color-danger-bg);\n  border-color: var(--color-danger-border);\n}\n@keyframes _ngcontent-%COMP%_cs-pulse {\n  50% {\n    opacity: 0.3;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cs--new[_ngcontent-%COMP%]   .cs__dot[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=pao-command-status.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoCommandStatusComponent, { className: "PaoCommandStatusComponent", filePath: "src/app/pao-panel/ui/pao-command-status.component.ts", lineNumber: 70 });
})();

export {
  PaoCommandStatusComponent
};
//# sourceMappingURL=chunk-AYVYYQKN.js.map
