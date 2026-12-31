import {
  UserAvatarComponent
} from "./chunk-K3MXWSFN.js";
import {
  UserDataService
} from "./chunk-DBLYDXR3.js";
import {
  NotificationService
} from "./chunk-OXXQQYXC.js";
import {
  IconComponent
} from "./chunk-5P3WYH7Y.js";
import {
  AuthService
} from "./chunk-7ZO25RHP.js";
import {
  TOP_PLACES_PATH
} from "./chunk-7GAP36IM.js";
import {
  takeUntilDestroyed
} from "./chunk-VBEFZ6GR.js";
import {
  NavigationEnd,
  Router,
  RouterLink
} from "./chunk-4VTL5EBL.js";
import {
  DestroyRef,
  filter,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-RMIAQS63.js";

// src/app/map/layout/tab-bar/tab-bar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function TabBarComponent_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-user-avatar", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("photoURL", ctx_r0.auth.userPhotoURL())("displayName", ctx_r0.auth.userDisplayName())("level", ctx_r0.userData.levelInfo().id)("isAdmin", ctx_r0.userData.isAdmin())("clickable", false);
  }
}
function TabBarComponent_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 5);
  }
  if (rf & 2) {
    const tab_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("name", tab_r2.icon)("size", 22)("stroke", ctx_r0.active() === tab_r2.id ? 2.3 : 1.8);
  }
}
function TabBarComponent_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.notifications.unreadCount() > 9 ? "9+" : ctx_r0.notifications.unreadCount());
  }
}
function TabBarComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 2)(1, "span", 3);
    \u0275\u0275template(2, TabBarComponent_For_2_Conditional_2_Template, 1, 5, "app-user-avatar", 4)(3, TabBarComponent_For_2_Conditional_3_Template, 1, 3, "app-icon", 5)(4, TabBarComponent_For_2_Conditional_4_Template, 2, 1, "span", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 7);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", ctx_r0.active() === tab_r2.id);
    \u0275\u0275property("routerLink", tab_r2.link);
    \u0275\u0275attribute("aria-current", ctx_r0.active() === tab_r2.id ? "page" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(tab_r2.id === "me" && ctx_r0.auth.isLoggedIn() ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(tab_r2.id === "me" && ctx_r0.auth.isLoggedIn() && ctx_r0.notifications.unreadCount() > 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r2.label);
  }
}
var TABS = [
  { id: "map", label: "Map", icon: "map", link: "/malta" },
  { id: "places", label: "Places", icon: "list", link: "/malta/list" },
  { id: "top", label: "Top 30", icon: "award", link: TOP_PLACES_PATH },
  { id: "explorers", label: "Explorers", icon: "users", link: "/malta/explorers" },
  { id: "me", label: "Me", icon: "user", link: "/malta/me" }
];
function tabFor(url) {
  const path = url.split(/[?#]/)[0];
  if (path.startsWith("/malta/list"))
    return "places";
  if (path.startsWith("/malta/30-places"))
    return "top";
  if (/^\/malta\/(explorers|leaderboard|passport|together)(\/|$)/.test(path))
    return "explorers";
  if (/^\/malta\/(me|saved|notifications|admin|wrapped)(\/|$)/.test(path))
    return "me";
  return "map";
}
var TabBarComponent = class _TabBarComponent {
  constructor() {
    this.fixed = input(false);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.notifications = inject(NotificationService);
    this.router = inject(Router);
    this.tabs = TABS;
    this.active = signal(tabFor(this.router.url));
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(inject(DestroyRef))).subscribe((e) => this.active.set(tabFor(e.urlAfterRedirects)));
  }
  static {
    this.\u0275fac = function TabBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TabBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TabBarComponent, selectors: [["app-tab-bar"]], hostVars: 2, hostBindings: function TabBarComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("is-fixed", ctx.fixed());
      }
    }, inputs: { fixed: [1, "fixed"] }, decls: 3, vars: 0, consts: [["aria-label", "Malta Map", 1, "tabs"], [1, "tab", 3, "routerLink", "on"], [1, "tab", 3, "routerLink"], [1, "tab__icon"], ["size", "xs", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [3, "name", "size", "stroke"], [1, "tab__badge"], [1, "tab__label"]], template: function TabBarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0);
        \u0275\u0275repeaterCreate(1, TabBarComponent_For_2_Template, 7, 7, "a", 1, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.tabs);
      }
    }, dependencies: [RouterLink, IconComponent, UserAvatarComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n  z-index: 400;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.94);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border-top: 1px solid rgba(0, 0, 0, 0.08);\n  padding-bottom: env(safe-area-inset-bottom);\n}\n.is-fixed[_nghost-%COMP%] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  max-width: 560px;\n  height: 60px;\n  margin: 0 auto;\n}\n.tab[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  color: var(--color-text-muted);\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n  transition: color var(--transition);\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-base);\n}\n.tab.on[_ngcontent-%COMP%] {\n  color: var(--color-charcoal);\n}\n.tab__icon[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  height: 26px;\n}\n.tab.on[_ngcontent-%COMP%]   .tab__icon[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -9px;\n  left: 50%;\n  width: 22px;\n  height: 3px;\n  margin-left: -11px;\n  border-radius: 0 0 3px 3px;\n  background: var(--color-primary);\n}\n.tab__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n}\n.tab.on[_ngcontent-%COMP%]   .tab__label[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.tab__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -4px;\n  right: -9px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #e5484d;\n  color: #fff;\n  border: 2px solid #fff;\n  font-size: 9.5px;\n  font-weight: 700;\n  line-height: 12px;\n  text-align: center;\n  box-sizing: border-box;\n}\n/*# sourceMappingURL=tab-bar.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TabBarComponent, { className: "TabBarComponent", filePath: "src/app/map/layout/tab-bar/tab-bar.component.ts", lineNumber: 103 });
})();

export {
  TabBarComponent
};
//# sourceMappingURL=chunk-RNPR2BDY.js.map
