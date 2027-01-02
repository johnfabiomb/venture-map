import {
  shareLink
} from "./chunk-ZKEIOEUI.js";
import {
  OnTopDirective
} from "./chunk-T22XEAAA.js";
import {
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  togetherLink
} from "./chunk-UPGHHYZC.js";
import {
  AuthService
} from "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import {
  AnalyticsService
} from "./chunk-FEA5G2QH.js";
import {
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  isPlatformBrowser,
  model,
  output,
  signal,
  untracked,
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
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/community/tag-mates/tag-mates.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function TagMatesComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 0);
    \u0275\u0275element(1, "app-icon", 9);
    \u0275\u0275text(2, " Who were you with?");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function TagMatesComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275element(1, "app-icon", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 13)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Together quest this week: when a mate you tag says yes, you both get +", ctx_r1.quest(), " XP more");
  }
}
function TagMatesComponent_Conditional_0_For_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 13);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 13)("stroke", 2.6);
  }
}
function TagMatesComponent_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function TagMatesComponent_Conditional_0_For_6_Template_button_click_0_listener() {
      const m_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggle(m_r4.id));
    });
    \u0275\u0275element(1, "app-user-avatar", 12);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, TagMatesComponent_Conditional_0_For_6_Conditional_4_Template, 1, 2, "app-icon", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const m_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("tm__chip--on", ctx_r1.isOn(m_r4.id));
    \u0275\u0275property("disabled", ctx_r1.full() && !ctx_r1.isOn(m_r4.id));
    \u0275\u0275attribute("aria-pressed", ctx_r1.isOn(m_r4.id));
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_14_0 = m_r4.photo) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "")("displayName", m_r4.name)("level", m_r4.level)("isAdmin", m_r4.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.first(m_r4.name));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isOn(m_r4.id) ? 4 : -1);
  }
}
function TagMatesComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("After you post you get a link to send them. They join the Malta Map", ctx_r1.stamp() ? ", get the stamp" : "", " and you both get the XP.");
  }
}
function TagMatesComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Add your friends as Malta Mates to tag them here.");
    \u0275\u0275elementEnd();
  }
}
function TagMatesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, TagMatesComponent_Conditional_0_Conditional_0_Template, 3, 1, "p", 0);
    \u0275\u0275elementStart(1, "p", 1);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, TagMatesComponent_Conditional_0_Conditional_3_Template, 3, 3, "p", 2);
    \u0275\u0275elementStart(4, "div", 3);
    \u0275\u0275repeaterCreate(5, TagMatesComponent_Conditional_0_For_6_Template, 5, 11, "button", 4, _forTrack0);
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275listener("click", function TagMatesComponent_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.invite.set(!ctx_r1.invite()));
    });
    \u0275\u0275elementStart(8, "span", 6);
    \u0275\u0275element(9, "app-icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Someone else");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, TagMatesComponent_Conditional_0_Conditional_12_Template, 2, 1, "p", 8)(13, TagMatesComponent_Conditional_0_Conditional_13_Template, 2, 0, "p", 8);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.titled() ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.sub());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.quest() ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.mates());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tm__chip--on", ctx_r1.invite());
    \u0275\u0275attribute("aria-pressed", ctx_r1.invite());
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.invite() ? "check" : "userPlus")("size", 13);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.invite() ? 12 : ctx_r1.loaded() && !ctx_r1.mates().length ? 13 : -1);
  }
}
var MAX_TAGGED = 5;
var TagMatesComponent = class _TagMatesComponent {
  // A different account (sign-in, sign-out) starts clean: the mate list is reloaded and any ticks
  // from the previous person are dropped.
  constructor() {
    this.auth = inject(AuthService);
    this.community = inject(CommunityService);
    this.selected = model([]);
    this.invite = model(false);
    this.stamp = input(false);
    this.titled = input(true);
    this.quest = input(0);
    this.list = signal(null);
    this.loaded = computed(() => this.list() !== null);
    this.mates = computed(() => [...this.list() ?? []].sort((a, b) => Number(a.admin) - Number(b.admin)));
    this.full = computed(() => this.selected().length >= MAX_TAGGED);
    this.sub = computed(() => {
      const xp = this.community.rules().find((r) => r.action === "explored_together")?.xp ?? 0;
      const pay = xp ? `you both get +${xp} XP` : "it counts for you both";
      return this.stamp() ? `Tag them: once they say yes, ${pay} and the stamp goes in their passport` : `Tag them: once they say yes, ${pay}`;
    });
    if (!isPlatformBrowser(inject(PLATFORM_ID)))
      return;
    void this.community.loadRules();
    effect(() => {
      const uid = this.auth.userId();
      untracked(() => {
        this.list.set(null);
        this.selected.set([]);
        if (uid)
          void this.community.myMates().then((r) => this.list.set(r.mates)).catch(() => this.list.set([]));
      });
    });
  }
  isOn(id) {
    return this.selected().includes(id);
  }
  toggle(id) {
    this.selected.update((s) => s.includes(id) ? s.filter((x) => x !== id) : s.length >= MAX_TAGGED ? s : [...s, id]);
  }
  first(name) {
    return name.split(/\s+/)[0];
  }
  static {
    this.\u0275fac = function TagMatesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TagMatesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TagMatesComponent, selectors: [["app-tag-mates"]], inputs: { selected: [1, "selected"], invite: [1, "invite"], stamp: [1, "stamp"], titled: [1, "titled"], quest: [1, "quest"] }, outputs: { selected: "selectedChange", invite: "inviteChange" }, decls: 1, vars: 1, consts: [[1, "tm__title"], [1, "tm__sub"], [1, "tm__quest"], [1, "tm__chips"], ["type", "button", 1, "tm__chip", 3, "tm__chip--on", "disabled"], ["type", "button", 1, "tm__chip", "tm__chip--invite", 3, "click"], [1, "tm__plus"], [3, "name", "size"], [1, "tm__note"], ["name", "users", 3, "size"], ["name", "flag", 3, "size", "stroke"], ["type", "button", 1, "tm__chip", 3, "click", "disabled"], ["size", "xs", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], ["name", "check", 3, "size", "stroke"]], template: function TagMatesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, TagMatesComponent_Conditional_0_Template, 14, 9);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 0 : -1);
      }
    }, dependencies: [IconComponent, UserAvatarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n[_nghost-%COMP%]:empty {\n  display: none;\n}\n.tm__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.tm__title[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.tm__sub[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.tm__quest[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 6px 0 0;\n  padding: 7px 10px;\n  border-radius: 10px;\n  background: #fdf6e7;\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--color-text-base);\n}\n.tm__quest[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  flex: none;\n  margin-top: 2px;\n  color: var(--color-primary-deep);\n}\n.tm__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n.tm__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 34px;\n  padding: 3px 11px 3px 4px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  transition: background var(--transition), border-color var(--transition);\n}\n.tm__chip[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--color-primary);\n}\n.tm__chip[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n.tm__chip--on[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n  color: var(--color-text-base);\n  font-weight: 600;\n}\n.tm__chip--on[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.tm__plus[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n}\n.tm__chip--on[_ngcontent-%COMP%]   .tm__plus[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.tm__note[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  font-size: 12px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n/*# sourceMappingURL=tag-mates.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TagMatesComponent, { className: "TagMatesComponent", filePath: "src/app/map/features/community/tag-mates/tag-mates.component.ts", lineNumber: 82 });
})();

// src/app/map/ui/action-sheet/action-sheet.component.ts
var _c0 = ["*"];
function ActionSheetComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle());
  }
}
var ActionSheetComponent = class _ActionSheetComponent {
  constructor() {
    this.heading = input.required();
    this.subtitle = input("");
    this.closed = output();
  }
  onEscape() {
    this.closed.emit();
  }
  static {
    this.\u0275fac = function ActionSheetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ActionSheetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActionSheetComponent, selectors: [["app-action-sheet"]], hostBindings: function ActionSheetComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function ActionSheetComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { heading: [1, "heading"], subtitle: [1, "subtitle"] }, outputs: { closed: "closed" }, ngContentSelectors: _c0, decls: 9, vars: 3, consts: [["appOnTop", "", 1, "as", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "as__sheet", 3, "click"], [1, "as__title"], [1, "as__sub"], [1, "as__items"], ["type", "button", 1, "as__cancel", 3, "click"]], template: function ActionSheetComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_div_click_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_div_click_1_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(2, "p", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, ActionSheetComponent_Conditional_4_Template, 2, 1, "p", 3);
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275projection(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 5);
        \u0275\u0275listener("click", function ActionSheetComponent_Template_button_click_7_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275text(8, "Cancel");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.heading());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.heading());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.subtitle() ? 4 : -1);
      }
    }, dependencies: [OnTopDirective], styles: ["\n\n.as[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9600;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n.as__sheet[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-sizing: border-box;\n  background: #fff;\n  border-radius: 18px 18px 0 0;\n  padding: 16px 14px calc(10px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_asUp 0.18s ease;\n}\n@keyframes _ngcontent-%COMP%_asUp {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n.as__title[_ngcontent-%COMP%] {\n  margin: 0 4px;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.as__sub[_ngcontent-%COMP%] {\n  margin: 3px 4px 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.as__items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-top: 12px;\n}\n.as__cancel[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  min-height: 46px;\n  border: none;\n  background: none;\n  border-radius: 12px;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n/*# sourceMappingURL=action-sheet.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActionSheetComponent, { className: "ActionSheetComponent", filePath: "src/app/map/ui/action-sheet/action-sheet.component.ts", lineNumber: 45 });
})();

