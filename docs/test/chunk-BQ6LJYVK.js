import {
  BenefitsListComponent,
  ExplorerFacesComponent
} from "./chunk-OJSNSCKA.js";
import {
  AppModalComponent
} from "./chunk-KUH637LE.js";
import {
  EditProfileModalService
} from "./chunk-HIZKKXRT.js";
import {
  LevelsModalService
} from "./chunk-RD4TPNCB.js";
import "./chunk-FCO4L2CA.js";
import "./chunk-T22XEAAA.js";
import {
  ProfileModalService,
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  LEVELS,
  UserDataService,
  getNextLevel
} from "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  AuthService,
  rememberReferral
} from "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import {
  CommunityError
} from "./chunk-QD6JTEKE.js";
import {
  TOP_PLACES_PATH
} from "./chunk-7GAP36IM.js";
import "./chunk-AZUYFLWW.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import "./chunk-FEA5G2QH.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel
} from "./chunk-RRMHTLCD.js";
import {
  NavigationEnd,
  Router,
  RouterOutlet
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  CommonModule,
  DecimalPipe,
  DestroyRef,
  EventEmitter,
  NgIf,
  PLATFORM_ID,
  computed,
  effect,
  filter,
  inject,
  isPlatformBrowser,
  map,
  output,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/map/core/utils/local-store.util.ts
function readLocal(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeLocal(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}

// src/app/map/layout/pwa-prompt/pwa-prompt.component.ts
function PwaPromptComponent_div_0_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Install the Malta Map and explore the spots without internet.");
    \u0275\u0275elementEnd();
  }
}
function PwaPromptComponent_div_0_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Tap ");
    \u0275\u0275elementStart(2, "b");
    \u0275\u0275text(3, "Share");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-icon", 10);
    \u0275\u0275text(5, " then ");
    \u0275\u0275elementStart(6, "b");
    \u0275\u0275text(7, "Add to Home Screen");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " to install. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 14)("stroke", 2.4);
  }
}
function PwaPromptComponent_div_0_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function PwaPromptComponent_div_0_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.install());
    });
    \u0275\u0275text(1, "Install");
    \u0275\u0275elementEnd();
  }
}
function PwaPromptComponent_div_0_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function PwaPromptComponent_div_0_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.dismiss());
    });
    \u0275\u0275text(1, "Got it");
    \u0275\u0275elementEnd();
  }
}
function PwaPromptComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
    \u0275\u0275element(2, "app-icon", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4)(4, "strong");
    \u0275\u0275text(5, "Use offline");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, PwaPromptComponent_div_0_span_6_Template, 2, 0, "span", 5)(7, PwaPromptComponent_div_0_span_7_Template, 9, 2, "span", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 6)(9, "button", 7);
    \u0275\u0275listener("click", function PwaPromptComponent_div_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismiss());
    });
    \u0275\u0275text(10, "Later");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, PwaPromptComponent_div_0_button_11_Template, 2, 0, "button", 8)(12, PwaPromptComponent_div_0_button_12_Template, 2, 0, "button", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 9);
    \u0275\u0275listener("click", function PwaPromptComponent_div_0_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismiss());
    });
    \u0275\u0275text(14, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ios", ctx_r1.isIos);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r1.isIos);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isIos);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r1.isIos);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isIos);
  }
}
var DISMISSED_KEY = "pwa-prompt-dismissed";
var DISMISS_TTL = 30 * 24 * 60 * 60 * 1e3;
var PwaPromptComponent = class _PwaPromptComponent {
  // The card only appears once the visitor is signed in, 4 s after sign-in (the 4 s timer is not cleared on destroy).
  constructor() {
    this.visible = false;
    this.isIos = false;
    this.auth = inject(AuthService);
    this.platformId = inject(PLATFORM_ID);
    this.deferredPrompt = null;
    this.wantsToShow = signal(false);
    this.installHandler = (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.wantsToShow.set(true);
    };
    effect(() => {
      if (this.auth.isLoggedIn() && this.wantsToShow()) {
        this.wantsToShow.set(false);
        setTimeout(() => {
          this.visible = true;
        }, 4e3);
      }
    });
  }
  // Skipped when already installed (standalone display mode or iOS navigator.standalone) or dismissed within 30 days. iOS (no beforeinstallprompt) shows the manual "Add to Home Screen" hint; other browsers wait for beforeinstallprompt.
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    if (window.matchMedia("(display-mode: standalone)").matches)
      return;
    if (window.navigator.standalone)
      return;
    const ts = readLocal(DISMISSED_KEY);
    if (ts && Date.now() - parseInt(ts) < DISMISS_TTL)
      return;
    this.isIos = /iphone|ipad|ipod/i.test(navigator.userAgent.toLowerCase());
    if (this.isIos) {
      this.wantsToShow.set(true);
    } else {
      window.addEventListener("beforeinstallprompt", this.installHandler);
    }
  }
  install() {
    return __async(this, null, function* () {
      if (!this.deferredPrompt)
        return;
      this.deferredPrompt.prompt();
      yield this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      this.dismiss();
    });
  }
  dismiss() {
    this.visible = false;
    writeLocal(DISMISSED_KEY, Date.now().toString());
  }
  ngOnDestroy() {
    if (!isPlatformBrowser(this.platformId))
      return;
    window.removeEventListener("beforeinstallprompt", this.installHandler);
  }
  static {
    this.\u0275fac = function PwaPromptComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PwaPromptComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PwaPromptComponent, selectors: [["app-pwa-prompt"]], decls: 1, vars: 1, consts: [["class", "pwa-card", 3, "ios", 4, "ngIf"], [1, "pwa-card"], [1, "pwa-card__icon"], ["name", "map", 3, "size"], [1, "pwa-card__body"], [4, "ngIf"], [1, "pwa-card__actions"], [1, "btn-later", 3, "click"], ["class", "btn-install", 3, "click", 4, "ngIf"], ["aria-label", "Close", 1, "pwa-card__close", 3, "click"], ["name", "upload", 1, "ios-share", 3, "size", "stroke"], [1, "btn-install", 3, "click"]], template: function PwaPromptComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PwaPromptComponent_div_0_Template, 15, 7, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.visible);
      }
    }, dependencies: [CommonModule, NgIf, IconComponent], styles: ["\n\n.pwa-card[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 80px;\n  left: 16px;\n  right: 16px;\n  max-width: 420px;\n  margin: 0 auto;\n  right: 16px;\n  background: var(--color-bg);\n  border-radius: 16px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.08);\n  padding: 14px 25px 14px 14px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  z-index: 9999;\n  animation: _ngcontent-%COMP%_slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both;\n  border: 1px solid rgba(0, 0, 0, 0.06);\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(120%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.pwa-card__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.pwa-card__body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--color-text-secondary);\n}\n.pwa-card__body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.pwa-card__body[_ngcontent-%COMP%]   .ios-share[_ngcontent-%COMP%] {\n  display: inline-block;\n  vertical-align: -2px;\n}\n.pwa-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.pwa-card__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: 20px;\n  padding: 6px 14px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.btn-later[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n}\n.btn-install[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: #fff;\n}\n.pwa-card__close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  background: none;\n  border: none;\n  font-size: 18px;\n  line-height: 1;\n  color: var(--color-text-light);\n  cursor: pointer;\n  padding: 0;\n}\n/*# sourceMappingURL=pwa-prompt.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PwaPromptComponent, { className: "PwaPromptComponent", filePath: "src/app/map/layout/pwa-prompt/pwa-prompt.component.ts", lineNumber: 141 });
})();

// src/app/map/core/services/in-app-browser.service.ts
var InAppBrowserService = class _InAppBrowserService {
  isInAppBrowser() {
    const ua = navigator.userAgent;
    return /Instagram|FBAN|FBAV|FB_IAB|FB4A|Line\/|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp/i.test(ua) || /Android.*; wv\)/.test(ua);
  }
  isAndroid() {
    return /android/i.test(navigator.userAgent);
  }
  /** Launches the current URL in Chrome on Android via the intent:// scheme. */
  // The callers check isAndroid() first; other systems use the email-link form instead.
  openInChrome() {
    const stripped = window.location.href.replace(/^https?:\/\//, "");
    window.location.href = `intent://${stripped}#Intent;scheme=https;package=com.android.chrome;end`;
  }
  static {
    this.\u0275fac = function InAppBrowserService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InAppBrowserService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InAppBrowserService, factory: _InAppBrowserService.\u0275fac, providedIn: "root" });
  }
};

