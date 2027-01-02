import {
  CHARCOAL,
  FONT,
  GOLD,
  H,
  SOFT,
  W,
  fit,
  heroFade,
  kicker,
  loadImage,
  ringedAvatar,
  stampRow,
  storyCanvas,
  text,
  toJpeg
} from "./chunk-DXJXUDBZ.js";
import {
  QuestCardComponent
} from "./chunk-Y5JMSOC5.js";
import {
  PhotoViewerComponent
} from "./chunk-W2PXGNEB.js";
import {
  PostMenuComponent
} from "./chunk-CI6VW7OY.js";
import "./chunk-DASRYWLG.js";
import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  TOP_PLACES,
  TOP_PLACES_SIZE
} from "./chunk-4JLDBDI5.js";
import "./chunk-CGQMASCW.js";
import "./chunk-T22XEAAA.js";
import {
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  UserDataService,
  getLevel,
  nextMilestone,
  passportLink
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
  CURRENT_TOP_YEAR,
  TOP_PLACES_PATH
} from "./chunk-7GAP36IM.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import {
  locations
} from "./chunk-IEJ4QYF7.js";
import {
  AnalyticsService
} from "./chunk-FEA5G2QH.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  DatePipe,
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
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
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

// src/app/map/core/utils/passport-card.util.ts
function renderPassportCard(d) {
  return __async(this, null, function* () {
    const { canvas, ctx } = yield storyCanvas();
    const [hero, avatar, ...stamps] = yield Promise.all([d.hero, d.photo, ...d.stamps.slice(0, 6)].map(loadImage));
    ctx.fillStyle = CHARCOAL;
    ctx.fillRect(0, 0, W, H);
    if (hero)
      heroFade(ctx, hero);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    kicker(ctx, "MALTA PASSPORT");
    ringedAvatar(ctx, avatar, d.name, W / 2, 830, 112);
    text(ctx, fit(ctx, d.name, `800 66px ${FONT}`, W - 160), W / 2, 1040, `800 66px ${FONT}`, "#fff");
    text(ctx, d.levelLine, W / 2, 1098, `500 36px ${FONT}`, SOFT);
    if (d.visited === 0) {
      text(ctx, "How much of Malta", W / 2, 1262, `900 84px ${FONT}`, "#fff");
      text(ctx, "have you explored?", W / 2, 1356, `900 84px ${FONT}`, "#fff");
      text(ctx, "Starting my Malta Passport", W / 2, 1430, `600 40px ${FONT}`, GOLD);
    } else {
      text(ctx, String(d.visited), W / 2, 1330, `900 230px ${FONT}`, "#fff");
      text(ctx, d.visited === 1 ? "place explored in Malta" : "places explored in Malta", W / 2, 1400, `700 46px ${FONT}`, "#fff");
    }
    if (d.thirtyDone > 0) {
      text(ctx, `${d.thirtyDone} of the 30 places to visit in Malta ${d.thirtyYear}`, W / 2, 1462, `600 36px ${FONT}`, GOLD);
    }
    stampRow(ctx, stamps, d.visited, 1510);
    text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);
    return toJpeg(canvas, "passport card");
  });
}

// src/app/map/core/utils/together-card.util.ts
function renderTogetherCard(d) {
  return __async(this, null, function* () {
    const { canvas, ctx } = yield storyCanvas();
    const [hero, a, b, ...places] = yield Promise.all([d.places[0] ?? null, d.a.photo, d.b.photo, ...d.places.slice(0, 6)].map(loadImage));
    ctx.fillStyle = CHARCOAL;
    ctx.fillRect(0, 0, W, H);
    if (hero)
      heroFade(ctx, hero);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    kicker(ctx, "OUR MALTA");
    const cy = 830, r = 112, apart = 104;
    ringedAvatar(ctx, a, d.a.name, W / 2 - apart, cy, r);
    ringedAvatar(ctx, b, d.b.name, W / 2 + apart, cy, r);
    const first = (n) => n.split(/\s+/)[0];
    const names = `${first(d.a.name)} & ${first(d.b.name)}`;
    text(ctx, fit(ctx, names, `800 66px ${FONT}`, W - 160), W / 2, 1040, `800 66px ${FONT}`, "#fff");
    text(ctx, "Malta Mates", W / 2, 1098, `500 36px ${FONT}`, SOFT);
    text(ctx, String(d.count), W / 2, 1330, `900 230px ${FONT}`, "#fff");
    text(ctx, d.count === 1 ? "place in Malta explored together" : "places in Malta explored together", W / 2, 1400, `700 46px ${FONT}`, "#fff");
    text(ctx, "Tag your mates, earn XP together", W / 2, 1462, `600 36px ${FONT}`, GOLD);
    stampRow(ctx, places, d.count, 1510);
    text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);
    return toJpeg(canvas, "together card");
  });
}

