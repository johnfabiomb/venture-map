import {
  CHARCOAL,
  FONT,
  GOLD,
  H,
  SAFE_TOP,
  SOFT,
  W,
  drawCover,
  fit,
  loadImage,
  roundRect,
  storyCanvas,
  text,
  toJpeg,
  wrap
} from "./chunk-DXJXUDBZ.js";
import {
  WRAPPED_YEAR,
  summarise,
  wrappedLink
} from "./chunk-OIN2YIJS.js";
import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  TOP_PLACES
} from "./chunk-4JLDBDI5.js";
import "./chunk-CGQMASCW.js";
import "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import "./chunk-UPGHHYZC.js";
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/core/utils/wrapped-card.util.ts
function renderWrappedCard(d) {
  return __async(this, null, function* () {
    const { canvas, ctx } = yield storyCanvas();
    const [hero, ...tops] = yield Promise.all([d.top[0]?.img ?? "/assets/images/places/fomm.webp", ...d.top.slice(0, 3).map((t) => t.img)].map(loadImage));
    ctx.fillStyle = CHARCOAL;
    ctx.fillRect(0, 0, W, H);
    if (hero) {
      drawCover(ctx, hero, 0, 0, W, 1e3);
      const fade = ctx.createLinearGradient(0, 300, 0, 1e3);
      fade.addColorStop(0, "rgba(21,23,28,0.25)");
      fade.addColorStop(1, CHARCOAL);
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, W, 1e3);
      const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 260);
      top.addColorStop(0, "rgba(21,23,28,0.6)");
      top.addColorStop(1, "rgba(21,23,28,0)");
      ctx.fillStyle = top;
      ctx.fillRect(0, 0, W, SAFE_TOP + 260);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = GOLD;
    roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
    ctx.fill();
    text(ctx, `MY MALTA ${d.year}`, W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);
    text(ctx, fit(ctx, `${d.firstName}'s year on the Malta Map`, `500 36px ${FONT}`, W - 160), W / 2, SAFE_TOP + 145, `500 36px ${FONT}`, "#fff");
    if (d.places === 0) {
      text(ctx, "How much of Malta", W / 2, 900, `900 84px ${FONT}`, "#fff");
      text(ctx, `will you explore in ${d.year + 1}?`, W / 2, 994, `900 84px ${FONT}`, "#fff");
      text(ctx, "Starting my Malta Passport", W / 2, 1070, `600 40px ${FONT}`, GOLD);
    } else {
      text(ctx, String(d.places), W / 2, 830, `900 230px ${FONT}`, "#fff");
      text(ctx, d.places === 1 ? "place discovered on the map" : "places discovered on the map", W / 2, 900, `700 46px ${FONT}`, "#fff");
      text(ctx, "I'm a", W / 2, 1e3, `500 40px ${FONT}`, SOFT);
      text(ctx, fit(ctx, d.typeName, `900 84px ${FONT}`, W - 120), W / 2, 1088, `900 84px ${FONT}`, GOLD);
      wrap(ctx, d.typeLine, `500 36px ${FONT}`, W - 220).slice(0, 2).forEach((line, i) => text(ctx, line, W / 2, 1146 + i * 48, `500 36px ${FONT}`, SOFT));
      if (d.beatLine)
        text(ctx, fit(ctx, d.beatLine, `700 40px ${FONT}`, W - 140), W / 2, 1272, `700 40px ${FONT}`, "#fff");
      const shown = d.top.slice(0, 3).map((t, i) => __spreadProps(__spreadValues({}, t), { img: tops[i] })).filter((t) => !!t.img);
      const size = 200, gap = 60;
      const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
      let x = (W - rowW) / 2;
      const sy = 1372;
      if (shown.length)
        text(ctx, shown.length === 1 ? "MY TOP PLACE" : `MY TOP ${shown.length}`, W / 2, sy - 10, `700 28px ${FONT}`, GOLD, 6);
      shown.forEach((t) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x + size / 2, sy + 20 + size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
        drawCover(ctx, t.img, x, sy + 20, size, size);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(x + size / 2, sy + 20 + size / 2, size / 2 - 2, 0, Math.PI * 2);
        ctx.lineWidth = 5;
        ctx.strokeStyle = "rgba(244,169,34,0.9)";
        ctx.stroke();
        text(ctx, fit(ctx, t.title, `600 30px ${FONT}`, size + gap - 10), x + size / 2, sy + size + 66, `600 30px ${FONT}`, "#fff");
        x += size + gap;
      });
    }
    text(ctx, d.footer, W / 2, 1740, `600 36px ${FONT}`, SOFT);
    return toJpeg(canvas, "wrapped card");
  });
}

