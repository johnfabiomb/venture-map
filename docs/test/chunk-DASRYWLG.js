import {
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  RouterLink
} from "./chunk-B2FSYYRL.js";
import {
  computed,
  input,
  output,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";

// src/app/map/features/community/with-line/with-line.component.ts
var _c0 = (a0) => ({ id: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function WithLineComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-user-avatar", 1);
  }
  if (rf & 2) {
    let tmp_11_0;
    const p_r1 = ctx.$implicit;
    \u0275\u0275property("photoURL", (tmp_11_0 = p_r1.photo) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "")("displayName", p_r1.name)("level", p_r1.level)("isAdmin", p_r1.admin)("clickable", false);
  }
}
function WithLineComponent_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 3);
    \u0275\u0275listener("click", function WithLineComponent_Conditional_0_For_6_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.opened.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const p_r4 = ctx.$implicit;
    const \u0275$index_10_r5 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(3, _c0, p_r4.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.first(p_r4.name));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.joiner(\u0275$index_10_r5), " ");
  }
}
function WithLineComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.more(), " more ");
  }
}
function WithLineComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 0);
    \u0275\u0275repeaterCreate(1, WithLineComponent_Conditional_0_For_2_Template, 1, 5, "app-user-avatar", 1, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 2);
    \u0275\u0275text(4, "with ");
    \u0275\u0275repeaterCreate(5, WithLineComponent_Conditional_0_For_6_Template, 3, 5, null, null, _forTrack0);
    \u0275\u0275template(7, WithLineComponent_Conditional_0_Conditional_7_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.faces());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.named());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.more() ? 7 : -1);
  }
}
var NAMED = 2;
var WithLineComponent = class _WithLineComponent {
  constructor() {
    this.people = input.required();
    this.opened = output();
    this.faces = computed(() => this.people().slice(0, 3));
    this.named = computed(() => this.people().slice(0, this.people().length > NAMED + 1 ? NAMED : NAMED + 1));
    this.more = computed(() => this.people().length - this.named().length);
  }
  /** ", " and " and " between names, as a sentence reads. */
  joiner(i) {
    const left = this.named().length - 1 - i;
    if (this.more())
      return left > 0 ? ", " : " and";
    return left > 1 ? ", " : left === 1 ? " and " : "";
  }
  first(name) {
    return name.split(/\s+/)[0];
  }
  static {
    this.\u0275fac = function WithLineComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WithLineComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WithLineComponent, selectors: [["app-with-line"]], inputs: { people: [1, "people"] }, outputs: { opened: "opened" }, decls: 1, vars: 1, consts: [["aria-hidden", "true", 1, "wl__faces"], ["size", "xs", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "wl__text"], ["routerLink", "/malta/passport", 1, "wl__name", 3, "click", "queryParams"]], template: function WithLineComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WithLineComponent_Conditional_0_Template, 8, 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.people().length ? 0 : -1);
      }
    }, dependencies: [RouterLink, UserAvatarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n[_nghost-%COMP%]:empty {\n  display: none;\n}\n.wl__faces[_ngcontent-%COMP%] {\n  display: flex;\n  flex-shrink: 0;\n}\n.wl__faces[_ngcontent-%COMP%]   app-user-avatar[_ngcontent-%COMP%] {\n  margin-left: -6px;\n  border-radius: 50%;\n  box-shadow: 0 0 0 2px var(--wl-ring, #fff);\n}\n.wl__faces[_ngcontent-%COMP%]   app-user-avatar[_ngcontent-%COMP%]:first-child {\n  margin-left: 0;\n}\n.wl__text[_ngcontent-%COMP%] {\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.wl__name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.wl__name[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n/*# sourceMappingURL=with-line.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WithLineComponent, { className: "WithLineComponent", filePath: "src/app/map/features/community/with-line/with-line.component.ts", lineNumber: 47 });
})();

export {
  WithLineComponent
};
//# sourceMappingURL=chunk-DASRYWLG.js.map
