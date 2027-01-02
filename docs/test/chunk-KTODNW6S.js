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
  localDay,
  safeUrl,
  shortDate
} from "./chunk-5COYPIDI.js";
import {
  AutosizeDirective
} from "./chunk-ZCNEWMB7.js";
import "./chunk-RVN4MWYM.js";
import "./chunk-VJLTKUL7.js";
import "./chunk-2SL27FRV.js";
import "./chunk-NVNXUO5H.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RRMHTLCD.js";
import "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  computed,
  inject,
  signal,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/screens/ideas/ideas.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function IdeasComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function IdeasComponent_For_3_Template_button_click_0_listener() {
      const f_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filter.set(f_r2.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.filter() === f_r2.value);
    \u0275\u0275attribute("aria-selected", ctx_r2.filter() === f_r2.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", f_r2.label, " (", ctx_r2.counts()[f_r2.value], ") ");
  }
}
function IdeasComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 3);
  }
}
function IdeasComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 4);
  }
}
function IdeasComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 5);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r2.filter() === "all" ? "Todav\xEDa no hay ideas" : "No hay ideas en esta lista")("text", ctx_r2.filter() === "all" ? "Cuando Claude tenga una idea nueva, la ver\xE1s aqu\xED." : "Prueba con otro filtro.");
  }
}
function IdeasComponent_For_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 21);
    \u0275\u0275text(2, "Gancho");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r5.hook);
  }
}
function IdeasComponent_For_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 21);
    \u0275\u0275text(2, "Por qu\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r5.why);
  }
}
function IdeasComponent_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 21);
    \u0275\u0275text(2, "C\xF3mo hacerlo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r5.how);
  }
}
function IdeasComponent_For_9_Conditional_11_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 24);
    \u0275\u0275element(2, "app-pao-icon", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const url_r6 = ctx;
    const r_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("href", url_r6, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.refLabel(url_r6, r_r7.label), " ");
  }
}
function IdeasComponent_For_9_Conditional_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, IdeasComponent_For_9_Conditional_11_For_5_Conditional_0_Template, 4, 3, "li");
  }
  if (rf & 2) {
    let tmp_21_0;
    const r_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_21_0 = ctx_r2.safeUrl(r_r7.url)) ? 0 : -1, tmp_21_0);
  }
}
function IdeasComponent_For_9_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 21);
    \u0275\u0275text(2, "Referencias");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 23);
    \u0275\u0275repeaterCreate(4, IdeasComponent_For_9_Conditional_11_For_5_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275repeater(i_r5.references);
  }
}
function IdeasComponent_For_9_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15)(1, "strong");
    \u0275\u0275text(2, "Tu opini\xF3n:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", i_r5.feedback, "");
  }
}
function IdeasComponent_For_9_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "label", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 28);
    \u0275\u0275listener("ngModelChange", function IdeasComponent_For_9_Conditional_14_Conditional_0_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.reason.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 29)(5, "button", 30);
    \u0275\u0275listener("click", function IdeasComponent_For_9_Conditional_14_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const i_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendVote(i_r5));
    });
    \u0275\u0275text(6, "Enviar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 18);
    \u0275\u0275listener("click", function IdeasComponent_For_9_Conditional_14_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.cancelVote());
    });
    \u0275\u0275text(8, "Cancelar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const v_r9 = \u0275\u0275nextContext();
    const i_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("for", "reason-" + i_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", v_r9.vote === "up" ? "Qu\xE9 te gust\xF3 (opcional)" : "Qu\xE9 no te gust\xF3 (opcional)", " ");
    \u0275\u0275advance();
    \u0275\u0275property("id", "reason-" + i_r5.id)("ngModel", ctx_r2.reason());
  }
}
function IdeasComponent_For_9_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, IdeasComponent_For_9_Conditional_14_Conditional_0_Template, 9, 4, "div", 26);
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(ctx.id === i_r5.id ? 0 : -1);
  }
}
function IdeasComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 7)(1, "header", 9)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "h2", 12);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, IdeasComponent_For_9_Conditional_8_Template, 5, 1, "div", 13)(9, IdeasComponent_For_9_Conditional_9_Template, 5, 1, "div", 14)(10, IdeasComponent_For_9_Conditional_10_Template, 5, 1, "div", 14)(11, IdeasComponent_For_9_Conditional_11_Template, 6, 0, "div", 14)(12, IdeasComponent_For_9_Conditional_12_Template, 4, 1, "p", 15);
    \u0275\u0275element(13, "app-pao-command-status", 16);
    \u0275\u0275template(14, IdeasComponent_For_9_Conditional_14_Template, 1, 1);
    \u0275\u0275elementStart(15, "div", 17)(16, "button", 18);
    \u0275\u0275listener("click", function IdeasComponent_For_9_Template_button_click_16_listener() {
      const i_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openVote(i_r5, "up"));
    });
    \u0275\u0275element(17, "app-pao-icon", 19);
    \u0275\u0275text(18, " Me gusta ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 18);
    \u0275\u0275listener("click", function IdeasComponent_For_9_Template_button_click_19_listener() {
      const i_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openVote(i_r5, "down"));
    });
    \u0275\u0275element(20, "app-pao-icon", 20);
    \u0275\u0275text(21, " No me gusta ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_20_0;
    const i_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.date(i_r5));
    \u0275\u0275advance();
    \u0275\u0275classMap("idea__status idea__status--" + ctx_r2.statusOf(i_r5));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.statusLabel(i_r5));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r5.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r5.hook ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r5.why ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r5.how ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((i_r5.references == null ? null : i_r5.references.length) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r5.feedback ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("command", ctx_r2.panel.latestCommand("idea", i_r5.id));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = ctx_r2.voting()) ? 14 : -1, tmp_20_0);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
  }
}
var STATUS_LABELS = {
  new: "Nueva",
  liked: "Te gust\xF3",
  disliked: "No te gust\xF3",
  made: "Hecha"
};
var FILTERS = [
  { value: "all", label: "Todas" },
  { value: "new", label: "Nuevas" },
  { value: "liked", label: "Te gustaron" },
  { value: "disliked", label: "No te gustaron" },
  { value: "made", label: "Hechas" }
];
var IdeasComponent = class _IdeasComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.filters = FILTERS;
    this.filter = signal("all");
    this.safeUrl = safeUrl;
    this.voting = signal(null);
    this.reason = signal("");
    this.all = computed(() => {
      const list = [...this.panel.state()?.ideas ?? []];
      return list.sort((a, b) => (localDay(b.date) ?? 0) - (localDay(a.date) ?? 0));
    });
    this.ideas = computed(() => {
      const f = this.filter();
      return f === "all" ? this.all() : this.all().filter((i) => (i.status ?? "new") === f);
    });
    this.counts = computed(() => {
      const counts = { all: this.all().length, new: 0, liked: 0, disliked: 0, made: 0 };
      for (const i of this.all())
        counts[i.status ?? "new"]++;
      return counts;
    });
  }
  statusOf(i) {
    return i.status ?? "new";
  }
  statusLabel(i) {
    return STATUS_LABELS[this.statusOf(i)];
  }
  date(i) {
    return shortDate(localDay(i.date));
  }
  refLabel(url, label) {
    return label?.trim() || url.replace(/^https?:\/\/(www\.)?/i, "").split("/")[0];
  }
  // ── Voting ───────────────────────────────────────────────────────────────────
  openVote(i, vote) {
    this.voting.set({ id: i.id, vote });
    this.reason.set("");
  }
  cancelVote() {
    this.voting.set(null);
    this.reason.set("");
  }
  sendVote(i) {
    return __async(this, null, function* () {
      const v = this.voting();
      if (!v || v.id !== i.id)
        return;
      const ok = yield this.panel.ideaFeedback(i.id, v.vote, this.reason().trim());
      if (ok)
        this.cancelVote();
    });
  }
  static {
    this.\u0275fac = function IdeasComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IdeasComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _IdeasComponent, selectors: [["app-pao-ideas"]], decls: 10, vars: 1, consts: [["title", "Ideas", "reload", "daily", "sub", "Lo que Claude propone grabar o publicar. Dile qu\xE9 te gusta y qu\xE9 no."], ["role", "tablist", "aria-label", "Filtrar ideas", 1, "filters"], ["type", "button", "role", "tab", 1, "chip", 3, "active"], ["mode", "loading"], ["mode", "waiting"], ["icon", "bulb", 3, "title", "text"], [1, "list"], [1, "idea"], ["type", "button", "role", "tab", 1, "chip", 3, "click"], [1, "idea__head"], [1, "idea__date"], [1, "idea__status"], [1, "idea__title"], [1, "idea__block", "idea__block--hook"], [1, "idea__block"], [1, "idea__feedback"], [3, "command"], [1, "idea__votes"], ["type", "button", 1, "btn", "btn--ghost", 3, "click"], ["name", "thumb-up", 3, "size"], ["name", "thumb-down", 3, "size"], [1, "idea__label"], [1, "text-multiline"], [1, "idea__refs"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["name", "external", 3, "size"], [1, "vote-box"], [1, "vote-box__label", 3, "for"], ["appAutosize", "", "rows", "2", "placeholder", "Escribe una raz\xF3n corta", 1, "vote-box__input", 3, "ngModelChange", "id", "ngModel"], [1, "vote-box__actions"], ["type", "button", 1, "btn", "btn--primary", 3, "click"]], template: function IdeasComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-pao-screen-head", 0);
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275repeaterCreate(2, IdeasComponent_For_3_Template, 2, 5, "button", 2, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, IdeasComponent_Conditional_4_Template, 1, 0, "app-pao-empty", 3)(5, IdeasComponent_Conditional_5_Template, 1, 0, "app-pao-empty", 4)(6, IdeasComponent_Conditional_6_Template, 1, 2, "app-pao-empty", 5);
        \u0275\u0275elementStart(7, "div", 6);
        \u0275\u0275repeaterCreate(8, IdeasComponent_For_9_Template, 22, 14, "article", 7, _forTrack1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filters);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.panel.loaded() ? 4 : ctx.panel.state() === null ? 5 : ctx.ideas().length === 0 ? 6 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.ideas());
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, AutosizeDirective, PaoCommandStatusComponent, PaoEmptyComponent, PaoIconComponent, PaoScreenHeadComponent], styles: ["\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  margin: 0 -14px;\n  padding: 2px 14px;\n  scrollbar-width: none;\n}\n.filters[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.filters[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  min-height: 40px;\n  padding: 6px 14px;\n  font-size: 13.5px;\n}\n.list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 720px) {\n  .list[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));\n    align-items: start;\n  }\n}\n.idea[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n}\n.idea__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.idea__date[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.idea__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.idea__status--new[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-info-border);\n  background: var(--color-info-bg);\n  color: var(--color-info);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.idea__status--liked[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-success-border);\n  background: var(--color-success-bg);\n  color: var(--color-success);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.idea__status--disliked[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-danger-border);\n  background: var(--color-danger-bg);\n  color: var(--color-danger-dark);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.idea__status--made[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-primary);\n  background: var(--color-primary-shadow);\n  color: var(--color-charcoal);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.idea__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  line-height: 1.3;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.idea__block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.idea__block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.idea__block--hook[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-left: 3px solid var(--color-primary);\n  border-radius: 0 var(--radius-md) var(--radius-md) 0;\n  background: var(--color-bg-light);\n}\n.idea__block--hook[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n  font-weight: 600;\n}\n.idea__label[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  color: var(--color-text-muted);\n  margin: 0;\n}\n.idea__refs[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.idea__refs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 32px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-info);\n  text-decoration: none;\n  overflow-wrap: anywhere;\n}\n.idea__refs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.idea__feedback[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.vote-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n}\n.vote-box__label[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--color-text-secondary);\n}\n.vote-box__input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  min-height: 56px;\n  max-height: 260px;\n  padding: 10px 12px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-md);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.45;\n  text-align: left;\n  resize: none;\n}\n.vote-box__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.vote-box__input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n@media (max-width: 560px) {\n  .vote-box__input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.vote-box__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.vote-box__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  flex: 1;\n}\n.idea__votes[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.idea__votes[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  gap: 8px;\n}\n/*# sourceMappingURL=ideas.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(IdeasComponent, { className: "IdeasComponent", filePath: "src/app/pao-panel/screens/ideas/ideas.component.ts", lineNumber: 43 });
})();
export {
  IdeasComponent
};
//# sourceMappingURL=chunk-KTODNW6S.js.map
