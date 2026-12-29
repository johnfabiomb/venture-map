import {
  UserAvatarComponent
} from "./chunk-BVJTUVKL.js";
import {
  getLevel
} from "./chunk-FLEXE4U7.js";
import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  RouterLink
} from "./chunk-HL7C3TMQ.js";
import {
  DOCUMENT,
  ElementRef,
  PLATFORM_ID,
  computed,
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
  ɵɵdefineDirective,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QTIQZLCA.js";

// src/app/map/core/utils/time.utils.ts
function timeAgo(iso, now = Date.now()) {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then))
    return "";
  const s = Math.max(0, Math.round((now - then) / 1e3));
  if (s < 60)
    return "just now";
  const m = Math.round(s / 60);
  if (m < 60)
    return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24)
    return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d === 1)
    return "yesterday";
  if (d < 7)
    return `${d} days ago`;
  if (d < 30)
    return `${Math.round(d / 7)} wk ago`;
  return new Date(then).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: d > 300 ? "numeric" : void 0 });
}

// src/app/map/features/community/post-author/post-author.component.ts
var _c0 = (a0) => ({ id: a0 });
function PostAuthorComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.when());
  }
}
var PostAuthorComponent = class _PostAuthorComponent {
  constructor() {
    this.author = input.required();
    this.at = input(null);
    this.level = computed(() => getLevel(this.author().level));
    this.when = computed(() => this.at() ? timeAgo(this.at()) : "");
  }
  static {
    this.\u0275fac = function PostAuthorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PostAuthorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PostAuthorComponent, selectors: [["app-post-author"]], inputs: { author: [1, "author"], at: [1, "at"] }, decls: 9, vars: 16, consts: [["size", "sm", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "pa__text"], ["routerLink", "/malta/passport", 1, "pa__name", 3, "queryParams"], [1, "pa__meta"], [1, "pa__badge"], [3, "name", "size", "stroke"], [1, "pa__time"]], template: function PostAuthorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-user-avatar", 0);
        \u0275\u0275elementStart(1, "span", 1)(2, "a", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "span", 3)(5, "span", 4);
        \u0275\u0275element(6, "app-icon", 5);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, PostAuthorComponent_Conditional_8_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275property("photoURL", (tmp_0_0 = ctx.author().photo) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "")("displayName", ctx.author().name)("level", ctx.author().level)("isAdmin", ctx.author().admin)("clickable", false);
        \u0275\u0275advance(2);
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(14, _c0, ctx.author().id));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.author().name);
        \u0275\u0275advance(2);
        \u0275\u0275classMap("pa__badge pa__badge--" + (ctx.author().admin ? "creator" : "l" + ctx.author().level));
        \u0275\u0275advance();
        \u0275\u0275property("name", ctx.author().admin ? "pin" : ctx.level().icon)("size", 10)("stroke", 2.4);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.author().admin ? "Map creator" : ctx.level().name, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.at() ? 8 : -1);
      }
    }, dependencies: [RouterLink, UserAvatarComponent, IconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  min-width: 0;\n}\n.pa__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.pa__name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pa__name[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.pa__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  color: var(--color-text-muted);\n}\n.pa__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  padding: 1px 6px 1px 5px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n}\n.pa__badge--l2[_ngcontent-%COMP%] {\n  background: #eef6ee;\n  color: #2f6b3a;\n}\n.pa__badge--l3[_ngcontent-%COMP%] {\n  background: #e9f1fb;\n  color: #24548f;\n}\n.pa__badge--l4[_ngcontent-%COMP%] {\n  background: #fdf3dc;\n  color: #8a5a00;\n}\n.pa__badge--l5[_ngcontent-%COMP%] {\n  background: #fdebe3;\n  color: #a2401b;\n}\n.pa__badge--l6[_ngcontent-%COMP%], \n.pa__badge--creator[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n}\n/*# sourceMappingURL=post-author.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PostAuthorComponent, { className: "PostAuthorComponent", filePath: "src/app/map/features/community/post-author/post-author.component.ts", lineNumber: 48 });
})();

// src/app/map/ui/on-top/on-top.directive.ts
var OnTopDirective = class _OnTopDirective {
  constructor() {
    this.el = inject(ElementRef).nativeElement;
    if (isPlatformBrowser(inject(PLATFORM_ID)))
      inject(DOCUMENT).body.appendChild(this.el);
  }
  ngOnDestroy() {
    this.el.remove();
  }
  static {
    this.\u0275fac = function OnTopDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OnTopDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _OnTopDirective, selectors: [["", "appOnTop", ""]] });
  }
};

