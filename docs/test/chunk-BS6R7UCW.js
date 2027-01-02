import {
  WRAPPED_YEAR,
  wrappedOpen
} from "./chunk-OIN2YIJS.js";
import {
  version
} from "./chunk-A66JAH54.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  MapBridgeService
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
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
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  UserDataService,
  getNextLevel
} from "./chunk-UPGHHYZC.js";
import {
  NotificationService
} from "./chunk-SXDD54F3.js";
import {
  AuthService
} from "./chunk-ZXRMPE5C.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import {
  CommunityError
} from "./chunk-QD6JTEKE.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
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
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  DecimalPipe,
  DestroyRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  isPlatformBrowser,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/me/me-page.component.ts
var _c0 = (a0) => ({ t: a0 });
var _c1 = (a0) => ({ id: a0 });
var _c2 = () => ({ who: "mates" });
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
function MePageComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275element(1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.pct(), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind1(4, 5, ctx_r1.userData.xp()), " XP \xB7 ", \u0275\u0275pipeBind1(5, 7, ctx_r1.toGo()), " to ", ctx.name, "");
  }
}
function MePageComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(2, 1, ctx_r1.userData.xp()), " XP \xB7 the top level");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "small");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.visited().length, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", ctx_r1.totalPlaces, "");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 31);
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const s_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", s_r3.reviews, " ");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 31);
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const s_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", s_r3.photos, " ");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 31);
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const s_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", s_r3.photosPending, " waiting");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const s_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", s_r3.likes, " ");
  }
}
function MePageComponent_Conditional_2_Conditional_11_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 31);
  }
}
function MePageComponent_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 30)(3, "strong");
    \u0275\u0275template(4, MePageComponent_Conditional_2_Conditional_11_Conditional_4_Template, 3, 2)(5, MePageComponent_Conditional_2_Conditional_11_Conditional_5_Template, 1, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "visited");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 30)(9, "strong");
    \u0275\u0275template(10, MePageComponent_Conditional_2_Conditional_11_Conditional_10_Template, 1, 1)(11, MePageComponent_Conditional_2_Conditional_11_Conditional_11_Template, 1, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "reviews");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 30)(15, "strong");
    \u0275\u0275template(16, MePageComponent_Conditional_2_Conditional_11_Conditional_16_Template, 1, 1)(17, MePageComponent_Conditional_2_Conditional_11_Conditional_17_Template, 1, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, "photos");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, MePageComponent_Conditional_2_Conditional_11_Conditional_20_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 30)(22, "strong");
    \u0275\u0275template(23, MePageComponent_Conditional_2_Conditional_11_Conditional_23_Template, 1, 1)(24, MePageComponent_Conditional_2_Conditional_11_Conditional_24_Template, 1, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "likes");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r4 = \u0275\u0275storeLet(\u0275\u0275nextContext(2).stats());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-busy", !s_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(s_r4 ? 4 : 5);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(s_r4 ? 10 : 11);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(s_r4 ? 16 : 17);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((s_r4 == null ? null : s_r4.photosPending) ? 20 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(s_r4 ? 23 : 24);
  }
}
function MePageComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21)(1, "span", 33);
    \u0275\u0275element(2, "app-icon", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Your year on the map, and what kind of explorer you are");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "app-icon", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Your Malta ", ctx_r1.wrappedYear, " Wrapped");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
  }
}
function MePageComponent_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.visited().length, " ", ctx_r1.visited().length === 1 ? "stamp" : "stamps", " \xB7 ");
  }
}
function MePageComponent_Conditional_2_Conditional_23_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.tagsWaiting().length);
  }
}
function MePageComponent_Conditional_2_Conditional_23_For_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 40);
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function MePageComponent_Conditional_2_Conditional_23_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "a", 39);
    \u0275\u0275template(2, MePageComponent_Conditional_2_Conditional_23_For_7_Conditional_2_Template, 1, 1, "img", 40);
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 41);
    \u0275\u0275listener("click", function MePageComponent_Conditional_2_Conditional_23_For_7_Template_button_click_7_listener() {
      const t_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.answerTag(t_r6, true));
    });
    \u0275\u0275text(8, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 42);
    \u0275\u0275listener("click", function MePageComponent_Conditional_2_Conditional_23_For_7_Template_button_click_9_listener() {
      const t_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.answerTag(t_r6, false));
    });
    \u0275\u0275element(10, "app-icon", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const t_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(7, _c0, t_r6.token));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = ctx_r1.tagThumb(t_r6)) ? 2 : -1, tmp_13_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.firstOf(t_r6.tagger.name));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" tagged you at ", t_r6.title, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.tagBusy() === t_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.tagBusy() === t_r6.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function MePageComponent_Conditional_2_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function MePageComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "div", 4)(2, "h3");
    \u0275\u0275element(3, "app-icon", 36);
    \u0275\u0275text(4, " Were you there? ");
    \u0275\u0275template(5, MePageComponent_Conditional_2_Conditional_23_Conditional_5_Template, 2, 1, "span", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(6, MePageComponent_Conditional_2_Conditional_23_For_7_Template, 11, 9, "div", 38, _forTrack0);
    \u0275\u0275template(8, MePageComponent_Conditional_2_Conditional_23_Conditional_8_Template, 2, 1, "p", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tagsWaiting().length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.tagsWaiting());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.tagNote()) ? 8 : -1, tmp_5_0);
  }
}
function MePageComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function MePageComponent_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.levelsModal.open());
    });
    \u0275\u0275element(1, "app-user-avatar", 13);
    \u0275\u0275elementStart(2, "span", 14)(3, "span", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275element(6, "app-icon", 17);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, MePageComponent_Conditional_2_Conditional_8_Template, 6, 9)(9, MePageComponent_Conditional_2_Conditional_9_Template, 3, 3, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "app-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, MePageComponent_Conditional_2_Conditional_11_Template, 27, 7, "div", 20)(12, MePageComponent_Conditional_2_Conditional_12_Template, 9, 3, "a", 21);
    \u0275\u0275elementStart(13, "a", 22)(14, "span", 23);
    \u0275\u0275element(15, "app-icon", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 25)(17, "strong");
    \u0275\u0275text(18, "Your Malta Passport");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275template(20, MePageComponent_Conditional_2_Conditional_20_Template, 1, 2);
    \u0275\u0275text(21, " share it as a story");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(22, "app-icon", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, MePageComponent_Conditional_2_Conditional_23_Template, 9, 3, "section", 3);
    \u0275\u0275elementStart(24, "a", 27);
    \u0275\u0275element(25, "app-icon", 28);
    \u0275\u0275text(26, " See where you rank ");
    \u0275\u0275element(27, "app-icon", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", ctx_r1.auth.userPhotoURL())("displayName", ctx_r1.auth.userDisplayName())("level", ctx_r1.level().id)("isAdmin", ctx_r1.userData.isAdmin())("clickable", false);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.auth.userDisplayName());
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.level().icon)("size", 13)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.level().name, " \xB7 Level ", ctx_r1.level().id, "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = ctx_r1.next()) ? 8 : 9, tmp_11_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.statsFailed() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.wrappedOpen ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.stats() ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tagsWaiting().length || ctx_r1.tagNote() ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
  }
}
function MePageComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "app-explorer-faces");
    \u0275\u0275elementStart(2, "h2", 44);
    \u0275\u0275text(3, "Join the Malta Map explorers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 45);
    \u0275\u0275text(5, "Free, with Google or your email. It takes ten seconds.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "app-benefits-list");
    \u0275\u0275elementStart(7, "button", 46);
    \u0275\u0275listener("click", function MePageComponent_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.auth.openLoginModal("Join the Malta Map explorers"));
    });
    \u0275\u0275text(8, "Sign in");
    \u0275\u0275elementEnd()();
  }
}
function MePageComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6);
    \u0275\u0275text(1, "See all");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function MePageComponent_Conditional_10_For_2_Template_button_click_0_listener() {
      const loc_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openPlace(loc_r9));
    });
    \u0275\u0275element(1, "img", 49);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const loc_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_11_0 = loc_r9.card) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : loc_r9.img, \u0275\u0275sanitizeUrl)("alt", loc_r9.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(loc_r9.title);
  }
}
function MePageComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, MePageComponent_Conditional_10_For_2_Template, 4, 3, "button", 47, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.saved());
  }
}
function MePageComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Tap the bookmark on any place to keep it here.");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_12_Conditional_5_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275element(1, "app-icon", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 3);
  }
}
function MePageComponent_Conditional_12_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Conditional_5_For_2_Template_button_click_0_listener() {
      const v_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openPlace(v_r12.location));
    });
    \u0275\u0275element(1, "img", 49);
    \u0275\u0275template(2, MePageComponent_Conditional_12_Conditional_5_For_2_Conditional_2_Template, 2, 2, "span", 70);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const v_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_12_0 = v_r12.location.card) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : v_r12.location.img, \u0275\u0275sanitizeUrl)("alt", v_r12.location.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(v_r12.onsite ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(v_r12.location.title);
  }
}
function MePageComponent_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, MePageComponent_Conditional_12_Conditional_5_For_2_Template, 5, 4, "button", 47, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.visited());
  }
}
function MePageComponent_Conditional_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, `Been somewhere on the map? Open it and tap "I've been here".`);
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275element(1, "app-icon", 76);
    \u0275\u0275text(2, " Waiting");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 2.6);
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275text(1, "Hidden");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 77);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const sp_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("size", 11)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sp_r13.likeCount, " ");
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 78);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const sp_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("size", 11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sp_r13.commentCount, " ");
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 75);
    \u0275\u0275template(1, MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Conditional_1_Template, 2, 3)(2, MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Conditional_2_Template, 2, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sp_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(sp_r13.likeCount ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sp_r13.commentCount ? 2 : -1);
  }
}
function MePageComponent_Conditional_12_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 72);
    \u0275\u0275element(1, "img", 49);
    \u0275\u0275template(2, MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_2_Template, 3, 2, "span", 73)(3, MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_3_Template, 2, 0, "span", 74)(4, MePageComponent_Conditional_12_Conditional_14_For_2_Conditional_4_Template, 3, 2, "span", 75);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sp_r13 = ctx.$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(5, _c1, sp_r13.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", sp_r13.thumbUrl, \u0275\u0275sanitizeUrl)("alt", sp_r13.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(sp_r13.pending ? 2 : sp_r13.hidden ? 3 : sp_r13.likeCount || sp_r13.commentCount ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(sp_r13.title);
  }
}
function MePageComponent_Conditional_12_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, MePageComponent_Conditional_12_Conditional_14_For_2_Template, 7, 7, "a", 72, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.stats().spots);
  }
}
function MePageComponent_Conditional_12_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Found somewhere in Malta that's not on the map? Tap that point on the map, or ");
    \u0275\u0275elementStart(2, "a", 52);
    \u0275\u0275text(3, "add a spot");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " with your photo.");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_12_Conditional_16_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mm_r14 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(mm_r14.mates.length);
  }
}
function MePageComponent_Conditional_12_Conditional_16_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "a", 81);
    \u0275\u0275element(2, "app-user-avatar", 82);
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " added you");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 41);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Conditional_16_For_9_Template_button_click_7_listener() {
      const m_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addBack(m_r16));
    });
    \u0275\u0275text(8, "Add back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 83);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Conditional_16_For_9_Template_button_click_9_listener() {
      const m_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.notNow(m_r16));
    });
    \u0275\u0275element(10, "app-icon", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const m_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(10, _c1, m_r16.id));
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_14_0 = m_r16.photo) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "")("displayName", m_r16.name)("level", m_r16.level)("isAdmin", m_r16.admin)("clickable", false);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r16.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.mateBusy() === m_r16.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.mateBusy() === m_r16.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function MePageComponent_Conditional_12_Conditional_16_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 84);
    \u0275\u0275element(1, "app-user-avatar", 85);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const m_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(7, _c1, m_r17.id));
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_15_0 = m_r17.photo) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : "")("displayName", m_r17.name)("level", m_r17.level)("isAdmin", m_r17.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.firstOf(m_r17.name));
  }
}
function MePageComponent_Conditional_12_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275repeaterCreate(1, MePageComponent_Conditional_12_Conditional_16_Conditional_10_For_2_Template, 4, 9, "a", 84, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mm_r14 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(mm_r14.mates);
  }
}
function MePageComponent_Conditional_12_Conditional_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mm_r14 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Waiting for ", mm_r14.added.length === 1 ? ctx_r1.firstOf(mm_r14.added[0].name) : mm_r14.added.length + " explorers", " to add you back.");
  }
}
function MePageComponent_Conditional_12_Conditional_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Open an explorer's passport and add them as a Malta Mate. Their new spots and photos show up in your Mates feed.");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_12_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "div", 4)(2, "h3");
    \u0275\u0275element(3, "app-icon", 62);
    \u0275\u0275text(4, " Malta Mates ");
    \u0275\u0275template(5, MePageComponent_Conditional_12_Conditional_16_Conditional_5_Template, 2, 1, "span", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 79);
    \u0275\u0275text(7, "Mates feed");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(8, MePageComponent_Conditional_12_Conditional_16_For_9_Template, 11, 12, "div", 38, _forTrack0);
    \u0275\u0275template(10, MePageComponent_Conditional_12_Conditional_16_Conditional_10_Template, 3, 0, "div", 80)(11, MePageComponent_Conditional_12_Conditional_16_Conditional_11_Template, 2, 1, "p", 8)(12, MePageComponent_Conditional_12_Conditional_16_Conditional_12_Template, 2, 0, "p", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mm_r14 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(mm_r14.mates.length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(6, _c2));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(mm_r14.addedYou);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(mm_r14.mates.length ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(mm_r14.added.length ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(mm_r14.mates.length <= 1 && !mm_r14.addedYou.length ? 12 : -1);
  }
}
function MePageComponent_Conditional_12_Conditional_17_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" +", ctx_r1.referXp(), " XP when they join with your link ");
  }
}
function MePageComponent_Conditional_12_Conditional_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Share your link ");
  }
}
function MePageComponent_Conditional_12_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 86);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyInvite());
    });
    \u0275\u0275elementStart(1, "span", 87);
    \u0275\u0275element(2, "app-icon", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 89)(4, "span", 90);
    \u0275\u0275text(5, "Invite a friend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 91);
    \u0275\u0275template(7, MePageComponent_Conditional_12_Conditional_17_Conditional_7_Template, 1, 1)(8, MePageComponent_Conditional_12_Conditional_17_Conditional_8_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 92);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.referXp() ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.copied() ? "Copied" : "Share");
  }
}
function MePageComponent_Conditional_12_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.notifications.unreadCount());
  }
}
function MePageComponent_Conditional_12_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 65);
    \u0275\u0275element(1, "app-icon", 93);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Admin panel");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-icon", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
  }
}
function MePageComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 3)(1, "div", 4)(2, "h3");
    \u0275\u0275element(3, "app-icon", 50);
    \u0275\u0275text(4, " Places you've been");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, MePageComponent_Conditional_12_Conditional_5_Template, 3, 0, "div", 7)(6, MePageComponent_Conditional_12_Conditional_6_Template, 2, 0, "p", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "section", 3)(8, "div", 4)(9, "h3");
    \u0275\u0275element(10, "app-icon", 51);
    \u0275\u0275text(11, " Spots you found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "a", 52);
    \u0275\u0275text(13, "Add a spot");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, MePageComponent_Conditional_12_Conditional_14_Template, 3, 0, "div", 7)(15, MePageComponent_Conditional_12_Conditional_15_Template, 5, 0, "p", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, MePageComponent_Conditional_12_Conditional_16_Template, 13, 7, "section", 3)(17, MePageComponent_Conditional_12_Conditional_17_Template, 11, 3, "button", 53);
    \u0275\u0275elementStart(18, "nav", 54)(19, "a", 55);
    \u0275\u0275element(20, "app-icon", 56);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, MePageComponent_Conditional_12_Conditional_23_Template, 2, 1, "span", 57);
    \u0275\u0275element(24, "app-icon", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 59);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleUpdates());
    });
    \u0275\u0275element(26, "app-icon", 60);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28, "Email me new spots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 61);
    \u0275\u0275element(30, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 59);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleTagEmails());
    });
    \u0275\u0275element(32, "app-icon", 62);
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34, "Email me when a mate tags me");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 61);
    \u0275\u0275element(36, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 63);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editProfileModal.open("edit"));
    });
    \u0275\u0275element(38, "app-icon", 64);
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "Edit profile");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "app-icon", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275template(42, MePageComponent_Conditional_12_Conditional_42_Template, 5, 2, "a", 65);
    \u0275\u0275elementStart(43, "a", 66);
    \u0275\u0275element(44, "app-icon", 62);
    \u0275\u0275elementStart(45, "span");
    \u0275\u0275text(46, "Malta explorers on Facebook");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "app-icon", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 68);
    \u0275\u0275listener("click", function MePageComponent_Conditional_12_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signOut());
    });
    \u0275\u0275element(49, "app-icon", 69);
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51, "Sign out");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.visited().length ? 5 : 6);
    \u0275\u0275advance(5);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.stats()) == null ? null : tmp_4_0.spots == null ? null : tmp_4_0.spots.length) ? 14 : ctx_r1.stats() ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.mates()) ? 16 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.userData.referralLink() ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.notifications.unreadCount() > 0 ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-checked", ctx_r1.userData.receiveUpdates());
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("on", ctx_r1.userData.receiveUpdates());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-checked", ctx_r1.userData.emailTags());
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("on", ctx_r1.userData.emailTags());
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.userData.isAdmin() ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.facebookGroup, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.signOutState() !== "idle");
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
  }
}
function MePageComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 9)(1, "a", 66);
    \u0275\u0275element(2, "app-icon", 62);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Malta explorers on Facebook");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "app-icon", 67);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.facebookGroup, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
  }
}
function MePageComponent_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 95);
    \u0275\u0275elementStart(1, "p", 96);
    \u0275\u0275text(2, "Signing you out...");
    \u0275\u0275elementEnd();
  }
}
function MePageComponent_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275element(1, "app-icon", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 96);
    \u0275\u0275text(3, "Signed out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 98);
    \u0275\u0275text(5, "See you next time!");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 22)("stroke", 2.8);
  }
}
function MePageComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-modal", 11)(1, "div", 94);
    \u0275\u0275template(2, MePageComponent_Conditional_16_Conditional_2_Template, 3, 0)(3, MePageComponent_Conditional_16_Conditional_3_Template, 6, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("showClose", false);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.signOutState() === "busy" ? 2 : 3);
  }
}
var ALL = locations;
var BY_SLUG = new Map(ALL.map((l) => [l.slug, l]));
var FACEBOOK_GROUP = "https://www.facebook.com/groups/880861094358776";
var MePageComponent = class _MePageComponent {
  constructor() {
    this.bridge = inject(MapBridgeService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.notifications = inject(NotificationService);
    this.levelsModal = inject(LevelsModalService);
    this.editProfileModal = inject(EditProfileModalService);
    this.community = inject(CommunityService);
    this.seo = inject(SeoService);
    this.router = inject(Router);
    this.platformId = inject(PLATFORM_ID);
    this.destroyRef = inject(DestroyRef);
    this.version = version;
    this.facebookGroup = FACEBOOK_GROUP;
    this.totalPlaces = ALL.length;
    this.wrappedYear = WRAPPED_YEAR;
    this.wrappedOpen = wrappedOpen();
    this.stats = signal(null);
    this.statsFailed = signal(false);
    this.mates = signal(null);
    this.mateBusy = signal(null);
    this.tagsWaiting = signal([]);
    this.tagBusy = signal(null);
    this.tagNote = signal(null);
    this.copied = signal(false);
    this.signOutState = signal("idle");
    this.level = this.userData.levelInfo;
    this.next = computed(() => getNextLevel(this.level().id));
    this.toGo = computed(() => Math.max(0, (this.next()?.minXp ?? 0) - this.userData.xp()));
    this.pct = computed(() => Math.round(this.userData.xpProgress() * 100));
    this.saved = computed(() => [...this.userData.savedLocations()].map((s) => BY_SLUG.get(s)).filter((l) => !!l));
    this.visited = computed(() => (this.stats()?.visited ?? []).map((v) => __spreadProps(__spreadValues({}, v), { location: BY_SLUG.get(v.slug) })).filter((v) => !!v.location));
    this.referXp = computed(() => this.community.rules().find((r) => r.action === "friend_referred")?.xp ?? 0);
    effect(() => {
      const signedIn = this.auth.isLoggedIn();
      untracked(() => signedIn ? (void this.loadStats(), void this.loadMates(), void this.loadTags()) : (this.stats.set(null), this.statsFailed.set(false), this.mates.set(null), this.tagsWaiting.set([])));
    });
  }
  ngOnInit() {
    this.seo.setPage("me");
    if (!isPlatformBrowser(this.platformId))
      return;
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.openPlace(loc);
    });
  }
  loadStats() {
    return __async(this, null, function* () {
      this.statsFailed.set(false);
      try {
        this.stats.set(yield this.community.myCommunity());
      } catch {
        this.statsFailed.set(true);
      }
    });
  }
  loadMates() {
    return __async(this, null, function* () {
      try {
        this.mates.set(yield this.community.myMates());
      } catch {
        this.mates.set(null);
      }
    });
  }
  loadTags() {
    return __async(this, null, function* () {
      try {
        this.tagsWaiting.set(yield this.community.myTags());
      } catch {
        this.tagsWaiting.set([]);
      }
    });
  }
  /** The tag's photo, or the place's own picture while the photo waits for approval. */
  tagThumb(t) {
    if (t.thumbUrl)
      return t.thumbUrl;
    const loc = t.slug ? BY_SLUG.get(t.slug) : void 0;
    return loc?.thumb ?? loc?.card ?? null;
  }
  answerTag(t, yes) {
    return __async(this, null, function* () {
      this.tagBusy.set(t.id);
      try {
        const r = yield this.community.answerTag(t.token, yes);
        this.tagsWaiting.update((list) => list.filter((x) => x.id !== t.id));
        const who = this.firstOf(t.tagger.name);
        this.tagNote.set(!yes ? `Done. ${who} sees it was not you.` : r.state === "settled" ? `You explored ${t.title} with ${who}.` : `Thanks. It counts once ${who}'s photo is approved.`);
        if (yes && t.kind === "place")
          void this.loadStats();
      } catch (e) {
        this.tagNote.set(e instanceof CommunityError ? e.message : "Something went wrong. Try again.");
        void this.loadTags();
      } finally {
        this.tagBusy.set(null);
      }
    });
  }
  firstOf(name) {
    return name.split(/\s+/)[0];
  }
  // A refused add (a CommunityError) shows no message: the row just stays. Only an unexpected
  // error reloads the list.
  addBack(m) {
    return __async(this, null, function* () {
      this.mateBusy.set(m.id);
      try {
        const status = yield this.community.addMate(m.id);
        this.mates.update((mm) => mm && __spreadProps(__spreadValues({}, mm), {
          addedYou: mm.addedYou.filter((x) => x.id !== m.id),
          mates: status === "mates" ? [...mm.mates, __spreadProps(__spreadValues({}, m), { since: (/* @__PURE__ */ new Date()).toISOString() })] : mm.mates
        }));
      } catch (e) {
        if (!(e instanceof CommunityError))
          void this.loadMates();
      } finally {
        this.mateBusy.set(null);
      }
    });
  }
  /** Turns the add down quietly: they are not told, and can add you again later. */
  notNow(m) {
    return __async(this, null, function* () {
      this.mateBusy.set(m.id);
      try {
        yield this.community.removeMate(m.id);
        this.mates.update((mm) => mm && __spreadProps(__spreadValues({}, mm), { addedYou: mm.addedYou.filter((x) => x.id !== m.id) }));
      } catch {
        void this.loadMates();
      } finally {
        this.mateBusy.set(null);
      }
    });
  }
  openPlace(loc) {
    void this.router.navigate(["/malta/locations", loc.slug], { queryParams: { backTo: "me" } });
  }
  close() {
    void this.router.navigate(["/malta"]);
  }
  copyInvite() {
    return __async(this, null, function* () {
      const link = this.userData.referralLink();
      if (!link)
        return;
      try {
        if (navigator.share) {
          yield navigator.share({ title: "Malta Map", text: "Explore Malta with me on the Malta Map", url: link });
          return;
        }
        yield navigator.clipboard.writeText(link);
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2e3);
      } catch {
      }
    });
  }
  toggleUpdates() {
    this.userData.setReceiveUpdates(!this.userData.receiveUpdates());
  }
  toggleTagEmails() {
    void this.userData.setEmailTags(!this.userData.emailTags());
  }
  signOut() {
    return __async(this, null, function* () {
      if (this.signOutState() !== "idle")
        return;
      this.signOutState.set("busy");
      try {
        yield this.auth.signOut();
        this.signOutState.set("done");
        setTimeout(() => this.signOutState.set("idle"), 1400);
      } catch {
        this.signOutState.set("idle");
      }
    });
  }
  static {
    this.\u0275fac = function MePageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MePageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MePageComponent, selectors: [["app-me-page"]], decls: 17, vars: 8, consts: [["title", "Me", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], [1, "me"], [1, "me-pitch"], [1, "me-sec"], [1, "me-sec__head"], ["name", "bookmark", 3, "size"], ["routerLink", "/malta/saved"], [1, "me-strip"], [1, "me-empty"], ["aria-label", "More", 1, "me-list"], [1, "me-version"], ["maxWidth", "300px", "label", "Signing out", 3, "showClose"], ["type", "button", 1, "me-card", 3, "click"], ["size", "lg", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "me-card__body"], [1, "me-card__name"], [1, "me-card__level"], [3, "name", "size", "stroke"], [1, "me-card__hint"], ["name", "forward", 1, "me-card__chev", 3, "size"], [1, "me-stats"], ["routerLink", "/malta/wrapped", 1, "me-wrapped"], ["routerLink", "/malta/passport", 1, "me-passport"], [1, "me-passport__icon"], ["name", "award", 3, "size"], [1, "me-passport__text"], ["name", "forward", 1, "me-link__chev", 3, "size"], ["routerLink", "/malta/explorers", 1, "me-link", "me-link--soft"], ["name", "trophy", 3, "size"], [1, "me-card__bar"], [1, "me-stat"], [1, "me-stat__wait"], [1, "me-stat__waiting"], [1, "me-wrapped__icon"], ["name", "sparkles", 3, "size"], [1, "me-wrapped__text"], ["name", "tag", 3, "size"], [1, "me-sec__count"], [1, "me-mate-req"], ["routerLink", "/malta/together", 1, "me-mate-req__who", 3, "queryParams"], ["alt", "", "width", "34", "height", "34", "loading", "lazy", 1, "me-tag__thumb", 3, "src"], ["type", "button", 1, "me-mate-req__add", 3, "click", "disabled"], ["type", "button", "aria-label", "Not me", 1, "me-mate-req__no", 3, "click", "disabled"], ["name", "close", 3, "size"], [1, "me-pitch__title"], [1, "me-pitch__sub"], ["type", "button", 1, "me-btn", "me-btn--primary", 3, "click"], ["type", "button", 1, "me-thumb"], ["type", "button", 1, "me-thumb", 3, "click"], ["loading", "lazy", 3, "src", "alt"], ["name", "footprints", 3, "size"], ["name", "camera", 3, "size"], ["routerLink", "/malta/add-spot"], ["type", "button", 1, "me-invite"], ["aria-label", "Account", 1, "me-list"], ["routerLink", "/malta/notifications", 1, "me-row"], ["name", "bell", 3, "size"], [1, "me-row__count"], ["name", "forward", 1, "me-row__chev", 3, "size"], ["type", "button", "role", "switch", 1, "me-row", 3, "click"], ["name", "mail", 3, "size"], [1, "me-switch"], ["name", "users", 3, "size"], ["type", "button", 1, "me-row", 3, "click"], ["name", "edit", 3, "size"], ["routerLink", "/malta/admin", 1, "me-row"], ["target", "_blank", "rel", "noopener", 1, "me-row", 3, "href"], ["name", "external", 1, "me-row__chev", 3, "size"], ["type", "button", 1, "me-row", "me-row--danger", 3, "click", "disabled"], ["name", "logout", 3, "size"], ["title", "Checked in on the spot", 1, "me-thumb__tick"], ["name", "check", 3, "size", "stroke"], ["routerLink", "/malta/spot", 1, "me-thumb", 3, "queryParams"], ["title", "Waiting for approval", 1, "me-thumb__flag"], [1, "me-thumb__flag", "me-thumb__flag--off"], [1, "me-thumb__flag", "me-thumb__flag--soft"], ["name", "clock", 3, "size", "stroke"], ["name", "thumbsUp", 3, "size", "filled"], ["name", "message", 3, "size"], ["routerLink", "/malta/explorers", 3, "queryParams"], [1, "me-mates"], ["routerLink", "/malta/passport", 1, "me-mate-req__who", 3, "queryParams"], ["size", "sm", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], ["type", "button", "aria-label", "Not now", 1, "me-mate-req__no", 3, "click", "disabled"], ["routerLink", "/malta/passport", 1, "me-mate", 3, "queryParams"], ["size", "md", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], ["type", "button", 1, "me-invite", 3, "click"], [1, "me-invite__icon"], ["name", "gift", 3, "size"], [1, "me-invite__text"], [1, "me-invite__title"], [1, "me-invite__sub"], [1, "me-invite__cta"], ["name", "shield", 3, "size"], [1, "me-so"], [1, "me-so__spinner"], [1, "me-so__title"], [1, "me-so__check"], [1, "me-so__sub"]], template: function MePageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function MePageComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.close();
        })("dragStart", function MePageComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function MePageComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function MePageComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function MePageComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function MePageComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function MePageComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275template(2, MePageComponent_Conditional_2_Template, 28, 21)(3, MePageComponent_Conditional_3_Template, 9, 0, "div", 2);
        \u0275\u0275elementStart(4, "section", 3)(5, "div", 4)(6, "h3");
        \u0275\u0275element(7, "app-icon", 5);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, MePageComponent_Conditional_9_Template, 2, 0, "a", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, MePageComponent_Conditional_10_Template, 3, 0, "div", 7)(11, MePageComponent_Conditional_11_Template, 2, 0, "p", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, MePageComponent_Conditional_12_Template, 52, 25)(13, MePageComponent_Conditional_13_Template, 6, 3, "nav", 9);
        \u0275\u0275elementStart(14, "p", 10);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(16, MePageComponent_Conditional_16_Template, 4, 2, "app-modal", 11);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 2 : 3);
        \u0275\u0275advance(5);
        \u0275\u0275property("size", 15);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" Saved ", ctx.auth.isLoggedIn() ? "" : "on this phone", "");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.saved().length ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.saved().length ? 10 : 11);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 12 : 13);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Malta Map v", ctx.version, "");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.signOutState() !== "idle" ? 16 : -1);
      }
    }, dependencies: [DecimalPipe, RouterLink, PanelShellComponent, UserAvatarComponent, IconComponent, BenefitsListComponent, AppModalComponent, ExplorerFacesComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n.me[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 16px 16px 24px;\n}\n.me-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  padding: 14px;\n  border: none;\n  border-radius: 18px;\n  cursor: pointer;\n  text-align: left;\n  background: var(--color-charcoal);\n  color: #fff;\n  font: inherit;\n}\n.me-card__body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.me-card__name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.me-card__level[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n}\n.me-card__bar[_ngcontent-%COMP%] {\n  display: block;\n  height: 6px;\n  margin-top: 4px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n.me-card__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--color-primary);\n  transition: width 0.6s ease;\n}\n.me-card__hint[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.me-card__chev[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.5);\n  flex-shrink: 0;\n}\n.me-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 6px;\n}\n.me-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  padding: 10px 4px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n}\n.me-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--color-text-base);\n  font-variant-numeric: tabular-nums;\n}\n.me-stat[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--color-text-light);\n}\n.me-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-text-muted);\n}\n.me-stat[_ngcontent-%COMP%]   .me-stat__waiting[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  white-space: nowrap;\n}\n.me-stat__wait[_ngcontent-%COMP%] {\n  display: block;\n  width: 22px;\n  height: 18px;\n  margin: 2px 0 3px;\n  border-radius: 6px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--color-bg-muted),\n      var(--color-bg-hover),\n      var(--color-bg-muted));\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_me-wait 1.2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_me-wait {\n  from {\n    background-position: 100% 0;\n  }\n  to {\n    background-position: -100% 0;\n  }\n}\n.me-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: -6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.me-link__chev[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.me-pitch[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 18px 16px 16px;\n  border-radius: 18px;\n  background: var(--color-bg-light);\n}\n.me-pitch[_ngcontent-%COMP%]   app-explorer-faces[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n.me-pitch__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.me-pitch__sub[_ngcontent-%COMP%] {\n  margin: 4px 0 14px;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.me-pitch[_ngcontent-%COMP%]   app-benefits-list[_ngcontent-%COMP%] {\n  text-align: left;\n  width: 100%;\n}\n.me-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 46px;\n  border: none;\n  border-radius: 999px;\n  cursor: pointer;\n  font: inherit;\n  font-size: 15px;\n  font-weight: 700;\n}\n.me-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  box-shadow: 0 2px 10px var(--color-primary-shadow);\n}\n.me-sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.me-sec__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.me-sec__head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.me-sec__head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.me-sec__head[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.me-empty[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.me-sec__count[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--color-text-light);\n}\n.me-mate-req[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 8px 8px 10px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n}\n.me-mate-req__who[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  flex: 1;\n  min-width: 0;\n  font-size: 13.5px;\n  color: var(--color-text-secondary);\n  text-decoration: none;\n}\n.me-mate-req__who[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.me-mate-req__who[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.me-tag__thumb[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  border-radius: 8px;\n  object-fit: cover;\n}\n.me-mate-req__add[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  min-height: 34px;\n  padding: 0 14px;\n  border: none;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.me-mate-req__no[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 50%;\n  background: none;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n.me-mates[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  margin: 0 -16px;\n  padding: 0 16px 4px;\n  scrollbar-width: none;\n}\n.me-mates[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.me-mate[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex: 0 0 56px;\n  min-width: 0;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.me-mate[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  max-width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.me-strip[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  margin: 0 -16px;\n  padding: 0 16px 4px;\n  scrollbar-width: none;\n}\n.me-strip[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.me-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 0 0 112px;\n  scroll-snap-align: start;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 0;\n  border: none;\n  background: none;\n  cursor: pointer;\n  text-align: left;\n}\n.me-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 112px;\n  height: 140px;\n  object-fit: cover;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-muted);\n}\n.me-thumb[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.me-thumb__tick[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 6px;\n  right: 6px;\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #2f9e44;\n  color: #fff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n}\na.me-thumb[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.me-thumb__flag[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 6px;\n  left: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n  font-size: 11px;\n  font-weight: 700;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);\n}\n.me-thumb__flag--off[_ngcontent-%COMP%] {\n  background: #fdecec;\n  color: #b42318;\n}\n.me-thumb__flag--soft[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.92);\n  color: var(--color-text-secondary);\n}\n.me-empty[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--color-primary-deep);\n}\n.me-invite[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid var(--color-primary);\n  border-radius: var(--radius-xl);\n  background: #fdf6e7;\n  cursor: pointer;\n  text-align: left;\n  font: inherit;\n}\n.me-invite__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  flex-shrink: 0;\n}\n.me-invite__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.me-invite__title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.me-invite__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.me-invite__cta[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n}\n.me-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  overflow: hidden;\n}\n.me-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-height: 50px;\n  padding: 0 14px;\n  border: none;\n  border-bottom: 1px solid var(--color-border);\n  background: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--color-text-base);\n  text-decoration: none;\n  text-align: left;\n}\n.me-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.me-row[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.me-row[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.me-row[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%]:first-child {\n  color: var(--color-text-muted);\n}\n.me-row[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:not([class]) {\n  flex: 1;\n}\n.me-row--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger, #c0392b);\n}\n.me-row--danger[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%]:first-child {\n  color: inherit;\n}\n.me-row__chev[_ngcontent-%COMP%] {\n  color: var(--color-text-light);\n}\n.me-row__count[_ngcontent-%COMP%] {\n  min-width: 20px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 999px;\n  box-sizing: border-box;\n  background: #e5484d;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 20px;\n  text-align: center;\n}\n.me-switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 40px;\n  height: 24px;\n  border-radius: 999px;\n  background: var(--color-border);\n  flex-shrink: 0;\n  transition: background var(--transition);\n}\n.me-switch[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n  transition: transform var(--transition);\n}\n.me-switch.on[_ngcontent-%COMP%] {\n  background: #2f9e44;\n}\n.me-switch.on[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transform: translateX(16px);\n}\n.me-version[_ngcontent-%COMP%] {\n  margin: 0;\n  text-align: center;\n  font-size: 11px;\n  color: var(--color-text-light);\n}\n.me-so[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 0 4px;\n  text-align: center;\n}\n.me-so__spinner[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 3px solid var(--color-border);\n  border-top-color: var(--color-primary);\n  animation: _ngcontent-%COMP%_meSpin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_meSpin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.me-so__check[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: #2f9e44;\n  color: #fff;\n}\n.me-so__title[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.me-so__sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.me-wrapped[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.me-wrapped__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n}\n.me-wrapped__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: rgba(21, 23, 28, 0.75);\n}\n.me-wrapped__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: var(--color-charcoal);\n}\n.me-passport[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  background: var(--color-charcoal);\n  color: #fff;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.me-passport__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.me-passport__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.72);\n}\n.me-passport__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: #fff;\n}\n/*# sourceMappingURL=me-page.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MePageComponent, { className: "MePageComponent", filePath: "src/app/map/features/me/me-page.component.ts", lineNumber: 49 });
})();
export {
  MePageComponent
};
//# sourceMappingURL=chunk-BS6R7UCW.js.map