// src/app/map/ui/sign-in-form/sign-in-form.component.ts
function SignInFormComponent_ng_container_0_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.googleError);
  }
}
function SignInFormComponent_ng_container_0_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emailError);
  }
}
function SignInFormComponent_ng_container_0_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 18);
  }
}
function SignInFormComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 3);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signInWithGoogle());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 4);
    \u0275\u0275element(3, "path", 5)(4, "path", 6)(5, "path", 7)(6, "path", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, SignInFormComponent_ng_container_0_p_8_Template, 2, 1, "p", 9);
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(9, "div", 10)(10, "span");
    \u0275\u0275text(11, "or");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 11, 0);
    \u0275\u0275listener("keydown.enter", function SignInFormComponent_ng_container_0_Template_input_keydown_enter_12_listener() {
      \u0275\u0275restoreView(_r1);
      const emailDefault_r3 = \u0275\u0275reference(13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendLink(emailDefault_r3.value, "default"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SignInFormComponent_ng_container_0_p_14_Template, 2, 1, "p", 9)(15, SignInFormComponent_ng_container_0_div_15_Template, 1, 0, "div", 12);
    \u0275\u0275elementStart(16, "button", 13);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const emailDefault_r3 = \u0275\u0275reference(13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendLink(emailDefault_r3.value, "default"));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 14);
    \u0275\u0275element(18, "rect", 15)(19, "path", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.loadingGoogle ? "Signing in\u2026" : "Continue with Google", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.googleError);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.emailError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.captchaEnabled);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loadingEmail || ctx_r1.captchaEnabled && !ctx_r1.captchaToken());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.loadingEmail ? "Sending\u2026" : "Continue with email", " ");
  }
}
function SignInFormComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 19);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 21);
    \u0275\u0275text(4, "Opening Chrome for sign-in\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retryAndroidRedirect());
    });
    \u0275\u0275text(6, "Open in Chrome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
  }
}
function SignInFormComponent_ng_container_2_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emailError);
  }
}
function SignInFormComponent_ng_container_2_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 18);
  }
}
function SignInFormComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 21);
    \u0275\u0275text(2, "This app's browser blocks Google sign-in, no worries. Drop your email and I'll send you a sign-in link.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 11, 1);
    \u0275\u0275listener("keydown.enter", function SignInFormComponent_ng_container_2_Template_input_keydown_enter_3_listener() {
      \u0275\u0275restoreView(_r5);
      const emailIab_r6 = \u0275\u0275reference(4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendLink(emailIab_r6.value, "email-input"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SignInFormComponent_ng_container_2_p_5_Template, 2, 1, "p", 9)(6, SignInFormComponent_ng_container_2_div_6_Template, 1, 0, "div", 12);
    \u0275\u0275elementStart(7, "button", 3);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const emailIab_r6 = \u0275\u0275reference(4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendLink(emailIab_r6.value, "email-input"));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.emailError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.captchaEnabled);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loadingEmail || ctx_r1.captchaEnabled && !ctx_r1.captchaToken());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loadingEmail ? "Sending\u2026" : "Send sign-in link", " ");
  }
}
function SignInFormComponent_ng_container_3_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, " I've sent a sign-in link to ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". Just tap it and you're in. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.emailAddress());
  }
}
function SignInFormComponent_ng_container_3_ng_container_6_p_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.checkError);
  }
}
function SignInFormComponent_ng_container_3_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 21);
    \u0275\u0275text(2, " I've sent a link to ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". Tap it in your inbox: it opens in Safari and signs you in. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 28)(7, "div", 29)(8, "span", 30);
    \u0275\u0275text(9, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Open your inbox and tap the sign-in link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29)(13, "span", 30);
    \u0275\u0275text(14, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Head to Safari, sign in, then come back here");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 29)(18, "span", 30);
    \u0275\u0275text(19, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21, "Tap the button below to confirm");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "button", 22);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_3_ng_container_6_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.checkSignIn());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(23, "svg", 31);
    \u0275\u0275element(24, "polyline", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " I've signed in, check now ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, SignInFormComponent_ng_container_3_ng_container_6_p_26_Template, 2, 1, "p", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.emailAddress());
    \u0275\u0275advance(22);
    \u0275\u0275property("ngIf", ctx_r1.checkError);
  }
}
function SignInFormComponent_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 23);
    \u0275\u0275element(2, "app-icon", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 25);
    \u0275\u0275text(4, "Link on its way!");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SignInFormComponent_ng_container_3_p_5_Template, 5, 1, "p", 26)(6, SignInFormComponent_ng_container_3_ng_container_6_Template, 27, 2, "ng-container", 2);
    \u0275\u0275elementStart(7, "button", 27);
    \u0275\u0275listener("click", function SignInFormComponent_ng_container_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(8, "Try a different email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r1.isIabFlow());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isIabFlow());
  }
}
var TURNSTILE_SITE_KEY = "";
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var SignInFormComponent = class _SignInFormComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.iab = inject(InAppBrowserService);
    this.platformId = inject(PLATFORM_ID);
    this.stateChange = new EventEmitter();
    this.state = signal("default");
    this.emailAddress = signal("");
    this.backToState = signal("default");
    this.isIabFlow = computed(() => this.backToState() === "email-input");
    this.loadingGoogle = false;
    this.loadingEmail = false;
    this.googleError = "";
    this.emailError = "";
    this.checkError = "";
    this.captchaToken = signal("");
    this.widgetId = null;
    this.scriptPromise = null;
  }
  get captchaEnabled() {
    return !!TURNSTILE_SITE_KEY && isPlatformBrowser(this.platformId);
  }
  get busy() {
    return this.loadingGoogle || this.loadingEmail;
  }
  isEmailState(s) {
    return s === "default" || s === "email-input";
  }
  // In-app browsers cannot do Google sign-in. Android: show the notice, then 400 ms later (time
  // to paint it) hand the page to Chrome through an intent:// link. iOS has no such hand-off, so
  // it gets the email-only form.
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    if (this.iab.isInAppBrowser()) {
      if (this.iab.isAndroid()) {
        this.setState("android-redirect");
        setTimeout(() => this.iab.openInChrome(), 400);
        return;
      }
      this.setState("email-input");
      return;
    }
    this.scheduleTurnstileRender();
  }
  // The button reads "Signing in…" while the browser leaves for Google. It is released again after 10 s (the page did not
  // leave) and when the visitor comes Back from Google's page (Safari restores this page as it was, see onPageShow).
  signInWithGoogle() {
    return __async(this, null, function* () {
      if (this.busy)
        return;
      this.loadingGoogle = true;
      this.googleError = "";
      clearTimeout(this.googleTimer);
      this.googleTimer = setTimeout(() => this.loadingGoogle = false, 1e4);
      try {
        yield this.auth.signInWithGoogle();
      } catch (err) {
        this.loadingGoogle = false;
        this.googleError = this.resolveGoogleError(err?.message);
      }
    });
  }
  onPageShow(e) {
    if (e.persisted)
      this.loadingGoogle = false;
  }
  retryAndroidRedirect() {
    this.iab.openInChrome();
  }
  sendLink(email, from = "default") {
    return __async(this, null, function* () {
      if (this.busy)
        return;
      const trimmed = email.trim();
      if (!EMAIL_RE.test(trimmed)) {
        this.emailError = "Please enter a valid email address.";
        return;
      }
      if (this.captchaEnabled && !this.captchaToken()) {
        this.emailError = "Please complete the verification first.";
        return;
      }
      this.loadingEmail = true;
      this.emailError = "";
      try {
        yield this.auth.sendEmailSignInLink(trimmed, this.captchaToken() || void 0);
        this.emailAddress.set(trimmed);
        this.backToState.set(from);
        this.setState("email-sent");
      } catch (err) {
        const status = err?.status;
        this.emailError = status === 429 ? "A link was just sent. Wait a minute, then ask for a new one." : status === 400 || status === 422 ? "That email address was not accepted. Check it and try again." : !status ? "No connection. Check your connection and try again." : "Could not send the link. Please try again.";
        this.resetTurnstile();
      } finally {
        this.loadingEmail = false;
      }
    });
  }
  // Reads this browser's own session. A link opened in Safari signs in Safari, not the in-app
  // browser that asked for it (separate storage), so this can only succeed if the session
  // arrived in this same webview.
  checkSignIn() {
    if (this.auth.currentSignedInUser()) {
      this.auth.closeLoginModal();
    } else {
      this.checkError = "Not detected yet. Open the email link first, then tap here.";
    }
  }
  goBack() {
    this.checkError = "";
    this.emailError = "";
    this.googleError = "";
    this.setState(this.backToState());
  }
  setState(s) {
    const leavingEmail = this.isEmailState(this.state()) && !this.isEmailState(s);
    this.state.set(s);
    this.stateChange.emit(s);
    if (leavingEmail)
      this.teardownTurnstile();
    else if (this.isEmailState(s))
      this.scheduleTurnstileRender();
  }
  // ── Cloudflare Turnstile ──────────────────────────────────────
  // Loaded lazily and rendered explicitly into #cf-turnstile-slot. All no-ops
  // when TURNSTILE_SITE_KEY is unset, so the flow is unchanged until configured.
  loadTurnstileScript() {
    if (this.scriptPromise)
      return this.scriptPromise;
    this.scriptPromise = new Promise((resolve, reject) => {
      if (window.turnstile) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Turnstile failed to load"));
      document.head.appendChild(s);
    });
    return this.scriptPromise;
  }
  /** Render into the active slot once the email-state DOM has been laid out. */
  scheduleTurnstileRender() {
    if (!this.captchaEnabled)
      return;
    setTimeout(() => void this.renderTurnstile(), 0);
  }
  renderTurnstile() {
    return __async(this, null, function* () {
      if (!this.captchaEnabled || this.widgetId !== null)
        return;
      try {
        yield this.loadTurnstileScript();
      } catch {
        return;
      }
      const el = document.getElementById("cf-turnstile-slot");
      const turnstile = window.turnstile;
      if (!el || !turnstile || this.widgetId !== null)
        return;
      this.widgetId = turnstile.render(el, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => this.captchaToken.set(token),
        "expired-callback": () => this.captchaToken.set(""),
        "error-callback": () => this.captchaToken.set("")
      });
    });
  }
  resetTurnstile() {
    this.captchaToken.set("");
    const turnstile = window.turnstile;
    if (this.widgetId !== null && turnstile)
      turnstile.reset(this.widgetId);
  }
  teardownTurnstile() {
    const turnstile = window.turnstile;
    if (this.widgetId !== null && turnstile) {
      try {
        turnstile.remove(this.widgetId);
      } catch {
      }
    }
    this.widgetId = null;
    this.captchaToken.set("");
  }
  resolveGoogleError(message) {
    if (message?.toLowerCase().includes("network") || message?.toLowerCase().includes("fetch")) {
      return "Network error. Please check your connection.";
    }
    return "Sign-in failed. Please try again.";
  }
  static {
    this.\u0275fac = function SignInFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SignInFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignInFormComponent, selectors: [["app-sign-in-form"]], hostBindings: function SignInFormComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("pageshow", function SignInFormComponent_pageshow_HostBindingHandler($event) {
          return ctx.onPageShow($event);
        }, false, \u0275\u0275resolveWindow);
      }
    }, outputs: { stateChange: "stateChange" }, decls: 4, vars: 4, consts: [["emailDefault", ""], ["emailIab", ""], [4, "ngIf"], [1, "sf-btn", "sf-btn--primary", 3, "click", "disabled"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "xmlns", "http://www.w3.org/2000/svg", "aria-hidden", "true"], ["d", "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z", "fill", "#4285F4"], ["d", "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z", "fill", "#34A853"], ["d", "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z", "fill", "#FBBC05"], ["d", "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z", "fill", "#EA4335"], ["class", "sf-error", 4, "ngIf"], [1, "sf-divider"], ["type", "email", "placeholder", "your@email.com", "autocomplete", "email", "inputmode", "email", 1, "sf-input", 3, "keydown.enter"], ["id", "cf-turnstile-slot", "class", "sf-turnstile", 4, "ngIf"], [1, "sf-btn", "sf-btn--secondary", 3, "click", "disabled"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["x", "2", "y", "4", "width", "20", "height", "16", "rx", "2"], ["d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"], [1, "sf-error"], ["id", "cf-turnstile-slot", 1, "sf-turnstile"], [1, "sf-redirect-icon"], ["name", "external", 3, "size"], [1, "sf-note"], [1, "sf-btn", "sf-btn--primary", 3, "click"], [1, "sf-sent-icon"], ["name", "mail", 3, "size"], [1, "sf-sent-title"], ["class", "sf-note", 4, "ngIf"], [1, "sf-btn", "sf-btn--ghost", 3, "click"], [1, "sf-steps"], [1, "sf-step"], [1, "sf-step__num"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["points", "20 6 9 17 4 12"], ["class", "sf-check-error", 4, "ngIf"], [1, "sf-check-error"]], template: function SignInFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SignInFormComponent_ng_container_0_Template, 21, 7, "ng-container", 2)(1, SignInFormComponent_ng_container_1_Template, 7, 1, "ng-container", 2)(2, SignInFormComponent_ng_container_2_Template, 9, 4, "ng-container", 2)(3, SignInFormComponent_ng_container_3_Template, 9, 3, "ng-container", 2);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.state() === "default");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.state() === "android-redirect");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.state() === "email-input");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.state() === "email-sent");
      }
    }, dependencies: [CommonModule, NgIf, IconComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n.sf-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  border-radius: var(--radius-xl);\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    opacity var(--transition),\n    background var(--transition),\n    border-color var(--transition),\n    transform 0.1s;\n}\n.sf-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.98);\n}\n.sf-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.sf-btn--primary[_ngcontent-%COMP%] {\n  height: 50px;\n  border: none;\n  background: var(--color-primary);\n  color: #fff;\n  font-size: 14.5px;\n  box-shadow: 0 4px 16px var(--color-primary-shadow);\n  margin-bottom: 10px;\n}\n.sf-btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.92;\n}\n.sf-btn--secondary[_ngcontent-%COMP%] {\n  height: 46px;\n  border: 1.5px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-secondary);\n  font-size: 14px;\n  margin-bottom: 16px;\n}\n.sf-btn--secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--color-bg-muted);\n  border-color: var(--color-text-light);\n}\n.sf-btn--ghost[_ngcontent-%COMP%] {\n  height: auto;\n  border: none;\n  background: none;\n  color: var(--color-text-muted);\n  font-size: 13px;\n  font-weight: 500;\n  padding: 6px 0;\n  margin-bottom: 0;\n  box-shadow: none;\n}\n.sf-btn--ghost[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-secondary);\n  opacity: 1;\n}\n.sf-divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  margin: 2px 0 12px;\n}\n.sf-divider[_ngcontent-%COMP%]::before, \n.sf-divider[_ngcontent-%COMP%]::after {\n  content: "";\n  flex: 1;\n  height: 1px;\n  background: var(--color-border);\n}\n.sf-divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--color-text-light);\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n.sf-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 48px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  padding: 0 14px;\n  font-size: 15px;\n  color: var(--color-text-base);\n  background: var(--color-bg-light);\n  outline: none;\n  box-sizing: border-box;\n  margin-bottom: 8px;\n  transition: border-color var(--transition), box-shadow var(--transition);\n}\n.sf-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-primary);\n  background: var(--color-bg);\n  box-shadow: 0 0 0 3px rgba(244, 169, 34, 0.1);\n}\n.sf-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n.sf-turnstile[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  min-height: 65px;\n  margin-bottom: 12px;\n}\n.sf-error[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 12px;\n  color: #dc2626;\n  text-align: left;\n  width: 100%;\n}\n.sf-note[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: var(--color-text-muted);\n  line-height: 1.55;\n  margin: 0 0 18px;\n  text-align: center;\n}\n.sf-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-text-secondary);\n  font-weight: 600;\n}\n.sf-check-error[_ngcontent-%COMP%] {\n  margin: 4px 0 8px;\n  font-size: 12px;\n  color: var(--color-text-muted);\n  line-height: 1.5;\n  text-align: center;\n}\n.sf-redirect-icon[_ngcontent-%COMP%], \n.sf-sent-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  margin: 0 auto 12px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n}\n.sf-sent-title[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--color-text-base);\n  letter-spacing: -0.3px;\n}\n.sf-steps[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: 100%;\n  margin-bottom: 20px;\n}\n.sf-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-text-secondary);\n  background: var(--color-bg-muted);\n  border-radius: var(--radius-lg);\n  padding: 10px 14px;\n}\n.sf-step__num[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=sign-in-form.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignInFormComponent, { className: "SignInFormComponent", filePath: "src/app/map/ui/sign-in-form/sign-in-form.component.ts", lineNumber: 331 });
})();

