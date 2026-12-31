import {
  PostAuthorComponent
} from "./chunk-WN5ZYSLK.js";
import {
  WithLineComponent
} from "./chunk-FD2ML67Z.js";
import {
  OnTopDirective
} from "./chunk-O7PKCUTN.js";
import {
  IconComponent
} from "./chunk-5P3WYH7Y.js";
import {
  RouterLink
} from "./chunk-4VTL5EBL.js";
import {
  computed,
  input,
  output,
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
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-RMIAQS63.js";

// src/app/map/features/community/photo-viewer/photo-viewer.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
function PhotoViewerComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_3_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.step(-1, $event));
    });
    \u0275\u0275element(1, "app-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 5);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_3_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.step(1, $event));
    });
    \u0275\u0275element(3, "app-icon", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-with-line", 19);
    \u0275\u0275listener("opened", function PhotoViewerComponent_Conditional_4_Conditional_3_Template_app_with_line_opened_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closed.emit());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275property("people", p_r5.with);
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Conditional_4_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closed.emit());
    });
    \u0275\u0275element(1, "app-icon", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c0, p_r5.slug));
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.placeTitle(), " ");
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const p_r5 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.liked.emit(p_r5));
    });
    \u0275\u0275element(1, "app-icon", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", p_r5.liked);
    \u0275\u0275attribute("aria-pressed", p_r5.liked)("aria-label", p_r5.liked ? "Unlike" : "Like");
    \u0275\u0275advance();
    \u0275\u0275property("size", 17)("filled", p_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.likeCount || "", " ");
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275element(1, "app-icon", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", p_r5.likeCount + " likes");
    \u0275\u0275advance();
    \u0275\u0275property("size", 17)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.likeCount, "");
  }
}
function PhotoViewerComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 7);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Template_img_click_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 8);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(2, "app-post-author", 9);
    \u0275\u0275template(3, PhotoViewerComponent_Conditional_4_Conditional_3_Template, 1, 1, "app-with-line", 10)(4, PhotoViewerComponent_Conditional_4_Conditional_4_Template, 3, 5, "a", 11)(5, PhotoViewerComponent_Conditional_4_Conditional_5_Template, 2, 1, "p", 12);
    \u0275\u0275elementStart(6, "div", 13);
    \u0275\u0275template(7, PhotoViewerComponent_Conditional_4_Conditional_7_Template, 3, 7, "button", 14)(8, PhotoViewerComponent_Conditional_4_Conditional_8_Template, 3, 4, "span", 15);
    \u0275\u0275elementStart(9, "span", 16);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 17);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Template_button_click_11_listener() {
      const p_r5 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.emit(p_r5));
    });
    \u0275\u0275element(12, "app-icon", 18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", p_r5.url, \u0275\u0275sanitizeUrl)("alt", p_r5.caption || "Photo by " + p_r5.author.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", p_r5.author)("at", p_r5.createdAt);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.with.length ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.placeTitle() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.caption ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.author.id !== ctx_r1.myId() ? 7 : p_r5.likeCount ? 8 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r1.index() + 1, " / ", ctx_r1.photos().length, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
  }
}
var PhotoViewerComponent = class _PhotoViewerComponent {
  constructor() {
    this.photos = input.required();
    this.index = input(0);
    this.placeTitle = input(null);
    this.myId = input(null);
    this.indexChange = output();
    this.closed = output();
    this.liked = output();
    this.menu = output();
    this.photo = computed(() => this.photos()[this.index()] ?? null);
  }
  step(by, e) {
    e?.stopPropagation();
    const n = this.photos().length;
    if (n)
      this.indexChange.emit((this.index() + by + n) % n);
  }
  onKey(e) {
    if (e.key === "Escape")
      this.closed.emit();
    else if (e.key === "ArrowRight")
      this.step(1);
    else if (e.key === "ArrowLeft")
      this.step(-1);
  }
  static {
    this.\u0275fac = function PhotoViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PhotoViewerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PhotoViewerComponent, selectors: [["app-photo-viewer"]], hostBindings: function PhotoViewerComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function PhotoViewerComponent_keydown_HostBindingHandler($event) {
          return ctx.onKey($event);
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { photos: [1, "photos"], index: [1, "index"], placeTitle: [1, "placeTitle"], myId: [1, "myId"] }, outputs: { indexChange: "indexChange", closed: "closed", liked: "liked", menu: "menu" }, decls: 5, vars: 3, consts: [["appOnTop", "", "role", "dialog", "aria-modal", "true", "aria-label", "Explorer photo", 1, "pv", 3, "click"], ["aria-label", "Close", 1, "pv__close", 3, "click"], ["name", "close", 3, "size"], ["aria-label", "Previous photo", 1, "pv__nav", "pv__nav--prev", 3, "click"], ["name", "back", 3, "size"], ["aria-label", "Next photo", 1, "pv__nav", "pv__nav--next", 3, "click"], ["name", "forward", 3, "size"], [1, "pv__img", 3, "click", "src", "alt"], [1, "pv__bar", 3, "click"], [3, "author", "at"], [3, "people"], [1, "pv__place", 3, "routerLink"], [1, "pv__caption"], [1, "pv__actions"], [1, "pv__like", 3, "on"], [1, "pv__like", "on"], [1, "pv__count"], ["aria-label", "More", 1, "pv__more", 3, "click"], ["name", "more", 3, "size"], [3, "opened", "people"], [1, "pv__place", 3, "click", "routerLink"], ["name", "pin", 3, "size"], [1, "pv__like", 3, "click"], ["name", "heart", 3, "size", "filled"]], template: function PhotoViewerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function PhotoViewerComponent_Template_div_click_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementStart(1, "button", 1);
        \u0275\u0275listener("click", function PhotoViewerComponent_Template_button_click_1_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275element(2, "app-icon", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, PhotoViewerComponent_Conditional_3_Template, 4, 2)(4, PhotoViewerComponent_Conditional_4_Template, 13, 11);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275advance(2);
        \u0275\u0275property("size", 20);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.photos().length > 1 ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_2_0 = ctx.photo()) ? 4 : -1, tmp_2_0);
      }
    }, dependencies: [IconComponent, PostAuthorComponent, RouterLink, OnTopDirective, WithLineComponent], styles: ["\n\n.pv[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9500;\n  background: rgba(10, 11, 14, 0.94);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 56px 12px 12px;\n  animation: _ngcontent-%COMP%_pvIn 0.16s ease;\n}\n@keyframes _ngcontent-%COMP%_pvIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.pv__img[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: calc(100dvh - 210px);\n  object-fit: contain;\n  border-radius: 6px;\n}\n.pv__close[_ngcontent-%COMP%], \n.pv__nav[_ngcontent-%COMP%] {\n  position: absolute;\n  border: none;\n  color: #fff;\n  background: rgba(255, 255, 255, 0.12);\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pv__close[_ngcontent-%COMP%] {\n  top: 12px;\n  right: 12px;\n}\n.pv__nav[_ngcontent-%COMP%] {\n  top: 50%;\n  transform: translateY(-50%);\n}\n.pv__nav--prev[_ngcontent-%COMP%] {\n  left: 10px;\n}\n.pv__nav--next[_ngcontent-%COMP%] {\n  right: 10px;\n}\n.pv__bar[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 520px;\n  margin-top: 12px;\n  padding: 12px 14px;\n  background: #fff;\n  border-radius: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pv__place[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.pv__caption[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n  white-space: pre-line;\n}\n.pv__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.pv__like[_ngcontent-%COMP%], \n.pv__more[_ngcontent-%COMP%] {\n  border: none;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  height: 34px;\n  min-width: 34px;\n  padding: 0 12px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pv__more[_ngcontent-%COMP%] {\n  padding: 0;\n  justify-content: center;\n}\n.pv__like.on[_ngcontent-%COMP%] {\n  color: #d6336c;\n  background: #fdeef3;\n}\n.pv__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n/*# sourceMappingURL=photo-viewer.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PhotoViewerComponent, { className: "PhotoViewerComponent", filePath: "src/app/map/features/community/photo-viewer/photo-viewer.component.ts", lineNumber: 88 });
})();

export {
  PhotoViewerComponent
};
//# sourceMappingURL=chunk-AT6TA45Y.js.map
