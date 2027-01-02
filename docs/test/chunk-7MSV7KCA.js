import {
  WithLineComponent
} from "./chunk-DASRYWLG.js";
import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  shareLink
} from "./chunk-ZKEIOEUI.js";
import {
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  togetherLink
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
import "./chunk-7GAP36IM.js";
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
  ActivatedRoute,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/together/together.component.ts
var _c0 = (a0) => ({ id: a0 });
function TogetherComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275element(1, "app-icon", 11);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Done: no more emails when a mate tags you. Your tags still wait on ");
    \u0275\u0275elementStart(4, "a", 12);
    \u0275\u0275text(5, "Me");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ", where you can turn emails back on.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("stroke", 2.6);
  }
}
function TogetherComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6)(1, "span");
    \u0275\u0275text(2, "That didn't work. You can turn tag emails off on ");
    \u0275\u0275elementStart(3, "a", 12);
    \u0275\u0275text(4, "Me");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ".");
    \u0275\u0275elementEnd()();
  }
}
function TogetherComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "span", 13)(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function TogetherComponent_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "p");
    \u0275\u0275text(2, "This couldn't load.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 14);
    \u0275\u0275listener("click", function TogetherComponent_Case_11_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function TogetherComponent_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "span", 15);
    \u0275\u0275element(2, "app-icon", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 17);
    \u0275\u0275text(4, "This link doesn't open anything");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "The photo may have been taken down, or the link was cut short. Ask for it again.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 18);
    \u0275\u0275text(8, "Open the Malta Map");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275element(1, "app-icon", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pic_r3 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", pic_r3.own ? "Waiting for approval: only you see it for now" : ctx_r1.taggerFirst() + "'s photo shows here once approved", "");
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "img", 45);
    \u0275\u0275template(2, TogetherComponent_Case_13_Conditional_0_Conditional_1_Conditional_2_Template, 3, 2, "span", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pic_r3 = ctx;
    const t_r4 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("aspect-ratio", pic_r3.ratio);
    \u0275\u0275advance();
    \u0275\u0275property("src", pic_r3.src, \u0275\u0275sanitizeUrl)("alt", "Photo of " + t_r4.title + " by " + t_r4.tagger.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(!t_r4.approved ? 2 : -1);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 23);
    \u0275\u0275element(1, "app-user-avatar", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const m_r5 = ctx;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(7, _c0, m_r5.id));
    \u0275\u0275attribute("aria-label", m_r5.name + "'s Malta Passport");
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_7_0 = m_r5.photo) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : "")("displayName", m_r5.name)("level", m_r5.level)("isAdmin", m_r5.admin)("clickable", false);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275element(1, "app-icon", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275element(1, "app-icon", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r6 = ctx;
    const t_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", w_r6.link)("queryParams", w_r6.query);
    \u0275\u0275advance();
    \u0275\u0275property("name", t_r4.kind === "place" ? "pin" : "camera")("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4.title, " ");
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275element(1, "app-icon", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" You and ", ctx_r1.taggerFirst(), " are Malta Mates now.");
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-with-line", 32);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("people", t_r4.with);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 51);
    \u0275\u0275listener("click", function TogetherComponent_Case_13_Conditional_0_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.answer(true));
    });
    \u0275\u0275element(1, "app-icon", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() ? "Saying yes..." : ctx_r1.yesLabel(), " ");
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function TogetherComponent_Case_13_Conditional_0_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.answer(false));
    });
    \u0275\u0275text(1, "Not me");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function TogetherComponent_Case_13_Conditional_0_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resend());
    });
    \u0275\u0275element(1, "app-icon", 54);
    \u0275\u0275text(2, " Send the link again ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275element(1, "app-icon", 43);
    \u0275\u0275text(2, " See my Malta Passport");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function TogetherComponent_Case_13_Conditional_0_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startOwn());
    });
    \u0275\u0275text(1, "Start my Malta Passport");
    \u0275\u0275elementEnd();
  }
}
function TogetherComponent_Case_13_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function TogetherComponent_Case_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 19);
    \u0275\u0275template(1, TogetherComponent_Case_13_Conditional_0_Conditional_1_Template, 3, 5, "div", 20);
    \u0275\u0275elementStart(2, "div", 21)(3, "div", 22)(4, "a", 23);
    \u0275\u0275element(5, "app-user-avatar", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 25);
    \u0275\u0275element(7, "app-icon", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, TogetherComponent_Case_13_Conditional_0_Conditional_8_Template, 2, 9, "a", 23)(9, TogetherComponent_Case_13_Conditional_0_Conditional_9_Template, 2, 1, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, TogetherComponent_Case_13_Conditional_0_Conditional_10_Template, 3, 5, "a", 28);
    \u0275\u0275elementStart(11, "h1", 29);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 30);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, TogetherComponent_Case_13_Conditional_0_Conditional_15_Template, 3, 2, "p", 31)(16, TogetherComponent_Case_13_Conditional_0_Conditional_16_Template, 1, 1, "app-with-line", 32);
    \u0275\u0275elementStart(17, "div", 33);
    \u0275\u0275template(18, TogetherComponent_Case_13_Conditional_0_Conditional_18_Template, 3, 4, "button", 34)(19, TogetherComponent_Case_13_Conditional_0_Conditional_19_Template, 2, 1, "button", 35)(20, TogetherComponent_Case_13_Conditional_0_Conditional_20_Template, 3, 1, "button", 36)(21, TogetherComponent_Case_13_Conditional_0_Conditional_21_Template, 3, 1, "a", 37)(22, TogetherComponent_Case_13_Conditional_0_Conditional_22_Template, 2, 0, "button", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, TogetherComponent_Case_13_Conditional_0_Conditional_23_Template, 2, 1, "p", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "section", 39)(25, "p", 40);
    \u0275\u0275text(26, "Explore Malta together");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "ul")(28, "li");
    \u0275\u0275element(29, "app-icon", 41);
    \u0275\u0275text(30, " Post a photo of a place and tag who you were with");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "li");
    \u0275\u0275element(32, "app-icon", 42);
    \u0275\u0275text(33, " They say yes, and you both get XP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "li");
    \u0275\u0275element(35, "app-icon", 43);
    \u0275\u0275text(36, " The place goes in their Malta Passport too");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_7_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_18_0;
    let tmp_25_0;
    const t_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.picture()) ? 1 : -1, tmp_3_0);
    \u0275\u0275advance();
    \u0275\u0275classProp("tg-body--bare", !ctx_r1.picture());
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(27, _c0, t_r4.tagger.id));
    \u0275\u0275attribute("aria-label", t_r4.tagger.name + "'s Malta Passport");
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_7_0 = t_r4.tagger.photo) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : "")("displayName", t_r4.tagger.name)("level", t_r4.tagger.level)("isAdmin", t_r4.tagger.admin)("clickable", false);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = t_r4.tagged) ? 8 : 9, tmp_14_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.where()) ? 10 : -1, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copy().heading);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copy().lead);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_18_0 = ctx_r1.answered()) == null ? null : tmp_18_0.newMate) ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r4.with.length && ctx_r1.role() === "view" ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.actions().yes ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.actions().no ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.actions().resend ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.actions().passport ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.actions().start ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_25_0 = ctx_r1.copy().fine) ? 23 : -1, tmp_25_0);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
  }
}
function TogetherComponent_Case_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TogetherComponent_Case_13_Conditional_0_Template, 37, 29);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.tag()) ? 0 : -1, tmp_1_0);
  }
}
function TogetherComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
var BY_SLUG = new Map(locations.map((l) => [l.slug, l]));
var PENDING_KEY = "vm_together_yes";
var PENDING_MS = 60 * 60 * 1e3;
var TogetherComponent = class _TogetherComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.route = inject(ActivatedRoute);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.auth = inject(AuthService);
    this.token = signal(null);
    this.paramsRead = signal(false);
    this.tag = signal(null);
    this.state = signal("loading");
    this.busy = signal(false);
    this.notice = signal(null);
    this.answered = signal(null);
    this.emailsOff = signal("idle");
    this.stopFor = null;
    this.role = computed(() => {
      const t = this.tag();
      if (!t)
        return "view";
      if (t.own)
        return "own";
      if (t.mine)
        return "answer";
      const signedIn = this.auth.isLoggedIn();
      if (t.state === "open" && !t.expired)
        return signedIn ? "claim" : "join";
      if (t.state === "asked" && !signedIn)
        return "join";
      return "view";
    });
    this.taggerFirst = computed(() => this.first(this.tag()?.tagger.name ?? "An explorer"));
    this.taggedFirst = computed(() => this.first(this.tag()?.tagged?.name ?? "your friend"));
    this.picture = computed(() => {
      const t = this.tag();
      if (!t)
        return null;
      if (t.url)
        return { src: t.url, ratio: t.width && t.height ? `${t.width} / ${t.height}` : "4 / 5", own: true };
      const loc = t.slug ? BY_SLUG.get(t.slug) : void 0;
      const src = loc?.card ?? loc?.img;
      return src ? { src, ratio: "4 / 5", own: false } : null;
    });
    this.copy = computed(() => {
      const t = this.tag();
      if (!t)
        return { heading: "", lead: "" };
      const by = this.taggerFirst(), them = this.taggedFirst(), xp = t.xp ? `+${t.xp} XP` : "XP";
      const stamp = t.kind === "place" ? `, and ${t.title} goes in your Malta Passport` : "";
      const waits = t.approved ? void 0 : `It counts once ${t.own ? "your" : by + "'s"} photo is approved.`;
      const pitch = "Going with friends? Tag each other in your photos and you both earn XP.";
      switch (this.role()) {
        case "answer":
          if (t.state === "settled")
            return { heading: `You explored ${t.title} together`, lead: `${xp} each${t.kind === "place" ? ", and the stamp is in your Malta Passport" : ""}.` };
          if (t.state === "confirmed")
            return { heading: "You said yes", lead: `It counts once ${by}'s photo is approved: ${xp} for you both${stamp}.` };
          if (t.state === "declined")
            return { heading: `${by}'s photo of ${t.title}`, lead: "You said it was not you. If it was, say yes now." };
          return { heading: `Were you at ${t.title} with ${by}?`, lead: `${by} tagged you in their photo. Say yes and you both get ${xp}${stamp}.`, fine: waits };
        case "claim":
          return { heading: `${by} tagged you at ${t.title}`, lead: `Were you there together? Say yes and you both get ${xp}${stamp}. You become Malta Mates too.`, fine: "Not you? Then this link is for someone else." };
        case "join":
          return t.state === "open" ? { heading: `${by} tagged you at ${t.title}`, lead: `Join the Malta Map to claim it: you both get ${xp}${stamp}, and you become Malta Mates.`, fine: "Free, and it takes ten seconds." } : { heading: `${by} tagged ${them} at ${t.title}`, lead: `Is this you, ${them}? Sign in and say yes: you both get ${xp}.` };
        case "own":
          if (t.state === "settled")
            return { heading: `You explored ${t.title} with ${them}`, lead: `${xp} each.` };
          if (t.state === "confirmed")
            return { heading: `${them} said yes`, lead: `It counts once your photo is approved: ${xp} each.` };
          if (t.state === "declined")
            return { heading: `${them} said it was not them`, lead: "No XP for this one. Tag the right mate on your next photo." };
          if (t.state === "open" && t.expired)
            return { heading: "This invite has run out", lead: "Invites last 30 days. Tag your friend again on your next photo." };
          if (t.state === "open")
            return { heading: "Waiting for your friend", lead: `Send them this link: they join the Malta Map, say yes and you both get ${xp}.`, fine: waits };
          return { heading: `Waiting for ${them}`, lead: `${them} has a note on the map. Send the link too, so they see it now.`, fine: waits };
        default:
          if (t.state === "open" && t.expired)
            return { heading: "This invite has run out", lead: `Ask ${by} to tag you again on their next photo.` };
          if (t.state === "asked")
            return { heading: `This tag is for ${them}`, lead: `${by} tagged ${them} at ${t.title}. ${pitch}` };
          if (t.tagged && t.state !== "declined")
            return { heading: `${by} and ${them} explored ${t.title} together`, lead: pitch };
          return { heading: `${by}'s photo of ${t.title}`, lead: pitch };
      }
    });
    this.actions = computed(() => {
      const t = this.tag(), role = this.role();
      if (!t)
        return {};
      const open = t.state === "asked" || t.state === "declined";
      return {
        yes: role === "answer" && open || role === "claim" || role === "join",
        no: role === "answer" && t.state === "asked",
        resend: role === "own" && (t.state === "asked" || t.state === "open" && !t.expired),
        passport: (role === "answer" || role === "own") && t.state === "settled",
        start: role === "view" && !this.auth.isLoggedIn()
      };
    });
    this.yesLabel = computed(() => {
      const t = this.tag(), role = this.role();
      const reward = t?.reward ? ` \xB7 +${t.reward} XP` : "";
      if (role === "join")
        return t?.state === "open" ? `Join and claim it${reward}` : "It's me: sign in";
      return `Yes, I was there${reward}`;
    });
    this.where = computed(() => {
      const t = this.tag();
      if (!t)
        return null;
      return t.kind === "place" && t.slug ? { link: ["/malta/locations", t.slug], query: {} } : { link: ["/malta/spot"], query: { id: t.spotId } };
    });
    effect(() => {
      const token = this.token();
      this.auth.userId();
      if (!this.paramsRead())
        return;
      untracked(() => void this.load(token));
    });
  }
  ngOnInit() {
    this.seo.setPage("together");
    if (!this.isBrowser)
      return;
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      this.token.set(q.get("t")?.trim() || null);
      this.paramsRead.set(true);
      const token = this.token();
      if (token && q.get("emails") === "off" && this.stopFor !== token) {
        this.stopFor = token;
        void this.stopEmails(token);
      }
    });
  }
  load(token) {
    return __async(this, null, function* () {
      if (!token) {
        this.state.set("missing");
        return;
      }
      if (!this.tag())
        this.state.set("loading");
      try {
        const t = yield this.community.togetherTag(token);
        this.tag.set(t);
        this.state.set(t ? "ready" : "missing");
        if (!t)
          return;
        if (t.state === "open" && !t.expired && t.code && !this.auth.isLoggedIn())
          rememberReferral(t.code);
        if (this.auth.isLoggedIn() && this.takePending(token)) {
          const r = this.role();
          if (r === "claim" || r === "answer" && t.state !== "settled" && t.state !== "confirmed")
            void this.answer(true);
        }
      } catch {
        this.state.set("error");
      }
    });
  }
  retry() {
    void this.load(this.token());
  }
  /** Yes or Not me. A guest signs in first; their yes is kept and given when they are back. */
  answer(yes) {
    return __async(this, null, function* () {
      const t = this.tag(), token = this.token();
      if (!t || !token || this.busy())
        return;
      if (!this.auth.isLoggedIn()) {
        if (yes)
          this.keepPending(token);
        this.auth.openLoginModal(t.state === "open" ? `Join the Malta Map to claim your photo with ${this.taggerFirst()}` : `Sign in to say yes to ${this.taggerFirst()}`);
        return;
      }
      this.busy.set(true);
      try {
        const r = yield this.community.answerTag(token, yes);
        this.answered.set({ yes, newMate: r.newMate });
        yield this.load(token);
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong. Try again.");
        yield this.load(token);
      } finally {
        this.busy.set(false);
      }
    });
  }
  /** The author sends the link again (the friend lost it, or never opened it). */
  resend() {
    return __async(this, null, function* () {
      const t = this.tag(), token = this.token();
      if (!t || !token)
        return;
      const text = t.tagged ? `I tagged you in my photo of ${t.title} on the Malta Map. Say yes and we both get XP:` : `I tagged you in my photo of ${t.title} on the Malta Map. Join and claim it, we both get XP:`;
      const r = yield shareLink({ title: "Malta Map", text, url: togetherLink(token) });
      if (r === "copied")
        this.say("Link copied. Paste it in a chat.");
    });
  }
  stopEmails(token) {
    return __async(this, null, function* () {
      try {
        yield this.community.stopTagEmails(token);
        this.emailsOff.set("done");
      } catch {
        this.emailsOff.set("failed");
      }
    });
  }
  startOwn() {
    this.auth.openLoginModal("Start your Malta Passport");
  }
  first(name) {
    return name.split(/\s+/)[0];
  }
  say(text) {
    this.notice.set(text);
    setTimeout(() => this.notice() === text && this.notice.set(null), 4e3);
  }
  keepPending(token) {
    try {
      localStorage.setItem(PENDING_KEY, JSON.stringify({ token, at: Date.now() }));
    } catch {
    }
  }
  /** True when a yes for this link is waiting (and drops it, so it is given once). */
  takePending(token) {
    try {
      const raw = localStorage.getItem(PENDING_KEY);
      if (!raw)
        return false;
      const p = JSON.parse(raw);
      if (p.token !== token)
        return false;
      localStorage.removeItem(PENDING_KEY);
      return Date.now() - (p.at ?? 0) < PENDING_MS;
    } catch {
      return false;
    }
  }
  static {
    this.\u0275fac = function TogetherComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TogetherComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TogetherComponent, selectors: [["app-together"]], decls: 16, vars: 5, consts: [[1, "tg"], [1, "tg-head"], ["routerLink", "/malta", 1, "tg-back"], ["name", "back", 3, "size"], [1, "tg-kicker"], ["role", "status", 1, "tg-emails"], ["role", "status", 1, "tg-emails", "tg-emails--failed"], ["aria-hidden", "true", 1, "tg-skel"], [1, "tg-state"], ["role", "status", 1, "tg-notice"], [3, "fixed"], ["name", "check", 3, "size", "stroke"], ["routerLink", "/malta/me"], [1, "tg-skel__photo"], ["type", "button", 1, "tg-btn", 3, "click"], [1, "tg-state__icon"], ["name", "compass", 3, "size"], [1, "tg-state__title"], ["routerLink", "/malta", 1, "tg-btn", "tg-btn--primary"], [1, "tg-card"], [1, "tg-photo", 3, "aspect-ratio"], [1, "tg-body"], [1, "tg-faces"], ["routerLink", "/malta/passport", 3, "queryParams"], ["size", "lg", 3, "photoURL", "displayName", "level", "isAdmin", "clickable"], [1, "tg-faces__and"], ["name", "plus", 3, "size", "stroke"], [1, "tg-faces__you"], [1, "tg-place", 3, "routerLink", "queryParams"], [1, "tg-title"], [1, "tg-lead"], [1, "tg-mates"], [3, "people"], [1, "tg-actions"], ["type", "button", 1, "tg-btn", "tg-btn--primary", "tg-btn--wide", 3, "disabled"], ["type", "button", 1, "tg-btn", "tg-btn--wide", 3, "disabled"], ["type", "button", 1, "tg-btn", "tg-btn--primary", "tg-btn--wide"], ["routerLink", "/malta/passport", 1, "tg-btn", "tg-btn--primary", "tg-btn--wide"], [1, "tg-fine"], ["aria-label", "How exploring together works", 1, "tg-how"], [1, "tg-how__title"], ["name", "camera", 3, "size"], ["name", "check", 3, "size"], ["name", "award", 3, "size"], [1, "tg-photo"], ["decoding", "async", 3, "src", "alt"], [1, "tg-photo__wait"], ["name", "clock", 3, "size"], ["name", "userPlus", 3, "size"], [3, "name", "size"], ["name", "userCheck", 3, "size"], ["type", "button", 1, "tg-btn", "tg-btn--primary", "tg-btn--wide", 3, "click", "disabled"], ["type", "button", 1, "tg-btn", "tg-btn--wide", 3, "click", "disabled"], ["type", "button", 1, "tg-btn", "tg-btn--primary", "tg-btn--wide", 3, "click"], ["name", "share", 3, "size"]], template: function TogetherComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2);
        \u0275\u0275element(3, "app-icon", 3);
        \u0275\u0275text(4, " Map");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275element(6, "span");
        \u0275\u0275text(7, " Explored together");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, TogetherComponent_Conditional_8_Template, 7, 2, "p", 5)(9, TogetherComponent_Conditional_9_Template, 6, 0, "p", 6)(10, TogetherComponent_Case_10_Template, 4, 0, "div", 7)(11, TogetherComponent_Case_11_Template, 5, 0, "div", 8)(12, TogetherComponent_Case_12_Template, 9, 1, "div", 8)(13, TogetherComponent_Case_13_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, TogetherComponent_Conditional_14_Template, 2, 1, "p", 9);
        \u0275\u0275element(15, "app-tab-bar", 10);
      }
      if (rf & 2) {
        let tmp_2_0;
        let tmp_3_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("size", 15);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.emailsOff() === "done" ? 8 : ctx.emailsOff() === "failed" ? 9 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_2_0 = ctx.state()) === "loading" ? 10 : tmp_2_0 === "error" ? 11 : tmp_2_0 === "missing" ? 12 : tmp_2_0 === "ready" ? 13 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional((tmp_3_0 = ctx.notice()) ? 14 : -1, tmp_3_0);
        \u0275\u0275advance();
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [RouterLink, IconComponent, UserAvatarComponent, WithLineComponent, TabBarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.tg[_ngcontent-%COMP%] {\n  max-width: 520px;\n  margin: 0 auto;\n  padding: 20px 16px calc(96px + env(safe-area-inset-bottom));\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.tg-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.tg-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  text-decoration: none;\n}\n.tg-kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n.tg-kicker[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--color-primary);\n}\n.tg-emails[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: #eef6ee;\n  color: #2f6b3a;\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1.45;\n}\n.tg-emails[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  flex: none;\n  margin-top: 2px;\n}\n.tg-emails[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n}\n.tg-emails--failed[_ngcontent-%COMP%] {\n  background: #fdf2f2;\n  color: #9b2c2c;\n}\n.tg-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 22px;\n  background: var(--color-bg);\n  box-shadow: 0 10px 30px rgba(21, 23, 28, 0.12);\n}\n.tg-photo[_ngcontent-%COMP%] {\n  position: relative;\n  max-height: 62vh;\n  background: var(--color-bg-muted);\n}\n.tg-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.tg-photo__wait[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 12px;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 999px;\n  background: rgba(21, 23, 28, 0.78);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 600;\n}\n.tg-body[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 0 18px 20px;\n  text-align: center;\n}\n.tg-faces[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: -30px;\n}\n.tg-faces[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 50%;\n  box-shadow: 0 0 0 3px var(--color-bg);\n}\n.tg-body--bare[_ngcontent-%COMP%] {\n  padding-top: 22px;\n}\n.tg-body--bare[_ngcontent-%COMP%]   .tg-faces[_ngcontent-%COMP%] {\n  margin-top: 0;\n}\n.tg-faces__and[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  margin-top: 26px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  box-shadow: 0 0 0 3px var(--color-bg);\n}\n.tg-faces__you[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  border: 2px dashed var(--color-primary);\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n  box-shadow: 0 0 0 3px var(--color-bg);\n}\n.tg-place[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-top: 4px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.tg-place[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.tg-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.015em;\n  color: var(--color-text-base);\n}\n.tg-lead[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 380px;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n}\n.tg-mates[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 2px 0 0;\n  padding: 6px 12px;\n  border-radius: 999px;\n  background: #eef6ee;\n  color: #2f6b3a;\n  font-size: 13px;\n  font-weight: 600;\n}\n.tg-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: 100%;\n  margin-top: 8px;\n}\n.tg-fine[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.tg-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 48px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: transform var(--transition);\n}\n.tg-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.tg-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n.tg-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.tg-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.tg-how[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n}\n.tg-how[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 8px 0 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.tg-how[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13.5px;\n  color: var(--color-text-secondary);\n}\n.tg-how[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.tg-how__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--color-text-base);\n}\n.tg-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.tg-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.tg-state[_ngcontent-%COMP%]   .tg-btn[_ngcontent-%COMP%] {\n  margin-top: 6px;\n}\n.tg-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-primary-deep);\n}\n.tg-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.tg-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tg-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 64px;\n  border-radius: 16px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_tgPulse 1.2s ease-in-out infinite;\n}\n.tg-skel[_ngcontent-%COMP%]   .tg-skel__photo[_ngcontent-%COMP%] {\n  height: 380px;\n  border-radius: 22px;\n}\n@keyframes _ngcontent-%COMP%_tgPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.tg-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  max-width: calc(100vw - 32px);\n  text-align: center;\n}\n/*# sourceMappingURL=together.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TogetherComponent, { className: "TogetherComponent", filePath: "src/app/map/features/together/together.component.ts", lineNumber: 52 });
})();
export {
  TogetherComponent
};
//# sourceMappingURL=chunk-7MSV7KCA.js.map