// src/app/map/layout/auth-modal/auth-modal.component.ts
function AuthModalComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "app-explorer-faces", 10);
    \u0275\u0275elementStart(2, "h2", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_1_0 = ctx_r0.auth.loginReason()) !== null && tmp_1_0 !== void 0 ? tmp_1_0 : "It's way better signed in");
  }
}
function AuthModalComponent_app_benefits_list_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-benefits-list");
  }
}
function AuthModalComponent_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, " By signing in you agree to our ");
    \u0275\u0275elementStart(2, "a", 13);
    \u0275\u0275text(3, "Privacy Policy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
}
function AuthModalComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function AuthModalComponent_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.auth.closeLoginModal());
    });
    \u0275\u0275text(1, " Maybe later, continue as guest ");
    \u0275\u0275elementEnd();
  }
}
var AuthModalComponent = class _AuthModalComponent {
  // Starts in an in-app browser state before the first render (Google sign-in is blocked there): Android is sent to Chrome, iOS goes straight to the email-link form. The effect closes the modal as soon as a user is signed in.
  constructor() {
    this.auth = inject(AuthService);
    this.iab = inject(InAppBrowserService);
    this.platformId = inject(PLATFORM_ID);
    this.formState = signal("default");
    if (isPlatformBrowser(this.platformId) && this.iab.isInAppBrowser()) {
      this.formState.set(this.iab.isAndroid() ? "android-redirect" : "email-input");
    }
    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.auth.showLoginModal.set(false);
      }
    });
  }
  // Escape closes it, like the backdrop and the close button.
  onEscape() {
    this.auth.closeLoginModal();
  }
  static {
    this.\u0275fac = function AuthModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthModalComponent, selectors: [["app-auth-modal"]], hostBindings: function AuthModalComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function AuthModalComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, false, \u0275\u0275resolveDocument);
      }
    }, decls: 11, vars: 4, consts: [[1, "modal-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "auth-modal-title", 1, "modal-card", 3, "click"], ["aria-label", "Close", 1, "modal-close", 3, "click"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round"], ["x1", "18", "y1", "6", "x2", "6", "y2", "18"], ["x1", "6", "y1", "6", "x2", "18", "y2", "18"], [4, "ngIf"], [3, "stateChange"], ["class", "modal-legal", 4, "ngIf"], ["class", "modal-guest", 3, "click", 4, "ngIf"], [1, "modal-faces"], ["id", "auth-modal-title", 1, "modal-title"], [1, "modal-legal"], ["href", "/privacy", "target", "_blank"], [1, "modal-guest", 3, "click"]], template: function AuthModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function AuthModalComponent_Template_div_click_0_listener() {
          return ctx.auth.closeLoginModal();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275listener("click", function AuthModalComponent_Template_div_click_1_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(2, "button", 2);
        \u0275\u0275listener("click", function AuthModalComponent_Template_button_click_2_listener() {
          return ctx.auth.closeLoginModal();
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(3, "svg", 3);
        \u0275\u0275element(4, "line", 4)(5, "line", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, AuthModalComponent_ng_container_6_Template, 4, 1, "ng-container", 6)(7, AuthModalComponent_app_benefits_list_7_Template, 1, 0, "app-benefits-list", 6);
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(8, "app-sign-in-form", 7);
        \u0275\u0275listener("stateChange", function AuthModalComponent_Template_app_sign_in_form_stateChange_8_listener($event) {
          return ctx.formState.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, AuthModalComponent_p_9_Template, 5, 0, "p", 8)(10, AuthModalComponent_button_10_Template, 2, 0, "button", 9);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.formState() === "default" || ctx.formState() === "email-input");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.formState() === "default" || ctx.formState() === "email-input");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.formState() !== "email-sent");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.formState() === "default" || ctx.formState() === "email-input");
      }
    }, dependencies: [CommonModule, NgIf, SignInFormComponent, BenefitsListComponent, ExplorerFacesComponent], styles: ["\n\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  z-index: 9999;\n  padding: 20px;\n  overflow-y: auto;\n  animation: _ngcontent-%COMP%_amFadeIn 0.25s ease;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border-radius: 22px;\n  padding: 36px 24px 26px;\n  width: 100%;\n  max-width: 340px;\n  margin: auto;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 4px 16px rgba(0, 0, 0, 0.1);\n  animation: _ngcontent-%COMP%_amSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.modal-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 6px;\n  color: var(--color-text-muted);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background var(--transition);\n}\n.modal-close[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.modal-faces[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n.modal-title[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  font-size: 21px;\n  font-weight: 800;\n  color: var(--color-text-base);\n  letter-spacing: -0.4px;\n  line-height: 1.2;\n}\n.modal-legal[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-text-light);\n  margin: 0 0 4px;\n}\n.modal-legal[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  text-decoration: underline;\n}\n.modal-guest[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 6px 0 2px;\n  font-size: 12px;\n  color: var(--color-text-light);\n  cursor: pointer;\n  transition: color var(--transition);\n}\n.modal-guest[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-muted);\n}\n@keyframes _ngcontent-%COMP%_amFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_amSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n/*# sourceMappingURL=auth-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthModalComponent, { className: "AuthModalComponent", filePath: "src/app/map/layout/auth-modal/auth-modal.component.ts", lineNumber: 138 });
})();

