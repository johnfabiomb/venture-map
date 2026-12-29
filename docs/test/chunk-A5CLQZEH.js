import {
  UserAvatarComponent
} from "./chunk-ZYMUR7WZ.js";
import {
  getLevel
} from "./chunk-PVCYQZ5X.js";
import {
  IconComponent
} from "./chunk-RZKKEL7X.js";
import {
  RouterLink
} from "./chunk-LCEUBFXA.js";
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
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-DSIKVVGE.js";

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

// src/app/map/features/community/photo-viewer/photo-viewer.component.ts
var _c02 = (a0) => ["/malta/locations", a0];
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
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Conditional_3_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closed.emit());
    });
    \u0275\u0275element(1, "app-icon", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c02, p_r5.slug));
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.placeTitle(), " ");
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function PhotoViewerComponent_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const p_r5 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.liked.emit(p_r5));
    });
    \u0275\u0275element(1, "app-icon", 21);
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
function PhotoViewerComponent_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275element(1, "app-icon", 21);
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
    \u0275\u0275template(3, PhotoViewerComponent_Conditional_4_Conditional_3_Template, 3, 5, "a", 10)(4, PhotoViewerComponent_Conditional_4_Conditional_4_Template, 2, 1, "p", 11);
    \u0275\u0275elementStart(5, "div", 12);
    \u0275\u0275template(6, PhotoViewerComponent_Conditional_4_Conditional_6_Template, 3, 7, "button", 13)(7, PhotoViewerComponent_Conditional_4_Conditional_7_Template, 3, 4, "span", 14);
    \u0275\u0275elementStart(8, "span", 15);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 16);
    \u0275\u0275listener("click", function PhotoViewerComponent_Conditional_4_Template_button_click_10_listener() {
      const p_r5 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.emit(p_r5));
    });
    \u0275\u0275element(11, "app-icon", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", p_r5.url, \u0275\u0275sanitizeUrl)("alt", p_r5.caption || "Photo by " + p_r5.author.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", p_r5.author)("at", p_r5.createdAt);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.placeTitle() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.caption ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.author.id !== ctx_r1.myId() ? 6 : p_r5.likeCount ? 7 : -1);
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
    }, inputs: { photos: [1, "photos"], index: [1, "index"], placeTitle: [1, "placeTitle"], myId: [1, "myId"] }, outputs: { indexChange: "indexChange", closed: "closed", liked: "liked", menu: "menu" }, decls: 5, vars: 3, consts: [["appOnTop", "", "role", "dialog", "aria-modal", "true", "aria-label", "Explorer photo", 1, "pv", 3, "click"], ["aria-label", "Close", 1, "pv__close", 3, "click"], ["name", "close", 3, "size"], ["aria-label", "Previous photo", 1, "pv__nav", "pv__nav--prev", 3, "click"], ["name", "back", 3, "size"], ["aria-label", "Next photo", 1, "pv__nav", "pv__nav--next", 3, "click"], ["name", "forward", 3, "size"], [1, "pv__img", 3, "click", "src", "alt"], [1, "pv__bar", 3, "click"], [3, "author", "at"], [1, "pv__place", 3, "routerLink"], [1, "pv__caption"], [1, "pv__actions"], [1, "pv__like", 3, "on"], [1, "pv__like", "on"], [1, "pv__count"], ["aria-label", "More", 1, "pv__more", 3, "click"], ["name", "more", 3, "size"], [1, "pv__place", 3, "click", "routerLink"], ["name", "pin", 3, "size"], [1, "pv__like", 3, "click"], ["name", "heart", 3, "size", "filled"]], template: function PhotoViewerComponent_Template(rf, ctx) {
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
        \u0275\u0275template(3, PhotoViewerComponent_Conditional_3_Template, 4, 2)(4, PhotoViewerComponent_Conditional_4_Template, 12, 10);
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
    }, dependencies: [IconComponent, PostAuthorComponent, RouterLink, OnTopDirective], styles: ["\n\n.pv[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9500;\n  background: rgba(10, 11, 14, 0.94);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 56px 12px 12px;\n  animation: _ngcontent-%COMP%_pvIn 0.16s ease;\n}\n@keyframes _ngcontent-%COMP%_pvIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.pv__img[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: calc(100dvh - 210px);\n  object-fit: contain;\n  border-radius: 6px;\n}\n.pv__close[_ngcontent-%COMP%], \n.pv__nav[_ngcontent-%COMP%] {\n  position: absolute;\n  border: none;\n  color: #fff;\n  background: rgba(255, 255, 255, 0.12);\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pv__close[_ngcontent-%COMP%] {\n  top: 12px;\n  right: 12px;\n}\n.pv__nav[_ngcontent-%COMP%] {\n  top: 50%;\n  transform: translateY(-50%);\n}\n.pv__nav--prev[_ngcontent-%COMP%] {\n  left: 10px;\n}\n.pv__nav--next[_ngcontent-%COMP%] {\n  right: 10px;\n}\n.pv__bar[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 520px;\n  margin-top: 12px;\n  padding: 12px 14px;\n  background: #fff;\n  border-radius: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pv__place[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.pv__caption[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n  white-space: pre-line;\n}\n.pv__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.pv__like[_ngcontent-%COMP%], \n.pv__more[_ngcontent-%COMP%] {\n  border: none;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  height: 34px;\n  min-width: 34px;\n  padding: 0 12px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pv__more[_ngcontent-%COMP%] {\n  padding: 0;\n  justify-content: center;\n}\n.pv__like.on[_ngcontent-%COMP%] {\n  color: #d6336c;\n  background: #fdeef3;\n}\n.pv__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n/*# sourceMappingURL=photo-viewer.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PhotoViewerComponent, { className: "PhotoViewerComponent", filePath: "src/app/map/features/community/photo-viewer/photo-viewer.component.ts", lineNumber: 82 });
})();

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
    \u0275\u0275textInterpolate1(" Delete ", ctx_r1.noun(), "");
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
    \u0275\u0275textInterpolate1(" Report ", ctx_r1.noun(), "");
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
    \u0275\u0275textInterpolate1("Delete this ", ctx_r1.noun(), " for good?");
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PostMenuComponent, { className: "PostMenuComponent", filePath: "src/app/map/features/community/post-menu/post-menu.component.ts", lineNumber: 56 });
})();

export {
  OnTopDirective,
  PostAuthorComponent,
  PhotoViewerComponent,
  PostMenuComponent
};
//# sourceMappingURL=chunk-A5CLQZEH.js.map