// src/app/map/features/community/post-menu/post-menu.component.ts
function PostMenuComponent_Case_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function PostMenuComponent_Case_2_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.step.set("delete"));
    });
    \u0275\u0275element(1, "app-icon", 6);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Delete ", ctx_r1.word(), "");
  }
}
function PostMenuComponent_Case_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function PostMenuComponent_Case_2_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.step.set("report"));
    });
    \u0275\u0275element(1, "app-icon", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Report ", ctx_r1.word(), "");
  }
}
function PostMenuComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PostMenuComponent_Case_2_Conditional_0_Template, 3, 2, "button", 3)(1, PostMenuComponent_Case_2_Conditional_1_Template, 3, 2, "button", 4);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.canDelete() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canReport() ? 1 : -1);
  }
}
function PostMenuComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 5);
    \u0275\u0275listener("click", function PostMenuComponent_Case_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleted.emit());
    });
    \u0275\u0275text(3, "Delete");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Delete this ", ctx_r1.word(), " for good?");
  }
}
function PostMenuComponent_Case_4_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function PostMenuComponent_Case_4_For_3_Template_button_click_0_listener() {
      const r_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.reported.emit(r_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r6);
  }
}
function PostMenuComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1, "What's wrong with it?");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, PostMenuComponent_Case_4_For_3_Template, 2, 1, "button", 4, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.reasons);
  }
}
var PostMenuComponent = class _PostMenuComponent {
  constructor() {
    this.noun = input("photo");
    this.word = computed(() => this.noun() === "spot_photo" ? "photo" : this.noun());
    this.canDelete = input(false);
    this.canReport = input(false);
    this.deleted = output();
    this.reported = output();
    this.closed = output();
    this.step = signal("menu");
    this.reasons = ["Spam or advertising", "Not about this place", "Offensive or unsafe", "Someone else's photo"];
  }
  static {
    this.\u0275fac = function PostMenuComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PostMenuComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PostMenuComponent, selectors: [["app-post-menu"]], inputs: { noun: [1, "noun"], canDelete: [1, "canDelete"], canReport: [1, "canReport"] }, outputs: { deleted: "deleted", reported: "reported", closed: "closed" }, decls: 7, vars: 1, consts: [["appOnTop", "", 1, "pm", 3, "click"], ["role", "menu", 1, "pm__sheet", 3, "click"], [1, "pm__item", "pm__item--cancel", 3, "click"], [1, "pm__item", "pm__item--danger"], [1, "pm__item"], [1, "pm__item", "pm__item--danger", 3, "click"], ["name", "trash", 3, "size"], [1, "pm__item", 3, "click"], ["name", "flag", 3, "size"], [1, "pm__q"]], template: function PostMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function PostMenuComponent_Template_div_click_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275listener("click", function PostMenuComponent_Template_div_click_1_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275template(2, PostMenuComponent_Case_2_Template, 2, 2)(3, PostMenuComponent_Case_3_Template, 4, 1)(4, PostMenuComponent_Case_4_Template, 4, 0);
        \u0275\u0275elementStart(5, "button", 2);
        \u0275\u0275listener("click", function PostMenuComponent_Template_button_click_5_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275text(6, "Cancel");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_0_0 = ctx.step()) === "menu" ? 2 : tmp_0_0 === "delete" ? 3 : tmp_0_0 === "report" ? 4 : -1);
      }
    }, dependencies: [IconComponent, OnTopDirective], styles: ["\n\n.pm[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9600;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n.pm__sheet[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n  background: #fff;\n  border-radius: 16px 16px 0 0;\n  padding: 10px 12px calc(12px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  animation: _ngcontent-%COMP%_pmUp 0.18s ease;\n}\n@keyframes _ngcontent-%COMP%_pmUp {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n.pm__q[_ngcontent-%COMP%] {\n  margin: 6px 6px 4px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.pm__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 46px;\n  padding: 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--color-bg-light);\n  color: var(--color-text-base);\n  font-size: 14px;\n  font-weight: 500;\n  cursor: pointer;\n  text-align: left;\n}\n.pm__item--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.pm__item--cancel[_ngcontent-%COMP%] {\n  justify-content: center;\n  background: none;\n  color: var(--color-text-muted);\n  margin-top: 2px;\n}\n/*# sourceMappingURL=post-menu.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PostMenuComponent, { className: "PostMenuComponent", filePath: "src/app/map/features/community/post-menu/post-menu.component.ts", lineNumber: 57 });
})();

export {
  OnTopDirective,
  PostAuthorComponent,
  PostMenuComponent
};
//# sourceMappingURL=chunk-IPMYNSAL.js.map
