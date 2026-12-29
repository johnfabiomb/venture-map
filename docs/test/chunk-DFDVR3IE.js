import {
  PhotoViewerComponent,
  PostMenuComponent
} from "./chunk-ELZYOCDS.js";
import {
  TabBarComponent
} from "./chunk-SGSHJN6F.js";
import {
  TOP_PLACES_2026
} from "./chunk-GI5NAFGR.js";
import "./chunk-T6DMK5BZ.js";
import {
  SeoService
} from "./chunk-COSIHKUL.js";
import {
  UserAvatarComponent
} from "./chunk-62ZLZ674.js";
import {
  CommunityService
} from "./chunk-S53XWF5I.js";
import {
  UserDataService,
  getLevel,
  nextMilestone,
  passportLink
} from "./chunk-N7XZSJPO.js";
import {
  CommunityError
} from "./chunk-WTPUH62M.js";
import "./chunk-XHS5AMKG.js";
import {
  IconComponent
} from "./chunk-RZKKEL7X.js";
import {
  AuthService,
  rememberReferral
} from "./chunk-KTIVIXCK.js";
import {
  locations
} from "./chunk-U2MBTQKN.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-EV3GYCRN.js";
import {
  AnalyticsService
} from "./chunk-YJWDBXXE.js";
import {
  takeUntilDestroyed
} from "./chunk-RGFBAFU4.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import "./chunk-7RV5UTLD.js";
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
} from "./chunk-DSIKVVGE.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/utils/passport-card.util.ts
var W = 1080;
var H = 1920;
var GOLD = "#F4A922";
var CHARCOAL = "#15171c";
var SOFT = "#cfc8bb";
var FONT = '"Roboto", "Helvetica Neue", Arial, sans-serif';
var SAFE_TOP = 260;
function renderPassportCard(d) {
  return __async(this, null, function* () {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    yield document.fonts?.ready;
    const [hero, avatar, ...stamps] = yield Promise.all([d.hero, d.photo, ...d.stamps.slice(0, 6)].map(loadImage));
    ctx.fillStyle = CHARCOAL;
    ctx.fillRect(0, 0, W, H);
    if (hero) {
      drawCover(ctx, hero, 0, 0, W, 1150);
      const fade = ctx.createLinearGradient(0, 380, 0, 1150);
      fade.addColorStop(0, "rgba(21,23,28,0.15)");
      fade.addColorStop(1, CHARCOAL);
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, W, 1150);
      const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 200);
      top.addColorStop(0, "rgba(21,23,28,0.55)");
      top.addColorStop(1, "rgba(21,23,28,0)");
      ctx.fillStyle = top;
      ctx.fillRect(0, 0, W, SAFE_TOP + 200);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = GOLD;
    roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
    ctx.fill();
    text(ctx, "MALTA PASSPORT", W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);
    const cy = 830, r = 112;
    ctx.beginPath();
    ctx.arc(W / 2, cy, r + 10, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, cy, r, 0, Math.PI * 2);
    ctx.clip();
    if (avatar)
      drawCover(ctx, avatar, W / 2 - r, cy - r, r * 2, r * 2);
    else {
      ctx.fillStyle = "#2a2d35";
      ctx.fillRect(W / 2 - r, cy - r, r * 2, r * 2);
      text(ctx, initials(d.name), W / 2, cy + 30, `800 86px ${FONT}`, "#fff");
    }
    ctx.restore();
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
      text(ctx, `${d.thirtyDone} of the 30 places to visit in Malta 2026`, W / 2, 1462, `600 36px ${FONT}`, GOLD);
    }
    const shown = stamps.filter((s) => !!s);
    const size = 128, gap = 22;
    const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
    let x = (W - rowW) / 2;
    const sy = 1510;
    shown.forEach((img, i) => {
      const more = i === shown.length - 1 && d.visited > shown.length ? d.visited - shown.length + 1 : 0;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + size / 2, sy + size / 2, size / 2, 0, Math.PI * 2);
      ctx.clip();
      drawCover(ctx, img, x, sy, size, size);
      if (more) {
        ctx.fillStyle = "rgba(21,23,28,0.62)";
        ctx.fillRect(x, sy, size, size);
        text(ctx, `+${more}`, x + size / 2, sy + size / 2 + 16, `800 44px ${FONT}`, "#fff");
      }
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x + size / 2, sy + size / 2, size / 2 - 2, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(244,169,34,0.9)";
      ctx.stroke();
      x += size + gap;
    });
    text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);
    return new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("passport card")), "image/jpeg", 0.9));
  });
}
function loadImage(src) {
  if (!src)
    return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
function drawCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale, sh = h / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}
function text(ctx, s, x, y, font, color, spacing = 0) {
  ctx.font = font;
  ctx.fillStyle = color;
  if ("letterSpacing" in ctx)
    ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(s, x, y);
  if ("letterSpacing" in ctx)
    ctx.letterSpacing = "0px";
}
function fit(ctx, s, font, max) {
  ctx.font = font;
  if (ctx.measureText(s).width <= max)
    return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + "\u2026").width > max)
    out = out.slice(0, -1);
  return out.trimEnd() + "\u2026";
}
function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "M";
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// src/app/map/features/passport/passport.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.slug;
var _forTrack1 = ($index, $item) => $item.id;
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
      return \u0275\u0275resetView(ctx_r1.auth.isLoggedIn() ? ctx_r1.retry() : ctx_r1.startOwn());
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
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const m_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" \xB7 ", m_r5 - ctx_r1.stamps().length, " more to reach ", m_r5, " ");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_42_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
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
function PassportComponent_Case_12_Conditional_0_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 49);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_42_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.share());
    });
    \u0275\u0275element(2, "app-icon", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_42_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLink());
    });
    \u0275\u0275element(5, "app-icon", 50);
    \u0275\u0275text(6, " Copy link");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, PassportComponent_Case_12_Conditional_0_Conditional_42_Conditional_7_Template, 3, 2, "p", 51);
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
function PassportComponent_Case_12_Conditional_0_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 17);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_43_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startOwn());
    });
    \u0275\u0275text(2, "Start my own Malta Passport");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 52);
    \u0275\u0275text(4, "Explore the map");
    \u0275\u0275elementEnd()();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "a", 53);
    \u0275\u0275element(2, "app-icon", 22);
    \u0275\u0275text(3, " See my passport");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_48_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275element(1, "app-icon", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 3);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_48_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 56)(2, "span", 57);
    \u0275\u0275element(3, "img", 58);
    \u0275\u0275template(4, PassportComponent_Case_12_Conditional_0_Conditional_48_For_2_Conditional_4_Template, 2, 2, "span", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 61);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const s_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("pp-stamp--gold", s_r8.verified);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c0, s_r8.slug));
    \u0275\u0275advance(2);
    \u0275\u0275property("src", (tmp_16_0 = (tmp_16_0 = s_r8.location.thumb) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : s_r8.location.card) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : s_r8.location.img, \u0275\u0275sanitizeUrl)("alt", s_r8.location.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r8.verified ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r8.location.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r8.verified ? "Verified" : s_r8.onsite ? "On the spot" : \u0275\u0275pipeBind2(9, 8, s_r8.at, "MMM y"));
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_48_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 55);
    \u0275\u0275text(1, "Gold stamps are verified: add your photo of a place and it turns gold once approved.");
    \u0275\u0275elementEnd();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 54);
    \u0275\u0275repeaterCreate(1, PassportComponent_Case_12_Conditional_0_Conditional_48_For_2_Template, 10, 13, "li", null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, PassportComponent_Case_12_Conditional_0_Conditional_48_Conditional_3_Template, 2, 0, "p", 55);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.stamps());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.own() ? 3 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "p");
    \u0275\u0275text(2, "No stamps yet. Open a place you've been and tap ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "Been here?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "a", 63);
    \u0275\u0275text(6, "Find my places");
    \u0275\u0275elementEnd()();
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.firstName(), " hasn't stamped a place yet.");
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_51_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275element(1, "app-icon", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_51_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 66);
    \u0275\u0275listener("click", function PassportComponent_Case_12_Conditional_0_Conditional_51_For_5_Template_button_click_0_listener() {
      const \u0275$index_253_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewer.set(\u0275$index_253_r10));
    });
    \u0275\u0275element(1, "img", 58);
    \u0275\u0275template(2, PassportComponent_Case_12_Conditional_0_Conditional_51_For_5_Conditional_2_Template, 2, 1, "span", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ph_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("aria-label", "Photo of " + ctx_r1.placeTitle(ph_r11.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", ph_r11.thumbUrl, \u0275\u0275sanitizeUrl)("alt", ph_r11.caption || "Photo of " + ctx_r1.placeTitle(ph_r11.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(ph_r11.featured ? 2 : -1);
  }
}
function PassportComponent_Case_12_Conditional_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 42)(1, "h2", 43);
    \u0275\u0275text(2, "Photos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 64);
    \u0275\u0275repeaterCreate(4, PassportComponent_Case_12_Conditional_0_Conditional_51_For_5_Template, 3, 4, "button", 65, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(p_r12.photos);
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
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 35)(14, "div", 36)(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 37)(20, "strong");
    \u0275\u0275text(21);
    \u0275\u0275elementStart(22, "small");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "of the 30 Places");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 37)(27, "strong");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 37)(32, "strong");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 38)(37, "span", 39);
    \u0275\u0275element(38, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 40);
    \u0275\u0275text(40);
    \u0275\u0275template(41, PassportComponent_Case_12_Conditional_0_Conditional_41_Template, 1, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(42, PassportComponent_Case_12_Conditional_0_Conditional_42_Template, 8, 5)(43, PassportComponent_Case_12_Conditional_0_Conditional_43_Template, 5, 0, "div", 41)(44, PassportComponent_Case_12_Conditional_0_Conditional_44_Template, 4, 1, "div", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "section", 42)(46, "h2", 43);
    \u0275\u0275text(47, "Stamps");
    \u0275\u0275elementEnd();
    \u0275\u0275template(48, PassportComponent_Case_12_Conditional_0_Conditional_48_Template, 4, 1)(49, PassportComponent_Case_12_Conditional_0_Conditional_49_Template, 7, 0, "div", 44)(50, PassportComponent_Case_12_Conditional_0_Conditional_50_Template, 2, 1, "p", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, PassportComponent_Case_12_Conditional_0_Conditional_51_Template, 6, 0, "section", 42);
    \u0275\u0275elementStart(52, "a", 45)(53, "span", 46);
    \u0275\u0275element(54, "app-icon", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 47)(56, "strong");
    \u0275\u0275text(57, "30 places to visit in Malta 2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(60, "app-icon", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_24_0;
    const p_r12 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("photoURL", (tmp_3_0 = p_r12.author.photo) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "")("displayName", p_r12.author.name)("level", p_r12.author.level)("isAdmin", p_r12.author.admin)("clickable", false);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r12.author.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.level().icon)("size", 13)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r12.author.admin ? "Map creator" : ctx_r1.level().name, " \xB7 ", \u0275\u0275pipeBind1(9, 33, p_r12.xp), " XP");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Exploring Malta since ", \u0275\u0275pipeBind2(12, 35, p_r12.since, "MMMM y"), "");
    \u0275\u0275advance(5);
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
    \u0275\u0275textInterpolate(p_r12.photoCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r12.photoCount === 1 ? "photo" : "photos");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.stamps().length + " of " + ctx_r1.totalPlaces + " places");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.pct(), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.stamps().length, " of ", ctx_r1.totalPlaces, " places on the Malta Map ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_24_0 = ctx_r1.own() && ctx_r1.stamps().length && ctx_r1.milestone()) ? 41 : -1, tmp_24_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.own() ? 42 : !ctx_r1.auth.isLoggedIn() ? 43 : 44);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.stamps().length ? 48 : ctx_r1.own() ? 49 : 50);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(p_r12.photos.length ? 51 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate3("", ctx_r1.own() ? "You have" : ctx_r1.firstName() + " has", " been to ", ctx_r1.thirtyDone(), " of ", ctx_r1.totalThirty, "");
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function PassportComponent_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PassportComponent_Case_12_Conditional_0_Template, 61, 38);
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
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 69);
    \u0275\u0275listener("indexChange", function PassportComponent_Conditional_14_Template_app_photo_viewer_indexChange_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set($event));
    })("closed", function PassportComponent_Conditional_14_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set(null));
    })("liked", function PassportComponent_Conditional_14_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLike($event));
    })("menu", function PassportComponent_Conditional_14_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r13);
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
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 70);
    \u0275\u0275listener("deleted", function PassportComponent_Conditional_15_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePhoto());
    })("reported", function PassportComponent_Conditional_15_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportPhoto($event));
    })("closed", function PassportComponent_Conditional_15_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r15 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("canDelete", m_r15.own || ctx_r1.userData.isAdmin())("canReport", !m_r15.own);
  }
}
var ALL = locations;
var BY_SLUG = new Map(ALL.map((l) => [l.slug, l]));
var BY_ID = new Map(ALL.map((l) => [l.id, l]));
var THIRTY = new Set(TOP_PLACES_2026.map((p) => BY_ID.get(p.id)?.slug).filter((s) => !!s));
var PassportComponent = class _PassportComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.route = inject(ActivatedRoute);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.analytics = inject(AnalyticsService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.totalPlaces = ALL.length;
    this.totalThirty = THIRTY.size;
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
        this.state.set(p ? "ready" : "missing");
      } catch {
        this.state.set("error");
      }
    });
  }
  retry() {
    const uid = this.myId();
    void this.load(this.who() ?? (uid ? { id: uid } : null));
  }
  startOwn() {
    this.auth.openLoginModal("Start your Malta Passport");
  }
  placeTitle(slug) {
    return BY_SLUG.get(slug)?.title ?? slug;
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
  download(blob) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my-malta-passport.jpg";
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PassportComponent, selectors: [["app-passport"]], decls: 17, vars: 6, consts: [[1, "pp"], [1, "pp-head"], ["routerLink", "/malta/explorers", 1, "pp-back"], ["name", "back", 3, "size"], [1, "pp-kicker"], ["aria-hidden", "true", 1, "pp-skel"], [1, "pp-state"], [1, "pp-pitch"], ["role", "status", 1, "pp-notice"], [3, "photos", "index", "placeTitle", "myId"], ["noun", "photo", 3, "canDelete", "canReport"], [3, "fixed"], [1, "pp-skel__card"], ["type", "button", 1, "pp-btn", 3, "click"], [1, "pp-state__icon"], ["name", "compass", 3, "size"], [1, "pp-state__title"], ["type", "button", 1, "pp-btn", "pp-btn--primary", 3, "click"], [1, "pp-pitch__title"], [1, "pp-pitch__lead"], [1, "pp-pitch__list"], ["name", "footprints", 3, "size"], ["name", "award", 3, "size"], ["name", "share", 3, "size"], ["type", "button", 1, "pp-btn", "pp-btn--primary", "pp-btn--wide", 3, "click"], ["routerLink", "/malta/30-places-2026", 1, "pp-link"], ["name", "gift", 3, "size"], [1, "pp-card"], [1, "pp-id"], ["size", "xl", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "pp-id__text"], [1, "pp-id__name"], [1, "pp-id__level"], [3, "name", "size", "stroke"], [1, "pp-id__since"], [1, "pp-stats"], [1, "pp-stat", "pp-stat--big"], [1, "pp-stat"], [1, "pp-progress"], [1, "pp-progress__bar"], [1, "pp-progress__text"], [1, "pp-actions"], [1, "pp-sec"], [1, "pp-sec__title"], [1, "pp-empty"], ["routerLink", "/malta/30-places-2026", 1, "pp-thirty"], [1, "pp-thirty__icon"], [1, "pp-thirty__text"], ["name", "forward", 3, "size"], ["type", "button", 1, "pp-btn", "pp-btn--primary", 3, "click", "disabled"], ["name", "copy", 3, "size"], [1, "pp-hint"], ["routerLink", "/malta", 1, "pp-btn"], ["routerLink", "/malta/passport", 1, "pp-btn"], [1, "pp-stamps"], [1, "pp-note"], [1, "pp-stamp", 3, "routerLink"], [1, "pp-stamp__img"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], ["title", "Verified with a photo", 1, "pp-stamp__mark"], [1, "pp-stamp__name"], [1, "pp-stamp__meta"], ["name", "check", 3, "size", "stroke"], ["routerLink", "/malta/list", 1, "pp-btn", "pp-btn--primary"], [1, "pp-photos"], ["type", "button", 1, "pp-photo"], ["type", "button", 1, "pp-photo", 3, "click"], ["title", "In the place's gallery", 1, "pp-photo__pick"], ["name", "sparkles", 3, "size"], [3, "indexChange", "closed", "liked", "menu", "photos", "index", "placeTitle", "myId"], ["noun", "photo", 3, "deleted", "reported", "closed", "canDelete", "canReport"]], template: function PassportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2);
        \u0275\u0275element(3, "app-icon", 3);
        \u0275\u0275text(4, " Explorers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275element(6, "span");
        \u0275\u0275text(7, " Malta Passport");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, PassportComponent_Case_8_Template, 5, 0, "div", 5)(9, PassportComponent_Case_9_Template, 5, 0, "div", 6)(10, PassportComponent_Case_10_Template, 9, 2, "div", 6)(11, PassportComponent_Case_11_Template, 20, 5, "section", 7)(12, PassportComponent_Case_12_Template, 1, 1)(13, PassportComponent_Conditional_13_Template, 2, 1, "p", 8);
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
    }, dependencies: [DatePipe, DecimalPipe, RouterLink, IconComponent, UserAvatarComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.pp[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 20px 16px calc(96px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.pp-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.pp-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  text-decoration: none;\n}\n.pp-kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n.pp-kicker[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--color-primary);\n}\n.pp-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 22px;\n  background: var(--color-charcoal);\n  color: #fff;\n  box-shadow: 0 10px 30px rgba(21, 23, 28, 0.18);\n}\n.pp-id[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n.pp-id__text[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.pp-id__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: -0.01em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pp-id__level[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary);\n}\n.pp-id__since[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.pp-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr 1fr;\n  gap: 8px;\n}\n.pp-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 10px 8px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.07);\n}\n.pp-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n.pp-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.6;\n}\n.pp-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.68);\n  line-height: 1.25;\n}\n.pp-stat--big[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-stat--big[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.pp-stat--big[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(21, 23, 28, 0.75);\n  font-weight: 600;\n}\n.pp-progress[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.pp-progress__bar[_ngcontent-%COMP%] {\n  height: 8px;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.12);\n  overflow: hidden;\n}\n.pp-progress__bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  min-width: 4px;\n  border-radius: 4px;\n  background: var(--color-primary);\n}\n.pp-progress__text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.72);\n}\n.pp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pp-hint[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: -6px 0 0;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.pp-hint[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.pp-btn[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 46px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: transform var(--transition);\n}\n.pp-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pp-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n.pp-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.pp-card[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%]:not(.pp-btn--primary) {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.pp-sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pp-sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 800;\n  letter-spacing: -0.01em;\n  color: var(--color-text-base);\n}\n.pp-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.pp-stamps[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\n  gap: 14px 10px;\n}\n.pp-stamp[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  text-align: center;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.pp-stamp__img[_ngcontent-%COMP%] {\n  position: relative;\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  padding: 3px;\n  background: var(--color-border);\n}\n.pp-stamp__img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.pp-stamp--gold[_ngcontent-%COMP%]   .pp-stamp__img[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f7c65a,\n      var(--color-primary) 55%,\n      #c98410);\n  box-shadow: 0 3px 10px var(--color-primary-shadow);\n}\n.pp-stamp__mark[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -1px;\n  bottom: 1px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  border: 2px solid var(--color-bg-light);\n}\n.pp-stamp__name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1.2;\n  color: var(--color-text-base);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pp-stamp__meta[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n.pp-stamp--gold[_ngcontent-%COMP%]   .pp-stamp__meta[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.pp-photos[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pp-photo[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1;\n  padding: 0;\n  border: none;\n  border-radius: var(--radius-md);\n  overflow: hidden;\n  background: var(--color-bg-muted);\n  cursor: zoom-in;\n}\n.pp-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.pp-photo__pick[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 6px;\n  top: 6px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.pp-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  margin: 0;\n  padding: 14px 16px;\n  border: 1.5px dashed var(--color-border);\n  border-radius: 16px;\n  font-size: 13.5px;\n  color: var(--color-text-secondary);\n}\n.pp-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.pp-empty[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.pp-thirty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.pp-thirty[_ngcontent-%COMP%]    > app-icon[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n}\n.pp-thirty__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: #fdf3dc;\n  color: var(--color-primary-deep);\n}\n.pp-thirty__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.pp-thirty__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.pp-pitch[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  padding: 26px 20px;\n  text-align: center;\n  border-radius: 22px;\n  background: var(--color-charcoal);\n  color: #fff;\n}\n.pp-pitch__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 800;\n  line-height: 1.15;\n  letter-spacing: -0.02em;\n}\n.pp-pitch__lead[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 420px;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.78);\n}\n.pp-pitch__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 4px 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  align-self: stretch;\n  text-align: left;\n}\n.pp-pitch__list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.07);\n  font-size: 13.5px;\n}\n.pp-pitch__list[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  flex-shrink: 0;\n}\n.pp-link[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n  text-decoration: none;\n}\n.pp-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.pp-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.pp-state[_ngcontent-%COMP%]   .pp-btn[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  margin-top: 6px;\n}\n.pp-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-primary-deep);\n}\n.pp-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.pp-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.pp-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 72px;\n  border-radius: 16px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_ppPulse 1.2s ease-in-out infinite;\n}\n.pp-skel[_ngcontent-%COMP%]   .pp-skel__card[_ngcontent-%COMP%] {\n  height: 300px;\n  border-radius: 22px;\n}\n@keyframes _ngcontent-%COMP%_ppPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.pp-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  max-width: calc(100vw - 32px);\n  text-align: center;\n}\n@media (max-width: 380px) {\n  .pp-stats[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n/*# sourceMappingURL=passport.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PassportComponent, { className: "PassportComponent", filePath: "src/app/map/features/passport/passport.component.ts", lineNumber: 43 });
})();
export {
  PassportComponent
};
//# sourceMappingURL=chunk-DFDVR3IE.js.map
