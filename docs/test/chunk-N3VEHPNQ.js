import {
  PaoCommandStatusComponent
} from "./chunk-AYVYYQKN.js";
import {
  PaoScreenHeadComponent
} from "./chunk-TOC2GHI4.js";
import "./chunk-QMUCJLVB.js";
import {
  PaoIconComponent,
  PaoPanelService,
  codePointCount,
  dayTime,
  firstGrapheme,
  graphemeCount
} from "./chunk-5COYPIDI.js";
import {
  AutosizeDirective
} from "./chunk-ZCNEWMB7.js";
import "./chunk-RVN4MWYM.js";
import "./chunk-VJLTKUL7.js";
import {
  MAX_MESSAGE_LENGTH
} from "./chunk-2SL27FRV.js";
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
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  computed,
  inject,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/screens/chat/chat-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.param;
function ChatListComponent_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("new__count--over", ctx_r1.nameLeft() < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.nameLeft() < 0 ? "Sobran " + (0 - ctx_r1.nameLeft()) + " caracteres" : "Quedan " + ctx_r1.nameLeft() + " caracteres", " ");
  }
}
function ChatListComponent_Conditional_4_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("new__count--over", ctx_r1.textLeft() < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.textLeft() < 0 ? "Sobran " + (0 - ctx_r1.textLeft()) + " caracteres" : "Quedan " + ctx_r1.textLeft() + " caracteres", " ");
  }
}
function ChatListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 10);
    \u0275\u0275listener("ngSubmit", function ChatListComponent_Conditional_4_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.create());
    });
    \u0275\u0275elementStart(1, "label", 11)(2, "span");
    \u0275\u0275text(3, "Nombre del chat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 12);
    \u0275\u0275listener("ngModelChange", function ChatListComponent_Conditional_4_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.name.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ChatListComponent_Conditional_4_Conditional_5_Template, 2, 3, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "label", 11)(7, "span");
    \u0275\u0275text(8, "Primer mensaje");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "textarea", 14);
    \u0275\u0275listener("ngModelChange", function ChatListComponent_Conditional_4_Template_textarea_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.text.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ChatListComponent_Conditional_4_Conditional_10_Template, 2, 3, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.name());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.nameLeft() < 15 ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.text());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.textLeft() < 400 ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canCreate());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sending() ? "Creando\u2026" : "Crear chat", " ");
  }
}
function ChatListComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "app-pao-command-status", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.pendingName(c_r3));
    \u0275\u0275advance();
    \u0275\u0275property("command", c_r3);
  }
}
function ChatListComponent_For_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-pao-icon", 20);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 22);
  }
}
function ChatListComponent_For_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const c_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r1.initial(c_r4.name), " ");
  }
}
function ChatListComponent_For_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 26);
  }
}
function ChatListComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 18)(2, "span", 19);
    \u0275\u0275template(3, ChatListComponent_For_9_Conditional_3_Template, 1, 1, "app-pao-icon", 20)(4, ChatListComponent_For_9_Conditional_4_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 21)(6, "span", 22)(7, "strong", 23);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 25);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, ChatListComponent_For_9_Conditional_13_Template, 1, 0, "span", 26);
    \u0275\u0275element(14, "app-pao-icon", 27);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("chat--unread", c_r4.unread);
    \u0275\u0275property("routerLink", c_r4.param);
    \u0275\u0275advance();
    \u0275\u0275classProp("chat__avatar--main", c_r4.isMain);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r4.isMain ? 3 : 4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.when(c_r4.at));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.preview);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r4.unread ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function ChatListComponent_Conditional_14_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5);
  }
}
function ChatListComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 9)(1, "summary");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275repeaterCreate(4, ChatListComponent_Conditional_14_For_5_Template, 2, 1, "li", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Lo que Claude ha aprendido (", ctx_r1.learned().length, ")");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.learned());
  }
}
var MAX_CHAT_NAME = 80;
var ChatListComponent = class _ChatListComponent {
  constructor() {
    this.panel = inject(PaoPanelService);
    this.creating = signal(false);
    this.name = signal("");
    this.text = signal("");
    this.sending = signal(false);
    this.learned = computed(() => this.panel.state()?.learned ?? []);
    this.textLeft = computed(() => MAX_MESSAGE_LENGTH - codePointCount(this.text()));
    this.nameLeft = computed(() => MAX_CHAT_NAME - graphemeCount(this.name()));
    this.canCreate = computed(() => this.name().trim() !== "" && this.text().trim() !== "" && this.nameLeft() >= 0 && this.textLeft() >= 0 && !this.sending());
  }
  when(at) {
    return at === null ? "" : dayTime(at, this.panel.now());
  }
  pendingName(c) {
    const name = c.payload["name"];
    return typeof name === "string" && name.trim() !== "" ? name.trim() : "Chat nuevo";
  }
  /** The chat's initial: a whole character, so a name that starts with an emoji shows the emoji. */
  initial(name) {
    return firstGrapheme(name).toUpperCase();
  }
  toggleCreating() {
    this.creating.update((v) => !v);
  }
  create() {
    return __async(this, null, function* () {
      if (!this.canCreate())
        return;
      this.sending.set(true);
      const ok = yield this.panel.newChat(this.name().trim(), this.text().trim());
      this.sending.set(false);
      if (ok) {
        this.name.set("");
        this.text.set("");
        this.creating.set(false);
      }
    });
  }
  giveFeedback() {
    this.panel.askClaude("Feedback sobre el panel: ");
  }
  static {
    this.\u0275fac = function ChatListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChatListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChatListComponent, selectors: [["app-pao-chat-list"]], decls: 15, vars: 7, consts: [["title", "Chat con Claude", "sub", "Los mismos chats de la app del Mac.", "reload", "state"], ["type", "button", 1, "btn", "btn--primary", "head__new", 3, "click"], [3, "name", "size"], [1, "new"], [1, "pending"], [1, "chats"], [1, "extra"], ["type", "button", 1, "btn", "btn--ghost", "extra__btn", 3, "click"], ["name", "comment", 3, "size"], [1, "learned"], [1, "new", 3, "ngSubmit"], [1, "new__field"], ["name", "chatName", "type", "text", "autocomplete", "off", "placeholder", "Por ejemplo: Ideas de enero", 1, "new__input", 3, "ngModelChange", "ngModel"], ["role", "status", 1, "new__count", 3, "new__count--over"], ["appAutosize", "", "rows", "3", "name", "chatText", "placeholder", "\xBFQu\xE9 quieres decirle a Claude?", 1, "new__input", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn--primary", "new__send", 3, "disabled"], ["role", "status", 1, "new__count"], [3, "command"], [1, "chat", 3, "routerLink"], ["aria-hidden", "true", 1, "chat__avatar"], ["name", "sparkle", 3, "size"], [1, "chat__body"], [1, "chat__top"], [1, "chat__name"], [1, "chat__time"], [1, "chat__preview"], ["aria-label", "Mensajes nuevos", 1, "chat__dot"], ["name", "chevron-right", 1, "chat__go", 3, "size"], [1, "text-multiline"]], template: function ChatListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-pao-screen-head", 0)(1, "button", 1);
        \u0275\u0275listener("click", function ChatListComponent_Template_button_click_1_listener() {
          return ctx.toggleCreating();
        });
        \u0275\u0275element(2, "app-pao-icon", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(4, ChatListComponent_Conditional_4_Template, 13, 6, "form", 3);
        \u0275\u0275repeaterCreate(5, ChatListComponent_For_6_Template, 4, 2, "div", 4, _forTrack0);
        \u0275\u0275elementStart(7, "ul", 5);
        \u0275\u0275repeaterCreate(8, ChatListComponent_For_9_Template, 15, 11, "li", null, _forTrack1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "section", 6)(11, "button", 7);
        \u0275\u0275listener("click", function ChatListComponent_Template_button_click_11_listener() {
          return ctx.giveFeedback();
        });
        \u0275\u0275element(12, "app-pao-icon", 8);
        \u0275\u0275text(13, " Feedback sobre el panel ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, ChatListComponent_Conditional_14_Template, 6, 1, "details", 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-expanded", ctx.creating());
        \u0275\u0275advance();
        \u0275\u0275property("name", ctx.creating() ? "x" : "plus")("size", 18);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.creating() ? "Cerrar" : "Nuevo", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.creating() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.panel.newChatCommands());
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.panel.chatSummaries());
        \u0275\u0275advance(4);
        \u0275\u0275property("size", 18);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.learned().length ? 14 : -1);
      }
    }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, RouterLink, AutosizeDirective, PaoCommandStatusComponent, PaoIconComponent, PaoScreenHeadComponent], styles: ["\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  max-width: 760px;\n  margin: 0 auto;\n}\n.head__new[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  gap: 6px;\n}\n.new[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.new__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.new__field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--color-text-secondary);\n}\n.new__input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  min-height: 44px;\n  max-height: 260px;\n  padding: 10px 12px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-md);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.45;\n  text-align: left;\n  resize: none;\n}\n.new__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.new__input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n@media (max-width: 560px) {\n  .new__input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.new__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.new__count--over[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 600;\n}\n.new__send[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n}\n.pending[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.chats[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 0;\n  list-style: none;\n  margin: 0;\n  overflow: hidden;\n}\n.chats[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    + li[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--color-border);\n}\n.chat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  min-height: 64px;\n  color: inherit;\n  text-decoration: none;\n}\n.chat[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n}\n.chat--unread[_ngcontent-%COMP%]   .chat__name[_ngcontent-%COMP%], \n.chat--unread[_ngcontent-%COMP%]   .chat__preview[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n  font-weight: 700;\n}\n.chat__avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex: none;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font-size: 18px;\n  font-weight: 700;\n}\n.chat__avatar--main[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.chat__body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.chat__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n}\n.chat__name[_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 15px;\n  color: var(--color-text-base);\n}\n.chat__time[_ngcontent-%COMP%] {\n  flex: none;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.chat__preview[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  font-size: 13.5px;\n  line-height: 1.35;\n  color: var(--color-text-muted);\n  overflow-wrap: anywhere;\n}\n.chat__dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  flex: none;\n  border-radius: 50%;\n  background: var(--color-primary);\n}\n.chat__go[_ngcontent-%COMP%] {\n  flex: none;\n  color: var(--color-text-light);\n}\n.extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.extra__btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  gap: 8px;\n}\n.learned[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 14px;\n  font-size: 14px;\n  color: var(--color-text-secondary);\n}\n.learned[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  min-height: 32px;\n  display: flex;\n  align-items: center;\n  cursor: pointer;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.learned[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  padding-left: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.learned[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n/*# sourceMappingURL=chat-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChatListComponent, { className: "ChatListComponent", filePath: "src/app/pao-panel/screens/chat/chat-list.component.ts", lineNumber: 28 });
})();
export {
  ChatListComponent
};
//# sourceMappingURL=chunk-N3VEHPNQ.js.map
