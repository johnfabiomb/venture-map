import {
  CommunityService
} from "./chunk-TBXXK66S.js";
import {
  IconComponent
} from "./chunk-5P3WYH7Y.js";
import {
  AuthService
} from "./chunk-7ZO25RHP.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import {
  RouterLink
} from "./chunk-4VTL5EBL.js";
import {
  PLATFORM_ID,
  computed,
  effect,
  inject,
  isPlatformBrowser,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresolveDocument,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-RMIAQS63.js";

// src/app/map/ui/quest-card/quest-card.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.slug;
function QuestCardComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275element(1, "app-icon", 9);
    \u0275\u0275text(2, " Together");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 12)("stroke", 2.4);
  }
}
function QuestCardComponent_Conditional_0_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 7);
    \u0275\u0275element(1, "img", 10);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const l_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, l_r1.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_13_0 = l_r1.thumb) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : l_r1.img, \u0275\u0275sanitizeUrl)("alt", l_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r1.title);
  }
}
function QuestCardComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 11);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const q_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("size", 15)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Done", q_r2.together ? " together" : "", ": +", q_r2.xp, " XP. A new quest starts on Monday. ");
  }
}
function QuestCardComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 9);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const q_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("size", 15)("stroke", 2.2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Go with a mate, tag them in your photo by Sunday: +", q_r2.xp, " XP each once it is approved and they say yes ");
  }
}
function QuestCardComponent_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 12);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const q_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("size", 15)("stroke", 2.2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Your photo from one of them by Sunday: +", q_r2.xp, " XP once it is approved ");
  }
}
function QuestCardComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 0)(1, "p", 1);
    \u0275\u0275element(2, "app-icon", 2);
    \u0275\u0275text(3, " This week in Malta ");
    \u0275\u0275template(4, QuestCardComponent_Conditional_0_Conditional_4_Template, 3, 2, "span", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 5);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 6);
    \u0275\u0275repeaterCreate(10, QuestCardComponent_Conditional_0_For_11_Template, 4, 6, "a", 7, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 8);
    \u0275\u0275template(13, QuestCardComponent_Conditional_0_Conditional_13_Template, 2, 4)(14, QuestCardComponent_Conditional_0_Conditional_14_Template, 2, 3)(15, QuestCardComponent_Conditional_0_Conditional_15_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r2 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13)("stroke", 2.4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(q_r2.together ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(q_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(q_r2.blurb);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.places());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-done", q_r2.done);
    \u0275\u0275advance();
    \u0275\u0275conditional(q_r2.done ? 13 : q_r2.together ? 14 : 15);
  }
}
var BY_SLUG = new Map(locations.map((l) => [l.slug, l]));
var QuestCardComponent = class _QuestCardComponent {
  constructor() {
    this.community = inject(CommunityService);
    this.auth = inject(AuthService);
    this.places = computed(() => (this.community.quest()?.slugs ?? []).map((s) => BY_SLUG.get(s)).filter((l) => !!l));
    if (!isPlatformBrowser(inject(PLATFORM_ID)))
      return;
    effect(() => {
      this.auth.userId();
      untracked(() => void this.community.loadQuest());
    });
  }
  // Coming back to a tab left open over Sunday night: loadQuest reloads only when the loaded week has ended.
  onVisible() {
    if (document.visibilityState === "visible")
      void this.community.loadQuest();
  }
  static {
    this.\u0275fac = function QuestCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuestCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuestCardComponent, selectors: [["app-quest-card"]], hostBindings: function QuestCardComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("visibilitychange", function QuestCardComponent_visibilitychange_HostBindingHandler() {
          return ctx.onVisible();
        }, false, \u0275\u0275resolveDocument);
      }
    }, decls: 1, vars: 1, consts: [["aria-label", "This week in Malta", 1, "qc"], [1, "qc__kicker"], ["name", "flag", 3, "size", "stroke"], [1, "qc__together"], [1, "qc__title"], [1, "qc__blurb"], [1, "qc__places"], [1, "qc__place", 3, "routerLink"], [1, "qc__reward"], ["name", "users", 3, "size", "stroke"], ["width", "76", "height", "76", "loading", "lazy", 3, "src", "alt"], ["name", "check", 3, "size", "stroke"], ["name", "camera", 3, "size", "stroke"]], template: function QuestCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, QuestCardComponent_Conditional_0_Template, 16, 8, "section", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.community.quest()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [RouterLink, IconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.qc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 16px;\n  border-radius: 20px;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 8px 24px rgba(21, 23, 28, 0.16);\n}\n.qc__kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--color-primary);\n}\n.qc__together[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: rgba(244, 169, 34, 0.16);\n  letter-spacing: 0.08em;\n}\n.qc__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.01em;\n}\n.qc__blurb[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: rgba(255, 255, 255, 0.78);\n}\n.qc__places[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin: 4px -16px 0;\n  padding: 0 16px 2px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.qc__places[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.qc__place[_ngcontent-%COMP%] {\n  flex: 0 0 76px;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  color: #fff;\n  text-decoration: none;\n}\n.qc__place[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  border-radius: 14px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.08);\n}\n.qc__place[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.qc__reward[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  align-self: flex-start;\n  margin: 4px 0 0;\n  padding: 8px 12px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12.5px;\n  font-weight: 700;\n  line-height: 1.3;\n}\n.qc__reward.is-done[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n}\n.qc__reward.is-done[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n/*# sourceMappingURL=quest-card.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuestCardComponent, { className: "QuestCardComponent", filePath: "src/app/map/ui/quest-card/quest-card.component.ts", lineNumber: 87 });
})();

export {
  QuestCardComponent
};
//# sourceMappingURL=chunk-P3L6SNJK.js.map
