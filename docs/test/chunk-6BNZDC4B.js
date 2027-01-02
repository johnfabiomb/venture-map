import {
  PaoReplyDrafts,
  PaoSheetComponent
} from "./chunk-UNKBXL7O.js";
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
  authorLabel,
  chipFor,
  commentLink,
  dayTime,
  historyChip,
  isEditable,
  isLocked,
  needsPerson,
  platformName,
  relativeTime,
  safeUrl,
  toMs,
  writtenLabel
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
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/ui/pao-shot-viewer.component.ts
function PaoShotViewerComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "button", 4);
    \u0275\u0275listener("click", function PaoShotViewerComponent_Conditional_1_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.zoom(-1));
    });
    \u0275\u0275element(2, "app-pao-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function PaoShotViewerComponent_Conditional_1_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.zoom(1));
    });
    \u0275\u0275element(6, "app-pao-icon", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 9);
    \u0275\u0275element(8, "img", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.level() === 0);
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.percent(), "%");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.level() === ctx_r1.last);
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.percent(), "%");
    \u0275\u0275property("src", ctx.image, \u0275\u0275sanitizeUrl);
  }
}
function PaoShotViewerComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "strong");
    \u0275\u0275text(2, "No se pudo cargar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 11);
    \u0275\u0275listener("click", function PaoShotViewerComponent_Conditional_1_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275text(6, "Reintentar");
    \u0275\u0275elementEnd()();
  }
}
function PaoShotViewerComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "span", 12);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Cargando la captura\u2026");
    \u0275\u0275elementEnd()();
  }
}
function PaoShotViewerComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PaoShotViewerComponent_Conditional_1_Conditional_0_Template, 9, 8)(1, PaoShotViewerComponent_Conditional_1_Conditional_1_Template, 7, 0, "div", 1)(2, PaoShotViewerComponent_Conditional_1_Conditional_2_Template, 4, 0, "div", 2);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.shot()) ? 0 : ctx_r1.failed() ? 1 : 2, tmp_1_0);
  }
}
var ZOOMS = [1, 1.6, 2.4, 3.5];
var PaoShotViewerComponent = class _PaoShotViewerComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.comment = input(null);
    this.closed = output();
    this.shot = signal(null);
    this.failed = signal(false);
    this.level = signal(0);
    this.last = ZOOMS.length - 1;
    this.percent = computed(() => Math.round(ZOOMS[this.level()] * 100));
    this.taken = computed(() => {
      const at = toMs(this.shot()?.taken_at ?? this.comment()?.shot_at);
      return at === null ? "" : `Tomada ${dayTime(at, this.panel.now())}`;
    });
    this.seq = 0;
    effect(() => {
      const c = this.comment();
      untracked(() => {
        this.level.set(0);
        this.shot.set(null);
        this.failed.set(false);
        if (c)
          void this.load();
      });
    });
  }
  load() {
    return __async(this, null, function* () {
      const c = this.comment();
      if (!c)
        return;
      const seq = ++this.seq;
      this.failed.set(false);
      const shot = yield this.panel.loadShot(c.id, c.shot_at ?? null);
      if (seq !== this.seq)
        return;
      if (shot)
        this.shot.set(shot);
      else
        this.failed.set(true);
    });
  }
  zoom(step) {
    this.level.update((l) => Math.min(this.last, Math.max(0, l + step)));
  }
  static {
    this.\u0275fac = function PaoShotViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoShotViewerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoShotViewerComponent, selectors: [["app-pao-shot-viewer"]], inputs: { comment: [1, "comment"] }, outputs: { closed: "closed" }, decls: 2, vars: 3, consts: [["variant", "full", "title", "Captura del comentario", 3, "closed", "open", "subtitle"], ["role", "alert", 1, "state"], ["role", "status", 1, "state"], [1, "tools"], ["type", "button", "aria-label", "Alejar", 1, "tool", 3, "click", "disabled"], ["name", "minus", 3, "size"], ["aria-live", "polite", 1, "tools__level"], ["type", "button", "aria-label", "Acercar", 1, "tool", 3, "click", "disabled"], ["name", "plus", 3, "size"], [1, "scroll"], ["alt", "Captura del hilo del comentario", 1, "shot", 3, "src"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["aria-hidden", "true", 1, "spin"]], template: function PaoShotViewerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-pao-sheet", 0);
        \u0275\u0275listener("closed", function PaoShotViewerComponent_Template_app_pao_sheet_closed_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275template(1, PaoShotViewerComponent_Conditional_1_Template, 3, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("open", ctx.comment() !== null)("subtitle", ctx.taken());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.comment() ? 1 : -1);
      }
    }, dependencies: [PaoSheetComponent, PaoIconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n.tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 4px 0 8px;\n  flex: none;\n}\n.tools__level[_ngcontent-%COMP%] {\n  min-width: 48px;\n  text-align: center;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.75);\n  font-variant-numeric: tabular-nums;\n}\n.tool[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1.5px solid rgba(255, 255, 255, 0.25);\n  border-radius: 50%;\n  background: none;\n  color: #fff;\n  cursor: pointer;\n}\n.tool[_ngcontent-%COMP%]:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n.scroll[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  overscroll-behavior: contain;\n  touch-action: pan-x pan-y pinch-zoom;\n  -webkit-overflow-scrolling: touch;\n}\n.shot[_ngcontent-%COMP%] {\n  display: block;\n  max-width: none;\n  height: auto;\n  margin: 0 auto;\n  background: #fff;\n}\n.state[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 24px;\n  text-align: center;\n  color: #fff;\n}\n.state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: rgba(255, 255, 255, 0.75);\n}\n.spin[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid rgba(255, 255, 255, 0.25);\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .spin[_ngcontent-%COMP%] {\n    animation-duration: 2s;\n  }\n}\n/*# sourceMappingURL=pao-shot-viewer.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoShotViewerComponent, { className: "PaoShotViewerComponent", filePath: "src/app/pao-panel/ui/pao-shot-viewer.component.ts", lineNumber: 73 });
})();