// src/app/map/features/passport/passport.component.ts
var _c0 = (a0) => ({ id: a0 });
var _c1 = (a0) => ["/malta/locations", a0];
function _forTrack0($index, $item) {
  let tmp_0_0;
  return (tmp_0_0 = $item.slug) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : $item.spotId;
}
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.slug;
function PassportComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "span", 12)(2, "span")(3, "span")(4, "span");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "p");
    \u0275\u0275text(2, "This passport couldn't load.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 13);
    \u0275\u0275listener("click", function PassportComponent_Case_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function PassportComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 14);
    \u0275\u0275element(2, "app-icon", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 16);
    \u0275\u0275text(4, "No passport here");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "The link may be cut short. Ask for it again, or start your own.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275listener("click", function PassportComponent_Case_10_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.auth.isLoggedIn() ? ctx_r1.openMine() : ctx_r1.startOwn());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.auth.isLoggedIn() ? "See my passport" : "Start my Malta Passport", " ");
  }
}
function PassportComponent_Case_11_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "app-icon", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" +", ctx_r1.referXp(), " XP for every friend who joins from it");
  }
}
function PassportComponent_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "h1", 18);
    \u0275\u0275text(2, "How much of Malta have you explored?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 19);
    \u0275\u0275text(4, "Your Malta Passport collects a stamp for every place you've been. Add your photo of it and the stamp turns gold. Then share it as a story.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 20)(6, "li");
    \u0275\u0275element(7, "app-icon", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275element(10, "app-icon", 22);
    \u0275\u0275text(11, " Track the 30 places to visit in Malta 2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "li");
    \u0275\u0275element(13, "app-icon", 23);
    \u0275\u0275text(14, " One tap makes a story picture of it");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, PassportComponent_Case_11_Conditional_15_Template, 3, 2, "li");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 24);
    \u0275\u0275listener("click", function PassportComponent_Case_11_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startOwn());
    });
    \u0275\u0275text(17, "Start my Malta Passport");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "a", 25);
    \u0275\u0275text(19, "See the 30 places first");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" A stamp for each of the ", ctx_r1.totalPlaces, " places on the map");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.referXp() ? 15 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", ctx_r1.thirtyPath);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275element(1, "app-icon", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Found ", p_r5.placesFound, " ", p_r5.placesFound === 1 ? "place" : "places", " on the map");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 55);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_13_Conditional_2_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toMates($event));
    });
    \u0275\u0275element(1, "app-icon", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.mateCount, " Malta ", p_r5.mateCount === 1 ? "Mate" : "Mates", "");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275template(1, PassportComponent_Case_12_Conditional_0_Conditional_13_Conditional_1_Template, 3, 3, "span", 53)(2, PassportComponent_Case_12_Conditional_0_Conditional_13_Conditional_2_Template, 3, 3, "a", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.placesFound ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.mateCount ? 2 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const m_r7 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" \xB7 ", m_r7 - ctx_r1.stamps().length, " more to reach ", m_r7, " ");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_43_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59);
    \u0275\u0275element(1, "app-icon", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" A friend who joins from your link earns you +", ctx_r1.referXp(), " XP.");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 57);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_43_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.share());
    });
    \u0275\u0275element(2, "app-icon", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_43_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLink());
    });
    \u0275\u0275element(5, "app-icon", 58);
    \u0275\u0275text(6, " Copy link");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, PassportComponent_Case_12_Conditional_0_Conditional_43_Conditional_7_Template, 3, 2, "p", 59);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.sharing());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sharing() ? "Making your picture..." : "Share my passport", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.referXp() ? 7 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 17);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_44_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addMate());
    });
    \u0275\u0275element(2, "app-icon", 60);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_44_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startOwn());
    });
    \u0275\u0275text(5, "Start my own passport");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Add ", ctx_r1.firstName(), " as a Malta Mate");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275element(1, "app-icon", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" You and ", ctx_r1.firstName(), " are Malta Mates");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62);
    \u0275\u0275element(1, "app-icon", 67);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Added. You are Malta Mates once ", ctx_r1.firstName(), " adds you back.");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275element(1, "app-icon", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.firstName(), " added you as a Malta Mate");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.addMate());
    });
    \u0275\u0275element(1, "app-icon", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.mateBusy());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.mateStatus === "added_you" ? "Add back" : "Add as Malta Mate", " ");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeMate());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.mateBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.confirmRemove() ? p_r5.mateStatus === "mates" ? "Tap again to remove" : "Tap again to cancel" : p_r5.mateStatus === "mates" ? "Remove mate" : "Cancel the add", " ");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PassportComponent_Case_12_Conditional_0_Conditional_45_Case_0_Template, 3, 2, "p", 61)(1, PassportComponent_Case_12_Conditional_0_Conditional_45_Case_1_Template, 3, 2, "p", 62)(2, PassportComponent_Case_12_Conditional_0_Conditional_45_Case_2_Template, 3, 2, "p", 61);
    \u0275\u0275elementStart(3, "div", 42);
    \u0275\u0275template(4, PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_4_Template, 3, 3, "button", 63)(5, PassportComponent_Case_12_Conditional_0_Conditional_45_Conditional_5_Template, 2, 2, "button", 64);
    \u0275\u0275elementStart(6, "a", 65);
    \u0275\u0275element(7, "app-icon", 22);
    \u0275\u0275text(8, " My passport");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_4_0 = p_r5.mateStatus) === "mates" ? 0 : tmp_4_0 === "added" ? 1 : tmp_4_0 === "added_you" ? 2 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(p_r5.mateStatus === "none" || p_r5.mateStatus === "added_you" ? 4 : p_r5.mateStatus === "mates" || p_r5.mateStatus === "added" ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_46_For_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 76);
  }
  if (rf & 2) {
    const pl_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", pl_r13.thumb, \u0275\u0275sanitizeUrl)("alt", pl_r13.title);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_46_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 75);
    \u0275\u0275template(2, PassportComponent_Case_12_Conditional_0_Conditional_46_For_8_Conditional_2_Template, 1, 2, "img", 76);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pl_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", pl_r13.link)("queryParams", pl_r13.query);
    \u0275\u0275attribute("aria-label", pl_r13.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(pl_r13.thumb ? 2 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 43)(1, "div", 69);
    \u0275\u0275element(2, "app-user-avatar", 70)(3, "app-user-avatar", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 72);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 73);
    \u0275\u0275repeaterCreate(7, PassportComponent_Case_12_Conditional_0_Conditional_46_For_8_Template, 3, 4, "li", null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 74);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_46_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.shareTogether());
    });
    \u0275\u0275element(10, "app-icon", 23);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_8_0;
    const w_r14 = ctx;
    const p_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("photoURL", (tmp_5_0 = ctx_r1.auth.userPhotoURL()) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "")("displayName", ctx_r1.auth.userDisplayName())("clickable", false);
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_8_0 = p_r5.author.photo) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "")("displayName", p_r5.author.name)("level", p_r5.author.level)("isAdmin", p_r5.author.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("You and ", ctx_r1.firstName(), " explored ", w_r14.count, " ", w_r14.count === 1 ? "place" : "places", " in Malta together");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(w_r14.places.slice(0, 6));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.sharingTogether());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sharingTogether() ? "Making your picture..." : "Share our Malta", " ");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 44);
    \u0275\u0275element(1, "app-icon", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Been somewhere with ", ctx_r1.firstName(), "? Tag each other in your photos and you both earn XP.");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-quest-card");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.mateCount);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1, "Top 8");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 82);
    \u0275\u0275element(2, "app-user-avatar", 83);
    \u0275\u0275elementStart(3, "span", 84);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const m_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(7, _c0, m_r15.id));
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_16_0 = m_r15.photo) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "")("displayName", m_r15.name)("level", m_r15.level)("isAdmin", m_r15.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r15.id === ctx_r1.myId() ? "You" : ctx_r1.firstOf(m_r15.name));
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 80);
    \u0275\u0275repeaterCreate(1, PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_5_For_2_Template, 5, 9, "li", null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(p_r5.topMates);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 81);
    \u0275\u0275text(1, "Open an explorer's passport and add them as a Malta Mate. Once they add you back, their new spots and photos show up in your Mates feed.");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 45)(1, "h2", 47);
    \u0275\u0275text(2);
    \u0275\u0275template(3, PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_3_Template, 2, 1, "span", 78)(4, PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_4_Template, 2, 0, "span", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_5_Template, 3, 0, "ul", 80)(6, PassportComponent_Case_12_Conditional_0_Conditional_49_Conditional_6_Template, 2, 0, "p", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.own() ? "Your" : ctx_r1.firstName() + "'s", " Malta Mates ");
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.mateCount ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.mateCount > 8 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.topMates.length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.own() ? 6 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.togetherCount);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 82);
    \u0275\u0275element(2, "app-user-avatar", 83);
    \u0275\u0275elementStart(3, "span", 84);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 85);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const m_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(9, _c0, m_r16.id));
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_16_0 = m_r16.photo) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "")("displayName", m_r16.name)("level", m_r16.level)("isAdmin", m_r16.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r16.id === ctx_r1.myId() ? "You" : ctx_r1.firstOf(m_r16.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", m_r16.places, " ", m_r16.places === 1 ? "place" : "places", "");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 80);
    \u0275\u0275repeaterCreate(1, PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_4_For_2_Template, 7, 11, "li", null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(p_r5.exploredWith);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 81);
    \u0275\u0275text(1, "Went somewhere with a friend? Tag them in your photo of it. Once they say yes you both earn XP, and the place goes in their passport too.");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 46)(1, "h2", 47);
    \u0275\u0275text(2, " Explored together ");
    \u0275\u0275template(3, PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_3_Template, 2, 1, "span", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_4_Template, 3, 0, "ul", 80)(5, PassportComponent_Case_12_Conditional_0_Conditional_50_Conditional_5_Template, 2, 0, "p", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(p_r5.togetherCount ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.exploredWith.length ? 4 : 5);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275element(1, "app-icon", 93);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 3);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275element(1, "app-icon", 94);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 2.4);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 87)(2, "span", 88);
    \u0275\u0275element(3, "img", 76);
    \u0275\u0275template(4, PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Conditional_4_Template, 2, 2, "span", 89)(5, PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Conditional_5_Template, 2, 2, "span", 90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 91);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 92);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const s_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("pp-stamp--gold", s_r17.verified);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(12, _c1, s_r17.slug));
    \u0275\u0275advance(2);
    \u0275\u0275property("src", (tmp_16_0 = (tmp_16_0 = s_r17.location.thumb) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : s_r17.location.card) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : s_r17.location.img, \u0275\u0275sanitizeUrl)("alt", s_r17.location.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r17.verified ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r17.together ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r17.location.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r17.verified ? "Verified" : s_r17.onsite ? "On the spot" : \u0275\u0275pipeBind2(10, 9, s_r17.at, "MMM y"));
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_54_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 81);
    \u0275\u0275text(1, "Gold stamps are verified: add your photo of a place and it turns gold once approved.");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 86);
    \u0275\u0275repeaterCreate(1, PassportComponent_Case_12_Conditional_0_Conditional_54_For_2_Template, 11, 14, "li", null, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, PassportComponent_Case_12_Conditional_0_Conditional_54_Conditional_3_Template, 2, 0, "p", 81);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.stamps());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.own() ? 3 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "p");
    \u0275\u0275text(2, "No stamps yet. Open a place you've been and tap ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "Been here?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "a", 95);
    \u0275\u0275text(6, "Find my places");
    \u0275\u0275elementEnd()();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.firstName(), " hasn't stamped a place yet.");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_57_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 99);
    \u0275\u0275element(1, "app-icon", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_57_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 98);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_57_For_5_Template_button_click_0_listener() {
      const \u0275$index_400_r19 = \u0275\u0275restoreView(_r18).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewer.set(\u0275$index_400_r19));
    });
    \u0275\u0275element(1, "img", 76);
    \u0275\u0275template(2, PassportComponent_Case_12_Conditional_0_Conditional_57_For_5_Conditional_2_Template, 2, 1, "span", 99);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ph_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("aria-label", "Photo of " + ctx_r1.placeTitle(ph_r20.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", ph_r20.thumbUrl, \u0275\u0275sanitizeUrl)("alt", ph_r20.caption || "Photo of " + ctx_r1.placeTitle(ph_r20.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(ph_r20.featured ? 2 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 46)(1, "h2", 47);
    \u0275\u0275text(2, "Photos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 96);
    \u0275\u0275repeaterCreate(4, PassportComponent_Case_12_Conditional_0_Conditional_57_For_5_Template, 3, 4, "button", 97, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(p_r5.photos);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_58_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 101);
    \u0275\u0275element(1, "img", 76);
    \u0275\u0275elementStart(2, "span", 102);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sp_r21 = ctx.$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(4, _c0, sp_r21.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", sp_r21.thumbUrl, \u0275\u0275sanitizeUrl)("alt", sp_r21.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sp_r21.title);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 46)(1, "h2", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 78);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 81);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 96);
    \u0275\u0275repeaterCreate(8, PassportComponent_Case_12_Conditional_0_Conditional_58_For_9_Template, 4, 6, "a", 101, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Spots ", ctx_r1.own() ? "you" : ctx_r1.firstName(), " found ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r5.spotCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Places in Malta ", ctx_r1.own() ? "you" : "they", " put on the map for everyone.");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(p_r5.spots);
  }
}
function PassportComponent_Case_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 27)(1, "div", 28);
    \u0275\u0275element(2, "app-user-avatar", 29);
    \u0275\u0275elementStart(3, "div", 30)(4, "h1", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275element(7, "app-icon", 33);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 34);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PassportComponent_Case_12_Conditional_0_Conditional_13_Template, 3, 2, "p", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 36)(15, "div", 37)(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 38)(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementStart(23, "small");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "of the 30 Places");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 38)(28, "strong");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 38)(33, "strong");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 39)(38, "span", 40);
    \u0275\u0275element(39, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 41);
    \u0275\u0275text(41);
    \u0275\u0275template(42, PassportComponent_Case_12_Conditional_0_Conditional_42_Template, 1, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, PassportComponent_Case_12_Conditional_0_Conditional_43_Template, 8, 5)(44, PassportComponent_Case_12_Conditional_0_Conditional_44_Template, 6, 2, "div", 42)(45, PassportComponent_Case_12_Conditional_0_Conditional_45_Template, 9, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, PassportComponent_Case_12_Conditional_0_Conditional_46_Template, 12, 14, "section", 43)(47, PassportComponent_Case_12_Conditional_0_Conditional_47_Template, 3, 2, "p", 44)(48, PassportComponent_Case_12_Conditional_0_Conditional_48_Template, 1, 0, "app-quest-card")(49, PassportComponent_Case_12_Conditional_0_Conditional_49_Template, 7, 5, "section", 45)(50, PassportComponent_Case_12_Conditional_0_Conditional_50_Template, 6, 2, "section", 46);
    \u0275\u0275elementStart(51, "section", 46)(52, "h2", 47);
    \u0275\u0275text(53, "Stamps");
    \u0275\u0275elementEnd();
    \u0275\u0275template(54, PassportComponent_Case_12_Conditional_0_Conditional_54_Template, 4, 1)(55, PassportComponent_Case_12_Conditional_0_Conditional_55_Template, 7, 0, "div", 48)(56, PassportComponent_Case_12_Conditional_0_Conditional_56_Template, 2, 1, "p", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275template(57, PassportComponent_Case_12_Conditional_0_Conditional_57_Template, 6, 0, "section", 46)(58, PassportComponent_Case_12_Conditional_0_Conditional_58_Template, 10, 3, "section", 46);
    \u0275\u0275elementStart(59, "a", 49)(60, "span", 50);
    \u0275\u0275element(61, "app-icon", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 51)(63, "strong");
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(67, "app-icon", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_25_0;
    let tmp_27_0;
    const p_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("photoURL", (tmp_3_0 = p_r5.author.photo) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "")("displayName", p_r5.author.name)("level", p_r5.author.level)("isAdmin", p_r5.author.admin)("clickable", false);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r5.author.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.level().icon)("size", 13)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.author.admin ? "Map creator" : ctx_r1.level().name, " \xB7 ", \u0275\u0275pipeBind1(9, 41, p_r5.xp), " XP");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Exploring Malta since ", \u0275\u0275pipeBind2(12, 43, p_r5.since, "MMMM y"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.placesFound || p_r5.mateCount ? 13 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.stamps().length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.stamps().length === 1 ? "place" : "places", " in Malta");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.thirtyDone());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", ctx_r1.totalThirty, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.verified());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(p_r5.photoCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r5.photoCount === 1 ? "photo" : "photos");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.stamps().length + " of " + ctx_r1.totalPlaces + " places");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.pct(), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.stamps().length, " of ", ctx_r1.totalPlaces, " places on the Malta Map ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_25_0 = ctx_r1.own() && ctx_r1.stamps().length && ctx_r1.milestone()) ? 42 : -1, tmp_25_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.own() ? 43 : !ctx_r1.auth.isLoggedIn() ? 44 : 45);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_27_0 = ctx_r1.withMe()) ? 46 : !ctx_r1.own() && p_r5.mateStatus === "mates" ? 47 : -1, tmp_27_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.own() ? 48 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.topMates.length || ctx_r1.own() ? 49 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.exploredWith.length || ctx_r1.own() ? 50 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.stamps().length ? 54 : ctx_r1.own() ? 55 : 56);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(p_r5.photos.length ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.spots.length ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.thirtyPath);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("30 places to visit in Malta ", ctx_r1.thirtyYear, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", ctx_r1.own() ? "You have" : ctx_r1.firstName() + " has", " been to ", ctx_r1.thirtyDone(), " of ", ctx_r1.totalThirty, "");
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function PassportComponent_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PassportComponent_Case_12_Conditional_0_Template, 68, 46);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.passport()) ? 0 : -1, tmp_1_0);
  }
}
function PassportComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.notice());
  }
}
function PassportComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 103);
    \u0275\u0275listener("indexChange", function PassportComponent_Conditional_14_Template_app_photo_viewer_indexChange_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set($event));
    })("closed", function PassportComponent_Conditional_14_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set(null));
    })("liked", function PassportComponent_Conditional_14_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLike($event));
    })("menu", function PassportComponent_Conditional_14_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openMenu($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("photos", ctx.photos)("index", ctx_r1.viewer())("placeTitle", ctx_r1.viewerPlace())("myId", ctx_r1.myId());
  }
}
function PassportComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 104);
    \u0275\u0275listener("deleted", function PassportComponent_Conditional_15_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePhoto());
    })("reported", function PassportComponent_Conditional_15_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportPhoto($event));
    })("closed", function PassportComponent_Conditional_15_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r24 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("canDelete", m_r24.own || ctx_r1.userData.isAdmin())("canReport", !m_r24.own);
  }
}
var ALL = locations;
var BY_SLUG = new Map(ALL.map((l) => [l.slug, l]));
var BY_ID = new Map(ALL.map((l) => [l.id, l]));
var THIRTY = new Set(TOP_PLACES[CURRENT_TOP_YEAR].map((p) => BY_ID.get(p.id)?.slug).filter((s) => !!s));
var PassportComponent = class _PassportComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.analytics = inject(AnalyticsService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.totalPlaces = ALL.length;
    this.totalThirty = TOP_PLACES_SIZE;
    this.thirtyYear = CURRENT_TOP_YEAR;
    this.thirtyPath = TOP_PLACES_PATH;
    this.who = signal(null);
    this.paramsRead = signal(false);
    this.passport = signal(null);
    this.state = signal("loading");
    this.viewer = signal(null);
    this.viewerPlace = computed(() => {
      const i = this.viewer();
      const photo = i === null ? void 0 : this.passport()?.photos[i];
      return photo ? this.placeTitle(photo.slug) : null;
    });
    this.menu = signal(null);
    this.sharing = signal(false);
    this.notice = signal(null);
    this.mateBusy = signal(false);
    this.confirmRemove = signal(false);
    this.pendingMate = null;
    this.myId = computed(() => this.auth.user()?.id ?? null);
    this.own = computed(() => !!this.passport() && this.passport().author.id === this.myId());
    this.level = computed(() => getLevel(this.passport()?.author.level ?? 1));
    this.firstName = computed(() => (this.passport()?.author.name ?? "Explorer").split(/\s+/)[0]);
    this.stamps = computed(() => (this.passport()?.visited ?? []).map((v) => __spreadProps(__spreadValues({}, v), { location: BY_SLUG.get(v.slug) })).filter((v) => !!v.location));
    this.verified = computed(() => this.stamps().filter((s) => s.verified).length);
    this.thirtyDone = computed(() => this.stamps().filter((s) => THIRTY.has(s.slug)).length);
    this.pct = computed(() => Math.round(this.stamps().length / this.totalPlaces * 100));
    this.milestone = computed(() => nextMilestone(this.stamps().length, this.totalPlaces));
    this.referXp = computed(() => this.community.rules().find((r) => r.action === "friend_referred")?.xp ?? 0);
    this.withMe = computed(() => {
      const w = this.passport()?.withMe;
      if (!w?.count)
        return null;
      const places = w.places.map((pl) => {
        const loc = pl.slug ? BY_SLUG.get(pl.slug) : void 0;
        return __spreadProps(__spreadValues({}, pl), {
          thumb: loc ? loc.thumb ?? loc.card ?? loc.img : pl.thumbUrl,
          card: loc ? loc.card ?? loc.img : pl.thumbUrl,
          link: pl.kind === "place" ? ["/malta/locations", pl.slug] : ["/malta/spot"],
          query: pl.kind === "place" ? {} : { id: pl.spotId }
        });
      });
      return { count: w.count, places };
    });
    this.sharingTogether = signal(false);
    effect(() => {
      const who = this.who();
      const uid = this.myId();
      if (!this.paramsRead())
        return;
      untracked(() => void this.load(who ?? (uid ? { id: uid } : null)));
    });
  }
  ngOnInit() {
    this.seo.setPage("passport");
    if (!this.isBrowser)
      return;
    void this.community.loadRules();
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      const code = q.get("u")?.trim() || void 0;
      const id = q.get("id")?.trim() || void 0;
      if (code && !this.auth.isLoggedIn())
        rememberReferral(code);
      this.who.set(code || id ? { code, id } : null);
      this.paramsRead.set(true);
    });
  }
  // No address and no account = the guest pitch. A missing passport (unknown id or code) is its own
  // state; a failed request is 'error'. After a guest signs in from "Add as Malta Mate" the pending
  // add is finished here, once the passport is back.
  load(who) {
    return __async(this, null, function* () {
      if (!who) {
        this.passport.set(null);
        this.state.set("guest");
        return;
      }
      this.state.set("loading");
      try {
        const p = yield this.community.passport(who);
        this.passport.set(p);
        this.confirmRemove.set(false);
        this.state.set(p ? "ready" : "missing");
        if (p && this.pendingMate === p.author.id && this.myId() && p.mateStatus !== "self") {
          this.pendingMate = null;
          if (p.mateStatus === "none" || p.mateStatus === "added_you")
            void this.addMate();
        }
      } catch {
        this.state.set("error");
      }
    });
  }
  retry() {
    const uid = this.myId();
    void this.load(this.who() ?? (uid ? { id: uid } : null));
  }
  /** From a broken link to your own passport: the address loses the bad ?u= / ?id=, so a reload stays on yours. */
  openMine() {
    void this.router.navigate(["/malta/passport"]);
  }
  startOwn() {
    this.auth.openLoginModal("Start your Malta Passport");
  }
  placeTitle(slug) {
    return BY_SLUG.get(slug)?.title ?? slug;
  }
  firstOf(name) {
    return name.split(/\s+/)[0];
  }
  /** The count on the card scrolls to the Top 8 (an anchor alone would change the address). */
  toMates(event) {
    event.preventDefault();
    document.getElementById("mates")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  addMate() {
    return __async(this, null, function* () {
      const p = this.passport();
      if (!p || this.mateBusy())
        return;
      if (!this.auth.isLoggedIn()) {
        this.pendingMate = p.author.id;
        this.auth.openLoginModal(`Join to add ${this.firstName()} as a Malta Mate`);
        return;
      }
      this.mateBusy.set(true);
      try {
        const status = yield this.community.addMate(p.author.id);
        const count = p.mateCount + (status === "mates" ? 1 : 0);
        this.passport.update((x) => x && __spreadProps(__spreadValues({}, x), { mateStatus: status, mateCount: count }));
        this.say(status === "mates" ? `You and ${this.firstName()} are Malta Mates.` : `Added. ${this.firstName()} gets a note to add you back.`);
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      } finally {
        this.mateBusy.set(false);
      }
    });
  }
  removeMate() {
    return __async(this, null, function* () {
      const p = this.passport();
      if (!p || this.mateBusy())
        return;
      if (!this.confirmRemove()) {
        this.confirmRemove.set(true);
        return;
      }
      this.mateBusy.set(true);
      try {
        yield this.community.removeMate(p.author.id);
        const wasMates = p.mateStatus === "mates";
        this.passport.update((x) => x && __spreadProps(__spreadValues({}, x), {
          mateStatus: "none",
          mateCount: Math.max(0, x.mateCount - (wasMates ? 1 : 0)),
          topMates: x.topMates.filter((m) => m.id !== this.myId())
        }));
        this.say(wasMates ? "Removed from your Malta Mates." : "Cancelled.");
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      } finally {
        this.mateBusy.set(false);
        this.confirmRemove.set(false);
      }
    });
  }
  /** The story picture plus the link, through the phone's share sheet (Instagram, WhatsApp...). */
  share() {
    return __async(this, null, function* () {
      const p = this.passport();
      if (!p?.code || this.sharing())
        return;
      this.sharing.set(true);
      const url = passportLink(p.code);
      const count = this.stamps().length;
      const text2 = count ? `I've explored ${count} ${count === 1 ? "place" : "places"} in Malta. Start your own Malta Passport:` : "Start your own Malta Passport with me:";
      let method = "link";
      try {
        const blob = yield renderPassportCard({
          name: p.author.name,
          photo: p.author.photo,
          levelLine: `${this.level().name} \xB7 ${p.xp.toLocaleString("en")} XP`,
          visited: count,
          thirtyDone: this.thirtyDone(),
          thirtyYear: CURRENT_TOP_YEAR,
          stamps: this.stamps().map((s) => s.location.card ?? s.location.img),
          hero: this.stamps()[0] ? this.stamps()[0].location.card ?? this.stamps()[0].location.img : "/assets/images/places/fomm.webp",
          // a photo with no words on it, as the 30 Places page opens with
          footer: "Start yours on johnfabiomb.com/malta"
        });
        const file = new File([blob], "my-malta-passport.jpg", { type: "image/jpeg" });
        if (navigator.canShare?.({ files: [file] })) {
          method = "image";
          yield navigator.share({ files: [file], title: "My Malta Passport", text: `${text2} ${url}` });
        } else {
          method = "download";
          this.download(blob);
          yield navigator.clipboard?.writeText(url).catch(() => void 0);
          this.say("Picture saved and link copied. Post the picture and paste the link.");
        }
        this.analytics.event("passport_shared", { places: count, method });
      } catch (e) {
        if (e?.name === "AbortError")
          return;
        yield navigator.clipboard?.writeText(url).catch(() => void 0);
        this.say(e instanceof CommunityError ? e.message : "The picture could not be made. Your link is copied instead.");
      } finally {
        this.sharing.set(false);
      }
    });
  }
  /** "Our Malta": the two of you and the places you explored together, as a story picture. */
  shareTogether() {
    return __async(this, null, function* () {
      const p = this.passport(), w = this.withMe();
      if (!p || !w || this.sharingTogether())
        return;
      this.sharingTogether.set(true);
      const url = this.userData.referralLink() ?? `${location.origin}/malta`;
      const text2 = `${this.firstName()} and I have explored ${w.count} ${w.count === 1 ? "place" : "places"} in Malta together. Start your Malta Passport:`;
      let method = "link";
      try {
        const blob = yield renderTogetherCard({
          a: { name: this.auth.userDisplayName() || "Me", photo: this.auth.userPhotoURL() || null },
          b: { name: p.author.name, photo: p.author.photo },
          count: w.count,
          places: w.places.map((pl) => pl.card).filter((src) => !!src),
          footer: "Explore Malta together on johnfabiomb.com/malta"
        });
        const file = new File([blob], "our-malta.jpg", { type: "image/jpeg" });
        if (navigator.canShare?.({ files: [file] })) {
          method = "image";
          yield navigator.share({ files: [file], title: "Our Malta", text: `${text2} ${url}` });
        } else {
          method = "download";
          this.download(blob, "our-malta.jpg");
          yield navigator.clipboard?.writeText(url).catch(() => void 0);
          this.say("Picture saved and link copied. Post the picture and paste the link.");
        }
        this.analytics.event("together_shared", { places: w.count, method });
      } catch (e) {
        if (e?.name === "AbortError")
          return;
        yield navigator.clipboard?.writeText(url).catch(() => void 0);
        this.say("The picture could not be made. Your link is copied instead.");
      } finally {
        this.sharingTogether.set(false);
      }
    });
  }
  copyLink() {
    return __async(this, null, function* () {
      const code = this.passport()?.code;
      if (!code)
        return;
      try {
        yield navigator.clipboard.writeText(passportLink(code));
        this.say("Link copied.");
        this.analytics.event("passport_shared", { places: this.stamps().length, method: "copy" });
      } catch {
        this.say("Could not copy. Long-press the address bar instead.");
      }
    });
  }
  toggleLike(photo) {
    return __async(this, null, function* () {
      if (!this.auth.isLoggedIn()) {
        this.auth.openLoginModal("Sign in to like photos");
        return;
      }
      if (photo.author.id === this.myId()) {
        this.say("That's your own photo.");
        return;
      }
      try {
        const r = yield this.community.toggleLike("photo", photo.id);
        this.passport.update((p) => p && __spreadProps(__spreadValues({}, p), { photos: p.photos.map((x) => x.id === photo.id ? __spreadValues(__spreadValues({}, x), r) : x) }));
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  openMenu(photo) {
    if (!this.auth.isLoggedIn()) {
      this.auth.openLoginModal("Sign in to report a photo");
      return;
    }
    this.menu.set({ photo, own: photo.author.id === this.myId() });
  }
  deletePhoto() {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      this.viewer.set(null);
      try {
        yield this.community.deletePost("photo", m.photo.id);
        this.passport.update((p) => p && __spreadProps(__spreadValues({}, p), { photos: p.photos.filter((x) => x.id !== m.photo.id), photoCount: p.photoCount - 1 }));
        this.say("Photo deleted.");
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  reportPhoto(reason) {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      try {
        yield this.community.report("photo", m.photo.id, reason);
        this.say("Thanks, I will take a look.");
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  download(blob, name = "my-malta-passport.jpg") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
  }
  say(text2) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text2);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 4e3);
  }
  static {
    this.\u0275fac = function PassportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PassportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PassportComponent, selectors: [["app-passport"]], decls: 17, vars: 6, consts: [[1, "pp"], [1, "pp-head"], ["routerLink", "/malta/explorers", 1, "pp-back"], ["name", "back", 3, "size"], [1, "pp-kicker"], ["aria-hidden", "true", 1, "pp-skel"], [1, "pp-state"], [1, "pp-pitch"], ["role", "status", 1, "pp-notice"], [3, "photos", "index", "placeTitle", "myId"], ["noun", "photo", 3, "canDelete", "canReport"], [3, "fixed"], [1, "pp-skel__card"], ["type", "button", 1, "pp-btn", 3, "click"], [1, "pp-state__icon"], ["name", "compass", 3, "size"], [1, "pp-state__title"], ["type", "button", 1, "pp-btn", "pp-btn--primary", 3, "click"], [1, "pp-pitch__title"], [1, "pp-pitch__lead"], [1, "pp-pitch__list"], ["name", "footprints", 3, "size"], ["name", "award", 3, "size"], ["name", "share", 3, "size"], ["type", "button", 1, "pp-btn", "pp-btn--primary", "pp-btn--wide", 3, "click"], [1, "pp-link", 3, "routerLink"], ["name", "gift", 3, "size"], [1, "pp-card"], [1, "pp-id"], ["size", "xl", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "pp-id__text"], [1, "pp-id__name"], [1, "pp-id__level"], [3, "name", "size", "stroke"], [1, "pp-id__since"], [1, "pp-id__tags"], [1, "pp-stats"], [1, "pp-stat", "pp-stat--big"], [1, "pp-stat"], [1, "pp-progress"], [1, "pp-progress__bar"], [1, "pp-progress__text"], [1, "pp-actions"], [1, "pp-duo"], [1, "pp-nudge"], ["id", "mates", 1, "pp-sec"], [1, "pp-sec"], [1, "pp-sec__title"], [1, "pp-empty"], [1, "pp-thirty", 3, "routerLink"], [1, "pp-thirty__icon"], [1, "pp-thirty__text"], ["name", "forward", 3, "size"], [1, "pp-tag"], ["href", "#mates", 1, "pp-tag"], ["href", "#mates", 1, "pp-tag", 3, "click"], ["name", "users", 3, "size"], ["type", "button", 1, "pp-btn", "pp-btn--primary", 3, "click", "disabled"], ["name", "copy", 3, "size"], [1, "pp-hint"], ["name", "userPlus", 3, "size"], [1, "pp-mate-line"], [1, "pp-mate-line", "pp-mate-line--wait"], ["type", "button", 1, "pp-btn", "pp-btn--primary", 3, "disabled"], ["type", "button", 1, "pp-btn", 3, "disabled"], ["routerLink", "/malta/passport", 1, "pp-btn"], ["name", "userCheck", 3, "size"], ["name", "clock", 3, "size"], ["type", "button", 1, "pp-btn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "pp-duo__faces"], ["size", "md", 3, "photoURL", "displayName", "clickable"], ["size", "md", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "pp-duo__title"], [1, "pp-duo__places"], ["type", "button", 1, "pp-btn", "pp-btn--primary", "pp-btn--wide", 3, "click", "disabled"], [3, "routerLink", "queryParams"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], ["name", "camera", 3, "size"], [1, "pp-sec__count"], [1, "pp-sec__kicker"], [1, "pp-mates"], [1, "pp-note"], ["routerLink", "/malta/passport", 1, "pp-mate", 3, "queryParams"], ["size", "lg", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "pp-mate__name"], [1, "pp-mate__count"], [1, "pp-stamps"], [1, "pp-stamp", 3, "routerLink"], [1, "pp-stamp__img"], ["title", "Verified with a photo", 1, "pp-stamp__mark"], ["title", "Explored with a mate", 1, "pp-stamp__with"], [1, "pp-stamp__name"], [1, "pp-stamp__meta"], ["name", "check", 3, "size", "stroke"], ["name", "users", 3, "size", "stroke"], ["routerLink", "/malta/list", 1, "pp-btn", "pp-btn--primary"], [1, "pp-photos"], ["type", "button", 1, "pp-photo"], ["type", "button", 1, "pp-photo", 3, "click"], ["title", "In the place's gallery", 1, "pp-photo__pick"], ["name", "sparkles", 3, "size"], ["routerLink", "/malta/spot", 1, "pp-photo", "pp-spot", 3, "queryParams"], [1, "pp-spot__title"], [3, "indexChange", "closed", "liked", "menu", "photos", "index", "placeTitle", "myId"], ["noun", "photo", 3, "deleted", "reported", "closed", "canDelete", "canReport"]], template: function PassportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2);
        \u0275\u0275element(3, "app-icon", 3);
        \u0275\u0275text(4, " Explorers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275element(6, "span");
        \u0275\u0275text(7, " Malta Passport");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, PassportComponent_Case_8_Template, 5, 0, "div", 5)(9, PassportComponent_Case_9_Template, 5, 0, "div", 6)(10, PassportComponent_Case_10_Template, 9, 2, "div", 6)(11, PassportComponent_Case_11_Template, 20, 6, "section", 7)(12, PassportComponent_Case_12_Template, 1, 1)(13, PassportComponent_Conditional_13_Template, 2, 1, "p", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, PassportComponent_Conditional_14_Template, 1, 4, "app-photo-viewer", 9)(15, PassportComponent_Conditional_15_Template, 1, 2, "app-post-menu", 10);
        \u0275\u0275element(16, "app-tab-bar", 11);
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_3_0;
        let tmp_4_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("size", 15);
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_1_0 = ctx.state()) === "loading" ? 8 : tmp_1_0 === "error" ? 9 : tmp_1_0 === "missing" ? 10 : tmp_1_0 === "guest" ? 11 : 12);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.notice() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_3_0 = ctx.viewer() !== null && ctx.passport()) ? 14 : -1, tmp_3_0);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_4_0 = ctx.menu()) ? 15 : -1, tmp_4_0);
        \u0275\u0275advance();
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [DatePipe, DecimalPipe, RouterLink, IconComponent, UserAvatarComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent, QuestCardComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.pp[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 20px 16px calc(96px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.pp-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.pp-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  text-decoration: none;\n}\n.pp-kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n.pp-kicker[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--color-primary);\n}\n.pp-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 22px;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 10px 30px rgba(21, 23, 28, 0.18);\n}\n.pp-id[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n.pp-id__text[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.pp-id__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pp-id__level[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary);\n}\n.pp-id__since[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.pp-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr 1fr;\n  gap: 8px;\n}\n.pp-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 10px 8px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.07);\n}\n.pp-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n.pp-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.6;\n}\n.pp-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.68);\n  line-height: 1.25;\n}\n.pp-stat--big[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-stat--big[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.pp-stat--big[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(21, 23, 28, 0.75);\n  font-weight: 600;\n}\n.pp-progress[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.pp-progress__bar[_ngcontent-%COMP%] {\n  height: 8px;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.pp-progress__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  min-width: 4px;\n  border-radius: 4px;\n  background: var(--color-primary);\n}\n.pp-progress__text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.72);\n}\n.pp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pp-id__tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 6px 0 0;\n}\n.pp-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n  font-size: 11.5px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.pp-tag[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.pp-mate-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: #fff;\n}\n.pp-mate-line[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.pp-mate-line--wait[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.78);\n}\n.pp-hint[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: -6px 0 0;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.pp-hint[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.pp-btn[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 46px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: transform var(--transition);\n}\n.pp-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pp-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n.pp-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.pp-card[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%]:not(.pp-btn--primary) {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.pp-sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pp-sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 800;\n  letter-spacing: -0.01em;\n  color: var(--color-text-base);\n}\n.pp-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.pp-sec__kicker[_ngcontent-%COMP%] {\n  margin-left: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  vertical-align: middle;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.pp-mates[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 12px 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.pp-mate[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  color: var(--color-text-base);\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.pp-mate__name[_ngcontent-%COMP%] {\n  max-width: 100%;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pp-mate__count[_ngcontent-%COMP%] {\n  margin-top: -4px;\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n@media (min-width: 720px) {\n  .pp-mates[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(8, 1fr);\n  }\n}\n.pp-stamps[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\n  gap: 14px 10px;\n}\n.pp-stamp[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  text-align: center;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.pp-stamp__img[_ngcontent-%COMP%] {\n  position: relative;\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  padding: 3px;\n  background: var(--color-border);\n}\n.pp-stamp__img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.pp-stamp--gold[_ngcontent-%COMP%]   .pp-stamp__img[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f7c65a,\n      var(--color-primary) 55%,\n      #c98410);\n  box-shadow: 0 3px 10px var(--color-primary-shadow);\n}\n.pp-stamp__mark[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -1px;\n  bottom: 1px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  border: 2px solid var(--color-bg-light);\n}\n.pp-stamp__with[_ngcontent-%COMP%] {\n  position: absolute;\n  left: -1px;\n  bottom: 1px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  border: 2px solid var(--color-bg-light);\n}\n.pp-stamp__name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1.2;\n  color: var(--color-text-base);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pp-stamp__meta[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n.pp-stamp--gold[_ngcontent-%COMP%]   .pp-stamp__meta[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.pp-photos[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pp-sec__count[_ngcontent-%COMP%] {\n  margin-left: 4px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-text-light);\n}\n.pp-spot[_ngcontent-%COMP%] {\n  cursor: pointer;\n  text-decoration: none;\n}\n.pp-spot[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 40% 0 0;\n  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));\n}\n.pp-spot__title[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 6px;\n  right: 6px;\n  bottom: 5px;\n  z-index: 1;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1.2;\n  color: #fff;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pp-photo[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1;\n  padding: 0;\n  border: none;\n  border-radius: var(--radius-md);\n  overflow: hidden;\n  background: var(--color-bg-muted);\n  cursor: zoom-in;\n}\n.pp-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.pp-photo__pick[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 6px;\n  top: 6px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  margin: 0;\n  padding: 14px 16px;\n  border: 1.5px dashed var(--color-border);\n  border-radius: 16px;\n  font-size: 13.5px;\n  color: var(--color-text-secondary);\n}\n.pp-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.pp-empty[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.pp-duo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 16px;\n  text-align: center;\n  border-radius: 18px;\n  background: #fdf6e7;\n  border: 1px solid var(--color-primary);\n}\n.pp-duo__faces[_ngcontent-%COMP%] {\n  display: flex;\n}\n.pp-duo__faces[_ngcontent-%COMP%]   app-user-avatar[_ngcontent-%COMP%] {\n  border-radius: 50%;\n  box-shadow: 0 0 0 3px #fdf6e7;\n}\n.pp-duo__faces[_ngcontent-%COMP%]   app-user-avatar[_ngcontent-%COMP%]    + app-user-avatar[_ngcontent-%COMP%] {\n  margin-left: -10px;\n}\n.pp-duo__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: var(--color-text-base);\n}\n.pp-duo__places[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.pp-duo__places[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  padding: 2px;\n  background: var(--color-primary);\n}\n.pp-duo__places[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.pp-nudge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--color-bg);\n  border: 1px dashed var(--color-cream-line);\n  font-size: 13px;\n  color: var(--color-text-secondary);\n}\n.pp-nudge[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.pp-thirty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.pp-thirty[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n}\n.pp-thirty__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: #fdf3dc;\n  color: var(--color-primary-deep);\n}\n.pp-thirty__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.pp-thirty__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.pp-pitch[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  padding: 26px 20px;\n  text-align: center;\n  border-radius: 22px;\n  background: var(--color-charcoal);\n  color: #fff;\n}\n.pp-pitch__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 800;\n  line-height: 1.15;\n  letter-spacing: -0.02em;\n}\n.pp-pitch__lead[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 420px;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.78);\n}\n.pp-pitch__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 4px 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  align-self: stretch;\n  text-align: left;\n}\n.pp-pitch__list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.07);\n  font-size: 13.5px;\n}\n.pp-pitch__list[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.pp-link[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n  text-decoration: none;\n}\n.pp-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.pp-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.pp-state[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  margin-top: 6px;\n}\n.pp-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-primary-deep);\n}\n.pp-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.pp-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.pp-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 72px;\n  border-radius: 16px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_ppPulse 1.2s ease-in-out infinite;\n}\n.pp-skel[_ngcontent-%COMP%]   .pp-skel__card[_ngcontent-%COMP%] {\n  height: 300px;\n  border-radius: 22px;\n}\n@keyframes _ngcontent-%COMP%_ppPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.pp-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  max-width: calc(100vw - 32px);\n  text-align: center;\n}\n@media (max-width: 380px) {\n  .pp-stats[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n/*# sourceMappingURL=passport.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PassportComponent, { className: "PassportComponent", filePath: "src/app/map/features/passport/passport.component.ts", lineNumber: 55 });
})();
export {
  PassportComponent
};
//# sourceMappingURL=chunk-5J6HFVXE.js.map