// src/app/map/layout/welcome-popup/welcome-popup.component.ts
function WelcomePopupComponent_div_0_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 6);
    \u0275\u0275element(2, "img", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 8);
    \u0275\u0275text(4, "Hey, I'm John");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 9);
    \u0275\u0275text(6, "Enjoying the Malta Map?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 10);
    \u0275\u0275text(8, "Sign in to post your photos, rate the places you've been and climb the rankings. It's free.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "app-benefits-list");
    \u0275\u0275elementContainerEnd();
  }
}
function WelcomePopupComponent_div_0_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function WelcomePopupComponent_div_0_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.dismiss());
    });
    \u0275\u0275text(1, " Maybe later ");
    \u0275\u0275elementEnd();
  }
}
function WelcomePopupComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function WelcomePopupComponent_div_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismiss());
    });
    \u0275\u0275elementStart(1, "div", 2);
    \u0275\u0275listener("click", function WelcomePopupComponent_div_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(2, WelcomePopupComponent_div_0_ng_container_2_Template, 10, 0, "ng-container", 3);
    \u0275\u0275elementStart(3, "app-sign-in-form", 4);
    \u0275\u0275listener("stateChange", function WelcomePopupComponent_div_0_Template_app_sign_in_form_stateChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.formState.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, WelcomePopupComponent_div_0_button_4_Template, 2, 0, "button", 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.formState() === "default" || ctx_r1.formState() === "email-input");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.formState() === "default" || ctx_r1.formState() === "email-input");
  }
}
var WelcomePopupComponent = class _WelcomePopupComponent {
  static {
    this.PLACES_BEFORE_ASKING = 3;
  }
  static {
    this.RETURN_AFTER_MS = 12 * 60 * 60 * 1e3;
  }
  static {
    this.QUIET_PATHS = ["/malta/30-places-2027", "/malta/30-places-2026", "/malta/me", "/privacy", "/cookies", "/about", "/contact", "/pay"];
  }
  constructor() {
    this.auth = inject(AuthService);
    this.iab = inject(InAppBrowserService);
    this.platformId = inject(PLATFORM_ID);
    this.visible = signal(false);
    this.formState = signal("default");
    this.STORAGE_KEY = "vm_welcome_shown";
    this.SEEN_KEY = "vm_places_seen";
    this.FIRST_KEY = "vm_first_visit";
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    if (isPlatformBrowser(this.platformId) && this.iab.isInAppBrowser()) {
      this.formState.set(this.iab.isAndroid() ? "android-redirect" : "email-input");
    }
    effect(() => {
      if (this.auth.isLoggedIn() && this.visible()) {
        this.visible.set(false);
      }
    });
  }
  // Ask rules: never when signed in, never again once shown (vm_welcome_shown), never on QUIET_PATHS; shown 2.5 s after the 3rd distinct place page, or on the second page of a visit made more than 12 h after the first.
  ngOnInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    const now = Date.now();
    const first = Number(readLocal(this.FIRST_KEY) ?? 0);
    if (!first)
      writeLocal(this.FIRST_KEY, String(now));
    const returning = !!first && now - first > _WelcomePopupComponent.RETURN_AFTER_MS;
    let pagesThisVisit = 0;
    const onPage = (url) => {
      const path = url.split(/[?#]/)[0].replace(/\/$/, "");
      pagesThisVisit++;
      const placesSeen = this.notePlace(path);
      if (this.auth.isLoggedIn() || readLocal(this.STORAGE_KEY))
        return;
      if (_WelcomePopupComponent.QUIET_PATHS.some((q) => path.startsWith(q)))
        return;
      const engaged = placesSeen >= _WelcomePopupComponent.PLACES_BEFORE_ASKING;
      if (engaged || returning && pagesThisVisit >= 2)
        this.showAfterDelay();
    };
    if (!this.router.getCurrentNavigation())
      onPage(this.router.url);
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map((e) => e.urlAfterRedirects), takeUntilDestroyed(this.destroyRef)).subscribe(onPage);
  }
  /** Remembers which places were opened (a few, on this device) and returns how many. */
  notePlace(path) {
    let seen = [];
    try {
      seen = JSON.parse(readLocal(this.SEEN_KEY) ?? "[]");
    } catch {
    }
    const slug = path.match(/^\/malta\/locations\/([^/]+)$/)?.[1];
    if (slug && !seen.includes(slug)) {
      seen = [...seen, slug].slice(-10);
      writeLocal(this.SEEN_KEY, JSON.stringify(seen));
    }
    return seen.length;
  }
  // The 2.5 s timer is not cleared when the component is destroyed (it lives in map-root, so it is only destroyed with the app).
  showAfterDelay() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.auth.isLoggedIn() || this.auth.showLoginModal() || readLocal(this.STORAGE_KEY))
        return;
      this.visible.set(true);
      writeLocal(this.STORAGE_KEY, "1");
    }, 2500);
  }
  dismiss() {
    this.visible.set(false);
  }
  static {
    this.\u0275fac = function WelcomePopupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WelcomePopupComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WelcomePopupComponent, selectors: [["app-welcome-popup"]], hostBindings: function WelcomePopupComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function WelcomePopupComponent_keydown_escape_HostBindingHandler() {
          return ctx.dismiss();
        }, false, \u0275\u0275resolveDocument);
      }
    }, decls: 1, vars: 1, consts: [["class", "wp-backdrop", 3, "click", 4, "ngIf"], [1, "wp-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "wp-title", 1, "wp-card", 3, "click"], [4, "ngIf"], [3, "stateChange"], ["class", "wp-ghost", 3, "click", 4, "ngIf"], [1, "wp-header"], ["src", "/assets/images/john-profile.webp", "alt", "John Monta\xF1o", "width", "52", "height", "52", 1, "wp-photo", 2, "flex-shrink", "0"], [1, "wp-hey"], ["id", "wp-title", 1, "wp-title"], [1, "wp-sub"], [1, "wp-ghost", 3, "click"]], template: function WelcomePopupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WelcomePopupComponent_div_0_Template, 5, 2, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.visible());
      }
    }, dependencies: [CommonModule, NgIf, SignInFormComponent, BenefitsListComponent], styles: ["\n\n.wp-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1200;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: 20px;\n  overflow-y: auto;\n  animation: _ngcontent-%COMP%_wpFadeIn 0.3s ease;\n}\n.wp-card[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border-radius: 22px;\n  padding: 36px 24px 26px;\n  width: 100%;\n  max-width: 340px;\n  margin: auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 4px 16px rgba(0, 0, 0, 0.1);\n  animation: _ngcontent-%COMP%_wpSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.wp-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 18px;\n}\n.wp-photo[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--radius-lg);\n  object-fit: cover;\n  object-position: center top;\n  border: 2px solid var(--color-primary);\n  box-shadow: 0 0 0 3px rgba(244, 169, 34, 0.15);\n}\n.wp-hey[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary);\n  letter-spacing: 0.01em;\n}\n.wp-title[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--color-text-base);\n  letter-spacing: -0.4px;\n  line-height: 1.2;\n}\n.wp-sub[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n  line-height: 1.5;\n}\n.wp-ghost[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  padding: 6px 0;\n  transition: color var(--transition);\n}\n.wp-ghost[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-secondary);\n}\n@keyframes _ngcontent-%COMP%_wpFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_wpSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n/*# sourceMappingURL=welcome-popup.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WelcomePopupComponent, { className: "WelcomePopupComponent", filePath: "src/app/map/layout/welcome-popup/welcome-popup.component.ts", lineNumber: 139 });
})();

