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
  localDay,
  num,
  relativeTime,
  safeUrl,
  shortDate,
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
  input,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";
import "./chunk-2SLMQRIO.js";

// src/app/pao-panel/ui/pao-sparkline.component.ts
function PaoSparklineComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 0);
    \u0275\u0275element(1, "path", 1)(2, "path", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("viewBox", "0 0 " + ctx_r1.w + " " + ctx_r1.h)("aria-label", ctx_r1.label());
    \u0275\u0275advance();
    \u0275\u0275attribute("d", s_r1.area);
    \u0275\u0275advance();
    \u0275\u0275attribute("d", s_r1.line);
  }
}
var W = 100;
var H = 32;
var PAD = 3;
var PaoSparklineComponent = class _PaoSparklineComponent {
  constructor() {
    this.values = input.required();
    this.label = input("Evoluci\xF3n");
    this.w = W;
    this.h = H;
    this.shape = computed(() => {
      const v = this.values();
      if (v.length < 2)
        return null;
      const min = Math.min(...v);
      const max = Math.max(...v);
      const span = max - min || 1;
      const x = (i) => i / (v.length - 1) * W;
      const y = (n) => max === min ? H / 2 : H - PAD - (n - min) / span * (H - PAD * 2);
      const points = v.map((n, i) => `${x(i).toFixed(2)} ${y(n).toFixed(2)}`);
      const line = `M${points.join(" L")}`;
      return { line, area: `${line} L${W} ${H} L0 ${H} Z` };
    });
  }
  static {
    this.\u0275fac = function PaoSparklineComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoSparklineComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoSparklineComponent, selectors: [["app-pao-sparkline"]], inputs: { values: [1, "values"], label: [1, "label"] }, decls: 1, vars: 1, consts: [["preserveAspectRatio", "none", "role", "img"], [1, "area"], [1, "line"]], template: function PaoSparklineComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PaoSparklineComponent_Conditional_0_Template, 3, 4, ":svg:svg", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.shape()) ? 0 : -1, tmp_0_0);
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\nsvg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 56px;\n  overflow: visible;\n}\n.line[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2;\n  vector-effect: non-scaling-stroke;\n  stroke-linejoin: round;\n  stroke-linecap: round;\n}\n.area[_ngcontent-%COMP%] {\n  fill: currentColor;\n  opacity: 0.1;\n  stroke: none;\n}\n/*# sourceMappingURL=pao-sparkline.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoSparklineComponent, { className: "PaoSparklineComponent", filePath: "src/app/pao-panel/ui/pao-sparkline.component.ts", lineNumber: 31 });
})();

// src/app/pao-panel/screens/numbers/numbers.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function NumbersComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 1);
  }
}
function NumbersComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 2);
  }
}
function NumbersComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-empty", 3);
  }
}
function NumbersComponent_Conditional_4_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("fol__change--down", !f_r1.up);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r1.change);
  }
}
function NumbersComponent_Conditional_4_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-sparkline", 13);
  }
  if (rf & 2) {
    const f_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("values", f_r1.series)("label", "Seguidores de " + f_r1.label);
  }
}
function NumbersComponent_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 7)(1, "header", 8);
    \u0275\u0275element(2, "app-pao-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 11);
    \u0275\u0275text(8, "seguidores");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, NumbersComponent_Conditional_4_For_2_Conditional_9_Template, 2, 3, "p", 12)(10, NumbersComponent_Conditional_4_For_2_Conditional_10_Template, 1, 2, "app-pao-sparkline", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", f_r1.id)("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(f_r1.count));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(f_r1.change ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(f_r1.series.length > 1 ? 10 : -1);
  }
}
function NumbersComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 4);
    \u0275\u0275repeaterCreate(1, NumbersComponent_Conditional_4_For_2_Template, 11, 6, "article", 7, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.followers());
  }
}
function NumbersComponent_Conditional_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("de ", ctx_r1.num(ctx_r1.progress().goal), " hoy");
  }
}
function NumbersComponent_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "hoy");
    \u0275\u0275elementEnd();
  }
}
function NumbersComponent_Conditional_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const inv_r3 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.num(inv_r3.total), " en total");
  }
}
function NumbersComponent_Conditional_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "div", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-valuenow", ctx_r1.progress().today)("aria-valuemax", ctx_r1.progress().goal)("aria-label", "Invitaciones de hoy");
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.progress().pct, "%");
  }
}
function NumbersComponent_Conditional_5_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xDAltima sesi\xF3n", s_r4.when ? ": " + s_r4.when : "", ".");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", s_r4.invited, ". ", s_r4.ended, ". ");
  }
}
function NumbersComponent_Conditional_5_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275element(4, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 27);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r5 = ctx.$implicit;
    \u0275\u0275property("title", b_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r5.n || "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("height", b_r5.pct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r5.day);
  }
}
function NumbersComponent_Conditional_5_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, NumbersComponent_Conditional_5_Conditional_12_For_2_Template, 7, 5, "div", 23, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", "Invitaciones de los \xFAltimos " + ctx_r1.bars().length + " d\xEDas");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.bars());
  }
}
function NumbersComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 5)(1, "h2", 15);
    \u0275\u0275text(2, "Invitaciones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 16)(4, "p", 17)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, NumbersComponent_Conditional_5_Conditional_7_Template, 2, 1, "span")(8, NumbersComponent_Conditional_5_Conditional_8_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, NumbersComponent_Conditional_5_Conditional_9_Template, 2, 1, "p", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, NumbersComponent_Conditional_5_Conditional_10_Template, 2, 5, "div", 19)(11, NumbersComponent_Conditional_5_Conditional_11_Template, 4, 3, "p", 20)(12, NumbersComponent_Conditional_5_Conditional_12_Template, 3, 1, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.num(ctx_r1.progress().today));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.progress().goal > 0 ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.total !== void 0 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.progress().goal > 0 ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.sitting()) ? 11 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.bars().length ? 12 : -1);
  }
}
function NumbersComponent_Conditional_6_For_24_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 9);
  }
  if (rf & 2) {
    const p_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("name", p_r6.platform)("size", 18);
  }
}
function NumbersComponent_Conditional_6_For_24_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.caption(p_r6));
  }
}
function NumbersComponent_Conditional_6_For_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.caption(p_r6));
  }
}
function NumbersComponent_Conditional_6_For_24_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.published(p_r6));
  }
}
function NumbersComponent_Conditional_6_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 33)(2, "div", 34);
    \u0275\u0275template(3, NumbersComponent_Conditional_6_For_24_Conditional_3_Template, 1, 2, "app-pao-icon", 9);
    \u0275\u0275elementStart(4, "div", 35);
    \u0275\u0275template(5, NumbersComponent_Conditional_6_For_24_Conditional_5_Template, 2, 2, "a", 36)(6, NumbersComponent_Conditional_6_For_24_Conditional_6_Template, 2, 1, "span")(7, NumbersComponent_Conditional_6_For_24_Conditional_7_Template, 2, 1, "em");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "td", 37);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 38);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 39);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 40);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 41);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 42);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const p_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(p_r6.platform ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_12_0 = ctx_r1.safeUrl(p_r6.link)) ? 5 : 6, tmp_12_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.published(p_r6) ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.views));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.likes));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.comments));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.shares));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.saves));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.num(p_r6.follows));
  }
}
function NumbersComponent_Conditional_6_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function NumbersComponent_Conditional_6_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showAllPosts.set(!ctx_r1.showAllPosts()));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.showAllPosts() ? "Ver menos" : "Ver las " + ctx_r1.hiddenPosts() + " restantes", " ");
  }
}
function NumbersComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 6)(1, "h2", 28);
    \u0275\u0275text(2, "Lo que mejor funcion\xF3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 29);
    \u0275\u0275text(4, "Publicaciones ordenadas por vistas.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "table", 30)(6, "thead")(7, "tr")(8, "th");
    \u0275\u0275text(9, "Publicaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 31);
    \u0275\u0275text(11, "Vistas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 31);
    \u0275\u0275text(13, "Me gusta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 31);
    \u0275\u0275text(15, "Comentarios");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 31);
    \u0275\u0275text(17, "Compartidos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 31);
    \u0275\u0275text(19, "Guardados");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 31);
    \u0275\u0275text(21, "Seguidores nuevos");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275repeaterCreate(23, NumbersComponent_Conditional_6_For_24_Template, 20, 9, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, NumbersComponent_Conditional_6_Conditional_25_Template, 2, 1, "button", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(23);
    \u0275\u0275repeater(ctx_r1.posts());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hiddenPosts() > 0 ? 25 : -1);
  }
}
var PLATFORMS = [
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" }
];
var BAR_DAYS = 14;
var POSTS_SHOWN = 10;
var NumbersComponent = class _NumbersComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.num = num;
    this.safeUrl = safeUrl;
    this.showAllPosts = signal(false);
    this.stats = computed(() => this.panel.state()?.stats);
    this.invites = computed(() => this.panel.state()?.invites);
    this.updated = computed(() => {
      const at = toMs(this.stats()?.updated_at);
      return at === null ? "" : `Actualizado ${relativeTime(at, this.panel.now())}`;
    });
    this.followers = computed(() => {
      const stats = this.stats();
      if (!stats)
        return [];
      const days = [...stats.followers_by_day ?? []].sort((a, b) => (localDay(a.day) ?? 0) - (localDay(b.day) ?? 0));
      return PLATFORMS.flatMap(({ id, label }) => {
        const series = days.map((d) => d[id]).filter((n) => typeof n === "number");
        const now = stats.followers?.[id] ?? series[series.length - 1];
        if (now === void 0)
          return [];
        const delta = series.length >= 2 ? series[series.length - 1] - series[0] : 0;
        const change = series.length < 2 ? "" : delta === 0 ? `Sin cambios en ${series.length} d\xEDas` : `${delta > 0 ? "+" : "-"}${num(Math.abs(delta))} en ${series.length} d\xEDas`;
        return [{ id, label, count: now, series, change, up: delta >= 0 }];
      });
    });
    this.progress = computed(() => {
      const i = this.invites();
      const today = i?.today ?? 0;
      const goal = i?.goal ?? 0;
      return { today, goal, pct: goal > 0 ? Math.min(100, Math.round(today / goal * 100)) : 0 };
    });
    this.sitting = computed(() => {
      const s = this.invites()?.last_sitting;
      if (!s)
        return null;
      const at = toMs(s.at);
      const invited = typeof s.invited === "number" ? `${num(s.invited)} invitaciones` : "Sin dato de invitaciones";
      const ended = typeof s.stopped === "string" && s.stopped.trim() !== "" ? `Se detuvo: ${s.stopped.trim()}` : s.stopped === true ? "Se detuvo antes de terminar" : "Termin\xF3 completa";
      return { when: at === null ? "" : dayTime(at, this.panel.now()), invited, ended };
    });
    this.bars = computed(() => {
      const days = [...this.invites()?.by_day ?? []].sort((a, b) => (localDay(a.day) ?? 0) - (localDay(b.day) ?? 0)).slice(-BAR_DAYS);
      const max = Math.max(1, ...days.map((d) => d.n));
      return days.map((d) => {
        const ms = localDay(d.day);
        return {
          key: d.day,
          n: d.n,
          pct: d.n > 0 ? Math.max(4, Math.round(d.n / max * 100)) : 0,
          day: ms === null ? "" : String(new Date(ms).getDate()),
          title: `${shortDate(ms)}: ${num(d.n)}`
        };
      });
    });
    this.sortedPosts = computed(() => [...this.stats()?.posts ?? []].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)));
    this.posts = computed(() => this.showAllPosts() ? this.sortedPosts() : this.sortedPosts().slice(0, POSTS_SHOWN));
    this.hiddenPosts = computed(() => Math.max(0, this.sortedPosts().length - POSTS_SHOWN));
  }
  published(p) {
    return shortDate(localDay(p.published));
  }
  caption(p) {
    return p.caption?.trim() || "Sin texto";
  }
  static {
    this.\u0275fac = function NumbersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NumbersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NumbersComponent, selectors: [["app-pao-numbers"]], decls: 7, vars: 5, consts: [["title", "N\xFAmeros", "reload", "daily", 3, "sub"], ["mode", "loading"], ["mode", "waiting"], ["icon", "chart", "title", "Todav\xEDa no hay n\xFAmeros", "text", "Cuando el Mac env\xEDe las estad\xEDsticas, aparecer\xE1n aqu\xED."], ["aria-label", "Seguidores", 1, "followers"], ["aria-labelledby", "inv-title", 1, "card", "inv"], ["aria-labelledby", "posts-title", 1, "card", "posts"], [1, "card", "fol"], [1, "fol__head"], [3, "name", "size"], [1, "fol__count"], [1, "fol__label"], [1, "fol__change", 3, "fol__change--down"], [1, "fol__chart", 3, "values", "label"], [1, "fol__change"], ["id", "inv-title", 1, "card__title"], [1, "inv__top"], [1, "inv__today"], [1, "inv__total"], ["role", "progressbar", "aria-valuemin", "0", 1, "bar"], [1, "inv__sitting"], ["role", "img", 1, "days"], [1, "bar__fill"], [1, "days__col", 3, "title"], [1, "days__n"], [1, "days__bar"], [1, "days__fill"], [1, "days__day"], ["id", "posts-title", 1, "card__title"], [1, "posts__sub"], [1, "table"], [1, "num"], ["type", "button", 1, "btn", "btn--ghost", "posts__more"], ["data-label", "Publicaci\xF3n", 1, "cell--post"], [1, "post"], [1, "post__text"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["data-label", "Vistas", 1, "num"], ["data-label", "Me gusta", 1, "num"], ["data-label", "Comentarios", 1, "num"], ["data-label", "Compartidos", 1, "num"], ["data-label", "Guardados", 1, "num"], ["data-label", "Seguidores nuevos", 1, "num"], ["type", "button", 1, "btn", "btn--ghost", "posts__more", 3, "click"]], template: function NumbersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-pao-screen-head", 0);
        \u0275\u0275template(1, NumbersComponent_Conditional_1_Template, 1, 0, "app-pao-empty", 1)(2, NumbersComponent_Conditional_2_Template, 1, 0, "app-pao-empty", 2)(3, NumbersComponent_Conditional_3_Template, 1, 0, "app-pao-empty", 3)(4, NumbersComponent_Conditional_4_Template, 3, 0, "section", 4)(5, NumbersComponent_Conditional_5_Template, 13, 6, "section", 5)(6, NumbersComponent_Conditional_6_Template, 26, 1, "section", 6);
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275property("sub", ctx.updated());
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.panel.loaded() ? 1 : ctx.panel.state() === null ? 2 : ctx.followers().length === 0 && !ctx.invites() && ctx.posts().length === 0 ? 3 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.followers().length ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_3_0 = ctx.invites()) ? 5 : -1, tmp_3_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.posts().length ? 6 : -1);
      }
    }, dependencies: [PaoEmptyComponent, PaoIconComponent, PaoScreenHeadComponent, PaoSparklineComponent], styles: ['\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  min-width: 0;\n}\n.card__title[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.followers[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 560px) {\n  .followers[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.fol[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.fol__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.fol__count[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 32px;\n  font-weight: 800;\n  line-height: 1.1;\n  letter-spacing: -0.02em;\n  color: var(--color-text-base);\n}\n.fol__label[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.fol__change[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-success);\n}\n.fol__change--down[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.fol__chart[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  color: var(--color-primary-deep);\n}\n.inv[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.inv[_ngcontent-%COMP%]   .card__title[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.inv__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n}\n.inv__today[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  font-size: 14px;\n  color: var(--color-text-secondary);\n}\n.inv__today[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n  color: var(--color-text-base);\n}\n.inv__total[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.bar[_ngcontent-%COMP%] {\n  height: 12px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n  overflow: hidden;\n}\n.bar__fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--color-primary);\n  transition: width 0.4s ease;\n}\n.inv__sitting[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.days[_ngcontent-%COMP%] {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: minmax(0, 1fr);\n  gap: 4px;\n  height: 120px;\n  margin-top: 4px;\n}\n.days__col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  min-width: 0;\n}\n.days__n[_ngcontent-%COMP%] {\n  height: 14px;\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.days__bar[_ngcontent-%COMP%] {\n  flex: 1;\n  width: 100%;\n  max-width: 28px;\n  display: flex;\n  align-items: flex-end;\n  border-radius: 4px 4px 0 0;\n  background: var(--color-bg-muted);\n}\n.days__fill[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 4px 4px 0 0;\n  background: var(--color-primary);\n}\n.days__day[_ngcontent-%COMP%] {\n  height: 14px;\n  font-size: 10.5px;\n  color: var(--color-text-muted);\n}\n.posts__sub[_ngcontent-%COMP%] {\n  margin: -4px 0 10px;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.posts__more[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  width: 100%;\n  margin-top: 10px;\n}\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13.5px;\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 8px 10px;\n  text-align: left;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--color-text-muted);\n  border-bottom: 1px solid var(--color-border);\n  white-space: nowrap;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-bottom: 1px solid var(--color-border);\n  vertical-align: top;\n}\n.table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.table[_ngcontent-%COMP%]   th.num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.table[_ngcontent-%COMP%]   .cell--post[_ngcontent-%COMP%] {\n  max-width: 340px;\n}\n@media (max-width: 760px) {\n  .table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 12px;\n    padding: 10px 14px;\n    margin: 0 0 10px;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n    margin-bottom: 0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 7px 0;\n    border: none;\n    text-align: right;\n    white-space: normal;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]    + td[_ngcontent-%COMP%] {\n    border-top: 1px solid #e2e8f0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    margin-right: auto;\n    flex: none;\n    font-size: 12px;\n    font-weight: 600;\n    color: #475569;\n    text-align: left;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%] {\n    max-width: none;\n    white-space: normal;\n    overflow: visible;\n    text-overflow: clip;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%]::before {\n    content: none;\n  }\n}\n.post[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  color: var(--color-text-secondary);\n}\n.post__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  text-align: left;\n}\n.post__text[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.post__text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.post__text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  color: var(--color-text-base);\n  overflow-wrap: anywhere;\n}\n.post__text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--color-info);\n  font-weight: 600;\n  text-decoration: none;\n}\n.post__text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n/*# sourceMappingURL=numbers.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NumbersComponent, { className: "NumbersComponent", filePath: "src/app/pao-panel/screens/numbers/numbers.component.ts", lineNumber: 42 });
})();
export {
  NumbersComponent
};
//# sourceMappingURL=chunk-QHYUYQZE.js.map
