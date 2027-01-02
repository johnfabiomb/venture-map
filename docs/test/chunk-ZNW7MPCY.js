import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import "./chunk-IEJ4QYF7.js";
import {
  PaoReplyDrafts,
  PaoSheetComponent
} from "./chunk-UNKBXL7O.js";
import {
  PaoHealthCardComponent
} from "./chunk-4ECMNEMX.js";
import {
  PaoIconComponent,
  PaoPanelService,
  clock,
  relativeTime
} from "./chunk-5COYPIDI.js";
import {
  ConfirmHostComponent,
  ToastHostComponent
} from "./chunk-TROD3WH5.js";
import "./chunk-QXIXDO34.js";
import {
  ConfirmService
} from "./chunk-KGX562JK.js";
import "./chunk-RVN4MWYM.js";
import "./chunk-VJLTKUL7.js";
import {
  PAO_ACCOUNT,
  PAO_PANEL_PATH
} from "./chunk-2SL27FRV.js";
import {
  BookingsAuthService
} from "./chunk-NVNXUO5H.js";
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
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/shell/pao-panel-shell.component.ts
var _forTrack0 = ($index, $item) => $item.path;
function PaoPanelShellComponent_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "div", 2);
    \u0275\u0275elementEnd();
  }
}
function PaoPanelShellComponent_Case_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 16);
    \u0275\u0275listener("ngSubmit", function PaoPanelShellComponent_Case_1_Conditional_18_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendLink());
    });
    \u0275\u0275elementStart(1, "input", 17);
    \u0275\u0275listener("ngModelChange", function PaoPanelShellComponent_Case_1_Conditional_18_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.email.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 18);
    \u0275\u0275text(3, " Enviarme un enlace ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.email());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.email().trim());
  }
}
function PaoPanelShellComponent_Case_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1, " Revisa tu correo: te enviamos un enlace para entrar. ");
    \u0275\u0275elementEnd();
  }
}
function PaoPanelShellComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 3)(2, "span", 4);
    \u0275\u0275text(3, "P");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 5);
    \u0275\u0275text(5, "Panel de Pao");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 7);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signInWithGoogle());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 8);
    \u0275\u0275element(10, "path", 9)(11, "path", 10)(12, "path", 11)(13, "path", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " Continuar con Google ");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(15, "div", 13)(16, "span");
    \u0275\u0275text(17, "o con un enlace al correo");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, PaoPanelShellComponent_Case_1_Conditional_18_Template, 4, 2, "form", 14)(19, PaoPanelShellComponent_Case_1_Conditional_19_Template, 2, 0, "div", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" Entra con tu cuenta para ver y aprobar lo que hace Claude en ", ctx_r1.account.handle, ". ");
    \u0275\u0275advance(11);
    \u0275\u0275conditional(!ctx_r1.linkSent() ? 18 : 19);
  }
}
function PaoPanelShellComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 3)(2, "span", 19);
    \u0275\u0275element(3, "app-pao-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 5);
    \u0275\u0275text(5, "Sin acceso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 6);
    \u0275\u0275text(7, " La cuenta ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " no tiene permiso para abrir este panel. Si crees que es un error, p\xEDdele a quien administra el panel que te agregue. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 7);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.signOut());
    });
    \u0275\u0275text(12, "Cerrar sesi\xF3n");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.panel.userEmail());
  }
}
function PaoPanelShellComponent_Case_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function PaoPanelShellComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 3)(2, "span", 19);
    \u0275\u0275element(3, "app-pao-icon", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 5);
    \u0275\u0275text(5, "No se pudo comprobar el acceso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 6);
    \u0275\u0275text(7, "Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, PaoPanelShellComponent_Case_3_Conditional_8_Template, 2, 1, "p", 22);
    \u0275\u0275elementStart(9, "button", 23);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_3_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.retryAccess());
    });
    \u0275\u0275text(10, "Reintentar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 7);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_3_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.signOut());
    });
    \u0275\u0275text(12, "Cerrar sesi\xF3n");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.panel.accessError()) ? 8 : -1, tmp_2_0);
  }
}
function PaoPanelShellComponent_Case_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_4_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.stopAll());
    });
    \u0275\u0275element(1, "app-pao-icon", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.panel.stopState() === "stopping");
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.panel.stopState() === "stopping" ? "Parando\u2026" : "Parar todo", " ");
  }
}
function PaoPanelShellComponent_Case_4_For_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function PaoPanelShellComponent_Case_4_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 39)(1, "span", 48);
    \u0275\u0275element(2, "app-pao-icon", 49);
    \u0275\u0275template(3, PaoPanelShellComponent_Case_4_For_22_Conditional_3_Template, 2, 1, "span", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 51);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const tab_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", tab_r8.path);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", tab_r8.icon)("size", 22);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = ctx_r1.badge(tab_r8.path)) ? 3 : -1, tmp_14_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r8.label);
  }
}
function PaoPanelShellComponent_Case_4_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 41);
    \u0275\u0275element(1, "app-pao-icon", 47);
    \u0275\u0275elementStart(2, "div", 52)(3, "strong");
    \u0275\u0275text(4, "Todo est\xE1 parado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Claude no publica, no invita ni corre trabajos hasta que reanudes.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 53);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_4_Conditional_24_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resumeAll());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.panel.stopState() === "resuming");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.panel.stopState() === "resuming" ? "Reanudando\u2026" : "Reanudar todo", " ");
  }
}
function PaoPanelShellComponent_Case_4_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 42);
    \u0275\u0275element(1, "app-pao-icon", 21);
    \u0275\u0275elementStart(2, "div", 52)(3, "span");
    \u0275\u0275text(4, "No se pudo actualizar. Seguimos intentando solos.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
  }
}
function PaoPanelShellComponent_Case_4_For_27_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function PaoPanelShellComponent_Case_4_For_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 54);
    \u0275\u0275element(1, "app-pao-icon", 49);
    \u0275\u0275elementStart(2, "div", 52)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PaoPanelShellComponent_Case_4_For_27_Conditional_5_Template, 2, 1, "em");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 55);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_4_For_27_Template_button_click_6_listener() {
      const alert_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.panel.dismissAlert(alert_r11));
    });
    \u0275\u0275element(7, "app-pao-icon", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_15_0;
    const alert_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("banner banner--" + ((tmp_11_0 = alert_r11.level) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "info"));
    \u0275\u0275advance();
    \u0275\u0275property("name", alert_r11.level === "info" || !alert_r11.level ? "info" : "alert")("size", 20);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(alert_r11.text);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.since(alert_r11)) ? 5 : -1, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
  }
}
function PaoPanelShellComponent_Case_4_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-pao-health-card", 57);
    \u0275\u0275listener("asked", function PaoPanelShellComponent_Case_4_Conditional_30_Template_app_pao_health_card_asked_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.healthOpen.set(false));
    });
    \u0275\u0275elementEnd();
  }
}
function PaoPanelShellComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "header", 25)(2, "div", 26)(3, "span", 27);
    \u0275\u0275text(4, "P");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28)(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 29)(11, "button", 30);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_4_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.signOut());
    });
    \u0275\u0275element(12, "app-pao-icon", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 32)(14, "button", 33);
    \u0275\u0275listener("click", function PaoPanelShellComponent_Case_4_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.healthOpen.set(true));
    });
    \u0275\u0275element(15, "span", 34);
    \u0275\u0275elementStart(16, "span", 35);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "app-pao-icon", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, PaoPanelShellComponent_Case_4_Conditional_19_Template, 3, 3, "button", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "nav", 38);
    \u0275\u0275repeaterCreate(21, PaoPanelShellComponent_Case_4_For_22_Template, 6, 5, "a", 39, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "main", 40);
    \u0275\u0275template(24, PaoPanelShellComponent_Case_4_Conditional_24_Template, 9, 3, "section", 41)(25, PaoPanelShellComponent_Case_4_Conditional_25_Template, 5, 1, "section", 42);
    \u0275\u0275repeaterCreate(26, PaoPanelShellComponent_Case_4_For_27_Template, 8, 7, "section", 43, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275element(28, "router-outlet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "app-pao-sheet", 44);
    \u0275\u0275listener("closed", function PaoPanelShellComponent_Case_4_Template_app_pao_sheet_closed_29_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.healthOpen.set(false));
    });
    \u0275\u0275template(30, PaoPanelShellComponent_Case_4_Conditional_30_Template, 1, 0, "app-pao-health-card", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--pp-dock", ctx_r1.keyboardOpen() ? ctx_r1.keyboard() + "px" : null);
    \u0275\u0275classProp("app--keyboard", ctx_r1.keyboardOpen());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.account.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.account.handle);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", "Cerrar sesi\xF3n (" + ((tmp_5_0 = ctx_r1.panel.userEmail()) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "") + ")");
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("status status--" + ctx_r1.chip().level);
    \u0275\u0275attribute("aria-label", ctx_r1.chip().text + ". Ver el estado");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.chip().text);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.panel.stopAll() ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.tabs);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.panel.stopAll() ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.panel.syncError() ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.panel.alerts());
    \u0275\u0275advance(3);
    \u0275\u0275property("open", ctx_r1.healthOpen());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.healthOpen() ? 30 : -1);
  }
}
var KEYBOARD_MIN_PX = 120;
var PaoPanelShellComponent = class _PaoPanelShellComponent {
  constructor() {
    this.auth = inject(BookingsAuthService);
    this.confirm = inject(ConfirmService);
    this.seo = inject(SeoService);
    this.destroyRef = inject(DestroyRef);
    this.panel = inject(PaoPanelService);
    this.account = PAO_ACCOUNT;
    this.tabs = [
      { path: "comentarios", label: "Comentarios", icon: "comment" },
      { path: "ideas", label: "Ideas", icon: "bulb" },
      { path: "trabajos", label: "Trabajos", icon: "clock" },
      { path: "numeros", label: "N\xFAmeros", icon: "chart" },
      { path: "chat", label: "Chat", icon: "sparkle" }
    ];
    this.email = signal("");
    this.linkSent = signal(false);
    this.returnPath = new URL(PAO_PANEL_PATH, document.baseURI).pathname;
    this.keyboard = signal(0);
    this.keyboardOpen = computed(() => this.keyboard() > KEYBOARD_MIN_PX);
    this.healthOpen = signal(false);
    this.chip = computed(() => {
      const seen = this.panel.lastSeen();
      if (!this.panel.macOnline()) {
        return { level: "bad", text: seen === null ? "Mac sin conexi\xF3n" : `Mac sin conexi\xF3n desde ${clock(seen)}` };
      }
      switch (this.panel.healthLevel()) {
        case "bad":
          return { level: "bad", text: "Mac en l\xEDnea \xB7 hay problemas" };
        case "warn":
          return { level: "warn", text: "Mac en l\xEDnea \xB7 hay avisos" };
        default:
          return { level: "ok", text: "Mac en l\xEDnea" };
      }
    });
    afterNextRender(() => {
      const vv = window.visualViewport;
      if (!vv)
        return;
      const update = () => this.keyboard.set(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
      vv.addEventListener("resize", update);
      vv.addEventListener("scroll", update);
      this.destroyRef.onDestroy(() => {
        vv.removeEventListener("resize", update);
        vv.removeEventListener("scroll", update);
      });
    });
  }
  ngOnInit() {
    this.seo.setPage("pao-panel");
  }
  badge(path) {
    if (path === "comentarios")
      return this.panel.commentsToApprove();
    if (path === "chat")
      return this.panel.chatUnreadCount();
    return 0;
  }
  since(alert) {
    const at = alert.at ? Date.parse(alert.at) : NaN;
    return Number.isNaN(at) ? "" : relativeTime(at, this.panel.now());
  }
  // ── Actions ───────────────────────────────────────────────────────────────────
  signInWithGoogle() {
    void this.auth.signInWithGoogle(this.returnPath);
  }
  sendLink() {
    return __async(this, null, function* () {
      const address = this.email().trim();
      if (!address)
        return;
      yield this.auth.signIn(address, this.returnPath);
      this.linkSent.set(true);
    });
  }
  stopAll() {
    return __async(this, null, function* () {
      const ok = yield this.confirm.ask({
        title: "\xBFParar todo?",
        message: `Claude dejar\xE1 de publicar, invitar y correr trabajos en ${this.account.handle} hasta que le digas que reanude. Lo que ya est\xE1 publicado no se borra.`,
        confirmLabel: "S\xED, parar todo",
        cancelLabel: "Cancelar",
        danger: true
      });
      if (ok)
        yield this.panel.stopEverything();
    });
  }
  resumeAll() {
    return this.panel.resumeEverything();
  }
  static {
    this.\u0275fac = function PaoPanelShellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoPanelShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoPanelShellComponent, selectors: [["app-pao-panel-shell"]], features: [\u0275\u0275ProvidersFeature([PaoPanelService, PaoReplyDrafts])], decls: 7, vars: 1, consts: [[1, "gate"], [1, "app", 3, "app--keyboard", "--pp-dock"], ["role", "status", "aria-label", "Cargando", 1, "spinner"], [1, "gate__card"], [1, "gate__mark"], [1, "gate__title"], [1, "gate__text"], ["type", "button", 1, "btn", "btn--ghost", "gate__btn", 3, "click"], ["viewBox", "0 0 24 24", "width", "18", "height", "18", "aria-hidden", "true"], ["fill", "#4285F4", "d", "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"], ["fill", "#34A853", "d", "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"], ["fill", "#FBBC05", "d", "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"], ["fill", "#EA4335", "d", "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"], [1, "gate__divider"], [1, "gate__form"], ["role", "status", 1, "gate__sent"], [1, "gate__form", 3, "ngSubmit"], ["type", "email", "name", "email", "autocomplete", "email", "inputmode", "email", "placeholder", "tu@correo.com", "aria-label", "Correo electr\xF3nico", 1, "gate__input", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn--primary", "gate__btn", 3, "disabled"], [1, "gate__mark", "gate__mark--muted"], ["name", "user", 3, "size"], ["name", "alert", 3, "size"], [1, "gate__detail"], ["type", "button", 1, "btn", "btn--primary", "gate__btn", 3, "click"], [1, "app"], [1, "top"], [1, "top__brand"], ["aria-hidden", "true", 1, "top__avatar"], [1, "top__who"], [1, "top__user"], ["type", "button", "aria-label", "Cerrar sesi\xF3n", 1, "top__icon-btn", 3, "click", "title"], ["name", "logout", 3, "size"], [1, "top__status"], ["type", "button", "aria-haspopup", "dialog", 1, "status", 3, "click"], [1, "status__dot"], [1, "status__text"], ["name", "chevron-down", 3, "size"], ["type", "button", 1, "btn", "btn--danger", "top__stop", 3, "disabled"], ["aria-label", "Secciones del panel", 1, "nav"], ["routerLinkActive", "nav__item--active", 1, "nav__item", 3, "routerLink"], [1, "main"], ["role", "alert", 1, "banner", "banner--stop"], ["role", "status", 1, "banner", "banner--warn"], ["role", "status", 3, "class"], ["title", "Estado", 3, "closed", "open"], ["flat", ""], ["type", "button", 1, "btn", "btn--danger", "top__stop", 3, "click", "disabled"], ["name", "stop", 3, "size"], [1, "nav__icon"], [3, "name", "size"], [1, "count-badge", "nav__badge"], [1, "nav__label"], [1, "banner__text"], ["type", "button", 1, "btn", "btn--primary", "banner__btn", 3, "click", "disabled"], ["role", "status"], ["type", "button", "aria-label", "Quitar aviso", 1, "banner__close", 3, "click"], ["name", "x", 3, "size"], ["flat", "", 3, "asked"]], template: function PaoPanelShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PaoPanelShellComponent_Case_0_Template, 2, 0, "div", 0)(1, PaoPanelShellComponent_Case_1_Template, 20, 2, "div", 0)(2, PaoPanelShellComponent_Case_2_Template, 13, 2, "div", 0)(3, PaoPanelShellComponent_Case_3_Template, 13, 2, "div", 0)(4, PaoPanelShellComponent_Case_4_Template, 31, 18, "div", 1);
        \u0275\u0275element(5, "app-toast-host")(6, "app-confirm-host");
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.panel.access()) === "checking" ? 0 : tmp_0_0 === "signed-out" ? 1 : tmp_0_0 === "denied" ? 2 : tmp_0_0 === "error" ? 3 : tmp_0_0 === "granted" ? 4 : -1);
      }
    }, dependencies: [
      FormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      NgModel,
      NgForm,
      RouterLink,
      RouterLinkActive,
      RouterOutlet,
      PaoHealthCardComponent,
      PaoIconComponent,
      PaoSheetComponent,
      ToastHostComponent,
      ConfirmHostComponent
    ], styles: ['\n\n@keyframes _ngcontent-%COMP%_pp-shimmer {\n  to {\n    background-position: -200% 0;\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.gate[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  box-sizing: border-box;\n  background: var(--color-bg-light);\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n}\n.gate__card[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  padding: 28px 24px;\n  width: 100%;\n  max-width: 380px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n}\n.gate__mark[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  margin: 0 auto;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 20px;\n  font-weight: 800;\n}\n.gate__mark--muted[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n}\n.gate__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 21px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.gate__text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n}\n.gate__detail[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-text-muted);\n  overflow-wrap: anywhere;\n}\n.gate__btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  width: 100%;\n}\n.gate__divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--color-text-light);\n}\n.gate__divider[_ngcontent-%COMP%]::before, \n.gate__divider[_ngcontent-%COMP%]::after {\n  content: "";\n  flex: 1;\n  height: 1px;\n  background: var(--color-border);\n}\n.gate__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.gate__input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  min-height: 44px;\n  max-height: 260px;\n  padding: 10px 12px;\n  border: 1.5px solid var(--color-border);\n  border-radius: var(--radius-md);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.45;\n  text-align: left;\n  resize: none;\n}\n.gate__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.gate__input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n@media (max-width: 560px) {\n  .gate__input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.gate__sent[_ngcontent-%COMP%] {\n  padding: 14px;\n  border-radius: var(--radius-md);\n  border: 1px solid var(--color-success-border);\n  background: var(--color-success-bg);\n  color: var(--color-success);\n  font-size: 14px;\n  font-weight: 500;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 2.5px solid var(--color-border);\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .spinner[_ngcontent-%COMP%] {\n    animation-duration: 2s;\n  }\n}\n.app[_ngcontent-%COMP%] {\n  --pp-tabbar-h: 60px;\n  --pp-top-h: 68px;\n  --pp-nav-w: 0px;\n  --pp-dock: calc(var(--pp-tabbar-h) + env(safe-area-inset-bottom, 0px));\n  min-height: 100dvh;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  grid-template-areas: "top" "main";\n  grid-template-rows: auto 1fr;\n  background: var(--color-bg-light);\n  color: var(--color-text-base);\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n}\n.top[_ngcontent-%COMP%] {\n  grid-area: top;\n  position: sticky;\n  top: 0;\n  z-index: 40;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  grid-template-areas: "brand user" "status status";\n  align-items: center;\n  gap: 8px 10px;\n  padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 10px;\n  background: var(--color-bg);\n  border-bottom: 1px solid var(--color-border);\n}\n.top__brand[_ngcontent-%COMP%] {\n  grid-area: brand;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.top__avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  flex: none;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-weight: 800;\n}\n.top__who[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.25;\n}\n.top__who[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--color-text-base);\n}\n.top__who[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.top__who[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.top__who[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.top__user[_ngcontent-%COMP%] {\n  grid-area: user;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.top__icon-btn[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 50%;\n  background: none;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n}\n.top__icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.top__status[_ngcontent-%COMP%] {\n  grid-area: status;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.status[_ngcontent-%COMP%] {\n  --pill-py: 7px;\n  --pill-px: 12px;\n  --pill-fs: 13px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n  min-width: 0;\n  min-height: 40px;\n  line-height: 1.3;\n  text-align: left;\n  font-family: inherit;\n  white-space: normal;\n  cursor: pointer;\n}\n.status--ok[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-success-border);\n  background: var(--color-success-bg);\n  color: var(--color-success);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.status--warn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-warning-border);\n  background: var(--color-warning-bg);\n  color: var(--color-warning);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.status--bad[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: var(--pill-py, 3px) var(--pill-px, 10px);\n  border-radius: 999px;\n  border: 1px solid var(--color-danger-border);\n  background: var(--color-danger-bg);\n  color: var(--color-danger-dark);\n  font-size: var(--pill-fs, 12px);\n  font-weight: 600;\n  line-height: 1.4;\n}\n.status__dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  flex: none;\n  border-radius: 50%;\n  background: currentColor;\n}\n.status__text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.top__stop[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  flex: none;\n  padding-left: 14px;\n  padding-right: 14px;\n}\n.nav[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 30;\n  display: flex;\n  height: calc(var(--pp-tabbar-h) + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background: var(--color-bg);\n  border-top: 1px solid var(--color-border);\n}\n.app--keyboard[_ngcontent-%COMP%]   .nav[_ngcontent-%COMP%] {\n  display: none;\n}\n.nav__item[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  color: var(--color-text-muted);\n  font-size: 11px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.nav__item[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-base);\n}\n.nav__item--active[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.nav__item--active[_ngcontent-%COMP%]   .nav__icon[_ngcontent-%COMP%] {\n  background: var(--color-primary-shadow);\n}\n.nav__icon[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  padding: 4px 18px;\n  border-radius: 999px;\n  transition: background var(--transition);\n}\n.nav__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -4px;\n  right: 4px;\n}\n.main[_ngcontent-%COMP%] {\n  grid-area: main;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  max-width: 1040px;\n  min-width: 0;\n  margin: 0 auto;\n  box-sizing: border-box;\n  padding: 14px 14px calc(var(--pp-dock) + 24px);\n}\n.banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  border: 1px solid var(--color-info-border);\n  border-radius: var(--radius-xl);\n  background: var(--color-info-bg);\n  color: var(--color-info);\n  font-size: 14px;\n  line-height: 1.4;\n}\n.banner--warn[_ngcontent-%COMP%] {\n  background: var(--color-warning-bg);\n  border-color: var(--color-warning-border);\n  color: var(--color-warning);\n}\n.banner--urgent[_ngcontent-%COMP%], \n.banner--stop[_ngcontent-%COMP%] {\n  background: var(--color-danger-bg);\n  border-color: var(--color-danger-border);\n  color: var(--color-danger-dark);\n}\n.banner--stop[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  align-items: center;\n}\n.banner__text[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  overflow-wrap: anywhere;\n}\n.banner__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.banner__text[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  font-size: 12px;\n  opacity: 0.8;\n}\n.banner__btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  justify-content: center;\n  flex: none;\n}\n.banner__close[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  margin: -6px -8px -6px 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  border: 0;\n  border-radius: 50%;\n  background: none;\n  color: inherit;\n  cursor: pointer;\n}\n.banner__close[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n@media (min-width: 960px) {\n  .app[_ngcontent-%COMP%] {\n    --pp-dock: 0px;\n    --pp-nav-w: 232px;\n    grid-template-columns: var(--pp-nav-w) minmax(0, 1fr);\n    grid-template-areas: "top top" "nav main";\n  }\n  .top[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) auto auto;\n    grid-template-areas: "brand status user";\n    height: var(--pp-top-h);\n    box-sizing: border-box;\n    padding: 0 24px;\n    gap: 16px;\n  }\n  .top__status[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n  .status[_ngcontent-%COMP%] {\n    white-space: nowrap;\n  }\n  .nav[_ngcontent-%COMP%] {\n    grid-area: nav;\n    position: sticky;\n    top: var(--pp-top-h);\n    align-self: start;\n    z-index: 20;\n    flex-direction: column;\n    gap: 4px;\n    height: calc(100dvh - var(--pp-top-h));\n    padding: 16px 12px;\n    border-top: 0;\n    border-right: 1px solid var(--color-border);\n  }\n  .nav__item[_ngcontent-%COMP%] {\n    flex: none;\n    flex-direction: row;\n    justify-content: flex-start;\n    gap: 12px;\n    padding: 6px 12px;\n    border-radius: var(--radius-md);\n    font-size: 14px;\n  }\n  .nav__item[_ngcontent-%COMP%]:hover {\n    background: var(--color-bg-muted);\n  }\n  .nav__item--active[_ngcontent-%COMP%] {\n    background: var(--color-primary-shadow);\n  }\n  .nav__item--active[_ngcontent-%COMP%]   .nav__icon[_ngcontent-%COMP%] {\n    background: none;\n  }\n  .nav__icon[_ngcontent-%COMP%] {\n    padding: 4px 0;\n  }\n  .nav__badge[_ngcontent-%COMP%] {\n    top: -4px;\n    right: -14px;\n  }\n  .main[_ngcontent-%COMP%] {\n    padding: 20px 28px 48px;\n  }\n}\n/*# sourceMappingURL=pao-panel-shell.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoPanelShellComponent, { className: "PaoPanelShellComponent", filePath: "src/app/pao-panel/shell/pao-panel-shell.component.ts", lineNumber: 43 });
})();
export {
  PaoPanelShellComponent
};
//# sourceMappingURL=chunk-ZNW7MPCY.js.map
