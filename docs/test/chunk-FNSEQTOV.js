import {
  QuestCardComponent
} from "./chunk-Y5JMSOC5.js";
import {
  StarRatingComponent
} from "./chunk-76AQAC7W.js";
import {
  PhotoViewerComponent
} from "./chunk-W2PXGNEB.js";
import {
  PostAuthorComponent,
  PostMenuComponent
} from "./chunk-CI6VW7OY.js";
import {
  WithLineComponent
} from "./chunk-DASRYWLG.js";
import {
  TabBarComponent
} from "./chunk-2APWR2I6.js";
import {
  LevelsModalService
} from "./chunk-RD4TPNCB.js";
import "./chunk-T22XEAAA.js";
import {
  UserAvatarComponent
} from "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  UserDataService,
  getLevel
} from "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  AuthService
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
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  DecimalPipe,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMapInterpolate1,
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
  ɵɵproperty,
  ɵɵpureFunction0,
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
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/explorers/explorers.component.ts
var _c0 = () => ({ tab: "rankings" });
var _c1 = (a0) => ({ id: a0 });
var _c2 = (a0) => ["/malta/locations", a0];
var _c3 = () => ({ backTo: "explorers" });
var _c4 = (a0) => [a0];
var _forTrack0 = ($index, $item) => $item.type + $item.id;
var _forTrack1 = ($index, $item) => $item.a.id + $item.b.id;
var _forTrack2 = ($index, $item) => $item.userId;
function ExplorersComponent_Conditional_13_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "span")(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function ExplorersComponent_Conditional_13_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "p");
    \u0275\u0275text(2, "Couldn't load the latest posts.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 17);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadFeed());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 18);
    \u0275\u0275element(2, "app-icon", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 19);
    \u0275\u0275text(4, "Nothing from your mates yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Add explorers as Malta Mates from their passport, and their new spots and photos show up here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 20);
    \u0275\u0275text(8, "Find explorers");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(5);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(2, _c0));
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 18);
    \u0275\u0275element(2, "app-icon", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 19);
    \u0275\u0275text(4, "Nothing posted yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Been somewhere on the map? Open the place and share a photo or a few words. You earn XP for it.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 22);
    \u0275\u0275text(8, "Find a place");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-with-line", 30);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("people", item_r5.with);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.caption);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "app-icon", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 37);
    \u0275\u0275element(4, "img", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_6_Conditional_5_Template, 2, 1, "p", 39);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(9, _c1, item_r5.id));
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" New spot \xB7 ", item_r5.title, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("aspect-ratio", item_r5.width && item_r5.height ? item_r5.width + " / " + item_r5.height : null);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(11, _c1, item_r5.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r5.url, \u0275\u0275sanitizeUrl)("alt", item_r5.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.caption ? 5 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.caption);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "app-icon", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 37);
    \u0275\u0275element(4, "img", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_7_Conditional_5_Template, 2, 1, "p", 39);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(9, _c1, item_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Photo of a spot \xB7 ", item_r5.title, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("aspect-ratio", item_r5.width && item_r5.height ? item_r5.width + " / " + item_r5.height : null);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(11, _c1, item_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r5.url, \u0275\u0275sanitizeUrl)("alt", item_r5.caption || "Photo of " + item_r5.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.caption ? 5 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 31);
    \u0275\u0275element(1, "app-icon", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c2, item_r5.slug))("queryParams", \u0275\u0275pureFunction0(6, _c3));
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.placeTitle(item_r5.slug), " ");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.caption);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewer.set(item_r5));
    });
    \u0275\u0275element(1, "img", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_9_Conditional_2_Template, 2, 1, "p", 42);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("aspect-ratio", item_r5.width && item_r5.height ? item_r5.width + " / " + item_r5.height : null);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r5.url, \u0275\u0275sanitizeUrl)("alt", item_r5.caption || "Photo of " + ctx_r1.placeTitle(item_r5.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.caption ? 2 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-star-rating", 43);
    \u0275\u0275elementStart(1, "p", 39);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", item_r5.rating)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.body);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 33);
    \u0275\u0275element(1, "app-icon", 40);
    \u0275\u0275text(2, " See the spot ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(2, _c1, item_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleLike(item_r5, item_r5.type));
    });
    \u0275\u0275element(1, "app-icon", 45);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", item_r5.liked);
    \u0275\u0275attribute("aria-pressed", item_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", item_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", item_r5.liked ? "Recommended" : "Recommend", "", item_r5.likeCount ? " \xB7 " + item_r5.likeCount : "", " ");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275element(1, "app-icon", 45);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Recommended by ", item_r5.likeCount, "");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleLike(item_r5, item_r5.type));
    });
    \u0275\u0275element(1, "app-icon", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", item_r5.liked);
    \u0275\u0275attribute("aria-pressed", item_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", item_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r5.likeCount || "Like", " ");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275element(1, "app-icon", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", item_r5.likeCount, " ", item_r5.likeCount === 1 ? "like" : "likes", "");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 33);
    \u0275\u0275element(1, "app-icon", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(3, _c1, item_r5.id));
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r5.commentCount || "Comment", " ");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 24)(1, "div", 26);
    \u0275\u0275element(2, "app-post-author", 27);
    \u0275\u0275elementStart(3, "button", 28);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Template_button_click_3_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openMenu(item_r5, item_r5.type));
    });
    \u0275\u0275element(4, "app-icon", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_5_Template, 1, 1, "app-with-line", 30)(6, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_6_Template, 6, 13)(7, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_7_Template, 6, 13)(8, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_8_Template, 3, 7, "a", 31)(9, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_9_Template, 3, 5)(10, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_10_Template, 3, 3);
    \u0275\u0275elementStart(11, "div", 32);
    \u0275\u0275template(12, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_12_Template, 3, 4, "a", 33)(13, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_13_Template, 3, 7, "button", 34)(14, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_14_Template, 3, 3, "span", 35)(15, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_15_Template, 3, 6, "button", 34)(16, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_16_Template, 3, 4, "span", 35)(17, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Conditional_17_Template, 3, 5, "a", 33);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", item_r5.author)("at", item_r5.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.type !== "review" && item_r5.with.length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.type === "spot" ? 6 : item_r5.type === "spot_photo" ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r5.type === "photo" ? 9 : item_r5.type === "review" ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r5.type === "spot_photo" ? 12 : item_r5.type === "spot" && item_r5.author.id !== ctx_r1.myId() ? 13 : item_r5.type === "spot" && item_r5.likeCount ? 14 : item_r5.author.id !== ctx_r1.myId() ? 15 : item_r5.likeCount ? 16 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(item_r5.type === "spot" ? 17 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_9_Conditional_2_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.loadMore());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r1.loadingMore());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loadingMore() ? "Loading..." : "Show more", " ");
  }
}
function ExplorersComponent_Conditional_13_Case_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 23);
    \u0275\u0275repeaterCreate(1, ExplorersComponent_Conditional_13_Case_9_Conditional_2_For_2_Template, 18, 8, "li", 24, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ExplorersComponent_Conditional_13_Case_9_Conditional_2_Conditional_3_Template, 2, 2, "button", 25);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.feed());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.feedMore() ? 3 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ExplorersComponent_Conditional_13_Case_9_Conditional_0_Template, 9, 3, "div", 16)(1, ExplorersComponent_Conditional_13_Case_9_Conditional_1_Template, 9, 1, "div", 16)(2, ExplorersComponent_Conditional_13_Case_9_Conditional_2_Template, 4, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.feed().length && ctx_r1.who() === "mates" ? 0 : !ctx_r1.feed().length ? 1 : 2);
  }
}
function ExplorersComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "app-quest-card");
    \u0275\u0275elementStart(1, "div", 12)(2, "button", 13);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setWho("all"));
    });
    \u0275\u0275text(3, "Everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setWho("mates"));
    });
    \u0275\u0275element(5, "app-icon", 14);
    \u0275\u0275text(6, " Your Malta Mates ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, ExplorersComponent_Conditional_13_Case_7_Template, 4, 0, "div", 15)(8, ExplorersComponent_Conditional_13_Case_8_Template, 5, 0, "div", 16)(9, ExplorersComponent_Conditional_13_Case_9_Template, 3, 1);
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r1.who() === "all");
    \u0275\u0275attribute("aria-pressed", ctx_r1.who() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r1.who() === "mates");
    \u0275\u0275attribute("aria-pressed", ctx_r1.who() === "mates");
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.feedState()) === "loading" ? 7 : tmp_6_0 === "error" ? 8 : 9);
  }
}
function ExplorersComponent_Conditional_14_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " You're ");
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", ctx.rank, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.period() === "month" ? "this month" : "of all time", " ");
  }
}
function ExplorersComponent_Conditional_14_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Not in the top 50 yet. Every photo and visit moves you up ");
  }
}
function ExplorersComponent_Conditional_14_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Earn XP to get on the board ");
  }
}
function ExplorersComponent_Conditional_14_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.levelsModal.open());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275template(2, ExplorersComponent_Conditional_14_Conditional_5_Conditional_2_Template, 4, 2)(3, ExplorersComponent_Conditional_14_Conditional_5_Conditional_3_Template, 1, 0)(4, ExplorersComponent_Conditional_14_Conditional_5_Conditional_4_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 54);
    \u0275\u0275text(6, "How to earn XP ");
    \u0275\u0275element(7, "app-icon", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.myRank()) ? 2 : ctx_r1.board().length >= 50 ? 3 : 4, tmp_2_0);
    \u0275\u0275advance(5);
    \u0275\u0275property("size", 13);
  }
}
function ExplorersComponent_Conditional_14_Conditional_6_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 60)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61)(4, "a", 62);
    \u0275\u0275element(5, "app-user-avatar", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 62);
    \u0275\u0275element(7, "app-user-avatar", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 64)(9, "span", 65)(10, "a", 62);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " & ");
    \u0275\u0275elementStart(13, "a", 62);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 66);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    let tmp_24_0;
    const d_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("ex-rank ex-rank--", d_r12.rank <= 3 ? d_r12.rank : "n", "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r12.rank);
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(22, _c1, d_r12.a.id));
    \u0275\u0275attribute("aria-label", d_r12.a.name + "'s Malta Passport");
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_18_0 = d_r12.a.photo) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "")("displayName", d_r12.a.name)("level", d_r12.a.level)("clickable", false);
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(24, _c1, d_r12.b.id));
    \u0275\u0275attribute("aria-label", d_r12.b.name + "'s Malta Passport");
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_24_0 = d_r12.b.photo) !== null && tmp_24_0 !== void 0 ? tmp_24_0 : "")("displayName", d_r12.b.name)("level", d_r12.b.level)("clickable", false);
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(26, _c1, d_r12.a.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.first(d_r12.a.name));
    \u0275\u0275advance(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(28, _c1, d_r12.b.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.first(d_r12.b.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", d_r12.places, " ", d_r12.places === 1 ? "place" : "places", " explored together");
  }
}
function ExplorersComponent_Conditional_14_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 58);
    \u0275\u0275repeaterCreate(1, ExplorersComponent_Conditional_14_Conditional_6_Conditional_4_For_2_Template, 17, 30, "li", 60, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const duos_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(duos_r13);
  }
}
function ExplorersComponent_Conditional_14_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59);
    \u0275\u0275text(1, "No duos yet. Go somewhere with a friend, post your photo and tag them: once they say yes, you two are on this list.");
    \u0275\u0275elementEnd();
  }
}
function ExplorersComponent_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 51)(1, "p", 56);
    \u0275\u0275element(2, "app-icon", 57);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ExplorersComponent_Conditional_14_Conditional_6_Conditional_4_Template, 3, 0, "ol", 58)(5, ExplorersComponent_Conditional_14_Conditional_6_Conditional_5_Template, 2, 0, "p", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Best Malta Mates ", ctx_r1.period() === "month" ? "this month" : "of all time", "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.length ? 4 : 5);
  }
}
function ExplorersComponent_Conditional_14_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275element(1, "span")(2, "span")(3, "span")(4, "span");
    \u0275\u0275elementEnd();
  }
}
function ExplorersComponent_Conditional_14_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "p");
    \u0275\u0275text(2, "Couldn't load the rankings.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 17);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Case_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadBoard());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function ExplorersComponent_Conditional_14_Case_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 18);
    \u0275\u0275element(2, "app-icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 19);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Mark the places you've been, post a photo or a review, and you're on it.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.period() === "month" ? "A new month, an empty board" : "No one ranked yet");
  }
}
function ExplorersComponent_Conditional_14_Case_9_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 68)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-user-avatar", 69);
    \u0275\u0275elementStart(5, "span", 70)(6, "span", 71);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 72);
    \u0275\u0275element(9, "app-icon", 73);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 74)(12, "strong");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " XP");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const e_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("ex-row--me", e_r15.userId === ctx_r1.myId())("ex-row--top", e_r15.rank <= 3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(21, _c1, e_r15.userId));
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("ex-rank ex-rank--", e_r15.rank <= 3 ? e_r15.rank : "n", "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r15.rank);
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_18_0 = e_r15.photoUrl) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "")("displayName", e_r15.displayName)("level", e_r15.level);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", e_r15.displayName, "", e_r15.userId === ctx_r1.myId() ? " (you)" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.levelOf(e_r15.level).icon)("size", 11)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.levelOf(e_r15.level).name, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 19, e_r15.xp));
  }
}
function ExplorersComponent_Conditional_14_Case_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 67);
    \u0275\u0275repeaterCreate(1, ExplorersComponent_Conditional_14_Case_9_Conditional_1_For_2_Template, 16, 23, "li", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.board());
  }
}
function ExplorersComponent_Conditional_14_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ExplorersComponent_Conditional_14_Case_9_Conditional_0_Template, 7, 2, "div", 16)(1, ExplorersComponent_Conditional_14_Case_9_Conditional_1_Template, 3, 0, "ol", 67);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.board().length ? 0 : 1);
  }
}
function ExplorersComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "button", 13);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setPeriod("month"));
    });
    \u0275\u0275text(2, "This month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 13);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setPeriod("all"));
    });
    \u0275\u0275text(4, "All time");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ExplorersComponent_Conditional_14_Conditional_5_Template, 8, 2, "button", 50)(6, ExplorersComponent_Conditional_14_Conditional_6_Template, 6, 4, "section", 51)(7, ExplorersComponent_Conditional_14_Case_7_Template, 5, 0, "div", 52)(8, ExplorersComponent_Conditional_14_Case_8_Template, 5, 0, "div", 16)(9, ExplorersComponent_Conditional_14_Case_9_Template, 2, 1);
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r1.period() === "month");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r1.period() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.auth.isLoggedIn() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.duos()) ? 6 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.boardState()) === "loading" ? 7 : tmp_5_0 === "error" ? 8 : 9);
  }
}
function ExplorersComponent_Conditional_15_Template(rf, ctx) {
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
function ExplorersComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 75);
    \u0275\u0275listener("closed", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set(null));
    })("liked", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLike($event, "photo"));
    })("menu", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openMenu($event, "photo"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r17 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("photos", \u0275\u0275pureFunction1(4, _c4, p_r17))("index", 0)("placeTitle", ctx_r1.placeTitle(p_r17.slug))("myId", ctx_r1.myId());
  }
}
function ExplorersComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 76);
    \u0275\u0275listener("deleted", function ExplorersComponent_Conditional_17_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePost());
    })("reported", function ExplorersComponent_Conditional_17_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportPost($event));
    })("closed", function ExplorersComponent_Conditional_17_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r19 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("noun", m_r19.type)("canDelete", m_r19.own || ctx_r1.userData.isAdmin())("canReport", !m_r19.own);
  }
}
var TITLES = new Map(locations.map((l) => [l.slug, l.title]));
var DUOS = 5;
var ExplorersComponent = class _ExplorersComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.platformId = inject(PLATFORM_ID);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.levelsModal = inject(LevelsModalService);
    this.view = signal("latest");
    this.period = signal("month");
    this.who = signal("all");
    this.feedWho = null;
    this.feed = signal([]);
    this.feedState = signal("loading");
    this.feedMore = signal(true);
    this.loadingMore = signal(false);
    this.board = signal([]);
    this.boardState = signal("loading");
    this.duos = signal(null);
    this.viewer = signal(null);
    this.menu = signal(null);
    this.notice = signal(null);
    this.myId = computed(() => this.auth.user()?.id ?? null);
    this.myRank = computed(() => this.board().find((e) => e.userId === this.myId()) ?? null);
  }
  ngOnInit() {
    this.seo.setPage("explorers");
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      this.view.set(q.get("tab") === "rankings" ? "rankings" : "latest");
      this.period.set(q.get("period") === "all" ? "all" : "month");
      this.who.set(q.get("who") === "mates" ? "mates" : "all");
      if (!isPlatformBrowser(this.platformId))
        return;
      if (this.view() === "rankings")
        void this.loadBoard();
      else if (this.feedWho !== this.who())
        void this.loadFeed();
    });
  }
  setView(view) {
    void this.router.navigate([], { queryParams: { tab: view === "rankings" ? "rankings" : null, period: null }, replaceUrl: true });
  }
  /** The Mates list needs an account (it is your mates); a guest is asked to join instead. */
  setWho(who) {
    if (who === "mates" && !this.auth.isLoggedIn()) {
      this.auth.openLoginModal("Sign in to add explorers as Malta Mates and see what they find");
      return;
    }
    void this.router.navigate([], { queryParams: { who: who === "mates" ? "mates" : null }, queryParamsHandling: "merge", replaceUrl: true });
  }
  setPeriod(period) {
    void this.router.navigate([], { queryParams: { tab: "rankings", period: period === "all" ? "all" : null }, replaceUrl: true });
  }
  loadFeed() {
    return __async(this, null, function* () {
      const who = this.who();
      this.feedWho = who;
      this.feedState.set("loading");
      try {
        const items = yield this.community.feed(void 0, who === "mates");
        if (this.feedWho !== who)
          return;
        this.feed.set(items);
        this.feedMore.set(items.length >= 30);
        this.feedState.set("ready");
      } catch {
        if (this.feedWho === who)
          this.feedState.set("error");
      }
    });
  }
  loadMore() {
    return __async(this, null, function* () {
      const last = this.feed().at(-1);
      if (!last || this.loadingMore())
        return;
      this.loadingMore.set(true);
      try {
        const items = yield this.community.feed(last.createdAt, this.feedWho === "mates");
        this.feed.update((f) => [...f, ...items.filter((i) => !f.some((x) => x.type === i.type && x.id === i.id))]);
        this.feedMore.set(items.length >= 30);
      } catch {
        this.say("Could not load more. Try again.");
      } finally {
        this.loadingMore.set(false);
      }
    });
  }
  loadBoard() {
    return __async(this, null, function* () {
      const period = this.period();
      this.boardState.set("loading");
      this.duos.set(null);
      void this.community.topDuos(period, DUOS).then((d) => {
        if (this.period() === period)
          this.duos.set(d);
      }).catch(() => void 0);
      try {
        this.board.set(yield this.community.leaderboard(period));
        this.boardState.set("ready");
      } catch {
        this.boardState.set("error");
      }
    });
  }
  first(name) {
    return name.split(/\s+/)[0];
  }
  placeTitle(slug) {
    return TITLES.get(slug) ?? slug;
  }
  levelOf(id) {
    return getLevel(id);
  }
  toggleLike(item, type) {
    return __async(this, null, function* () {
      if (!this.auth.isLoggedIn()) {
        this.auth.openLoginModal(type === "spot" ? "Sign in to recommend the spots explorers find" : "Sign in to like posts");
        return;
      }
      if (item.author.id === this.myId()) {
        this.say("That's your own post.");
        return;
      }
      const before = { liked: item.liked, likeCount: item.likeCount };
      this.patch(type, item.id, { liked: !before.liked, likeCount: before.likeCount + (before.liked ? -1 : 1) });
      try {
        this.patch(type, item.id, yield this.community.toggleLike(type, item.id));
      } catch (e) {
        this.patch(type, item.id, before);
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  openMenu(item, type) {
    if (!this.auth.isLoggedIn()) {
      this.auth.openLoginModal("Sign in to report a post");
      return;
    }
    this.menu.set({ type, id: item.id, own: item.author.id === this.myId() });
  }
  deletePost() {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      this.viewer.set(null);
      try {
        yield this.community.deletePost(m.type, m.id);
        this.feed.update((f) => f.filter((i) => !(i.type === m.type && i.id === m.id)));
        this.say(m.type === "review" ? "Review deleted." : m.type === "spot" ? "Spot deleted." : "Photo deleted.");
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  reportPost(reason) {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      try {
        yield this.community.report(m.type, m.id, reason);
        this.say("Thanks, I will take a look.");
      } catch (e) {
        this.say(e instanceof CommunityError ? e.message : "Something went wrong.");
      }
    });
  }
  patch(type, id, change) {
    this.feed.update((f) => f.map((i) => i.type === type && i.id === id ? __spreadValues(__spreadValues({}, i), change) : i));
    const v = this.viewer();
    if (type === "photo" && v?.id === id)
      this.viewer.set(__spreadValues(__spreadValues({}, v), change));
  }
  say(text) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 3500);
  }
  static {
    this.\u0275fac = function ExplorersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExplorersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExplorersComponent, selectors: [["app-explorers"]], decls: 19, vars: 13, consts: [[1, "ex"], [1, "ex-head"], [1, "ex-title"], [1, "ex-sub"], ["role", "tablist", 1, "ex-seg"], ["type", "button", "role", "tab", 3, "click"], ["name", "image", 3, "size"], ["name", "trophy", 3, "size"], ["role", "status", 1, "ex-notice"], [3, "photos", "index", "placeTitle", "myId"], [3, "noun", "canDelete", "canReport"], [3, "fixed"], ["role", "group", "aria-label", "Whose posts", 1, "ex-periods"], ["type", "button", 3, "click"], ["name", "users", 3, "size"], ["aria-hidden", "true", 1, "ex-skel"], [1, "ex-state"], ["type", "button", 1, "ex-btn", 3, "click"], [1, "ex-state__icon"], [1, "ex-state__title"], ["routerLink", "/malta/explorers", 1, "ex-btn", "ex-btn--primary", 3, "queryParams"], ["name", "camera", 3, "size"], ["routerLink", "/malta/list", 1, "ex-btn", "ex-btn--primary"], [1, "ex-feed"], [1, "ex-post"], ["type", "button", 1, "ex-btn", "ex-more", 3, "disabled"], [1, "ex-post__top"], [3, "author", "at"], ["type", "button", "aria-label", "More", 1, "ex-icon", 3, "click"], ["name", "more", 3, "size"], [3, "people"], [1, "ex-post__place", 3, "routerLink", "queryParams"], [1, "ex-post__actions"], ["routerLink", "/malta/spot", 1, "ex-like", 3, "queryParams"], ["type", "button", 1, "ex-like", 3, "on"], [1, "ex-like", "ex-like--own"], ["routerLink", "/malta/spot", 1, "ex-post__place", 3, "queryParams"], ["routerLink", "/malta/spot", 1, "ex-post__photo", 3, "queryParams"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], [1, "ex-post__text", "text-multiline"], ["name", "pin", 3, "size"], ["type", "button", 1, "ex-post__photo", 3, "click"], [1, "ex-post__text"], [3, "value", "size"], ["type", "button", 1, "ex-like", 3, "click"], ["name", "thumbsUp", 3, "size", "filled"], ["name", "heart", 3, "size", "filled"], ["name", "message", 3, "size"], ["type", "button", 1, "ex-btn", "ex-more", 3, "click", "disabled"], [1, "ex-periods"], ["type", "button", 1, "ex-me"], ["aria-label", "Best Malta Mates", 1, "ex-duos"], ["aria-hidden", "true", 1, "ex-skel", "ex-skel--rows"], ["type", "button", 1, "ex-me", 3, "click"], [1, "ex-me__how"], ["name", "forward", 3, "size"], [1, "ex-duos__kicker"], ["name", "users", 3, "size", "stroke"], [1, "ex-duos__list"], [1, "ex-duos__empty"], [1, "ex-duo"], [1, "ex-duo__faces"], ["routerLink", "/malta/passport", 3, "queryParams"], ["size", "md", 3, "photoURL", "displayName", "level", "clickable"], [1, "ex-duo__info"], [1, "ex-duo__names"], [1, "ex-duo__count"], [1, "ex-board"], ["routerLink", "/malta/passport", 1, "ex-row", 3, "queryParams"], ["size", "md", 3, "photoURL", "displayName", "level"], [1, "ex-row__info"], [1, "ex-row__name"], [1, "ex-row__level"], [3, "name", "size", "stroke"], [1, "ex-row__xp"], [3, "closed", "liked", "menu", "photos", "index", "placeTitle", "myId"], [3, "deleted", "reported", "closed", "noun", "canDelete", "canReport"]], template: function ExplorersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Malta Explorers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Photos and reviews from people who went there, and who's exploring most.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
        \u0275\u0275listener("click", function ExplorersComponent_Template_button_click_7_listener() {
          return ctx.setView("latest");
        });
        \u0275\u0275element(8, "app-icon", 6);
        \u0275\u0275text(9, " Latest ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "button", 5);
        \u0275\u0275listener("click", function ExplorersComponent_Template_button_click_10_listener() {
          return ctx.setView("rankings");
        });
        \u0275\u0275element(11, "app-icon", 7);
        \u0275\u0275text(12, " Rankings ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(13, ExplorersComponent_Conditional_13_Template, 10, 8)(14, ExplorersComponent_Conditional_14_Template, 10, 7)(15, ExplorersComponent_Conditional_15_Template, 2, 1, "p", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, ExplorersComponent_Conditional_16_Template, 1, 6, "app-photo-viewer", 9)(17, ExplorersComponent_Conditional_17_Template, 1, 3, "app-post-menu", 10);
        \u0275\u0275element(18, "app-tab-bar", 11);
      }
      if (rf & 2) {
        let tmp_8_0;
        let tmp_9_0;
        \u0275\u0275advance(7);
        \u0275\u0275classProp("on", ctx.view() === "latest");
        \u0275\u0275attribute("aria-selected", ctx.view() === "latest");
        \u0275\u0275advance();
        \u0275\u0275property("size", 15);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("on", ctx.view() === "rankings");
        \u0275\u0275attribute("aria-selected", ctx.view() === "rankings");
        \u0275\u0275advance();
        \u0275\u0275property("size", 15);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.view() === "latest" ? 13 : 14);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.notice() ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_8_0 = ctx.viewer()) ? 16 : -1, tmp_8_0);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_9_0 = ctx.menu()) ? 17 : -1, tmp_9_0);
        \u0275\u0275advance();
        \u0275\u0275property("fixed", true);
      }
    }, dependencies: [DecimalPipe, RouterLink, IconComponent, StarRatingComponent, UserAvatarComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent, QuestCardComponent, WithLineComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.ex[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 24px 16px calc(96px + env(safe-area-inset-bottom));\n}\napp-quest-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.ex-head[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.ex-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: var(--color-text-base);\n}\n.ex-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 16px;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.ex-seg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  padding: 4px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n}\n.ex-seg[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 40px;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n  transition: background var(--transition), color var(--transition);\n}\n.ex-seg[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.ex-feed[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ex-post[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 14px;\n  border-radius: 18px;\n  background: var(--color-bg);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.ex-post__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ex-post__place[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  align-self: flex-start;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.ex-post__place[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.ex-post__photo[_ngcontent-%COMP%] {\n  display: block;\n  width: calc(100% + 28px);\n  margin: 2px -14px;\n  padding: 0;\n  border: none;\n  cursor: zoom-in;\n  max-height: 620px;\n  overflow: hidden;\n  background: var(--color-bg-muted);\n}\n.ex-post__photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.ex-post__text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.ex-post__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\na.ex-post__photo[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.ex-like[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 999px;\n  cursor: pointer;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n}\n.ex-like.on[_ngcontent-%COMP%] {\n  background: #fdeef3;\n  color: #d6336c;\n}\n.ex-like--own[_ngcontent-%COMP%] {\n  cursor: default;\n  background: #fdeef3;\n  color: #d6336c;\n}\n.ex-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border: none;\n  border-radius: 50%;\n  background: none;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n.ex-icon[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.ex-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 42px;\n  padding: 0 20px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n}\n.ex-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.ex-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.ex-more[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 16px auto 0;\n}\n.ex-periods[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.ex-periods[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 34px;\n  padding: 0 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n}\n.ex-periods[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  border-color: var(--color-charcoal);\n  color: #fff;\n}\n.ex-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  margin-bottom: 12px;\n  padding: 12px 14px;\n  border: none;\n  border-radius: 14px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font: inherit;\n  font-size: 14px;\n  text-align: left;\n  cursor: pointer;\n}\n.ex-me[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.ex-me__how[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n  white-space: nowrap;\n}\n.ex-duos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 14px;\n  padding: 14px;\n  border-radius: 18px;\n  background: var(--color-bg);\n  border: 1px solid var(--color-cream-line);\n}\n.ex-duos__kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n.ex-duos__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.ex-duo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 0;\n}\n.ex-duo[_ngcontent-%COMP%]    + .ex-duo[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--color-border);\n}\n.ex-duo__faces[_ngcontent-%COMP%] {\n  display: flex;\n  flex-shrink: 0;\n}\n.ex-duo__faces[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 50%;\n}\n.ex-duo__faces[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]    + a[_ngcontent-%COMP%] {\n  margin-left: -10px;\n}\n.ex-duo__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ex-duo__names[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ex-duo__names[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n  text-decoration: none;\n}\n.ex-duo__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.ex-duos__empty[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n}\n.ex-board[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ex-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px 10px 10px;\n  border-radius: 14px;\n  background: var(--color-bg);\n  border: 1px solid transparent;\n  color: inherit;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n@media (hover: hover) {\n  .ex-row[_ngcontent-%COMP%]:hover {\n    border-color: var(--color-border);\n  }\n}\n.ex-row--me[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.ex-rank[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--color-text-muted);\n  font-variant-numeric: tabular-nums;\n}\n.ex-rank--1[_ngcontent-%COMP%] {\n  background: #f4c542;\n  color: #5c4400;\n}\n.ex-rank--2[_ngcontent-%COMP%] {\n  background: #d5d9de;\n  color: #3d434a;\n}\n.ex-rank--3[_ngcontent-%COMP%] {\n  background: #e2a878;\n  color: #5a2f0e;\n}\n.ex-row__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ex-row__name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ex-row__level[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.ex-row__xp[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n  white-space: nowrap;\n}\n.ex-row__xp[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--color-text-base);\n}\n.ex-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.ex-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.ex-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-primary-deep);\n}\n.ex-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.ex-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ex-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 260px;\n  border-radius: 18px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_exPulse 1.2s ease-in-out infinite;\n}\n.ex-skel--rows[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 58px;\n  border-radius: 14px;\n}\n@keyframes _ngcontent-%COMP%_exPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.ex-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  white-space: nowrap;\n}\n/*# sourceMappingURL=explorers.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExplorersComponent, { className: "ExplorersComponent", filePath: "src/app/map/features/explorers/explorers.component.ts", lineNumber: 53 });
})();
export {
  ExplorersComponent
};
//# sourceMappingURL=chunk-FNSEQTOV.js.map