// src/app/pao-panel/screens/comments/comments.component.ts
var _forTrack0 = ($index, $item) => $item.comment.id;
var _forTrack1 = ($index, $item) => $item.id;
function CommentsComponent_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "span", 9)(2, "span", 10)(3, "span", 11)(4, "span", 12);
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275repeaterCreate(1, CommentsComponent_Conditional_6_For_2_Template, 5, 0, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.placeholders);
  }
}
function CommentsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 4);
  }
}
function CommentsComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 13);
  }
}
function CommentsComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1, "Nada por aprobar ahora. Esto es lo que est\xE1 en camino.");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 19);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("name", c_r2.platform)("size", 18);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("aria-label", "Perfil de " + ctx_r0.author(c_r2) + " (se abre aparte)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.author(c_r2));
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.author(c_r2));
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r3 = ctx;
    \u0275\u0275classProp("cm__time--seen", w_r3.seen);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r3.text);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1, "En un hilo");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.text);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, "Sin texto (puede ser un sticker o una imagen).");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_15_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(line_r4);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 28)(1, "summary");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, CommentsComponent_Conditional_8_For_4_Conditional_15_For_4_Template, 2, 1, "p", 33, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Ver el hilo (", ctx, ")");
    \u0275\u0275advance();
    \u0275\u0275repeater(c_r2.thread);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.post_caption);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "app-pao-icon", 38);
    \u0275\u0275text(2, " Ver video ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "app-pao-icon", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const where_r5 = \u0275\u0275readContextLet(16);
    \u0275\u0275property("href", where_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", where_r5.label, " ");
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      \u0275\u0275nextContext(2);
      const c_r2 = \u0275\u0275readContextLet(0);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.shotFor.set(c_r2));
    });
    \u0275\u0275element(1, "app-pao-icon", 40);
    \u0275\u0275text(2, " Ver captura ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_1_Template, 2, 1, "p", 34);
    \u0275\u0275elementStart(2, "div", 35);
    \u0275\u0275template(3, CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_3_Template, 3, 2, "a", 36)(4, CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_4_Template, 3, 3, "a", 36)(5, CommentsComponent_Conditional_8_For_4_Conditional_17_Conditional_5_Template, 3, 1, "button", 37);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    const where_r5 = \u0275\u0275readContextLet(16);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r2.post_caption ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r0.safeUrl(c_r2.post_link)) ? 3 : -1, tmp_17_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(where_r5 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r2.has_shot ? 5 : -1);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.why);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext().$implicit;
    const c_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275classProp("cm__note--bad", card_r7.state === "failed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.note);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1, "T\xFA lo respondes desde Instagram o Facebook. Esta tarjeta se ir\xE1 sola cuando lo hagas.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "app-pao-command-status", 43);
    \u0275\u0275elementStart(3, "button", 44);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_20_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      \u0275\u0275nextContext();
      const c_r2 = \u0275\u0275readContextLet(0);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.reopen(c_r2));
    });
    \u0275\u0275text(4, "Volver a la lista");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("command", ctx_r0.showOrder(card_r7) ? card_r7.command : void 0);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "Este comentario ya ten\xEDa una respuesta por fuera. Si publicas, habr\xE1 dos.");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_21_For_5_Template_button_click_0_listener() {
      const n_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const card_r7 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab(card_r7, n_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r10 = ctx.$implicit;
    const card_r7 = \u0275\u0275nextContext(2).$implicit;
    const box_r11 = \u0275\u0275readContextLet(2);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("seg__btn--on", box_r11.tab === n_r10);
    \u0275\u0275property("disabled", card_r7.state === "generating" || ctx_r0.isLocked(card_r7.state));
    \u0275\u0275attribute("aria-selected", box_r11.tab === n_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Opci\xF3n ", n_r10, " ");
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const card_r7 = \u0275\u0275nextContext(2).$implicit;
      const box_r11 = \u0275\u0275readContextLet(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.restore(card_r7, box_r11.tab));
    });
    \u0275\u0275text(1, "Restaurar");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275element(1, "span", 10)(2, "span", 9);
    \u0275\u0275elementStart(3, "span", 56);
    \u0275\u0275text(4, "Claude est\xE1 escribiendo las opciones\u2026");
    \u0275\u0275elementEnd()();
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "textarea", 57);
    \u0275\u0275listener("ngModelChange", function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_8_Template_textarea_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const card_r7 = \u0275\u0275nextContext(2).$implicit;
      const box_r11 = \u0275\u0275readContextLet(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.type(card_r7, box_r11.tab, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext(2).$implicit;
    const box_r11 = \u0275\u0275readContextLet(2);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("rb__box--locked", ctx_r0.isLocked(card_r7.state));
    \u0275\u0275property("readOnly", ctx_r0.isLocked(card_r7.state))("ngModel", box_r11.text);
    \u0275\u0275attribute("aria-label", "Tu respuesta, opci\xF3n " + box_r11.tab);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-command-status", 43);
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("command", card_r7.command);
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "button", 58);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const card_r7 = \u0275\u0275nextContext(2).$implicit;
      const box_r11 = \u0275\u0275readContextLet(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.publish(card_r7, box_r11));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 59);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r14);
      \u0275\u0275nextContext(2);
      const c_r2 = \u0275\u0275readContextLet(0);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selfAnswer(c_r2));
    });
    \u0275\u0275text(4, "Lo respondo yo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 59);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_10_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      \u0275\u0275nextContext(2);
      const c_r2 = \u0275\u0275readContextLet(0);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.skip(c_r2));
    });
    \u0275\u0275text(6, "No responder");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext(2).$implicit;
    const box_r11 = \u0275\u0275readContextLet(2);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.canPublish(card_r7, box_r11));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", card_r7.state === "answered_elsewhere" ? "Publicar de todas formas" : "Publicar", " ");
  }
}
function CommentsComponent_Conditional_8_For_4_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_0_Template, 2, 0, "p", 45);
    \u0275\u0275elementStart(1, "div", 46)(2, "div", 47)(3, "div", 48);
    \u0275\u0275repeaterCreate(4, CommentsComponent_Conditional_8_For_4_Conditional_21_For_5_Template, 2, 5, "button", 49, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_6_Template, 2, 0, "button", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_7_Template, 5, 0, "div", 51)(8, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_8_Template, 1, 5, "textarea", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_9_Template, 1, 1, "app-pao-command-status", 43)(10, CommentsComponent_Conditional_8_For_4_Conditional_21_Conditional_10_Template, 7, 2, "div", 53);
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext().$implicit;
    const box_r11 = \u0275\u0275readContextLet(2);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(card_r7.state === "answered_elsewhere" ? 0 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.tabs);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.edited(card_r7, box_r11) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r7.state === "generating" ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showOrder(card_r7) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isEditable(card_r7.state) || card_r7.state === "generating" ? 10 : -1);
  }
}
function CommentsComponent_Conditional_8_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "article", 17)(4, "header", 18);
    \u0275\u0275template(5, CommentsComponent_Conditional_8_For_4_Conditional_5_Template, 1, 2, "app-pao-icon", 19)(6, CommentsComponent_Conditional_8_For_4_Conditional_6_Template, 2, 3, "a", 20)(7, CommentsComponent_Conditional_8_For_4_Conditional_7_Template, 2, 1, "strong", 21)(8, CommentsComponent_Conditional_8_For_4_Conditional_8_Template, 2, 3, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 23)(10, "span", 24);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, CommentsComponent_Conditional_8_For_4_Conditional_12_Template, 2, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, CommentsComponent_Conditional_8_For_4_Conditional_13_Template, 2, 1, "p", 26)(14, CommentsComponent_Conditional_8_For_4_Conditional_14_Template, 2, 0, "p", 27)(15, CommentsComponent_Conditional_8_For_4_Conditional_15_Template, 5, 1, "details", 28);
    \u0275\u0275declareLet(16);
    \u0275\u0275template(17, CommentsComponent_Conditional_8_For_4_Conditional_17_Template, 6, 4, "div", 29)(18, CommentsComponent_Conditional_8_For_4_Conditional_18_Template, 2, 1, "p", 30)(19, CommentsComponent_Conditional_8_For_4_Conditional_19_Template, 2, 3, "p", 31)(20, CommentsComponent_Conditional_8_For_4_Conditional_20_Template, 5, 1)(21, CommentsComponent_Conditional_8_For_4_Conditional_21_Template, 11, 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_17_0;
    let tmp_23_0;
    const card_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const c_r15 = \u0275\u0275storeLet(card_r7.comment);
    const chip_r16 = ctx_r0.chipFor(card_r7.state);
    \u0275\u0275advance(2);
    \u0275\u0275storeLet(ctx_r0.boxOf(card_r7));
    \u0275\u0275advance();
    \u0275\u0275classMap("cm cm--" + card_r7.state);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r15.platform ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = ctx_r0.safeUrl(c_r15.profile_link)) ? 6 : 7, tmp_16_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r0.written(c_r15)) ? 8 : -1, tmp_17_0);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("tag tag--" + chip_r16.tone);
    \u0275\u0275classProp("tag--pulse", chip_r16.pulse);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(chip_r16.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r15.in_thread ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.hasText(c_r15) ? 13 : 14);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_23_0 = c_r15.thread == null ? null : c_r15.thread.length) ? 15 : -1, tmp_23_0);
    \u0275\u0275advance();
    const where_r17 = \u0275\u0275storeLet(ctx_r0.commentLink(c_r15));
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r15.post_caption || ctx_r0.safeUrl(c_r15.post_link) || where_r17 || c_r15.has_shot ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r15.why ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r15.note ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r7.state === "self" ? 20 : 21);
  }
}
function CommentsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CommentsComponent_Conditional_8_Conditional_0_Template, 1, 0, "app-pao-empty", 13)(1, CommentsComponent_Conditional_8_Conditional_1_Template, 2, 0, "p", 14);
    \u0275\u0275elementStart(2, "div", 15);
    \u0275\u0275repeaterCreate(3, CommentsComponent_Conditional_8_For_4_Template, 22, 20, "article", 16, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.panel.commentCards().length === 0 ? 0 : ctx_r0.panel.commentsToApprove() === 0 ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.panel.commentCards());
  }
}
function CommentsComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 60);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 19);
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("name", h_r18.platform)("size", 18);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("aria-label", "Perfil de " + ctx_r0.author(h_r18) + " (se abre aparte)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.author(h_r18));
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.author(h_r18));
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const chip_r19 = ctx;
    \u0275\u0275advance();
    \u0275\u0275classMap("tag tag--" + chip_r19.tone);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(chip_r19.label);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r18.text);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, "Sin texto.");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62)(1, "strong");
    \u0275\u0275text(2, "Tu respuesta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 33);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(h_r18.final);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r18 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r18.post_caption);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "a", 36);
    \u0275\u0275element(2, "app-pao-icon", 38);
    \u0275\u0275text(3, " Ver video ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function CommentsComponent_Conditional_9_For_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, CommentsComponent_Conditional_9_For_3_Conditional_10_Conditional_1_Template, 2, 1, "p", 34)(2, CommentsComponent_Conditional_9_For_3_Conditional_10_Conditional_2_Template, 4, 2, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const h_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(h_r18.post_caption ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = ctx_r0.safeUrl(h_r18.post_link)) ? 2 : -1, tmp_13_0);
  }
}
function CommentsComponent_Conditional_9_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 61)(1, "header", 18);
    \u0275\u0275template(2, CommentsComponent_Conditional_9_For_3_Conditional_2_Template, 1, 2, "app-pao-icon", 19)(3, CommentsComponent_Conditional_9_For_3_Conditional_3_Template, 2, 3, "a", 20)(4, CommentsComponent_Conditional_9_For_3_Conditional_4_Template, 2, 1, "strong", 21)(5, CommentsComponent_Conditional_9_For_3_Conditional_5_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, CommentsComponent_Conditional_9_For_3_Conditional_6_Template, 3, 3, "div", 23)(7, CommentsComponent_Conditional_9_For_3_Conditional_7_Template, 2, 1, "p", 26)(8, CommentsComponent_Conditional_9_For_3_Conditional_8_Template, 2, 0, "p", 27)(9, CommentsComponent_Conditional_9_For_3_Conditional_9_Template, 5, 1, "p", 62)(10, CommentsComponent_Conditional_9_For_3_Conditional_10_Template, 3, 2, "div", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    const h_r18 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(h_r18.platform ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = ctx_r0.safeUrl(h_r18.profile_link)) ? 3 : 4, tmp_12_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_13_0 = ctx_r0.doneWhen(h_r18)) ? 5 : -1, tmp_13_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = ctx_r0.chipOfHistory(h_r18)) ? 6 : -1, tmp_14_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.hasText(h_r18) ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((h_r18.final == null ? null : h_r18.final.trim()) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(h_r18.post_caption || ctx_r0.safeUrl(h_r18.post_link) ? 10 : -1);
  }
}
function CommentsComponent_Conditional_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Se muestran los ", ctx_r0.historyShown().length, " m\xE1s recientes.");
  }
}
function CommentsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CommentsComponent_Conditional_9_Conditional_0_Template, 1, 0, "app-pao-empty", 60);
    \u0275\u0275elementStart(1, "div", 15);
    \u0275\u0275repeaterCreate(2, CommentsComponent_Conditional_9_For_3_Template, 11, 7, "article", 61, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CommentsComponent_Conditional_9_Conditional_4_Template, 2, 1, "p", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.history().length === 0 ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.historyShown());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.history().length > ctx_r0.historyShown().length ? 4 : -1);
  }
}
function CommentsComponent_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 19);
  }
  if (rf & 2) {
    const cf_r21 = \u0275\u0275nextContext();
    \u0275\u0275property("name", cf_r21.platform)("size", 20);
  }
}
function CommentsComponent_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "span", 65);
    \u0275\u0275text(2, "Su comentario");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 70);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cf_r21 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(cf_r21.original);
  }
}
function CommentsComponent_Conditional_11_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "Este comentario ya ten\xEDa una respuesta. Si publicas, habr\xE1 dos.");
    \u0275\u0275elementEnd();
  }
}
function CommentsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 63);
    \u0275\u0275template(2, CommentsComponent_Conditional_11_Conditional_2_Template, 1, 2, "app-pao-icon", 19);
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, CommentsComponent_Conditional_11_Conditional_7_Template, 5, 1, "div", 64);
    \u0275\u0275elementStart(8, "div", 64)(9, "span", 65);
    \u0275\u0275text(10, "Se va a publicar exactamente esto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 66);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, CommentsComponent_Conditional_11_Conditional_13_Template, 2, 0, "p", 45);
    \u0275\u0275elementStart(14, "div", 67)(15, "button", 68);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_11_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmPublish());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 69);
    \u0275\u0275listener("click", function CommentsComponent_Conditional_11_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirming.set(null));
    });
    \u0275\u0275text(18, "Cancelar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cf_r21 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(cf_r21.platform ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cf_r21.author);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" en ", ctx_r0.platformName(cf_r21.platform), "");
    \u0275\u0275advance();
    \u0275\u0275conditional(cf_r21.original.trim() ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(cf_r21.text);
    \u0275\u0275advance();
    \u0275\u0275conditional(cf_r21.force ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.publishing());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.publishing() ? "Enviando\u2026" : "S\xED, publicar", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.publishing());
  }
}
var HISTORY_LIMIT = 60;
var CommentsComponent = class _CommentsComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.drafts = inject(PaoReplyDrafts);
    this.view = signal("pending");
    this.tabs = [1, 2];
    this.placeholders = [1, 2];
    this.confirming = signal(null);
    this.publishing = signal(false);
    this.shotFor = signal(null);
    this.safeUrl = safeUrl;
    this.chipFor = chipFor;
    this.commentLink = commentLink;
    this.isEditable = isEditable;
    this.isLocked = isLocked;
    this.platformName = platformName;
    this.history = computed(() => {
      const list = [...this.panel.state()?.comments?.history ?? []];
      return list.sort((a, b) => (toMs(b.done_at) ?? 0) - (toMs(a.done_at) ?? 0));
    });
    this.historyShown = computed(() => this.history().slice(0, HISTORY_LIMIT));
  }
  // ── Words on a card ───────────────────────────────────────────────────────────
  author(c) {
    return authorLabel(c.author, c.platform);
  }
  written(c) {
    return writtenLabel(c, this.panel.now());
  }
  doneWhen(h) {
    return relativeTime(toMs(h.done_at), this.panel.now());
  }
  chipOfHistory(h) {
    return historyChip(h);
  }
  /** The face of a card's comment: a sticker or an image arrives with no words at all. */
  hasText(c) {
    return (c.text ?? "").trim() !== "";
  }
  // ── The reply box ─────────────────────────────────────────────────────────────
  suggestion(c, tab) {
    return tab === 1 ? c.option1 : c.option2;
  }
  /**
   * What the box holds. While an order is on its way it shows what was ordered (the tab and the
   * text that were published); otherwise the open tab with the person's edit or Claude's suggestion.
   */
  boxOf(card) {
    const order = card.command;
    if (isLocked(card.state) && order && (order.kind === "comment_approve" || order.kind === "comment_force")) {
      const sent = order.payload["text"];
      if (typeof sent === "string")
        return { tab: order.payload["option"] === 2 ? 2 : 1, text: sent };
    }
    const id = card.comment.id;
    const tab = this.drafts.tab(id);
    return { tab, text: this.drafts.text(id, tab, this.suggestion(card.comment, tab)) };
  }
  /** The box differs from Claude's suggestion, so there is something to go back to. */
  edited(card, box) {
    return isEditable(card.state) && box.text !== (this.suggestion(card.comment, box.tab) ?? "");
  }
  canPublish(card, box) {
    return needsPerson(card.state) && box.text.trim() !== "";
  }
  selectTab(card, tab) {
    this.drafts.setTab(card.comment.id, tab);
  }
  type(card, tab, value) {
    this.drafts.setEdit(card.comment.id, tab, value);
  }
  restore(card, tab) {
    this.drafts.restore(card.comment.id, tab);
  }
  /** The order line under the box, while an order is moving or when it failed. */
  showOrder(card) {
    const status = card.command?.status;
    return status === "new" || status === "failed" || status === "done" && isLocked(card.state);
  }
  // ── Actions ───────────────────────────────────────────────────────────────────
  /** First step: a last look at exactly what will be posted, and where. Nothing is sent yet. */
  publish(card, box) {
    if (!this.canPublish(card, box))
      return;
    const c = card.comment;
    this.confirming.set({
      id: c.id,
      option: box.tab,
      text: box.text,
      force: card.state === "answered_elsewhere",
      author: this.author(c),
      platform: c.platform,
      original: c.text ?? ""
    });
  }
  /** Second step: "Sí, publicar". The text goes out as it was when the button was tapped. */
  confirmPublish() {
    return __async(this, null, function* () {
      const cf = this.confirming();
      if (!cf || this.publishing())
        return;
      this.publishing.set(true);
      const ok = cf.force ? yield this.panel.forceComment(cf.id, cf.option, cf.text) : yield this.panel.approveComment(cf.id, cf.option, cf.text);
      this.publishing.set(false);
      if (ok)
        this.confirming.set(null);
    });
  }
  selfAnswer(c) {
    return this.panel.selfComment(c.id);
  }
  skip(c) {
    return this.panel.skipComment(c.id);
  }
  reopen(c) {
    return this.panel.reopenComment(c.id);
  }
  static {
    this.\u0275fac = function CommentsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CommentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CommentsComponent, selectors: [["app-pao-comments"]], decls: 13, vars: 11, consts: [["title", "Comentarios", "sub", "Claude deja dos opciones. T\xFA eliges, editas y publicas.", "reload", "comments"], ["role", "tablist", "aria-label", "Comentarios", 1, "tabs"], ["type", "button", "role", "tab", 1, "chip", 3, "click"], ["role", "status", "aria-label", "Cargando los comentarios", 1, "list"], ["mode", "waiting"], ["title", "\xBFPublicar esta respuesta?", 3, "closed", "open"], [1, "cf"], [3, "closed", "comment"], ["aria-hidden", "true", 1, "cm", "cm--skeleton"], [1, "skel", "skel--line", "skel--short"], [1, "skel", "skel--line"], [1, "skel", "skel--box"], [1, "skel", "skel--btn"], ["icon", "check", "title", "Nada por aprobar ahora", "text", "Cuando llegue un comentario nuevo, aparecer\xE1 aqu\xED."], [1, "note"], [1, "list"], [1, "cm", 3, "class"], [1, "cm"], [1, "cm__head"], [3, "name", "size"], ["target", "_blank", "rel", "noopener noreferrer", 1, "cm__author", 3, "href"], [1, "cm__author", "cm__author--plain"], [1, "cm__time", 3, "cm__time--seen"], [1, "cm__chips"], [1, "tag"], [1, "tag", "tag--thread"], [1, "cm__text", "text-multiline"], [1, "cm__text", "cm__text--empty"], [1, "cm__thread"], [1, "cm__post"], [1, "cm__why"], [1, "cm__note", 3, "cm__note--bad"], [1, "cm__time"], [1, "text-multiline"], [1, "cm__caption"], [1, "cm__links"], ["target", "_blank", "rel", "noopener noreferrer", 1, "cm__link", 3, "href"], ["type", "button", 1, "cm__link"], ["name", "external", 3, "size"], ["type", "button", 1, "cm__link", 3, "click"], ["name", "image", 3, "size"], [1, "cm__note"], [1, "cm__self"], [3, "command"], ["type", "button", 1, "btn", "btn--ghost", "cm__back", 3, "click"], [1, "cm__warn"], [1, "rb"], [1, "rb__bar"], ["role", "tablist", "aria-label", "Opciones de respuesta", 1, "seg"], ["type", "button", "role", "tab", 1, "seg__btn", 3, "seg__btn--on", "disabled"], ["type", "button", 1, "rb__restore"], ["role", "status", 1, "rb__wait"], ["appAutosize", "", "rows", "2", "lang", "es", "spellcheck", "true", "placeholder", "Escribe tu respuesta", 1, "rb__box", 3, "rb__box--locked", "readOnly", "ngModel"], [1, "cm__actions"], ["type", "button", "role", "tab", 1, "seg__btn", 3, "click", "disabled"], ["type", "button", 1, "rb__restore", 3, "click"], [1, "rb__waittext"], ["appAutosize", "", "rows", "2", "lang", "es", "spellcheck", "true", "placeholder", "Escribe tu respuesta", 1, "rb__box", 3, "ngModelChange", "readOnly", "ngModel"], ["type", "button", 1, "btn", "btn--primary", "cm__publish", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn--ghost", 3, "click"], ["title", "Todav\xEDa no hay historial", "text", "Las respuestas que se publiquen o se descarten quedar\xE1n aqu\xED."], [1, "cm", "cm--history"], [1, "cm__final"], [1, "cf__where"], [1, "cf__block"], [1, "cf__label"], [1, "cf__reply"], [1, "cf__actions"], ["type", "button", 1, "btn", "btn--primary", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn--ghost", 3, "click", "disabled"], [1, "cf__original"]], template: function CommentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-pao-screen-head", 0);
        \u0275\u0275elementStart(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function CommentsComponent_Template_button_click_2_listener() {
          return ctx.view.set("pending");
        });
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275listener("click", function CommentsComponent_Template_button_click_4_listener() {
          return ctx.view.set("history");
        });
        \u0275\u0275text(5, " Historial ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, CommentsComponent_Conditional_6_Template, 3, 0, "div", 3)(7, CommentsComponent_Conditional_7_Template, 1, 0, "app-pao-empty", 4)(8, CommentsComponent_Conditional_8_Template, 5, 1)(9, CommentsComponent_Conditional_9_Template, 5, 2);
        \u0275\u0275elementStart(10, "app-pao-sheet", 5);
        \u0275\u0275listener("closed", function CommentsComponent_Template_app_pao_sheet_closed_10_listener() {
          return ctx.confirming.set(null);
        });
        \u0275\u0275template(11, CommentsComponent_Conditional_11_Template, 19, 9, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "app-pao-shot-viewer", 7);
        \u0275\u0275listener("closed", function CommentsComponent_Template_app_pao_shot_viewer_closed_12_listener() {
          return ctx.shotFor.set(null);
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_7_0;
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active", ctx.view() === "pending");
        \u0275\u0275attribute("aria-selected", ctx.view() === "pending");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" Por aprobar (", ctx.panel.commentsToApprove(), ") ");
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.view() === "history");
        \u0275\u0275attribute("aria-selected", ctx.view() === "history");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.panel.loaded() ? 6 : ctx.panel.state() === null ? 7 : ctx.view() === "pending" ? 8 : 9);
        \u0275\u0275advance(4);
        \u0275\u0275property("open", ctx.confirming() !== null);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_7_0 = ctx.confirming()) ? 11 : -1, tmp_7_0);
        \u0275\u0275advance();
        \u0275\u0275property("comment", ctx.shotFor());
      }
    }, dependencies: [
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      AutosizeDirective,
      PaoScreenHeadComponent,
      PaoCommandStatusComponent,
      PaoEmptyComponent,
      PaoIconComponent,
      PaoSheetComponent,
      PaoShotViewerComponent
    ], styles: ['\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.tabs[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  min-height: 40px;\n  padding: 6px 16px;\n  font-size: 13.5px;\n}\n.note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  color: var(--color-text-muted);\n}\n.list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 720px) {\n  .list[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));\n    align-items: start;\n  }\n}\n.cm[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  --cm-accent: transparent;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  box-shadow: inset 4px 0 0 var(--cm-accent);\n}\n.cm--personal[_ngcontent-%COMP%] {\n  --cm-accent: var(--color-primary);\n}\n.cm--failed[_ngcontent-%COMP%] {\n  --cm-accent: var(--color-danger);\n}\n.cm--answered_elsewhere[_ngcontent-%COMP%] {\n  --cm-accent: var(--color-warning);\n}\n.cm--queued[_ngcontent-%COMP%], \n.cm--sending[_ngcontent-%COMP%], \n.cm--self[_ngcontent-%COMP%] {\n  background: var(--color-bg-light);\n}\n.cm--history[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.cm--skeleton[_ngcontent-%COMP%] {\n  gap: 12px;\n  padding-top: 16px;\n  padding-bottom: 16px;\n}\n.skel[_ngcontent-%COMP%] {\n  display: block;\n  height: 14px;\n  border-radius: 6px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-bg-muted) 25%,\n      var(--color-bg-hover) 50%,\n      var(--color-bg-muted) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_pp-shimmer 1.3s linear infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.skel--short[_ngcontent-%COMP%] {\n  width: 45%;\n}\n.skel--box[_ngcontent-%COMP%] {\n  display: block;\n  height: 64px;\n  border-radius: var(--radius-md);\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-bg-muted) 25%,\n      var(--color-bg-hover) 50%,\n      var(--color-bg-muted) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_pp-shimmer 1.3s linear infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel--box[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.skel--btn[_ngcontent-%COMP%] {\n  display: block;\n  height: 44px;\n  border-radius: var(--radius-md);\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-bg-muted) 25%,\n      var(--color-bg-hover) 50%,\n      var(--color-bg-muted) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_pp-shimmer 1.3s linear infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel--btn[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.cm__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  color: var(--color-text-secondary);\n}\n.cm__author[_ngcontent-%COMP%] {\n  min-width: 0;\n  color: var(--color-text-base);\n  font-size: 15px;\n  font-weight: 700;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n  text-decoration: underline;\n  text-decoration-color: var(--color-border);\n  text-underline-offset: 3px;\n}\n.cm__author[_ngcontent-%COMP%]:hover {\n  text-decoration-color: var(--color-text-muted);\n}\n.cm__author--plain[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.cm__time[_ngcontent-%COMP%] {\n  margin-left: auto;\n  flex: none;\n  font-size: 12px;\n  color: var(--color-text-muted);\n  white-space: nowrap;\n}\n.cm__time--seen[_ngcontent-%COMP%] {\n  font-style: italic;\n}\n.cm__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.tag[_ngcontent-%COMP%] {\n  --pill-py: 2px;\n  --pill-px: 9px;\n  --pill-fs: 11.5px;\n}\n.tag--attention[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-primary);\n  background: var(--color-primary-shadow);\n  color: var(--color-charcoal);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--progress[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-info-border);\n  background: var(--color-info-bg);\n  color: var(--color-info);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--wait[_ngcontent-%COMP%], \n.tag--muted[_ngcontent-%COMP%], \n.tag--thread[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg-light);\n  color: var(--color-text-muted);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--warning[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-warning-border);\n  background: var(--color-warning-bg);\n  color: var(--color-warning);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--danger[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-danger-border);\n  background: var(--color-danger-bg);\n  color: var(--color-danger-dark);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--success[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-success-border);\n  background: var(--color-success-bg);\n  color: var(--color-success);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--info[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-info-border);\n  background: var(--color-info-bg);\n  color: var(--color-info);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.tag--pulse[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  animation: _ngcontent-%COMP%_tag-pulse 1.3s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_tag-pulse {\n  50% {\n    opacity: 0.25;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .tag--pulse[_ngcontent-%COMP%]::before {\n    animation: none;\n  }\n}\n.cm__text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15.5px;\n  line-height: 1.45;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.cm__text--empty[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-style: italic;\n  color: var(--color-text-muted);\n}\n.cm__thread[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: var(--color-text-secondary);\n}\n.cm__thread[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  min-height: 32px;\n  display: flex;\n  align-items: center;\n  cursor: pointer;\n  font-weight: 600;\n  color: var(--color-info);\n}\n.cm__thread[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  padding-left: 10px;\n  border-left: 2px solid var(--color-border);\n  overflow-wrap: anywhere;\n}\n.cm__post[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-light);\n}\n.cm__caption[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n  overflow-wrap: anywhere;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.cm__links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0 16px;\n}\n.cm__link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 32px;\n  padding: 0;\n  border: 0;\n  background: none;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-info);\n  text-decoration: none;\n  cursor: pointer;\n}\n.cm__link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.cm__why[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n  overflow-wrap: anywhere;\n}\n.cm__note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.cm__note--bad[_ngcontent-%COMP%] {\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-danger-bg);\n  color: var(--color-danger-dark);\n}\n.cm__warn[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-warning-bg);\n  color: var(--color-warning);\n  font-size: 13px;\n  line-height: 1.4;\n}\n.cm__self[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n}\n.cm__final[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-light);\n  font-size: 14px;\n  line-height: 1.4;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.cm__final[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  color: var(--color-text-muted);\n  margin: 0;\n}\n.rb[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-top: 2px;\n}\n.rb__bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.seg[_ngcontent-%COMP%] {\n  display: inline-flex;\n  padding: 3px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n}\n.seg__btn[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 16px;\n  border: 0;\n  border-radius: 999px;\n  background: none;\n  color: var(--color-text-muted);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.seg__btn--on[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);\n}\n.seg__btn[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.seg__btn[_ngcontent-%COMP%]:disabled:not(.seg__btn--on) {\n  opacity: 0.6;\n}\n.rb__restore[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 4px;\n  border: 0;\n  background: none;\n  color: var(--color-info);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.rb__restore[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.rb__box[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  min-height: 64px;\n  max-height: 260px;\n  padding: 10px 12px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-md);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.45;\n  text-align: left;\n  resize: none;\n}\n.rb__box[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.rb__box[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n@media (max-width: 560px) {\n  .rb__box[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.rb__box--locked[_ngcontent-%COMP%] {\n  background: var(--color-bg-light);\n  color: var(--color-text-secondary);\n}\n.rb__wait[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-height: 64px;\n  padding: 12px;\n  border: 1.5px dashed var(--color-border);\n  border-radius: var(--radius-md);\n}\n.rb__waittext[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.cm__actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.cm__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  text-align: center;\n  line-height: 1.25;\n}\n.cm__publish[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.cm__back[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n}\n.cf[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.cf__where[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14.5px;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.cf__where[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.cf__block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.cf__label[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  color: var(--color-text-muted);\n  margin: 0;\n}\n.cf__original[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.cf__reply[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 12px 14px;\n  border-radius: var(--radius-lg);\n  border: 1.5px solid var(--color-primary);\n  background: var(--color-bg-light);\n  font-size: 19px;\n  line-height: 1.4;\n  color: var(--color-text-base);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.cf__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.cf__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n}\n/*# sourceMappingURL=comments.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CommentsComponent, { className: "CommentsComponent", filePath: "src/app/pao-panel/screens/comments/comments.component.ts", lineNumber: 55 });
})();
export {
  CommentsComponent
};
//# sourceMappingURL=chunk-6BNZDC4B.js.map
