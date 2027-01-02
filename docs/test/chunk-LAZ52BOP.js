import {
  PaoHealthCardComponent
} from "./chunk-4ECMNEMX.js";
import {
  PaoCommandStatusComponent
} from "./chunk-AYVYYQKN.js";
import {
  PaoEmptyComponent
} from "./chunk-MNULHSL2.js";
import {
  PaoScreenHeadComponent
} from "./chunk-TOC2GHI4.js";
import "./chunk-QMUCJLVB.js";
import {
  PaoIconComponent,
  PaoPanelService,
  dayTime,
  relativeTime,
  toMs
} from "./chunk-5COYPIDI.js";
import "./chunk-RVN4MWYM.js";
import "./chunk-VJLTKUL7.js";
import "./chunk-2SL27FRV.js";
import "./chunk-NVNXUO5H.js";
import "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  computed,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import "./chunk-2SLMQRIO.js";

// src/app/pao-panel/screens/jobs/jobs.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function JobsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 1);
  }
}
function JobsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 2);
  }
}
function JobsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 3);
  }
}
function JobsComponent_For_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const job_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(job_r2.what);
  }
}
function JobsComponent_For_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "dt");
    \u0275\u0275text(2, "Cu\xE1ndo corre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const job_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(job_r2.schedule);
  }
}
function JobsComponent_For_7_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const job_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(job_r2.last_result);
  }
}
function JobsComponent_For_7_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "dt");
    \u0275\u0275text(2, "Pr\xF3xima vez");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const job_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.nextRun(job_r2));
  }
}
function JobsComponent_For_7_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "Todo est\xE1 parado: reanuda para poder correr trabajos.");
    \u0275\u0275elementEnd();
  }
}
function JobsComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 6)(1, "header", 7);
    \u0275\u0275element(2, "span", 8);
    \u0275\u0275elementStart(3, "h2", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, JobsComponent_For_7_Conditional_7_Template, 2, 1, "p", 11);
    \u0275\u0275elementStart(8, "dl", 12);
    \u0275\u0275template(9, JobsComponent_For_7_Conditional_9_Template, 5, 1, "div");
    \u0275\u0275elementStart(10, "div")(11, "dt");
    \u0275\u0275text(12, "\xDAltima vez");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "dd");
    \u0275\u0275text(14);
    \u0275\u0275template(15, JobsComponent_For_7_Conditional_15_Template, 2, 1, "span", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, JobsComponent_For_7_Conditional_16_Template, 5, 1, "div");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "app-pao-command-status", 14);
    \u0275\u0275elementStart(18, "div", 15)(19, "button", 16);
    \u0275\u0275listener("click", function JobsComponent_For_7_Template_button_click_19_listener() {
      const job_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.togglePause(job_r2));
    });
    \u0275\u0275element(20, "app-pao-icon", 17);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 16);
    \u0275\u0275listener("click", function JobsComponent_For_7_Template_button_click_22_listener() {
      const job_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.runNow(job_r2));
    });
    \u0275\u0275element(23, "app-pao-icon", 18);
    \u0275\u0275text(24, " Correr ahora ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, JobsComponent_For_7_Conditional_25_Template, 2, 0, "p", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const job_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("job--paused", job_r2.paused);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("dot dot--" + ctx_r2.level(job_r2));
    \u0275\u0275classProp("dot--running", ctx_r2.stateOf(job_r2) === "running" && !job_r2.paused);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_13_0 = job_r2.name) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : job_r2.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(job_r2.paused ? "Pausado" : ctx_r2.stateLabel(job_r2));
    \u0275\u0275advance();
    \u0275\u0275conditional(job_r2.what ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(job_r2.schedule ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.lastRun(job_r2), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(job_r2.last_result ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(job_r2.next_run && !job_r2.paused ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("command", ctx_r2.panel.latestCommand("job", job_r2.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busy(job_r2));
    \u0275\u0275advance();
    \u0275\u0275property("name", job_r2.paused ? "play" : "pause")("size", 18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", job_r2.paused ? "Reanudar" : "Pausar", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy(job_r2) || ctx_r2.panel.stopAll());
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.panel.stopAll() ? 25 : -1);
  }
}
var STATE_LABELS = {
  idle: "Inactivo",
  running: "Corriendo",
  waiting: "Esperando",
  failed: "Fall\xF3"
};
var STATE_LEVEL = {
  idle: "unknown",
  running: "ok",
  waiting: "warn",
  failed: "bad"
};
var JobsComponent = class _JobsComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.jobs = computed(() => this.panel.state()?.jobs ?? []);
  }
  stateOf(job) {
    return job.state ?? "idle";
  }
  stateLabel(job) {
    return STATE_LABELS[this.stateOf(job)];
  }
  level(job) {
    return job.paused ? "unknown" : STATE_LEVEL[this.stateOf(job)];
  }
  lastRun(job) {
    const at = toMs(job.last_run);
    return at === null ? "Todav\xEDa no ha corrido" : relativeTime(at, this.panel.now());
  }
  nextRun(job) {
    return dayTime(toMs(job.next_run), this.panel.now());
  }
  /** A job waiting on the Mac to take a command cannot be pushed again meanwhile. */
  busy(job) {
    return this.panel.latestCommand("job", job.id)?.status === "new";
  }
  togglePause(job) {
    return this.panel.jobCommand(job.paused ? "job_resume" : "job_pause", job.id);
  }
  runNow(job) {
    return this.panel.jobCommand("job_run", job.id);
  }
  static {
    this.\u0275fac = function JobsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _JobsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JobsComponent, selectors: [["app-pao-jobs"]], decls: 8, vars: 1, consts: [["title", "Trabajos", "reload", "state", "sub", "Las tareas que Claude hace solo en el Mac. Puedes pausarlas o correrlas ahora."], ["mode", "loading"], ["mode", "waiting"], ["icon", "clock", "title", "No hay trabajos todav\xEDa", "text", "Cuando el Mac env\xEDe la lista de trabajos, aparecer\xE1 aqu\xED."], [1, "list"], [1, "job", 3, "job--paused"], [1, "job"], [1, "job__head"], [1, "dot"], [1, "job__name"], [1, "job__state"], [1, "job__what"], [1, "job__facts"], [1, "job__result"], [3, "command"], [1, "job__actions"], ["type", "button", 1, "btn", "btn--ghost", 3, "click", "disabled"], [3, "name", "size"], ["name", "run", 3, "size"], [1, "job__hint"]], template: function JobsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-pao-screen-head", 0)(1, "app-pao-health-card");
        \u0275\u0275template(2, JobsComponent_Conditional_2_Template, 1, 0, "app-pao-empty", 1)(3, JobsComponent_Conditional_3_Template, 1, 0, "app-pao-empty", 2)(4, JobsComponent_Conditional_4_Template, 1, 0, "app-pao-empty", 3);
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275repeaterCreate(6, JobsComponent_For_7_Template, 26, 21, "article", 5, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.panel.loaded() ? 2 : ctx.panel.state() === null ? 3 : ctx.jobs().length === 0 ? 4 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.jobs());
      }
    }, dependencies: [PaoCommandStatusComponent, PaoEmptyComponent, PaoHealthCardComponent, PaoIconComponent, PaoScreenHeadComponent], styles: ["\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 720px) {\n  .list[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));\n    align-items: start;\n  }\n}\n.job[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n}\n.job--paused[_ngcontent-%COMP%] {\n  background: var(--color-bg-light);\n}\n.job__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.dot[_ngcontent-%COMP%] {\n  display: inline-block;\n  flex: none;\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--color-text-light);\n}\n.dot--ok[_ngcontent-%COMP%] {\n  background: var(--color-success);\n}\n.dot--warn[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n}\n.dot--bad[_ngcontent-%COMP%] {\n  background: var(--color-danger);\n}\n.dot--unknown[_ngcontent-%COMP%] {\n  background: var(--color-text-light);\n}\n.dot--running[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_job-pulse 1.6s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_job-pulse {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(5, 150, 105, 0.45);\n  }\n  50% {\n    box-shadow: 0 0 0 5px rgba(5, 150, 105, 0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .dot--running[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.job__name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  margin: 0;\n  font-size: 16px;\n  line-height: 1.3;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.job__state[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n  flex: none;\n}\n.job__what[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.job__facts[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.job__facts[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 104px 1fr;\n  gap: 8px;\n  font-size: 13.5px;\n}\n.job__facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n}\n.job__facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.job__result[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 2px;\n  font-size: 12.5px;\n  color: var(--color-text-secondary);\n}\n.job__actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.job__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  gap: 8px;\n}\n.job__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n/*# sourceMappingURL=jobs.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JobsComponent, { className: "JobsComponent", filePath: "src/app/pao-panel/screens/jobs/jobs.component.ts", lineNumber: 39 });
})();
export {
  JobsComponent
};
//# sourceMappingURL=chunk-LAZ52BOP.js.map