// src/app/map/features/community/together-sheet/together-sheet.component.ts
var _forTrack02 = ($index, $item) => $item.token;
function TogetherSheetComponent_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-user-avatar", 3);
  }
  if (rf & 2) {
    let tmp_12_0;
    const m_r4 = ctx;
    \u0275\u0275property("photoURL", (tmp_12_0 = m_r4.photo) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "")("displayName", m_r4.name)("level", m_r4.level)("isAdmin", m_r4.admin)("clickable", false);
  }
}
function TogetherSheetComponent_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275element(1, "app-icon", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function TogetherSheetComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275listener("click", function TogetherSheetComponent_For_2_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.send(t_r2));
    });
    \u0275\u0275template(1, TogetherSheetComponent_For_2_Conditional_1_Template, 1, 5, "app-user-avatar", 3)(2, TogetherSheetComponent_For_2_Conditional_2_Template, 2, 1, "span", 4);
    \u0275\u0275elementStart(3, "span", 5)(4, "span", 6);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 7);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 8);
    \u0275\u0275element(9, "app-icon", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("sheet-item--lead", !t_r2.mate);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = t_r2.mate) ? 1 : 2, tmp_11_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2.mate ? "Send " + ctx_r2.first(t_r2.mate.name) + " the link" : "Send the invite to your friend");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.hint(t_r2));
    \u0275\u0275advance();
    \u0275\u0275classProp("ts__state--done", ctx_r2.sent()[t_r2.token]);
    \u0275\u0275advance();
    \u0275\u0275property("name", ctx_r2.sent()[t_r2.token] ? "check" : "share")("size", 17);
  }
}
var TogetherSheetComponent = class _TogetherSheetComponent {
  constructor() {
    this.analytics = inject(AnalyticsService);
    this.tags = input.required();
    this.title = input.required();
    this.pending = input(false);
    this.closed = output();
    this.sent = signal({});
    this.rows = computed(() => [...this.tags()].sort((a, b) => Number(!!a.mate) - Number(!!b.mate)));
    this.heading = computed(() => {
      const mates = this.tags().filter((t) => t.mate).length;
      if (!mates)
        return "Send your friend the invite";
      return mates === 1 ? `You tagged ${this.first(this.tags().find((t) => t.mate).mate.name)}` : `You tagged ${mates} mates`;
    });
    this.subtitle = computed(() => {
      const mates = this.tags().some((t) => t.mate);
      const note = mates ? "They have a note on the map. Send the link too, so they see it now." : "They join the Malta Map from it and say yes.";
      return this.pending() ? `${note} It counts once your photo is approved.` : note;
    });
  }
  hint(t) {
    const s = this.sent()[t.token];
    if (s === "copied")
      return "Link copied: paste it in a chat";
    if (s === "shared")
      return "Sent";
    return t.mate ? "They say yes, you both get XP" : "They claim the photo and you both get XP";
  }
  send(t) {
    return __async(this, null, function* () {
      const text = t.mate ? `I tagged you in my photo of ${this.title()} on the Malta Map. Say yes and we both get XP:` : `I tagged you in my photo of ${this.title()} on the Malta Map. Join and claim it, we both get XP:`;
      const r = yield shareLink({ title: "Malta Map", text, url: togetherLink(t.token) });
      if (r === "shared" || r === "copied") {
        this.sent.update((s) => __spreadProps(__spreadValues({}, s), { [t.token]: r }));
        this.analytics.event("tag_link_shared", { invite: !t.mate, how: r });
      }
    });
  }
  first(name) {
    return name.split(/\s+/)[0];
  }
  static {
    this.\u0275fac = function TogetherSheetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TogetherSheetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TogetherSheetComponent, selectors: [["app-together-sheet"]], inputs: { tags: [1, "tags"], title: [1, "title"], pending: [1, "pending"] }, outputs: { closed: "closed" }, decls: 3, vars: 2, consts: [[3, "closed", "heading", "subtitle"], ["type", "button", 1, "sheet-item", 3, "sheet-item--lead"], ["type", "button", 1, "sheet-item", 3, "click"], ["size", "md", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "sheet-item__icon"], [1, "sheet-item__text"], [1, "sheet-item__label"], [1, "sheet-item__hint"], [1, "ts__state"], [3, "name", "size"], ["name", "userPlus", 3, "size"]], template: function TogetherSheetComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-action-sheet", 0);
        \u0275\u0275listener("closed", function TogetherSheetComponent_Template_app_action_sheet_closed_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275repeaterCreate(1, TogetherSheetComponent_For_2_Template, 10, 9, "button", 1, _forTrack02);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", ctx.heading())("subtitle", ctx.subtitle());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.rows());
      }
    }, dependencies: [ActionSheetComponent, IconComponent, UserAvatarComponent], styles: ["\n\n.ts__state[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  color: var(--color-text-light);\n}\n.ts__state--done[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n/*# sourceMappingURL=together-sheet.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TogetherSheetComponent, { className: "TogetherSheetComponent", filePath: "src/app/map/features/community/together-sheet/together-sheet.component.ts", lineNumber: 50 });
})();

export {
  ActionSheetComponent,
  TagMatesComponent,
  TogetherSheetComponent
};
//# sourceMappingURL=chunk-UAVUZNHQ.js.map
