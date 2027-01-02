import {
  PaoReloadButtonComponent
} from "./chunk-QMUCJLVB.js";
import {
  PaoIconComponent,
  PaoPanelService,
  clock,
  codePointCount,
  dayTime,
  safeUrl
} from "./chunk-5COYPIDI.js";
import {
  AutosizeDirective
} from "./chunk-ZCNEWMB7.js";
import "./chunk-RVN4MWYM.js";
import "./chunk-VJLTKUL7.js";
import {
  MAIN_CHAT_PARAM,
  MAX_MESSAGE_LENGTH,
  PAO_PANEL_PATH
} from "./chunk-2SL27FRV.js";
import {
  toSignal
} from "./chunk-YIJX2KKE.js";
import "./chunk-NVNXUO5H.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-RRMHTLCD.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  computed,
  effect,
  inject,
  input,
  map,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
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
  ɵɵviewQuerySignal
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/pao-markdown.ts
var INLINE = /(`[^`\n]+`)|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|__([^_\n]+)__|\*([^*\s][^*\n]*?)\*|(https?:\/\/[^\s<>]+)/g;
var TRAILING_PUNCTUATION = /[.,;:!?)\]]+$/;
function parseInline(text) {
  const out = [];
  let last = 0;
  const pushText = (value) => {
    if (value)
      out.push({ kind: "text", text: value });
  };
  for (const m of text.matchAll(INLINE)) {
    const start = m.index ?? 0;
    pushText(text.slice(last, start));
    last = start + m[0].length;
    if (m[1]) {
      out.push({ kind: "code", text: m[1].slice(1, -1) });
    } else if (m[2] !== void 0) {
      const href = safeUrl(m[3]);
      if (href)
        out.push({ kind: "link", text: m[2], href });
      else
        pushText(m[0]);
    } else if (m[4] !== void 0) {
      out.push({ kind: "bold", text: m[4] });
    } else if (m[5] !== void 0) {
      out.push({ kind: "bold", text: m[5] });
    } else if (m[6] !== void 0) {
      out.push({ kind: "italic", text: m[6] });
    } else if (m[7]) {
      const tail = TRAILING_PUNCTUATION.exec(m[7])?.[0] ?? "";
      const url = tail ? m[7].slice(0, -tail.length) : m[7];
      const href = safeUrl(url);
      if (href)
        out.push({ kind: "link", text: url, href });
      else
        pushText(url);
      pushText(tail);
    }
  }
  pushText(text.slice(last));
  return out;
}
var BULLET = /^\s*[-*•]\s+(.*)$/;
var NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
var HEADING = /^\s*#{1,6}\s+(.*)$/;
function parseMarkdown(source) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let paragraph = [];
  const flushParagraph = () => {
    if (paragraph.length)
      blocks.push({ kind: "p", inline: parseInline(paragraph.join("\n")) });
    paragraph = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      flushParagraph();
      const code = [];
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++)
        code.push(lines[i]);
      blocks.push({ kind: "pre", text: code.join("\n") });
      continue;
    }
    if (line.trim() === "") {
      flushParagraph();
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      flushParagraph();
      blocks.push({ kind: "h", inline: parseInline(heading[1]) });
      continue;
    }
    const bullet = BULLET.exec(line);
    const numbered = bullet ? null : NUMBERED.exec(line);
    if (bullet || numbered) {
      flushParagraph();
      const ordered = !!numbered;
      const pattern = ordered ? NUMBERED : BULLET;
      const items = [];
      for (; i < lines.length; i++) {
        const item = pattern.exec(lines[i]);
        if (!item) {
          i--;
          break;
        }
        items.push(parseInline(item[1]));
      }
      blocks.push(ordered ? { kind: "ol", items } : { kind: "ul", items });
      continue;
    }
    paragraph.push(line);
  }
  flushParagraph();
  return blocks;
}

// src/app/pao-panel/ui/pao-markdown.component.ts
function PaoInlineComponent_For_1_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1.text);
  }
}
function PaoInlineComponent_For_1_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1.text);
  }
}
function PaoInlineComponent_For_1_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1.text);
  }
}
function PaoInlineComponent_For_1_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 0);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", p_r1.href, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1.text);
  }
}
function PaoInlineComponent_For_1_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const p_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1.text);
  }
}
function PaoInlineComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PaoInlineComponent_For_1_Case_0_Template, 2, 1, "strong")(1, PaoInlineComponent_For_1_Case_1_Template, 2, 1, "em")(2, PaoInlineComponent_For_1_Case_2_Template, 2, 1, "code")(3, PaoInlineComponent_For_1_Case_3_Template, 2, 2, "a", 0)(4, PaoInlineComponent_For_1_Case_4_Template, 2, 1, "ng-container");
  }
  if (rf & 2) {
    let tmp_10_0;
    const p_r1 = ctx.$implicit;
    \u0275\u0275conditional((tmp_10_0 = p_r1.kind) === "bold" ? 0 : tmp_10_0 === "italic" ? 1 : tmp_10_0 === "code" ? 2 : tmp_10_0 === "link" ? 3 : 4);
  }
}
function PaoMarkdownComponent_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275element(1, "app-pao-inline", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("parts", b_r1.inline);
  }
}
function PaoMarkdownComponent_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275element(1, "app-pao-inline", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("parts", b_r1.inline);
  }
}
function PaoMarkdownComponent_For_2_Case_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "app-pao-inline", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("parts", item_r2);
  }
}
function PaoMarkdownComponent_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, PaoMarkdownComponent_For_2_Case_2_For_2_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(b_r1.items);
  }
}
function PaoMarkdownComponent_For_2_Case_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "app-pao-inline", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("parts", item_r3);
  }
}
function PaoMarkdownComponent_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol");
    \u0275\u0275repeaterCreate(1, PaoMarkdownComponent_For_2_Case_3_For_2_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(b_r1.items);
  }
}
function PaoMarkdownComponent_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r1.text);
  }
}
function PaoMarkdownComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PaoMarkdownComponent_For_2_Case_0_Template, 2, 1, "p")(1, PaoMarkdownComponent_For_2_Case_1_Template, 2, 1, "p", 2)(2, PaoMarkdownComponent_For_2_Case_2_Template, 3, 0, "ul")(3, PaoMarkdownComponent_For_2_Case_3_Template, 3, 0, "ol")(4, PaoMarkdownComponent_For_2_Case_4_Template, 2, 1, "pre");
  }
  if (rf & 2) {
    let tmp_10_0;
    const b_r1 = ctx.$implicit;
    \u0275\u0275conditional((tmp_10_0 = b_r1.kind) === "p" ? 0 : tmp_10_0 === "h" ? 1 : tmp_10_0 === "ul" ? 2 : tmp_10_0 === "ol" ? 3 : tmp_10_0 === "pre" ? 4 : -1);
  }
}
function PaoMarkdownComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 4);
    \u0275\u0275listener("click", function PaoMarkdownComponent_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.expanded.set(!ctx_r4.expanded()));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-expanded", ctx_r4.expanded());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.expanded() ? "Ver menos" : "Ver m\xE1s", " ");
  }
}
var PaoInlineComponent = class _PaoInlineComponent {
  constructor() {
    this.parts = input.required();
  }
  static {
    this.\u0275fac = function PaoInlineComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoInlineComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoInlineComponent, selectors: [["app-pao-inline"]], inputs: { parts: [1, "parts"] }, decls: 2, vars: 0, consts: [["target", "_blank", "rel", "noopener noreferrer", 3, "href"]], template: function PaoInlineComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275repeaterCreate(0, PaoInlineComponent_For_1_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.parts());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\ncode[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 0.92em;\n  padding: 1px 5px;\n  border-radius: 4px;\n  background: var(--color-bg-muted);\n}\na[_ngcontent-%COMP%] {\n  color: var(--color-info);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  overflow-wrap: anywhere;\n}\n/*# sourceMappingURL=pao-markdown.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoInlineComponent, { className: "PaoInlineComponent", filePath: "src/app/pao-panel/ui/pao-markdown.component.ts", lineNumber: 26 });
})();
var PaoMarkdownComponent = class _PaoMarkdownComponent {
  constructor() {
    this.text = input.required();
    this.expanded = signal(false);
    this.blocks = computed(() => parseMarkdown(this.text()));
    this.long = computed(() => this.text().length > 520 || this.text().split("\n").length > 9);
    this.folded = computed(() => this.long() && !this.expanded());
  }
  static {
    this.\u0275fac = function PaoMarkdownComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoMarkdownComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoMarkdownComponent, selectors: [["app-pao-md"]], inputs: { text: [1, "text"] }, decls: 4, vars: 3, consts: [[1, "md"], ["type", "button", 1, "more"], [1, "md__h"], [3, "parts"], ["type", "button", 1, "more", 3, "click"]], template: function PaoMarkdownComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, PaoMarkdownComponent_For_2_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, PaoMarkdownComponent_Conditional_3_Template, 2, 2, "button", 1);
      }
      if (rf & 2) {
        \u0275\u0275classProp("md--clamped", ctx.folded());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.blocks());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.long() ? 3 : -1);
      }
    }, dependencies: [PaoInlineComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.md[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.md[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.md[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\np[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  white-space: pre-line;\n}\n.md__h[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\nul[_ngcontent-%COMP%], \nol[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  padding-left: 20px;\n}\nli[_ngcontent-%COMP%] {\n  margin-bottom: 2px;\n}\npre[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  padding: 8px 10px;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-muted);\n  overflow-x: auto;\n  font-size: 12.5px;\n}\n.md--clamped[_ngcontent-%COMP%] {\n  max-height: 10.5em;\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(#000 65%, transparent);\n  mask-image: linear-gradient(#000 65%, transparent);\n}\n.more[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  padding: 6px 0;\n  min-height: 32px;\n  border: 0;\n  background: none;\n  color: var(--color-info);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n/*# sourceMappingURL=pao-markdown.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoMarkdownComponent, { className: "PaoMarkdownComponent", filePath: "src/app/pao-panel/ui/pao-markdown.component.ts", lineNumber: 68 });
})();

// src/app/pao-panel/screens/chat/chat-thread.component.ts
var _c0 = ["end"];
var _forTrack0 = ($index, $item) => $item.key;
function ChatThreadComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "Cargando\u2026");
    \u0275\u0275elementEnd();
  }
}
function ChatThreadComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "strong");
    \u0275\u0275text(2, "No encontramos este chat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Puede que se haya borrado o que todav\xEDa no haya llegado desde el Mac.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 10);
    \u0275\u0275text(6, "Ver todos los chats");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLink", ctx_r0.listLink);
  }
}
function ChatThreadComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "strong");
    \u0275\u0275text(2, "Todav\xEDa no hay mensajes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Escr\xEDbele a Claude abajo. \xC9l lo recibe en el Mac y te responde aqu\xED.");
    \u0275\u0275elementEnd()();
  }
}
function ChatThreadComponent_Conditional_11_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const it_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(it_r3.mine ? "T\xFA" : it_r3.label);
  }
}
function ChatThreadComponent_Conditional_11_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "blockquote", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const it_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(it_r3.quote);
  }
}
function ChatThreadComponent_Conditional_11_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const it_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.stamp(it_r3));
  }
}
function ChatThreadComponent_Conditional_11_For_3_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 31);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 14);
  }
}
function ChatThreadComponent_Conditional_11_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28)(1, "span", 29);
    \u0275\u0275element(2, "app-pao-icon", 30);
    \u0275\u0275template(3, ChatThreadComponent_Conditional_11_For_3_Conditional_7_Conditional_3_Template, 1, 1, "app-pao-icon", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const it_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("ticks ticks--" + it_r3.status);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticks(it_r3) === 2 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.statusLabel(it_r3), " ");
  }
}
function ChatThreadComponent_Conditional_11_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, ChatThreadComponent_Conditional_11_For_3_Conditional_1_Template, 2, 1, "span", 22);
    \u0275\u0275elementStart(2, "div", 23);
    \u0275\u0275template(3, ChatThreadComponent_Conditional_11_For_3_Conditional_3_Template, 2, 1, "blockquote", 24);
    \u0275\u0275element(4, "app-pao-md", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 26);
    \u0275\u0275template(6, ChatThreadComponent_Conditional_11_For_3_Conditional_6_Template, 2, 1, "span")(7, ChatThreadComponent_Conditional_11_For_3_Conditional_7_Template, 5, 5, "span", 27);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const it_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("row--user", it_r3.side === "user");
    \u0275\u0275advance();
    \u0275\u0275conditional(it_r3.label && it_r3.side === "user" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("bubble--claude", it_r3.side === "claude")("bubble--mine", it_r3.mine);
    \u0275\u0275advance();
    \u0275\u0275conditional(it_r3.quote ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("text", it_r3.text);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.stamp(it_r3) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(it_r3.status ? 7 : -1);
  }
}
function ChatThreadComponent_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 32);
    \u0275\u0275element(2, "i")(3, "i")(4, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 26)(6, "span");
    \u0275\u0275text(7, "Claude est\xE1 trabajando en tu mensaje\u2026");
    \u0275\u0275elementEnd()()();
  }
}
function ChatThreadComponent_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("composer__count--over", ctx_r0.left() < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.left() < 0 ? "Sobran " + (0 - ctx_r0.left()) + " caracteres" : "Quedan " + ctx_r0.left() + " caracteres", " ");
  }
}
function ChatThreadComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, ChatThreadComponent_Conditional_11_Conditional_1_Template, 5, 0, "div", 9);
    \u0275\u0275repeaterCreate(2, ChatThreadComponent_Conditional_11_For_3_Template, 8, 11, "div", 12, _forTrack0);
    \u0275\u0275template(4, ChatThreadComponent_Conditional_11_Conditional_4_Template, 8, 0, "div", 13);
    \u0275\u0275element(5, "span", 14, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "form", 15);
    \u0275\u0275listener("ngSubmit", function ChatThreadComponent_Conditional_11_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.send());
    });
    \u0275\u0275elementStart(8, "div", 16)(9, "textarea", 17);
    \u0275\u0275listener("ngModelChange", function ChatThreadComponent_Conditional_11_Template_textarea_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setDraft($event));
    })("keydown.enter", function ChatThreadComponent_Conditional_11_Template_textarea_keydown_enter_9_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onEnter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ChatThreadComponent_Conditional_11_Conditional_10_Template, 2, 3, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 19);
    \u0275\u0275element(12, "app-pao-icon", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.items().length === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.items());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.working() ? 4 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r0.draft());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.left() < 400 ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.canSend());
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
  }
}
var STATUS_LABELS = {
  sent: "Enviado",
  seen: "Claude lo vio",
  working: "Trabajando",
  answered: "Respondido",
  failed: "No se pudo procesar"
};
var NEAR_BOTTOM_PX = 320;
var ChatThreadComponent = class _ChatThreadComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.panel = inject(PaoPanelService);
    this.listLink = ["/", PAO_PANEL_PATH, "chat"];
    this.sending = signal(false);
    this.touchScreen = window.matchMedia("(pointer: coarse)").matches;
    this.param = toSignal(this.route.paramMap.pipe(map((p) => p.get("chatId") ?? MAIN_CHAT_PARAM)), { initialValue: MAIN_CHAT_PARAM });
    this.thread = computed(() => this.panel.thread(this.param()));
    this.title = computed(() => this.thread()?.summary.name ?? "Chat");
    this.items = computed(() => this.thread()?.items ?? []);
    this.draft = computed(() => this.panel.draft(this.param()));
    this.left = computed(() => MAX_MESSAGE_LENGTH - codePointCount(this.draft()));
    this.canSend = computed(() => this.draft().trim() !== "" && this.left() >= 0 && !this.sending());
    this.working = computed(() => this.items().some((i) => i.source === "panel" && i.status === "working"));
    this.lastKey = computed(() => this.items().at(-1)?.key ?? "");
    this.end = viewChild("end");
    this.firstLoad = true;
    effect(() => {
      this.lastKey();
      const param = this.param();
      untracked(() => this.panel.markChatRead(param));
    });
    effect(() => {
      this.lastKey();
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - NEAR_BOTTOM_PX;
      const mineLast = this.items().at(-1)?.mine === true;
      const follow = this.firstLoad || nearBottom || mineLast;
      const behavior = this.firstLoad ? "auto" : "smooth";
      if (this.items().length > 0)
        this.firstLoad = false;
      if (follow)
        setTimeout(() => this.scrollToEnd(behavior));
    });
  }
  scrollToEnd(behavior) {
    this.end()?.nativeElement.scrollIntoView({ behavior, block: "end" });
  }
  // ── Display ──────────────────────────────────────────────────────────────────
  statusLabel(item) {
    return item.status ? STATUS_LABELS[item.status] : "";
  }
  /** Two ticks once Claude has seen it, one while it is only sent. */
  ticks(item) {
    return item.status === "seen" || item.status === "working" || item.status === "answered" ? 2 : 1;
  }
  stamp(item) {
    if (item.at === null)
      return "";
    const now = this.panel.now();
    return new Date(item.at).toDateString() === new Date(now).toDateString() ? clock(item.at) : dayTime(item.at, now);
  }
  // ── Writing ──────────────────────────────────────────────────────────────────
  setDraft(text) {
    this.panel.setDraft(this.param(), text);
  }
  onEnter(event) {
    const e = event;
    if (e.shiftKey || e.isComposing || this.touchScreen)
      return;
    e.preventDefault();
    void this.send();
  }
  send() {
    return __async(this, null, function* () {
      const text = this.draft().trim();
      const summary = this.thread()?.summary;
      if (!text || !summary || this.sending())
        return;
      this.sending.set(true);
      const ok = yield this.panel.sendMessage(text, summary.chatId);
      this.sending.set(false);
      if (ok) {
        this.panel.setDraft(this.param(), "");
        setTimeout(() => this.scrollToEnd("smooth"));
      }
    });
  }
  static {
    this.\u0275fac = function ChatThreadComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChatThreadComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChatThreadComponent, selectors: [["app-pao-chat-thread"]], viewQuery: function ChatThreadComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.end, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 12, vars: 4, consts: [["end", ""], [1, "th__head"], ["aria-label", "Volver a los chats", 1, "th__back", 3, "routerLink"], ["name", "arrow-left", 3, "size"], [1, "th__who"], [1, "th__title"], [1, "th__sub"], ["target", "state"], ["role", "status", 1, "note"], [1, "note"], [1, "btn", "btn--ghost", 3, "routerLink"], ["aria-live", "polite", 1, "msgs"], [1, "row", 3, "row--user"], ["role", "status", 1, "row"], ["aria-hidden", "true", 1, "end"], [1, "composer", 3, "ngSubmit"], [1, "composer__field"], ["appAutosize", "", "rows", "1", "name", "message", "aria-label", "Mensaje para Claude", "placeholder", "Escr\xEDbele a Claude\u2026", 1, "composer__box", 3, "ngModelChange", "keydown.enter", "ngModel"], ["role", "status", 1, "composer__count", 3, "composer__count--over"], ["type", "submit", "aria-label", "Enviar mensaje", 1, "composer__send", 3, "disabled"], ["name", "send", 3, "size"], [1, "row"], [1, "row__who"], [1, "bubble"], [1, "bubble__quote"], [3, "text"], [1, "row__meta"], [1, "ticks", 3, "class"], [1, "ticks"], [1, "ticks__icons"], ["name", "check", 3, "size"], ["name", "check", 1, "ticks__second", 3, "size"], ["aria-hidden", "true", 1, "bubble", "bubble--claude", "bubble--typing"], ["role", "status", 1, "composer__count"]], template: function ChatThreadComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "a", 2);
        \u0275\u0275element(2, "app-pao-icon", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 4)(4, "h1", 5);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "span", 6);
        \u0275\u0275text(7, "Claude responde aqu\xED y en la app del Mac");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(8, "app-pao-reload", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, ChatThreadComponent_Conditional_9_Template, 2, 0, "div", 8)(10, ChatThreadComponent_Conditional_10_Template, 7, 1, "div", 9)(11, ChatThreadComponent_Conditional_11_Template, 13, 6);
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", ctx.listLink);
        \u0275\u0275advance();
        \u0275\u0275property("size", 22);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.title());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.panel.loaded() ? 9 : !ctx.thread() ? 10 : 11);
      }
    }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, RouterLink, AutosizeDirective, PaoIconComponent, PaoMarkdownComponent, PaoReloadButtonComponent], styles: ["\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: 100%;\n  max-width: 760px;\n  margin: 0 auto;\n}\n.th__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.th__back[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  margin-left: -10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  color: var(--color-text-base);\n}\n.th__back[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.th__who[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.th__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.th__sub[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.note[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 28px 18px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n  color: var(--color-text-muted);\n  font-size: 14px;\n}\n.note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n  font-size: 15px;\n}\n.note[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 34ch;\n}\n.note[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n}\n.msgs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  max-width: 100%;\n}\n.row--user[_ngcontent-%COMP%] {\n  align-items: flex-end;\n}\n.row__who[_ngcontent-%COMP%] {\n  padding: 0 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n.row__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 0 6px;\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.bubble[_ngcontent-%COMP%] {\n  max-width: min(88%, 620px);\n  min-width: 0;\n  padding: 10px 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 16px 16px 4px 16px;\n  background: var(--color-bg-muted);\n  color: var(--color-text-base);\n}\n.bubble--claude[_ngcontent-%COMP%] {\n  border-radius: 16px 16px 16px 4px;\n  background: var(--color-bg);\n}\n.bubble--mine[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.bubble__quote[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  padding: 4px 8px;\n  border-left: 3px solid var(--color-border);\n  border-radius: 2px;\n  background: var(--color-bg-light);\n  color: var(--color-text-muted);\n  font-size: 12.5px;\n  line-height: 1.35;\n  overflow-wrap: anywhere;\n}\n.bubble--typing[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 5px;\n  padding: 14px 16px;\n}\n.bubble--typing[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--color-text-light);\n  animation: _ngcontent-%COMP%_typing 1.2s ease-in-out infinite;\n}\n.bubble--typing[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.15s;\n}\n.bubble--typing[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.3s;\n}\n@keyframes _ngcontent-%COMP%_typing {\n  0%, 60%, 100% {\n    transform: translateY(0);\n    opacity: 0.4;\n  }\n  30% {\n    transform: translateY(-4px);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .bubble--typing[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.ticks[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--color-text-muted);\n}\n.ticks--seen[_ngcontent-%COMP%], \n.ticks--working[_ngcontent-%COMP%] {\n  color: var(--color-info);\n}\n.ticks--answered[_ngcontent-%COMP%] {\n  color: var(--color-success);\n}\n.ticks--failed[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.ticks__icons[_ngcontent-%COMP%] {\n  display: inline-flex;\n}\n.ticks__second[_ngcontent-%COMP%] {\n  margin-left: -8px;\n}\n.end[_ngcontent-%COMP%] {\n  display: block;\n  height: 1px;\n  scroll-margin-bottom: calc(var(--pp-dock, 0px) + 96px);\n}\n.composer[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: var(--pp-dock, 0px);\n  z-index: 25;\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n  margin: 0 -14px;\n  padding: 10px 14px;\n  background: var(--color-bg-light);\n  border-top: 1px solid var(--color-border);\n}\n@media (min-width: 960px) {\n  .composer[_ngcontent-%COMP%] {\n    margin: 0;\n    padding: 12px 0;\n  }\n}\n.composer__field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.composer__box[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  min-height: 44px;\n  max-height: 160px;\n  padding: 10px 16px;\n  border: 1.5px solid var(--color-border);\n  border-radius: 22px;\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.45;\n  text-align: left;\n  resize: none;\n}\n.composer__box[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.composer__box[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n@media (max-width: 560px) {\n  .composer__box[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.composer__count[_ngcontent-%COMP%] {\n  padding: 0 8px;\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.composer__count--over[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 600;\n}\n.composer__send[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  cursor: pointer;\n  transition: opacity var(--transition), filter var(--transition);\n}\n.composer__send[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.composer__send[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n/*# sourceMappingURL=chat-thread.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChatThreadComponent, { className: "ChatThreadComponent", filePath: "src/app/pao-panel/screens/chat/chat-thread.component.ts", lineNumber: 40 });
})();
export {
  ChatThreadComponent
};
//# sourceMappingURL=chunk-ML27CYLI.js.map