// src/app/map/layout/user-profile-card/user-profile-card.component.ts
var _c0 = ["*"];
function UserProfileCardComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.email);
  }
}
function UserProfileCardComponent_ng_container_6_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.nextLevelXp), " XP to next level ");
  }
}
function UserProfileCardComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 8);
    \u0275\u0275element(2, "div", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, UserProfileCardComponent_ng_container_6_div_3_Template, 3, 3, "div", 10);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.xpProgress * 100, "%");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.nextLevelXp !== null && ctx_r0.nextLevelXp !== void 0);
  }
}
function UserProfileCardComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.roleLabel);
  }
}
function UserProfileCardComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.activeLabel);
  }
}
var UserProfileCardComponent = class _UserProfileCardComponent {
  constructor() {
    this.photoURL = "";
    this.displayName = "";
    this.levelId = 1;
    this.levelLabel = "Explorer \xB7 Level 1";
    this.levelClickable = false;
    this.isAdmin = false;
    this.levelClicked = new EventEmitter();
  }
  static {
    this.\u0275fac = function UserProfileCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserProfileCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserProfileCardComponent, selectors: [["app-user-profile-card"]], inputs: { photoURL: "photoURL", displayName: "displayName", levelId: "levelId", levelLabel: "levelLabel", email: "email", roleLabel: "roleLabel", activeLabel: "activeLabel", levelClickable: "levelClickable", isAdmin: "isAdmin", xpProgress: "xpProgress", nextLevelXp: "nextLevelXp" }, outputs: { levelClicked: "levelClicked" }, ngContentSelectors: _c0, decls: 10, vars: 13, consts: [["size", "xl", "shape", "circle", 2, "margin-bottom", "18px", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "upc__name"], ["class", "upc__email", 4, "ngIf"], [1, "upc__level-badge", 3, "click"], [4, "ngIf"], ["class", "upc__role", 4, "ngIf"], ["class", "upc__active", 4, "ngIf"], [1, "upc__email"], [1, "upc__xp-bar"], [1, "upc__xp-fill"], ["class", "upc__xp-label", 4, "ngIf"], [1, "upc__xp-label"], [1, "upc__role"], [1, "upc__active"]], template: function UserProfileCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275element(0, "app-user-avatar", 0);
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, UserProfileCardComponent_div_3_Template, 2, 1, "div", 2);
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275listener("click", function UserProfileCardComponent_Template_div_click_4_listener() {
          return ctx.levelClickable && ctx.levelClicked.emit();
        });
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, UserProfileCardComponent_ng_container_6_Template, 4, 3, "ng-container", 4)(7, UserProfileCardComponent_div_7_Template, 2, 1, "div", 5)(8, UserProfileCardComponent_div_8_Template, 2, 1, "div", 6);
        \u0275\u0275projection(9);
      }
      if (rf & 2) {
        \u0275\u0275property("photoURL", ctx.photoURL)("displayName", ctx.displayName)("level", ctx.levelId)("isAdmin", ctx.isAdmin)("clickable", false);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.displayName);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.email);
        \u0275\u0275advance();
        \u0275\u0275classProp("upc__level-badge--clickable", ctx.levelClickable);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.levelLabel, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.xpProgress !== void 0 && ctx.levelId >= 1 && ctx.levelId < 6);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.roleLabel);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeLabel);
      }
    }, dependencies: [NgIf, DecimalPipe, UserAvatarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  width: 100%;\n}\n.upc__name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.3px;\n}\n.upc__email[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n  margin-top: 3px;\n  word-break: break-all;\n}\n.upc__level-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--color-primary) 0%,\n      var(--color-primary-hover) 100%);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 4px 12px;\n  border-radius: 20px;\n  letter-spacing: 0.04em;\n  margin-top: 8px;\n}\n.upc__level-badge--clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.upc__xp-bar[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 160px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--color-bg-muted);\n  margin-top: 8px;\n  overflow: hidden;\n}\n.upc__xp-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-primary),\n      var(--color-primary-hover));\n  transition: width 0.6s ease;\n  min-width: 3px;\n}\n.upc__xp-label[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  color: var(--color-text-muted);\n  margin-top: 4px;\n}\n.upc__role[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n  font-weight: 500;\n  margin-top: 8px;\n}\n.upc__active[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n  margin-top: 3px;\n}\n/*# sourceMappingURL=user-profile-card.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserProfileCardComponent, { className: "UserProfileCardComponent", filePath: "src/app/map/layout/user-profile-card/user-profile-card.component.ts", lineNumber: 129 });
})();

// src/app/map/layout/levels-modal/levels-modal.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.action;
function LevelsModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 12)(2, "span")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " XP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 13);
    \u0275\u0275element(11, "div", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, ctx_r0.userData.xp()));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(9, 8, ctx_r0.toGo()), " XP to ", ctx.name, "");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-valuenow", ctx_r0.pct());
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r0.pct(), "%");
  }
}
function LevelsModalComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "app-icon", 15);
    \u0275\u0275text(2, " You've reached the top. Legend for good.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function LevelsModalComponent_Conditional_12_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 17)(1, "span", 18);
    \u0275\u0275element(2, "app-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 21);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r0.icon(r_r2.action))("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", r_r2.xp, "");
  }
}
function LevelsModalComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 9);
    \u0275\u0275text(1, "How to earn XP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul", 16);
    \u0275\u0275repeaterCreate(3, LevelsModalComponent_Conditional_12_For_4_Template, 7, 4, "li", 17, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.rules());
  }
}
function LevelsModalComponent_For_17_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 28);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 14)("stroke", 2.6);
  }
}
function LevelsModalComponent_For_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const lvl_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, lvl_r3.minXp), " XP ");
  }
}
function LevelsModalComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 22)(1, "span", 23);
    \u0275\u0275element(2, "app-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 24)(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 26);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 27);
    \u0275\u0275template(9, LevelsModalComponent_For_17_Conditional_9_Template, 1, 2, "app-icon", 28)(10, LevelsModalComponent_For_17_Conditional_10_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lvl_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("lm-level--done", lvl_r3.id < ctx_r0.level().id)("lm-level--current", lvl_r3.id === ctx_r0.level().id)("lm-level--locked", lvl_r3.id > ctx_r0.level().id);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", lvl_r3.icon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(lvl_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(lvl_r3.perk);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(lvl_r3.id <= ctx_r0.level().id ? 9 : 10);
  }
}
var ACTION_ICONS = {
  place_visited_onsite: "pin",
  place_visited: "footprints",
  photo_posted: "camera",
  place_reviewed: "message",
  place_rated: "star",
  like_received: "heart",
  friend_referred: "gift",
  group_created: "users",
  group_joined: "users",
  group_completed: "checkCircle",
  place_shared: "share",
  location_saved: "bookmark",
  location_viewed: "eye",
  daily_active: "sun"
};
var LevelsModalComponent = class _LevelsModalComponent {
  // Loads the XP rules table once (CommunityService.loadRules reads public.xp_rules: action, xp, label).
  constructor() {
    this.closeRequested = output();
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.community = inject(CommunityService);
    this.levels = LEVELS;
    this.rules = this.community.rules;
    this.level = this.userData.levelInfo;
    this.next = computed(() => getNextLevel(this.level().id));
    this.toGo = computed(() => Math.max(0, (this.next()?.minXp ?? 0) - this.userData.xp()));
    this.pct = computed(() => Math.round(this.userData.xpProgress() * 100));
    void this.community.loadRules();
  }
  icon(action) {
    return ACTION_ICONS[action] ?? "sparkles";
  }
  static {
    this.\u0275fac = function LevelsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LevelsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LevelsModalComponent, selectors: [["app-levels-modal"]], outputs: { closeRequested: "closeRequested" }, decls: 18, vars: 13, consts: [["label", "Levels and XP", 3, "closeRequested"], [1, "lm-hero"], ["size", "xl", "shape", "circle", 3, "photoURL", "displayName", "level", "isAdmin"], [1, "lm-name"], [1, "lm-badge"], [3, "name", "size", "stroke"], [1, "lm-desc"], [1, "lm-progress"], [1, "lm-maxed"], [1, "lm-h"], [1, "lm-levels"], [1, "lm-level", 3, "lm-level--done", "lm-level--current", "lm-level--locked"], [1, "lm-progress__labels"], ["role", "progressbar", "aria-valuemin", "0", "aria-valuemax", "100", 1, "lm-progress__bar"], [1, "lm-progress__fill"], ["name", "crown", 3, "size"], [1, "lm-xp"], [1, "lm-xp__row"], [1, "lm-xp__icon"], [3, "name", "size"], [1, "lm-xp__label"], [1, "lm-xp__val"], [1, "lm-level"], [1, "lm-level__icon"], [1, "lm-level__info"], [1, "lm-level__name"], [1, "lm-level__perk"], [1, "lm-level__req"], ["name", "check", 3, "size", "stroke"]], template: function LevelsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-modal", 0);
        \u0275\u0275listener("closeRequested", function LevelsModalComponent_Template_app_modal_closeRequested_0_listener() {
          return ctx.closeRequested.emit();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275element(2, "app-user-avatar", 2);
        \u0275\u0275elementStart(3, "p", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275element(6, "app-icon", 5);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 6);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, LevelsModalComponent_Conditional_10_Template, 12, 10, "div", 7)(11, LevelsModalComponent_Conditional_11_Template, 3, 1, "div", 8)(12, LevelsModalComponent_Conditional_12_Template, 5, 0);
        \u0275\u0275elementStart(13, "h3", 9);
        \u0275\u0275text(14, "Levels");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "ol", 10);
        \u0275\u0275repeaterCreate(16, LevelsModalComponent_For_17_Template, 11, 11, "li", 11, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_10_0;
        \u0275\u0275advance(2);
        \u0275\u0275property("photoURL", ctx.auth.userPhotoURL())("displayName", ctx.auth.userDisplayName())("level", ctx.level().id)("isAdmin", ctx.userData.isAdmin());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.auth.userDisplayName());
        \u0275\u0275advance(2);
        \u0275\u0275property("name", ctx.level().icon)("size", 13)("stroke", 2.4);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate2(" ", ctx.level().name, " \xB7 Level ", ctx.level().id, "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.level().description);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_10_0 = ctx.next()) ? 10 : 11, tmp_10_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.rules().length ? 12 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.levels);
      }
    }, dependencies: [DecimalPipe, AppModalComponent, UserAvatarComponent, IconComponent], styles: ["\n\n.lm-hero[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 18px;\n  padding-top: 4px;\n  text-align: center;\n}\n.lm-name[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.lm-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 5px 12px;\n  border-radius: 999px;\n}\n.lm-badge[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.lm-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.lm-progress[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.lm-progress__labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  color: var(--color-text-muted);\n  margin-bottom: 6px;\n}\n.lm-progress__labels[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.lm-progress__bar[_ngcontent-%COMP%] {\n  height: 9px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n  overflow: hidden;\n}\n.lm-progress__fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-primary),\n      var(--color-primary-deep));\n  transition: width 0.6s ease;\n}\n.lm-maxed[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 18px;\n  padding: 10px;\n  border-radius: var(--radius-lg);\n  background: var(--color-bg-light);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.lm-maxed[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.lm-h[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--color-text-light);\n}\n.lm-xp[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 18px;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lm-xp__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 2px;\n  font-size: 13px;\n}\n.lm-xp__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.lm-xp__label[_ngcontent-%COMP%] {\n  flex: 1;\n  color: var(--color-text-secondary);\n}\n.lm-xp__val[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--color-text-base);\n  font-variant-numeric: tabular-nums;\n}\n.lm-levels[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.lm-level[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 10px;\n  border-radius: var(--radius-lg);\n  border: 1px solid transparent;\n}\n.lm-level__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n  flex-shrink: 0;\n}\n.lm-level__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.lm-level__name[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.lm-level__perk[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.lm-level__req[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--color-text-light);\n  white-space: nowrap;\n}\n.lm-level--done[_ngcontent-%COMP%]   .lm-level__icon[_ngcontent-%COMP%] {\n  background: #eef6ee;\n  color: #2f6b3a;\n}\n.lm-level--done[_ngcontent-%COMP%]   .lm-level__req[_ngcontent-%COMP%] {\n  color: #2f6b3a;\n}\n.lm-level--current[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.lm-level--current[_ngcontent-%COMP%]   .lm-level__icon[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.lm-level--current[_ngcontent-%COMP%]   .lm-level__req[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.lm-level--locked[_ngcontent-%COMP%] {\n  opacity: 0.72;\n}\n/*# sourceMappingURL=levels-modal.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LevelsModalComponent, { className: "LevelsModalComponent", filePath: "src/app/map/layout/levels-modal/levels-modal.component.ts", lineNumber: 142 });
})();

// src/app/map/ui/edit-profile-modal/edit-profile-modal.component.ts
var _c02 = ["fileInput"];
function EditProfileModalComponent_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, "Add your name so other explorers recognise you on your photos, reviews and passport.");
    \u0275\u0275elementEnd();
  }
}
function EditProfileModalComponent_img_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 28);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.displayedPhoto(), \u0275\u0275sanitizeUrl);
  }
}
function EditProfileModalComponent__svg_svg_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 29);
    \u0275\u0275element(1, "path", 30)(2, "circle", 31);
    \u0275\u0275elementEnd();
  }
}
function EditProfileModalComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 32);
  }
}
function EditProfileModalComponent__svg_svg_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 33);
    \u0275\u0275element(1, "path", 34)(2, "circle", 35);
    \u0275\u0275elementEnd();
  }
}
function EditProfileModalComponent_p_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.photoError());
  }
}
function EditProfileModalComponent_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function EditProfileModalComponent_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function EditProfileModalComponent_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDismiss());
    });
    \u0275\u0275text(1, " Cancel ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.saving());
  }
}
var EditProfileModalComponent = class _EditProfileModalComponent {
  constructor() {
    this.isFirstLogin = false;
    this.saved = new EventEmitter();
    this.dismissed = new EventEmitter();
    this.authService = inject(AuthService);
    this.userDataService = inject(UserDataService);
    this.displayName = signal("");
    this.phone = signal("");
    this.saving = signal(false);
    this.error = signal(null);
    this.uploadingPhoto = signal(false);
    this.photoError = signal(null);
    this.uploadedUrl = signal("");
    this.displayedPhoto = computed(() => this.uploadedUrl() || this.authService.userPhotoURL());
  }
  ngOnInit() {
    const currentName = this.authService.userDisplayName();
    const currentEmail = this.authService.userEmail();
    if (currentName && currentName !== currentEmail) {
      this.displayName.set(currentName);
    }
    const currentPhone = this.userDataService.phone();
    if (currentPhone)
      this.phone.set(currentPhone);
  }
  pickPhoto() {
    this.fileInput.nativeElement.click();
  }
  onFileSelected(event) {
    return __async(this, null, function* () {
      const file = event.target.files?.[0];
      if (!file)
        return;
      event.target.value = "";
      this.uploadingPhoto.set(true);
      this.photoError.set(null);
      try {
        yield this.userDataService.uploadAvatar(file);
        const url = this.authService.userPhotoURL();
        if (url)
          this.uploadedUrl.set(url);
      } catch (e) {
        this.photoError.set(e instanceof CommunityError ? e.message : "Upload failed. Try another photo.");
      } finally {
        this.uploadingPhoto.set(false);
      }
    });
  }
  // updateProfile throws when the database refuses the save, so "saved" is only emitted for a name that was stored.
  save() {
    return __async(this, null, function* () {
      const name = this.displayName().trim();
      if (!name) {
        this.error.set("Please enter your name.");
        return;
      }
      this.saving.set(true);
      this.error.set(null);
      try {
        yield this.userDataService.updateProfile({
          displayName: name,
          phone: this.phone().trim() || null
        });
        this.saved.emit();
      } catch {
        this.error.set("Could not save. Please try again.");
      } finally {
        this.saving.set(false);
      }
    });
  }
  onDismiss() {
    if (this.isFirstLogin)
      return;
    this.dismissed.emit();
  }
  static {
    this.\u0275fac = function EditProfileModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EditProfileModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EditProfileModalComponent, selectors: [["app-edit-profile-modal"]], viewQuery: function EditProfileModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
      }
    }, inputs: { isFirstLogin: "isFirstLogin" }, outputs: { saved: "saved", dismissed: "dismissed" }, decls: 37, vars: 17, consts: [["fileInput", ""], ["maxWidth", "360px", "label", "Edit profile", 3, "closeRequested", "showClose"], [1, "ep"], [1, "ep__title"], ["class", "ep__sub", 4, "ngIf"], [1, "ep__avatar-section"], [1, "ep__avatar-wrap", 3, "click"], [1, "ep__avatar"], ["alt", "Profile photo", "class", "ep__avatar__img", "referrerpolicy", "no-referrer", 3, "src", 4, "ngIf"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "class", "ep__avatar__guest", 4, "ngIf"], [1, "ep__avatar__overlay"], ["class", "ep__spinner", 4, "ngIf"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "white", 4, "ngIf"], [1, "ep__avatar__hint"], ["class", "ep__error ep__error--photo", 4, "ngIf"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change"], [1, "ep__field"], [1, "ep__label"], [1, "ep__required"], ["type", "text", "placeholder", "Your name", "maxlength", "50", "autofocus", "", 1, "ep__input", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "ep__optional"], ["type", "tel", "placeholder", "+356 xxxx xxxx", "maxlength", "30", 1, "ep__input", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "ep__hint"], ["class", "ep__error", 4, "ngIf"], [1, "ep__actions"], ["class", "ep__btn ep__btn--cancel", 3, "disabled", "click", 4, "ngIf"], [1, "ep__btn", "ep__btn--save", 3, "click", "disabled"], [1, "ep__sub"], ["alt", "Profile photo", "referrerpolicy", "no-referrer", 1, "ep__avatar__img", 3, "src"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "ep__avatar__guest"], ["d", "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"], ["cx", "12", "cy", "7", "r", "4"], [1, "ep__spinner"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "white"], ["d", "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"], ["cx", "12", "cy", "13", "r", "4", "fill", "none", "stroke", "white", "stroke-width", "2"], [1, "ep__error", "ep__error--photo"], [1, "ep__error"], [1, "ep__btn", "ep__btn--cancel", 3, "click", "disabled"]], template: function EditProfileModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "app-modal", 1);
        \u0275\u0275listener("closeRequested", function EditProfileModalComponent_Template_app_modal_closeRequested_0_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDismiss());
        });
        \u0275\u0275elementStart(1, "div", 2)(2, "h2", 3);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, EditProfileModalComponent_p_4_Template, 2, 0, "p", 4);
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6);
        \u0275\u0275listener("click", function EditProfileModalComponent_Template_div_click_6_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.pickPhoto());
        });
        \u0275\u0275elementStart(7, "div", 7);
        \u0275\u0275template(8, EditProfileModalComponent_img_8_Template, 1, 1, "img", 8)(9, EditProfileModalComponent__svg_svg_9_Template, 3, 0, "svg", 9);
        \u0275\u0275elementStart(10, "div", 10);
        \u0275\u0275template(11, EditProfileModalComponent_div_11_Template, 1, 0, "div", 11)(12, EditProfileModalComponent__svg_svg_12_Template, 3, 0, "svg", 12);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "span", 13);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, EditProfileModalComponent_p_15_Template, 2, 1, "p", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "input", 15, 0);
        \u0275\u0275listener("change", function EditProfileModalComponent_Template_input_change_16_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onFileSelected($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 16)(19, "label", 17);
        \u0275\u0275text(20, "Name ");
        \u0275\u0275elementStart(21, "span", 18);
        \u0275\u0275text(22, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "input", 19);
        \u0275\u0275listener("ngModelChange", function EditProfileModalComponent_Template_input_ngModelChange_23_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.displayName.set($event));
        })("keydown.enter", function EditProfileModalComponent_Template_input_keydown_enter_23_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.save());
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 16)(25, "label", 17);
        \u0275\u0275text(26, " Phone ");
        \u0275\u0275elementStart(27, "span", 20);
        \u0275\u0275text(28, "optional");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "input", 21);
        \u0275\u0275listener("ngModelChange", function EditProfileModalComponent_Template_input_ngModelChange_29_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.phone.set($event));
        })("keydown.enter", function EditProfileModalComponent_Template_input_keydown_enter_29_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.save());
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "span", 22);
        \u0275\u0275text(31, "Shared with guides when you join a paid tour");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(32, EditProfileModalComponent_p_32_Template, 2, 1, "p", 23);
        \u0275\u0275elementStart(33, "div", 24);
        \u0275\u0275template(34, EditProfileModalComponent_button_34_Template, 2, 1, "button", 25);
        \u0275\u0275elementStart(35, "button", 26);
        \u0275\u0275listener("click", function EditProfileModalComponent_Template_button_click_35_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.save());
        });
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275property("showClose", !ctx.isFirstLogin);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.isFirstLogin ? "What should we call you?" : "Edit profile");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isFirstLogin);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.displayedPhoto());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.displayedPhoto());
        \u0275\u0275advance();
        \u0275\u0275classProp("ep__avatar__overlay--uploading", ctx.uploadingPhoto());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.uploadingPhoto());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.uploadingPhoto());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.uploadingPhoto() ? "Uploading\u2026" : "Tap to change photo");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.photoError());
        \u0275\u0275advance(8);
        \u0275\u0275property("ngModel", ctx.displayName());
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.phone());
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isFirstLogin);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.saving() || ctx.uploadingPhoto() || !ctx.displayName().trim());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.saving() ? "Saving\u2026" : "Save", " ");
      }
    }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, AppModalComponent], styles: ['@charset "UTF-8";\n\n\n\n.ep[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.ep__title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  margin: 0;\n}\n.ep__sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-text-muted);\n  margin: -8px 0 0;\n  line-height: 1.5;\n}\n.ep__avatar-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n}\n.ep__avatar-wrap[_ngcontent-%COMP%] {\n  cursor: pointer;\n  border-radius: 50%;\n}\n.ep__avatar-wrap[_ngcontent-%COMP%]:hover   .ep__avatar__overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.ep__avatar[_ngcontent-%COMP%] {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  overflow: hidden;\n  background: var(--color-bg-muted);\n  border: 2px solid var(--color-border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.ep__avatar__img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center top;\n}\n.ep__avatar__guest[_ngcontent-%COMP%] {\n  width: 50%;\n  height: 50%;\n  color: var(--color-text-light);\n}\n.ep__avatar__overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.ep__avatar__overlay--uploading[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.ep__spinner[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border: 2.5px solid rgba(255, 255, 255, 0.3);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.ep__avatar__hint[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.ep__error--photo[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  margin: 0;\n}\n.ep__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ep__label[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.ep__required[_ngcontent-%COMP%] {\n  color: #e11d48;\n  font-size: 13px;\n}\n.ep__optional[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  color: var(--color-text-muted);\n  background: var(--color-bg-muted);\n  border-radius: 4px;\n  padding: 1px 6px;\n}\n.ep__input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-md);\n  padding: 0 12px;\n  font-size: 14px;\n  color: var(--color-text-base);\n  background: var(--color-bg);\n  box-sizing: border-box;\n  transition: border-color var(--transition);\n  outline: none;\n}\n.ep__input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.ep__input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n.ep__hint[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.ep__error[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #e11d48;\n  margin: 0;\n}\n.ep__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.ep__btn[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 42px;\n  border-radius: var(--radius-md);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  border: none;\n  transition: opacity var(--transition);\n}\n.ep__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.ep__btn[_ngcontent-%COMP%]:not(:disabled):hover {\n  opacity: 0.85;\n}\n.ep__btn--cancel[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n  border: 1px solid var(--color-border);\n}\n.ep__btn--save[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: #fff;\n}\n/*# sourceMappingURL=edit-profile-modal.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EditProfileModalComponent, { className: "EditProfileModalComponent", filePath: "src/app/map/ui/edit-profile-modal/edit-profile-modal.component.ts", lineNumber: 235 });
})();

// src/app/map/layout/xp-toast/xp-toast.component.ts
function XpToastComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275listener("click", function XpToastComponent_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.levels.open());
    });
    \u0275\u0275elementStart(1, "span", 3);
    \u0275\u0275element(2, "app-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5)(4, "span", 6);
    \u0275\u0275text(5, "Level up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 7);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 8);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const level_r3 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275property("name", level_r3.icon)("size", 22)("stroke", 2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("You're a ", level_r3.name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(level_r3.perk);
  }
}
function XpToastComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "span", 9);
    \u0275\u0275element(3, "app-icon", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 11);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().userData.xpToast();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 13)("stroke", 2.2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" +", t_r4.gained, " XP");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4.reason);
  }
}
var XpToastComponent = class _XpToastComponent {
  constructor() {
    this.userData = inject(UserDataService);
    this.levels = inject(LevelsModalService);
  }
  static {
    this.\u0275fac = function XpToastComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _XpToastComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _XpToastComponent, selectors: [["app-xp-toast"]], decls: 2, vars: 1, consts: [["type", "button", "aria-live", "polite", 1, "lvl"], ["role", "status", 1, "xp"], ["type", "button", "aria-live", "polite", 1, "lvl", 3, "click"], [1, "lvl__icon"], [3, "name", "size", "stroke"], [1, "lvl__text"], [1, "lvl__kicker"], [1, "lvl__name"], [1, "lvl__perk"], [1, "xp__gain"], ["name", "sparkles", 3, "size", "stroke"], [1, "xp__reason"]], template: function XpToastComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, XpToastComponent_Conditional_0_Template, 10, 5, "button", 0)(1, XpToastComponent_Conditional_1_Template, 7, 4, "div", 1);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.userData.levelUpToast()) ? 0 : ctx.userData.xpToast() ? 1 : -1, tmp_0_0);
      }
    }, dependencies: [IconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  position: fixed;\n  left: 50%;\n  transform: translateX(-50%);\n  bottom: calc(var(--map-bottom-inset, 0px) + 18px + env(safe-area-inset-bottom));\n  z-index: 9000;\n  display: flex;\n  justify-content: center;\n  pointer-events: none;\n  width: max-content;\n  max-width: calc(100vw - 24px);\n}\n.xp[_ngcontent-%COMP%], \n.lvl[_ngcontent-%COMP%] {\n  pointer-events: auto;\n  animation: _ngcontent-%COMP%_pop 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2);\n}\n@keyframes _ngcontent-%COMP%_pop {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.94);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.xp[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 14px 7px 8px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.22);\n  font-size: 13px;\n  white-space: nowrap;\n}\n.xp__gain[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-weight: 800;\n  font-size: 12px;\n}\n.xp__reason[_ngcontent-%COMP%] {\n  font-weight: 500;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.lvl[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  padding: 12px 18px 12px 12px;\n  border: none;\n  border-radius: 18px;\n  cursor: pointer;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);\n  font: inherit;\n}\n.lvl__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  flex-shrink: 0;\n  box-shadow: 0 0 0 4px rgba(244, 169, 34, 0.25);\n}\n.lvl__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n.lvl__kicker[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--color-primary);\n}\n.lvl__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n}\n.lvl__perk[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.72);\n}\n/*# sourceMappingURL=xp-toast.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(XpToastComponent, { className: "XpToastComponent", filePath: "src/app/map/layout/xp-toast/xp-toast.component.ts", lineNumber: 74 });
})();

// src/app/map/map-root.component.ts
function MapRootComponent_app_auth_modal_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-auth-modal");
  }
}
function MapRootComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-modal", 4);
    \u0275\u0275listener("closeRequested", function MapRootComponent_Conditional_5_Template_app_modal_closeRequested_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.profileModal.hide());
    });
    \u0275\u0275elementStart(1, "app-user-profile-card", 5);
    \u0275\u0275listener("levelClicked", function MapRootComponent_Conditional_5_Template_app_user_profile_card_levelClicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.levelsModal.open());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const profile_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", profile_r3.photoURL)("displayName", profile_r3.displayName)("levelId", profile_r3.levelId)("levelLabel", profile_r3.levelLabel)("isAdmin", profile_r3.isAdmin)("roleLabel", profile_r3.roleLabel)("activeLabel", profile_r3.activeLabel)("levelClickable", ctx_r1.authService.isLoggedIn());
  }
}
function MapRootComponent_app_levels_modal_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-levels-modal", 6);
    \u0275\u0275listener("closeRequested", function MapRootComponent_app_levels_modal_6_Template_app_levels_modal_closeRequested_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.levelsModal.close());
    });
    \u0275\u0275elementEnd();
  }
}
function MapRootComponent_app_edit_profile_modal_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-edit-profile-modal", 7);
    \u0275\u0275listener("saved", function MapRootComponent_app_edit_profile_modal_7_Template_app_edit_profile_modal_saved_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editProfileModal.close());
    })("dismissed", function MapRootComponent_app_edit_profile_modal_7_Template_app_edit_profile_modal_dismissed_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editProfileModal.close());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("isFirstLogin", ctx_r1.editProfileModal.mode() === "first-login");
  }
}
var MapRootComponent = class _MapRootComponent {
  // A signed-in person without a display name gets the "first login" profile dialog at once.
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.authService = inject(AuthService);
    this.profileModal = inject(ProfileModalService);
    this.levelsModal = inject(LevelsModalService);
    this.editProfileModal = inject(EditProfileModalService);
    this.userData = inject(UserDataService);
    this.HASH_RENAMES = {
      "/list": "/malta/list",
      "/trend": TOP_PLACES_PATH,
      // the old "trend" list link opens the current 30 Places
      "/plan": "/malta/plan"
    };
    effect(() => {
      if (this.userData.needsDisplayName()) {
        this.editProfileModal.open("first-login");
      }
    });
  }
  // Browser only. The invite code is kept first, so a legacy place link (which ends the chain) can carry one too.
  // The sign-in return trip is AuthService's (returnAfterSignIn): it hears the sign-in itself instead of racing the URL.
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.captureReferralCode();
      if (this.handleLegacyLocationParams())
        return;
      this.handleLegacyHashUrls();
      this.handleRedirectParam();
    }
  }
  // Old shared links use ?locationId=X or ?title=X (e.g. on the root "/"). We handle
  // them HERE — at app boot, reading the raw window.location.search — instead of waiting
  // for MapExploreComponent, because in-app browsers (Instagram/Facebook) drop the query
  // string on the internal "/" → "/malta" router redirect, so by the time MapExplore
  // runs the param is already gone. Reading the raw URL once at startup is immune to that.
  handleLegacyLocationParams() {
    const hash = window.location.hash;
    const hashQuery = hash.includes("?") ? hash.slice(hash.indexOf("?")) : "";
    const params = new URLSearchParams(window.location.search || hashQuery);
    const locId = params.get("locationId");
    const rawTitle = params.get("title");
    if (!locId && !rawTitle)
      return false;
    const all = locations;
    let loc;
    if (locId) {
      loc = all.find((l) => l.id === parseInt(locId, 10));
    }
    if (!loc && rawTitle) {
      const target = this.slugNorm(this.fullyDecode(rawTitle));
      loc = all.find((l) => l.slug === target || this.slugNorm(l.title) === target);
    }
    if (!loc)
      return false;
    const backTo = params.get("backTo");
    this.router.navigate(["/malta/locations", loc.slug], {
      replaceUrl: true,
      queryParams: backTo ? { backTo } : {}
    });
    return true;
  }
  /** Decode a value that may have been percent-encoded more than once (in-app browsers). */
  fullyDecode(s) {
    let v = s;
    for (let i = 0; i < 3; i++) {
      try {
        const d = decodeURIComponent(v);
        if (d === v)
          break;
        v = d;
      } catch {
        break;
      }
    }
    return v;
  }
  /** Slug-style key: transliterate Maltese letters, lowercase, hyphenate — matches `slug`. */
  slugNorm(s) {
    return s.replace(/ħ/gi, "h").replace(/ġ/gi, "g").replace(/ż/gi, "z").replace(/ċ/gi, "c").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  // Keeps ?ref=CODE for the later sign-in (referral.util), then removes it from the address bar.
  captureReferralCode() {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (!ref)
      return;
    rememberReferral(ref);
    params.delete("ref");
    const newSearch = params.toString();
    const newUrl = window.location.pathname + (newSearch ? "?" + newSearch : "") + window.location.hash;
    window.history.replaceState({}, "", newUrl);
  }
  handleLegacyHashUrls() {
    const hash = window.location.hash;
    if (!hash.startsWith("#/"))
      return;
    const hashContent = hash.slice(1);
    const qIdx = hashContent.indexOf("?");
    const oldPath = qIdx === -1 ? hashContent : hashContent.slice(0, qIdx);
    const query = qIdx === -1 ? "" : hashContent.slice(qIdx);
    const newUrl = (this.HASH_RENAMES[oldPath] ?? oldPath) + query;
    this.router.navigateByUrl(newUrl, { replaceUrl: true });
  }
  // Legacy ?redirect=<path>, decoded as far as it was encoded (fullyDecode never throws on a stray "%"). Only a path on this site.
  handleRedirectParam() {
    const redirect = new URLSearchParams(window.location.search).get("redirect");
    if (!redirect)
      return;
    const path = this.fullyDecode(redirect);
    if (path.startsWith("/") && !path.startsWith("//"))
      this.router.navigateByUrl(path, { replaceUrl: true });
  }
  static {
    this.\u0275fac = function MapRootComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapRootComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapRootComponent, selectors: [["app-map-root"]], decls: 8, vars: 4, consts: [[4, "ngIf"], ["maxWidth", "280px", "label", "Explorer profile"], [3, "closeRequested", 4, "ngIf"], [3, "isFirstLogin", "saved", "dismissed", 4, "ngIf"], ["maxWidth", "280px", "label", "Explorer profile", 3, "closeRequested"], [3, "levelClicked", "photoURL", "displayName", "levelId", "levelLabel", "isAdmin", "roleLabel", "activeLabel", "levelClickable"], [3, "closeRequested"], [3, "saved", "dismissed", "isFirstLogin"]], template: function MapRootComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet")(1, "app-pwa-prompt");
        \u0275\u0275template(2, MapRootComponent_app_auth_modal_2_Template, 1, 0, "app-auth-modal", 0);
        \u0275\u0275element(3, "app-welcome-popup")(4, "app-xp-toast");
        \u0275\u0275template(5, MapRootComponent_Conditional_5_Template, 2, 8, "app-modal", 1)(6, MapRootComponent_app_levels_modal_6_Template, 1, 0, "app-levels-modal", 2)(7, MapRootComponent_app_edit_profile_modal_7_Template, 1, 1, "app-edit-profile-modal", 3);
      }
      if (rf & 2) {
        let tmp_1_0;
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.authService.showLoginModal());
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_1_0 = ctx.profileModal.current()) ? 5 : -1, tmp_1_0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.levelsModal.isOpen());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.editProfileModal.isOpen());
      }
    }, dependencies: [
      RouterOutlet,
      CommonModule,
      NgIf,
      PwaPromptComponent,
      AuthModalComponent,
      WelcomePopupComponent,
      AppModalComponent,
      UserProfileCardComponent,
      LevelsModalComponent,
      EditProfileModalComponent,
      XpToastComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapRootComponent, { className: "MapRootComponent", filePath: "src/app/map/map-root.component.ts", lineNumber: 72 });
})();
export {
  MapRootComponent
};
//# sourceMappingURL=chunk-BQ6LJYVK.js.map
