import {
  QuestCardComponent
} from "./chunk-CYODGKXC.js";
import {
  StarRatingComponent
} from "./chunk-OEXZMSDU.js";
import {
  PhotoViewerComponent,
  PostAuthorComponent,
  PostMenuComponent
} from "./chunk-A5CLQZEH.js";
import {
  TabBarComponent
} from "./chunk-VA6GZAPY.js";
import {
  SeoService
} from "./chunk-5NSIMZAN.js";
import {
  LevelsModalService
} from "./chunk-7SJD5GML.js";
import {
  UserAvatarComponent
} from "./chunk-ZYMUR7WZ.js";
import {
  CommunityService
} from "./chunk-W2GOSPPY.js";
import {
  UserDataService,
  getLevel
} from "./chunk-PVCYQZ5X.js";
import {
  CommunityError
} from "./chunk-QIRWT66Y.js";
import "./chunk-XHS5AMKG.js";
import {
  IconComponent
} from "./chunk-RZKKEL7X.js";
import {
  AuthService
} from "./chunk-KTIVIXCK.js";
import {
  locations
} from "./chunk-U2MBTQKN.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-IDTAEG77.js";
import "./chunk-YJWDBXXE.js";
import {
  takeUntilDestroyed
} from "./chunk-RGFBAFU4.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import "./chunk-7RV5UTLD.js";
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
} from "./chunk-DSIKVVGE.js";
import {
  __async,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/features/explorers/explorers.component.ts
var _c0 = (a0) => ["/malta/locations", a0];
var _c1 = () => ({ backTo: "explorers" });
var _c2 = (a0) => ({ id: a0 });
var _c3 = (a0) => [a0];
var _forTrack0 = ($index, $item) => $item.type + $item.id;
var _forTrack1 = ($index, $item) => $item.userId;
function ExplorersComponent_Conditional_13_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "span")(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function ExplorersComponent_Conditional_13_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "p");
    \u0275\u0275text(2, "Couldn't load the latest posts.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 14);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadFeed());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 15);
    \u0275\u0275element(2, "app-icon", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 17);
    \u0275\u0275text(4, "Nothing posted yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Been somewhere on the map? Open the place and share a photo or a few words. You earn XP for it.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 18);
    \u0275\u0275text(8, "Find a place");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r4.caption);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.viewer.set(item_r4));
    });
    \u0275\u0275element(1, "img", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_8_Conditional_2_Template, 2, 1, "p", 32);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("aspect-ratio", item_r4.width && item_r4.height ? item_r4.width + " / " + item_r4.height : null);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r4.url, \u0275\u0275sanitizeUrl)("alt", item_r4.caption || "Photo of " + ctx_r1.placeTitle(item_r4.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.caption ? 2 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-star-rating", 33);
    \u0275\u0275elementStart(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", item_r4.rating)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.body);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleLike(item_r4, item_r4.type));
    });
    \u0275\u0275element(1, "app-icon", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", item_r4.liked);
    \u0275\u0275attribute("aria-pressed", item_r4.liked);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", item_r4.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.likeCount || "Like", " ");
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275element(1, "app-icon", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 15)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", item_r4.likeCount, " ", item_r4.likeCount === 1 ? "like" : "likes", "");
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 20)(1, "div", 22);
    \u0275\u0275element(2, "app-post-author", 23);
    \u0275\u0275elementStart(3, "button", 24);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Template_button_click_3_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openMenu(item_r4, item_r4.type));
    });
    \u0275\u0275element(4, "app-icon", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "a", 26);
    \u0275\u0275element(6, "app-icon", 27);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_8_Template, 3, 5)(9, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_9_Template, 3, 3)(10, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_10_Template, 3, 6, "button", 28)(11, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Conditional_11_Template, 3, 4, "span", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", item_r4.author)("at", item_r4.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c0, item_r4.slug))("queryParams", \u0275\u0275pureFunction0(11, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.placeTitle(item_r4.slug), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.type === "photo" ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r4.author.id !== ctx_r1.myId() ? 10 : item_r4.likeCount ? 11 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_13_Case_3_Conditional_1_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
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
function ExplorersComponent_Conditional_13_Case_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 19);
    \u0275\u0275repeaterCreate(1, ExplorersComponent_Conditional_13_Case_3_Conditional_1_For_2_Template, 12, 12, "li", 20, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ExplorersComponent_Conditional_13_Case_3_Conditional_1_Conditional_3_Template, 2, 2, "button", 21);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.feed());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.feedMore() ? 3 : -1);
  }
}
function ExplorersComponent_Conditional_13_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ExplorersComponent_Conditional_13_Case_3_Conditional_0_Template, 9, 1, "div", 13)(1, ExplorersComponent_Conditional_13_Case_3_Conditional_1_Template, 4, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.feed().length ? 0 : 1);
  }
}
function ExplorersComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-quest-card");
    \u0275\u0275template(1, ExplorersComponent_Conditional_13_Case_1_Template, 4, 0, "div", 12)(2, ExplorersComponent_Conditional_13_Case_2_Template, 5, 0, "div", 13)(3, ExplorersComponent_Conditional_13_Case_3_Template, 2, 1);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.feedState()) === "loading" ? 1 : tmp_1_0 === "error" ? 2 : 3);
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
    \u0275\u0275text(0, " Earn XP to get on the board ");
  }
}
function ExplorersComponent_Conditional_14_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.levelsModal.open());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275template(2, ExplorersComponent_Conditional_14_Conditional_5_Conditional_2_Template, 4, 2)(3, ExplorersComponent_Conditional_14_Conditional_5_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 43);
    \u0275\u0275text(5, "How to earn XP ");
    \u0275\u0275element(6, "app-icon", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.myRank()) ? 2 : 3, tmp_2_0);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 13);
  }
}
function ExplorersComponent_Conditional_14_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "span")(2, "span")(3, "span")(4, "span");
    \u0275\u0275elementEnd();
  }
}
function ExplorersComponent_Conditional_14_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "p");
    \u0275\u0275text(2, "Couldn't load the rankings.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 14);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Case_7_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadBoard());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function ExplorersComponent_Conditional_14_Case_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 15);
    \u0275\u0275element(2, "app-icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 17);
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
function ExplorersComponent_Conditional_14_Case_8_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 46)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-user-avatar", 47);
    \u0275\u0275elementStart(5, "span", 48)(6, "span", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 50);
    \u0275\u0275element(9, "app-icon", 51);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 52)(12, "strong");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " XP");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const e_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("ex-row--me", e_r11.userId === ctx_r1.myId())("ex-row--top", e_r11.rank <= 3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(21, _c2, e_r11.userId));
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("ex-rank ex-rank--", e_r11.rank <= 3 ? e_r11.rank : "n", "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r11.rank);
    \u0275\u0275advance();
    \u0275\u0275property("photoURL", (tmp_18_0 = e_r11.photoUrl) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "")("displayName", e_r11.displayName)("level", e_r11.level);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", e_r11.displayName, "", e_r11.userId === ctx_r1.myId() ? " (you)" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.levelOf(e_r11.level).icon)("size", 11)("stroke", 2.4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.levelOf(e_r11.level).name, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 19, e_r11.xp));
  }
}
function ExplorersComponent_Conditional_14_Case_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 45);
    \u0275\u0275repeaterCreate(1, ExplorersComponent_Conditional_14_Case_8_Conditional_1_For_2_Template, 16, 23, "li", null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.board());
  }
}
function ExplorersComponent_Conditional_14_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ExplorersComponent_Conditional_14_Case_8_Conditional_0_Template, 7, 2, "div", 13)(1, ExplorersComponent_Conditional_14_Case_8_Conditional_1_Template, 3, 0, "ol", 45);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.board().length ? 0 : 1);
  }
}
function ExplorersComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "button", 39);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setPeriod("month"));
    });
    \u0275\u0275text(2, "This month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 39);
    \u0275\u0275listener("click", function ExplorersComponent_Conditional_14_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setPeriod("all"));
    });
    \u0275\u0275text(4, "All time");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ExplorersComponent_Conditional_14_Conditional_5_Template, 7, 2, "button", 40)(6, ExplorersComponent_Conditional_14_Case_6_Template, 5, 0, "div", 41)(7, ExplorersComponent_Conditional_14_Case_7_Template, 5, 0, "div", 13)(8, ExplorersComponent_Conditional_14_Case_8_Template, 2, 1);
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r1.period() === "month");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r1.period() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.auth.isLoggedIn() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.boardState()) === "loading" ? 6 : tmp_4_0 === "error" ? 7 : 8);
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
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 53);
    \u0275\u0275listener("closed", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewer.set(null));
    })("liked", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLike($event, "photo"));
    })("menu", function ExplorersComponent_Conditional_16_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openMenu($event, "photo"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r13 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("photos", \u0275\u0275pureFunction1(4, _c3, p_r13))("index", 0)("placeTitle", ctx_r1.placeTitle(p_r13.slug))("myId", ctx_r1.myId());
  }
}
function ExplorersComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 54);
    \u0275\u0275listener("deleted", function ExplorersComponent_Conditional_17_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePost());
    })("reported", function ExplorersComponent_Conditional_17_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportPost($event));
    })("closed", function ExplorersComponent_Conditional_17_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r15 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("noun", m_r15.type)("canDelete", m_r15.own || ctx_r1.userData.isAdmin())("canReport", !m_r15.own);
  }
}
var TITLES = new Map(locations.map((l) => [l.slug, l.title]));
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
    this.feed = signal([]);
    this.feedState = signal("loading");
    this.feedMore = signal(true);
    this.loadingMore = signal(false);
    this.board = signal([]);
    this.boardState = signal("loading");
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
      if (!isPlatformBrowser(this.platformId))
        return;
      if (this.view() === "rankings")
        void this.loadBoard();
      else if (!this.feed().length)
        void this.loadFeed();
    });
  }
  setView(view) {
    void this.router.navigate([], { queryParams: { tab: view === "rankings" ? "rankings" : null, period: null }, replaceUrl: true });
  }
  setPeriod(period) {
    void this.router.navigate([], { queryParams: { tab: "rankings", period: period === "all" ? "all" : null }, replaceUrl: true });
  }
  loadFeed() {
    return __async(this, null, function* () {
      this.feedState.set("loading");
      try {
        const items = yield this.community.feed();
        this.feed.set(items);
        this.feedMore.set(items.length >= 30);
        this.feedState.set("ready");
      } catch {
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
        const items = yield this.community.feed(last.createdAt);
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
      this.boardState.set("loading");
      try {
        this.board.set(yield this.community.leaderboard(this.period()));
        this.boardState.set("ready");
      } catch {
        this.boardState.set("error");
      }
    });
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
        this.auth.openLoginModal("Sign in to like posts");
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
        this.say(m.type === "photo" ? "Photo deleted." : "Review deleted.");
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExplorersComponent, selectors: [["app-explorers"]], decls: 19, vars: 13, consts: [[1, "ex"], [1, "ex-head"], [1, "ex-title"], [1, "ex-sub"], ["role", "tablist", 1, "ex-seg"], ["type", "button", "role", "tab", 3, "click"], ["name", "image", 3, "size"], ["name", "trophy", 3, "size"], ["role", "status", 1, "ex-notice"], [3, "photos", "index", "placeTitle", "myId"], [3, "noun", "canDelete", "canReport"], [3, "fixed"], ["aria-hidden", "true", 1, "ex-skel"], [1, "ex-state"], ["type", "button", 1, "ex-btn", 3, "click"], [1, "ex-state__icon"], ["name", "camera", 3, "size"], [1, "ex-state__title"], ["routerLink", "/malta/list", 1, "ex-btn", "ex-btn--primary"], [1, "ex-feed"], [1, "ex-post"], ["type", "button", 1, "ex-btn", "ex-more", 3, "disabled"], [1, "ex-post__top"], [3, "author", "at"], ["type", "button", "aria-label", "More", 1, "ex-icon", 3, "click"], ["name", "more", 3, "size"], [1, "ex-post__place", 3, "routerLink", "queryParams"], ["name", "pin", 3, "size"], ["type", "button", 1, "ex-like", 3, "on"], [1, "ex-like", "ex-like--own"], ["type", "button", 1, "ex-post__photo", 3, "click"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], [1, "ex-post__text"], [3, "value", "size"], [1, "ex-post__text", "text-multiline"], ["type", "button", 1, "ex-like", 3, "click"], ["name", "heart", 3, "size", "filled"], ["type", "button", 1, "ex-btn", "ex-more", 3, "click", "disabled"], [1, "ex-periods"], ["type", "button", 3, "click"], ["type", "button", 1, "ex-me"], ["aria-hidden", "true", 1, "ex-skel", "ex-skel--rows"], ["type", "button", 1, "ex-me", 3, "click"], [1, "ex-me__how"], ["name", "forward", 3, "size"], [1, "ex-board"], ["routerLink", "/malta/passport", 1, "ex-row", 3, "queryParams"], ["size", "md", 3, "photoURL", "displayName", "level"], [1, "ex-row__info"], [1, "ex-row__name"], [1, "ex-row__level"], [3, "name", "size", "stroke"], [1, "ex-row__xp"], [3, "closed", "liked", "menu", "photos", "index", "placeTitle", "myId"], [3, "deleted", "reported", "closed", "noun", "canDelete", "canReport"]], template: function ExplorersComponent_Template(rf, ctx) {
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
        \u0275\u0275template(13, ExplorersComponent_Conditional_13_Template, 4, 1)(14, ExplorersComponent_Conditional_14_Template, 9, 6)(15, ExplorersComponent_Conditional_15_Template, 2, 1, "p", 8);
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
    }, dependencies: [DecimalPipe, RouterLink, IconComponent, StarRatingComponent, UserAvatarComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent, QuestCardComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: var(--color-bg-light);\n}\n.ex[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 24px 16px calc(96px + env(safe-area-inset-bottom));\n}\napp-quest-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.ex-head[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.ex-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: var(--color-text-base);\n}\n.ex-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 16px;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.ex-seg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  padding: 4px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n}\n.ex-seg[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 40px;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n  transition: background var(--transition), color var(--transition);\n}\n.ex-seg[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.ex-feed[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ex-post[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 14px;\n  border-radius: 18px;\n  background: var(--color-bg);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.ex-post__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ex-post__place[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  align-self: flex-start;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n  text-decoration: none;\n}\n.ex-post__place[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.ex-post__photo[_ngcontent-%COMP%] {\n  display: block;\n  width: calc(100% + 28px);\n  margin: 2px -14px;\n  padding: 0;\n  border: none;\n  cursor: zoom-in;\n  max-height: 620px;\n  overflow: hidden;\n  background: var(--color-bg-muted);\n}\n.ex-post__photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.ex-post__text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.ex-like[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 999px;\n  cursor: pointer;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n}\n.ex-like.on[_ngcontent-%COMP%] {\n  background: #fdeef3;\n  color: #d6336c;\n}\n.ex-like--own[_ngcontent-%COMP%] {\n  cursor: default;\n  background: #fdeef3;\n  color: #d6336c;\n}\n.ex-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border: none;\n  border-radius: 50%;\n  background: none;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n.ex-icon[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.ex-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 42px;\n  padding: 0 20px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n}\n.ex-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.ex-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.ex-more[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 16px auto 0;\n}\n.ex-periods[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.ex-periods[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n}\n.ex-periods[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  border-color: var(--color-charcoal);\n  color: #fff;\n}\n.ex-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  margin-bottom: 12px;\n  padding: 12px 14px;\n  border: none;\n  border-radius: 14px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font: inherit;\n  font-size: 14px;\n  text-align: left;\n  cursor: pointer;\n}\n.ex-me[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.ex-me__how[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-primary);\n  white-space: nowrap;\n}\n.ex-board[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ex-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px 10px 10px;\n  border-radius: 14px;\n  background: var(--color-bg);\n  border: 1px solid transparent;\n  color: inherit;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n@media (hover: hover) {\n  .ex-row[_ngcontent-%COMP%]:hover {\n    border-color: var(--color-border);\n  }\n}\n.ex-row--me[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.ex-rank[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--color-text-muted);\n  font-variant-numeric: tabular-nums;\n}\n.ex-rank--1[_ngcontent-%COMP%] {\n  background: #f4c542;\n  color: #5c4400;\n}\n.ex-rank--2[_ngcontent-%COMP%] {\n  background: #d5d9de;\n  color: #3d434a;\n}\n.ex-rank--3[_ngcontent-%COMP%] {\n  background: #e2a878;\n  color: #5a2f0e;\n}\n.ex-row__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ex-row__name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ex-row__level[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.ex-row__xp[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n  white-space: nowrap;\n}\n.ex-row__xp[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--color-text-base);\n}\n.ex-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 40px 16px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--color-text-muted);\n}\n.ex-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 320px;\n}\n.ex-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-bg);\n  color: var(--color-primary-deep);\n}\n.ex-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.ex-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ex-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 260px;\n  border-radius: 18px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_exPulse 1.2s ease-in-out infinite;\n}\n.ex-skel--rows[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 58px;\n  border-radius: 14px;\n}\n@keyframes _ngcontent-%COMP%_exPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.ex-notice[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: calc(80px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  z-index: 500;\n  margin: 0;\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  white-space: nowrap;\n}\n/*# sourceMappingURL=explorers.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExplorersComponent, { className: "ExplorersComponent", filePath: "src/app/map/features/explorers/explorers.component.ts", lineNumber: 40 });
})();
export {
  ExplorersComponent
};
//# sourceMappingURL=chunk-BUTBC5PY.js.map