// src/app/map/features/wrapped/wrapped.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.location.slug;
function WrappedComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "span", 10)(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function WrappedComponent_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "p");
    \u0275\u0275text(2, "Your year couldn't load.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 11);
    \u0275\u0275listener("click", function WrappedComponent_Case_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function WrappedComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "h1", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 13);
    \u0275\u0275text(4, "How many places you discovered on the map this year, the ones you kept coming back to, what kind of explorer that makes you, and how you compare with everyone on the Malta Map.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 14)(6, "li");
    \u0275\u0275element(7, "app-icon", 15);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275element(10, "app-icon", 16);
    \u0275\u0275text(11, " Cave Hunter, Sea Seeker or History Buff?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "li");
    \u0275\u0275element(13, "app-icon", 17);
    \u0275\u0275text(14, " One tap makes a story picture of it");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 18);
    \u0275\u0275listener("click", function WrappedComponent_Case_10_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signIn());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 19);
    \u0275\u0275text(18, "Open the map");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Your Malta ", ctx_r1.year, ", wrapped");
    \u0275\u0275advance(5);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" The places you discovered on the map in ", ctx_r1.year, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("See my Malta ", ctx_r1.year, "");
  }
}
function WrappedComponent_Case_11_Conditional_0_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275element(1, "app-icon", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, "");
  }
}
function WrappedComponent_Case_11_Conditional_0_Conditional_0_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 44)(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 46);
    \u0275\u0275elementStart(5, "span", 47)(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "app-icon", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const o_r5 = ctx.$implicit;
    const \u0275$index_137_r6 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c0, o_r5.location.slug));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_137_r6 + 1);
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_17_0 = o_r5.location.thumb) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : o_r5.location.img, \u0275\u0275sanitizeUrl)("alt", o_r5.location.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(o_r5.location.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("Opened ", o_r5.views, " ", o_r5.views === 1 ? "time" : "times", "", o_r5.saved ? " \xB7 saved" : "", "");
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function WrappedComponent_Case_11_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 25)(1, "p", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, WrappedComponent_Case_11_Conditional_0_Conditional_0_Conditional_7_Template, 3, 2, "p", 29);
    \u0275\u0275elementStart(8, "div", 30)(9, "div", 31)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "times you opened a place");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 31)(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, "saved for later");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 31)(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementStart(23, "small");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "of the 30 Places");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "section", 32)(28, "span", 33);
    \u0275\u0275element(29, "app-icon", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 35);
    \u0275\u0275text(31, "You're a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "h1", 36);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 37);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "section", 38)(37, "h2", 39);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "ol", 40);
    \u0275\u0275repeaterCreate(40, WrappedComponent_Case_11_Conditional_0_Conditional_0_For_41_Template, 11, 11, "li", null, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 41)(43, "button", 42);
    \u0275\u0275listener("click", function WrappedComponent_Case_11_Conditional_0_Conditional_0_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.share());
    });
    \u0275\u0275element(44, "app-icon", 17);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const s_r7 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.firstName(), "'s year on the Malta Map");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r7.opened.length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", s_r7.opened.length === 1 ? "place" : "places", " discovered on the Malta Map");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = ctx_r1.beatLine()) ? 7 : -1, tmp_7_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 17, s_r7.views));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(s_r7.saved);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(s_r7.thirty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", ctx_r1.totalThirty, "");
    \u0275\u0275advance(5);
    \u0275\u0275property("name", s_r7.type.icon)("size", 30)("stroke", 1.8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r7.type.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r7.type.line);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Your top ", ctx_r1.top().length === 1 ? "place" : ctx_r1.top().length, "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.top());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.sharing());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sharing() ? "Making your picture..." : "Share my Malta " + ctx_r1.year, " ");
  }
}
function WrappedComponent_Case_11_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "h1", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 48);
    \u0275\u0275text(6, "See the 30 places");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 49);
    \u0275\u0275listener("click", function WrappedComponent_Case_11_Conditional_0_Conditional_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.share());
    });
    \u0275\u0275element(8, "app-icon", 17);
    \u0275\u0275text(9, " Ask your friends: how much of Malta? ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Your Malta ", ctx_r1.year + 1, " starts now");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("You didn't open a place on the map in ", ctx_r1.year, ". Start with the 30 places to visit in Malta, then collect a stamp for every one you get to.");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.topPlacesPath);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.sharing());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function WrappedComponent_Case_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, WrappedComponent_Case_11_Conditional_0_Conditional_0_Template, 46, 19)(1, WrappedComponent_Case_11_Conditional_0_Conditional_1_Template, 10, 5, "section", 7);
    \u0275\u0275elementStart(2, "a", 20)(3, "span", 21);
    \u0275\u0275element(4, "app-icon", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 23)(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "Collect a stamp for every place you visit in your Malta Passport");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "app-icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx.opened.length ? 0 : 1);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Make ", ctx_r1.year + 1, " count");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
  }
}
function WrappedComponent_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, WrappedComponent_Case_11_Conditional_0_Template, 11, 4);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.summary()) ? 0 : -1, tmp_1_0);
  }
}
function WrappedComponent_Conditional_12_Template(rf, ctx) {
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
var ALL = locations;
var BY_ID = new Map(ALL.map((l) => [l.id, l]));
var THIRTY = new Set(TOP_PLACES[WRAPPED_YEAR].map((p) => BY_ID.get(p.id)?.slug).filter((s) => !!s));
var WrappedComponent = class _WrappedComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.route = inject(ActivatedRoute);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.analytics = inject(AnalyticsService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.auth = inject(AuthService);
    this.year = WRAPPED_YEAR;
    this.topPlacesPath = TOP_PLACES_PATH;
    this.totalThirty = THIRTY.size;
    this.state = signal("loading");
    this.data = signal(null);
    this.me = signal(null);
    this.sharing = signal(false);
    this.notice = signal(null);
    this.summary = computed(() => {
      const d = this.data();
      return d ? summarise(d, ALL, THIRTY) : null;
    });
    this.top = computed(() => this.summary()?.opened.slice(0, 3) ?? []);
    this.firstName = computed(() => (this.me()?.author.name ?? this.auth.user()?.user_metadata?.["full_name"] ?? "Explorer").split(/\s+/)[0]);
    this.beatLine = computed(() => {
      const beat = this.summary()?.beat;
      return beat !== null && beat !== void 0 && beat >= 30 ? `More of Malta than ${beat}% of explorers` : null;
    });
    effect(() => {
      const uid = this.auth.userId();
      untracked(() => void this.load(uid));
    });
  }
  ngOnInit() {
    this.seo.setPage("wrapped");
    if (!this.isBrowser)
      return;
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      const code = q.get("u")?.trim();
      if (code && !this.auth.isLoggedIn())
        rememberReferral(code);
    });
  }
  load(uid) {
    return __async(this, null, function* () {
      if (!this.isBrowser)
        return;
      if (!uid) {
        this.data.set(null);
        this.me.set(null);
        this.state.set("guest");
        return;
      }
      this.state.set("loading");
      try {
        const [year, me] = yield Promise.all([
          this.community.wrapped(WRAPPED_YEAR),
          this.community.passport({ id: uid }).catch(() => null)
        ]);
        if (this.auth.user()?.id !== uid)
          return;
        this.data.set(year);
        this.me.set(me);
        this.state.set("ready");
        this.analytics.event("wrapped_viewed", { places: this.summary()?.opened.length ?? 0, type: this.summary()?.type.id ?? "" });
      } catch {
        this.state.set("error");
      }
    });
  }
  retry() {
    void this.load(this.auth.user()?.id ?? null);
  }
  signIn() {
    this.auth.openLoginModal(`See your Malta ${WRAPPED_YEAR}`);
  }
  /** The story picture plus the link, through the phone's share sheet. */
  share() {
    return __async(this, null, function* () {
      const s = this.summary();
      if (!s || this.sharing())
        return;
      this.sharing.set(true);
      const url = wrappedLink(this.me()?.code ?? null);
      const n = s.opened.length;
      const text2 = n ? `My Malta ${WRAPPED_YEAR}: ${n} ${n === 1 ? "place" : "places"} discovered on the Malta Map, and I'm a ${s.type.name}. What's yours?` : `How much of Malta will you explore in ${WRAPPED_YEAR + 1}?`;
      let method = "link";
      try {
        const blob = yield renderWrappedCard({
          year: WRAPPED_YEAR,
          firstName: this.firstName(),
          places: n,
          typeName: s.type.name,
          typeLine: s.type.line,
          beatLine: this.beatLine(),
          top: this.top().map((o) => ({ img: o.location.card ?? o.location.img, title: o.location.title })),
          footer: "What's yours? johnfabiomb.com/malta/wrapped"
        });
        const file = new File([blob], `my-malta-${WRAPPED_YEAR}.jpg`, { type: "image/jpeg" });
        if (navigator.canShare?.({ files: [file] })) {
          method = "image";
          yield navigator.share({ files: [file], title: `My Malta ${WRAPPED_YEAR}`, text: `${text2} ${url}` });
        } else {
          method = "download";
          this.download(blob);
          yield navigator.clipboard?.writeText(url).catch(() => void 0);
          this.say("Picture saved and link copied. Post the picture and paste the link.");
        }
        this.analytics.event("wrapped_shared", { places: n, type: s.type.id, method });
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
  download(blob) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `my-malta-${WRAPPED_YEAR}.jpg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
  }
  say(text2) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text2);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 4e3);
  }
  static {
    this.\u0275fac = function WrappedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WrappedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WrappedComponent, selectors: [["app-wrapped"]], decls: 14, vars: 5, consts: [[1, "wr"], [1, "wr-head"], ["routerLink", "/malta/me", 1, "wr-back"], ["name", "back", 3, "size"], [1, "wr-kicker"], ["aria-hidden", "true", 1, "wr-skel"], [1, "wr-state"], [1, "wr-card", "wr-pitch"], ["role", "status", 1, "wr-notice"], [3, "fixed"], [1, "wr-skel__card"], ["type", "button", 1, "wr-btn", 3, "click"], [1, "wr-pitch__title"], [1, "wr-pitch__lead"], [1, "wr-pitch__list"], ["name", "compass", 3, "size"], ["name", "sparkles", 3, "size"], ["name", "share", 3, "size"], ["type", "button", 1, "wr-btn", "wr-btn--primary", "wr-btn--wide", 3, "click"], ["routerLink", "/malta", 1, "wr-link"], ["routerLink", "/malta/passport", 1, "wr-next"], [1, "wr-next__icon"], ["name", "footprints", 3, "size"], [1, "wr-next__text"], ["name", "forward", 3, "size"], [1, "wr-card", "wr-hero"], [1, "wr-hero__who"], [1, "wr-hero__num"], [1, "wr-hero__label"], [1, "wr-hero__beat"], [1, "wr-stats"], [1, "wr-stat"], [1, "wr-card", "wr-type"], [1, "wr-type__icon"], [3, "name", "size", "stroke"], [1, "wr-type__pre"], [1, "wr-type__name"], [1, "wr-type__line"], [1, "wr-sec"], [1, "wr-sec__title"], [1, "wr-top"], [1, "wr-actions"], ["type", "button", 1, "wr-btn", "wr-btn--primary", "wr-btn--wide", 3, "click", "disabled"], ["name", "trophy", 3, "size"], [1, "wr-top__row", 3, "routerLink"], [1, "wr-top__rank"], ["loading", "lazy", "width", "56", "height", "56", 1, "wr-top__img", 3, "src", "alt"], [1, "wr-top__text"], [1, "wr-btn", "wr-btn--primary", "wr-btn--wide", 3, "routerLink"], ["type", "button", 1, "wr-btn", "wr-btn--wide", 3, "click", "disabled"]], template: function WrappedComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2);
        \u0275\u0275element(3, "app-icon", 3);
        \u0275\u0275text(4, " Me");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275element(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, WrappedComponent_Case_8_Template, 4, 0, "div", 5)(9, WrappedComponent_Case_9_Template, 5, 0, "div", 6)(10, WrappedComponent_Case_10_Template, 19, 6, "section", 7)(11, WrappedComponent_Case_11_Template, 1, 1)(12, WrappedComponent_Conditional_12_Template, 2, 1, "p", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275element(13, "app-tab-bar", 9);
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("size", 15);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" Malta ", ctx.year, " Wrapped");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_2_0 = ctx.state()) === "loading" ? 8 : tmp_2_0 === "error" ? 9 : tmp_2_0 === "guest" ? 10 : 11);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.notice() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [DecimalPipe, RouterLink, IconComponent, TabBarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.wr[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 20px 16px calc(96px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.wr-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.wr-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  text-decoration: none;\n}\n.wr-kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n.wr-kicker[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--color-primary);\n}\n.wr-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 24px 18px;\n  text-align: center;\n  border-radius: 22px;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 10px 30px rgba(21, 23, 28, 0.18);\n}\n.wr-hero__who[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.72);\n}\n.wr-hero__num[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 84px;\n  font-weight: 900;\n  line-height: 0.95;\n  letter-spacing: -0.03em;\n  font-variant-numeric: tabular-nums;\n}\n.wr-hero__label[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n}\n.wr-hero__beat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 4px 0 0;\n  padding: 7px 12px;\n  border-radius: 999px;\n  background: rgba(244, 169, 34, 0.14);\n  color: var(--color-primary);\n  font-size: 13.5px;\n  font-weight: 700;\n}\n.wr-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n  align-self: stretch;\n  margin-top: 8px;\n}\n.wr-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 10px 8px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.07);\n  text-align: left;\n}\n.wr-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n.wr-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.6;\n}\n.wr-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.68);\n  line-height: 1.25;\n}\n.wr-type[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      160deg,\n      #1f2229 0%,\n      var(--color-charcoal) 70%);\n}\n.wr-type__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.wr-type__pre[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 14px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.wr-type__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 30px;\n  font-weight: 900;\n  line-height: 1.1;\n  letter-spacing: -0.02em;\n  color: var(--color-primary);\n}\n.wr-type__line[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 360px;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.8);\n}\n.wr-sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.wr-sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--color-text-base);\n}\n.wr-top[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.wr-top__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px 10px 10px;\n  border-radius: 16px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.wr-top__row[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n}\n.wr-top__rank[_ngcontent-%COMP%] {\n  width: 22px;\n  flex-shrink: 0;\n  text-align: center;\n  font-size: 15px;\n  font-weight: 900;\n  color: var(--color-primary-deep);\n}\n.wr-top__img[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.wr-top__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.wr-top__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.wr-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.wr-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 48px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14.5px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: transform var(--transition);\n}\n.wr-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.wr-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n.wr-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.wr-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.wr-card[_ngcontent-%COMP%]   .wr-btn[_ngcontent-%COMP%]:not(.wr-btn--primary) {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.wr-next[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.wr-next[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n}\n.wr-next__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: #fdf3dc;\n  color: var(--color-primary-deep);\n}\n.wr-next__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.wr-next__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.wr-pitch[_ngcontent-%COMP%] {\n  gap: 14px;\n  padding: 26px 20px;\n}\n.wr-pitch__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 800;\n  line-height: 1.15;\n  letter-spacing: -0.02em;\n}\n.wr-pitch__lead[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 420px;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.78);\n}\n.wr-pitch__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 4px 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  align-self: stretch;\n  text-align: left;\n}\n.wr-pitch__list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.07);\n  font-size: 13.5px;\n}\n.wr-pitch__list[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.wr-link[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n  text-decoration: none;\n}\n.wr-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.wr-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.wr-state[_ngcontent-%COMP%]   .wr-btn[_ngcontent-%COMP%] {\n  margin-top: 6px;\n}\n.wr-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.wr-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 72px;\n  border-radius: 16px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_wrPulse 1.2s ease-in-out infinite;\n}\n.wr-skel[_ngcontent-%COMP%]   .wr-skel__card[_ngcontent-%COMP%] {\n  height: 320px;\n  border-radius: 22px;\n}\n@keyframes _ngcontent-%COMP%_wrPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.wr-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  max-width: calc(100vw - 32px);\n  text-align: center;\n}\n/*# sourceMappingURL=wrapped.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WrappedComponent, { className: "WrappedComponent", filePath: "src/app/map/features/wrapped/wrapped.component.ts", lineNumber: 42 });
})();
export {
  WrappedComponent
};
//# sourceMappingURL=chunk-PDZZQ4HD.js.map
