import {
  PostAuthorComponent,
  PostMenuComponent
} from "./chunk-CI6VW7OY.js";
import {
  WithLineComponent
} from "./chunk-DASRYWLG.js";
import {
  ImageGalleryComponent
} from "./chunk-ULXNYKFB.js";
import {
  ShareButtonComponent
} from "./chunk-3QZRKQ44.js";
import {
  TagMatesComponent,
  TogetherSheetComponent
} from "./chunk-UAVUZNHQ.js";
import {
  TipBubbleComponent,
  TipsService
} from "./chunk-YNLC6DXH.js";
import "./chunk-ZKEIOEUI.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  MapBridgeService,
  formatKm,
  googleMapsPinUrl
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
import "./chunk-T22XEAAA.js";
import "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import {
  UserDataService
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
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import {
  BASE_URL
} from "./chunk-AZUYFLWW.js";
import "./chunk-IEJ4QYF7.js";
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
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  viewChild,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/features/spots/spot-page/spot-page.component.ts
var _c0 = ["composer"];
var _c1 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.id;
function SpotPageComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "span", 7)(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function SpotPageComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "span", 8);
    \u0275\u0275element(2, "app-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 10);
    \u0275\u0275text(4, "This spot is not on the map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "It may have been removed, or it is still waiting for approval.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 11);
    \u0275\u0275listener("click", function SpotPageComponent_Case_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(8, "Open the map");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
  }
}
function SpotPageComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "p");
    \u0275\u0275text(2, "Couldn't load this spot.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 12);
    \u0275\u0275listener("click", function SpotPageComponent_Case_3_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" Waiting for approval. Only you see it on the map for now, and it pays +", ctx_r1.spotXp(), " XP once approved. ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Waiting for approval. ");
    \u0275\u0275elementStart(1, "a", 40);
    \u0275\u0275text(2, "Review it in Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, ". ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "app-icon", 39);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275template(3, SpotPageComponent_Case_4_Conditional_0_Conditional_3_Conditional_3_Template, 1, 1)(4, SpotPageComponent_Case_4_Conditional_0_Conditional_3_Conditional_4_Template, 4, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isMine() ? 3 : 4);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "app-icon", 41);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Taken off the map after reports. Only ", ctx_r1.isMine() ? "you" : "its author", " and admins can open it.");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-with-line", 24);
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275property("people", s_r5.with);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 25);
    \u0275\u0275element(1, "app-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Recommended by ", s_r5.likeCount, " ", s_r5.likeCount === 1 ? "explorer" : "explorers", "");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r5.note);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 27);
    \u0275\u0275element(1, "app-icon", 43);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "app-icon", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r6 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c1, n_r6.slug));
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.formatKm(n_r6.m / 1e3), " from ", n_r6.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleLike());
    });
    \u0275\u0275element(1, "app-icon", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", s_r5.liked);
    \u0275\u0275attribute("aria-pressed", s_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16)("filled", s_r5.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r5.liked ? "Recommended" : "Recommend", " ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-share-btn", 47);
    \u0275\u0275listener("shared", function SpotPageComponent_Case_4_Conditional_0_Conditional_23_Template_app_share_btn_shared_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onShared());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("url", ctx_r1.shareUrl())("shareTitle", s_r5.title + " in Malta");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_24_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 50);
    \u0275\u0275element(1, "img", 51);
    \u0275\u0275elementStart(2, "span", 52);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 53);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_24_For_6_Template_button_click_4_listener() {
      const p_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openPhotoMenu(p_r10));
    });
    \u0275\u0275element(5, "app-icon", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r10 = ctx.$implicit;
    \u0275\u0275classProp("sp-shot--waiting", p_r10.pending);
    \u0275\u0275advance();
    \u0275\u0275property("src", p_r10.thumbUrl, \u0275\u0275sanitizeUrl)("alt", "Photo by " + p_r10.author.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", p_r10.pending ? "Waiting" : p_r10.author.name, "", !p_r10.pending && p_r10.with.length ? " +" + p_r10.with.length : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33)(1, "h2", 36);
    \u0275\u0275element(2, "app-icon", 9);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 48);
    \u0275\u0275repeaterCreate(5, SpotPageComponent_Case_4_Conditional_0_Conditional_24_For_6_Template, 6, 7, "li", 49, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r5.photos.length === 1 ? "1 more photo" : s_r5.photos.length + " more photos", " from explorers ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r5.photos);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1, "You sign in first, so the photo carries your name.");
    \u0275\u0275elementEnd();
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "img", 55);
    \u0275\u0275elementStart(1, "input", 56);
    \u0275\u0275listener("input", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template_input_input_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.photoCaption.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 57)(3, "button", 58);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.clearPhoto());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 59);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.sendPhoto());
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-tag-mates", 60);
    \u0275\u0275twoWayListener("selectedChange", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template_app_tag_mates_selectedChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.tagMates, $event) || (ctx_r1.tagMates = $event);
      return \u0275\u0275resetView($event);
    })("inviteChange", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template_app_tag_mates_inviteChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.tagInvite, $event) || (ctx_r1.tagInvite = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Conditional_8_Template, 2, 0, "p", 61);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.photoCaption());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.photoSending());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.photoSending());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.photoSending() ? "Sending..." : "Add my photo", " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("selected", ctx_r1.tagMates)("invite", ctx_r1.tagInvite);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.auth.isLoggedIn() ? 8 : -1);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Another angle helps explorers find it. ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275textInterpolate1(" It shows here with your name, +", ctx_r1.photoXp(), " XP once approved. ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " It shows here with your name. ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 54)(1, "input", 62);
    \u0275\u0275listener("change", function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onPhotoPicked($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 63);
    \u0275\u0275element(3, "app-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 64)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275template(8, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_8_Template, 1, 0)(9, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_9_Template, 1, 1)(10, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Conditional_10_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "app-icon", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isMine() ? "Add another photo" : "Been here too? Add your photo");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isMine() ? 8 : ctx_r1.photoXp() ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16)("stroke", 2.4);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 34);
    \u0275\u0275template(1, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_1_Template, 9, 8)(2, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Conditional_2_Template, 12, 5, "label", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.photoPreview()) ? 1 : 2, tmp_5_0);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Comments open once the spot is on the map.");
    \u0275\u0275elementEnd();
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Been here too? Say what it's like, the best time to go, how to get there.");
    \u0275\u0275elementEnd();
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 67)(1, "div", 71);
    \u0275\u0275element(2, "app-post-author", 23);
    \u0275\u0275elementStart(3, "button", 19);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_For_3_Template_button_click_3_listener() {
      const c_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openCommentMenu(c_r14));
    });
    \u0275\u0275element(4, "app-icon", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 72);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("author", c_r14.author)("at", c_r14.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r14.body);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tip-bubble", 73);
    \u0275\u0275listener("acted", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_4_Template_app_tip_bubble_acted_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.commentFromTip());
    })("dismissed", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_4_Template_app_tip_bubble_dismissed_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.tips.dismiss("spot-comment"));
    });
    \u0275\u0275elementEnd();
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 74);
    \u0275\u0275listener("submit", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_5_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.send());
    });
    \u0275\u0275elementStart(1, "textarea", 75, 0);
    \u0275\u0275listener("input", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_5_Template_textarea_input_1_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.draft.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 76);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.draft());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.draft().trim() || ctx_r1.sending());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sending() ? "Sending..." : "Send", " ");
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 77);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.signInToComment());
    });
    \u0275\u0275element(1, "app-icon", 37);
    \u0275\u0275text(2, " Sign in to comment ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_0_Template, 2, 0, "p", 38);
    \u0275\u0275elementStart(1, "ul", 66);
    \u0275\u0275repeaterCreate(2, SpotPageComponent_Case_4_Conditional_0_Conditional_31_For_3_Template, 7, 4, "li", 67, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_4_Template, 1, 0, "app-tip-bubble", 68)(5, SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_5_Template, 5, 3, "form", 69)(6, SpotPageComponent_Case_4_Conditional_0_Conditional_31_Conditional_6_Template, 3, 1, "button", 70);
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!s_r5.comments.length ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r5.comments);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tips.current() === "spot-comment" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.auth.isLoggedIn() ? 5 : 6);
  }
}
function SpotPageComponent_Case_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275element(1, "app-image-gallery", 13);
    \u0275\u0275elementStart(2, "div", 14);
    \u0275\u0275template(3, SpotPageComponent_Case_4_Conditional_0_Conditional_3_Template, 5, 2, "div", 15)(4, SpotPageComponent_Case_4_Conditional_0_Conditional_4_Template, 4, 2, "div", 16);
    \u0275\u0275elementStart(5, "div", 17)(6, "h1", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 19);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openSpotMenu());
    });
    \u0275\u0275element(9, "app-icon", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 21)(11, "span", 22);
    \u0275\u0275text(12, "Found by");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "app-post-author", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SpotPageComponent_Case_4_Conditional_0_Conditional_14_Template, 1, 1, "app-with-line", 24)(15, SpotPageComponent_Case_4_Conditional_0_Conditional_15_Template, 3, 3, "p", 25)(16, SpotPageComponent_Case_4_Conditional_0_Conditional_16_Template, 2, 1, "p", 26)(17, SpotPageComponent_Case_4_Conditional_0_Conditional_17_Template, 4, 7, "a", 27);
    \u0275\u0275elementStart(18, "div", 28);
    \u0275\u0275template(19, SpotPageComponent_Case_4_Conditional_0_Conditional_19_Template, 3, 6, "button", 29);
    \u0275\u0275elementStart(20, "a", 30);
    \u0275\u0275listener("click", function SpotPageComponent_Case_4_Conditional_0_Template_a_click_20_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onMapsOpened());
    });
    \u0275\u0275element(21, "app-icon", 31);
    \u0275\u0275text(22, " Google Maps ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, SpotPageComponent_Case_4_Conditional_0_Conditional_23_Template, 1, 2, "app-share-btn", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, SpotPageComponent_Case_4_Conditional_0_Conditional_24_Template, 7, 2, "section", 33)(25, SpotPageComponent_Case_4_Conditional_0_Conditional_25_Template, 3, 1, "section", 34);
    \u0275\u0275elementStart(26, "section", 35)(27, "h2", 36);
    \u0275\u0275element(28, "app-icon", 37);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, SpotPageComponent_Case_4_Conditional_0_Conditional_30_Template, 2, 0, "p", 38)(31, SpotPageComponent_Case_4_Conditional_0_Conditional_31_Template, 7, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const s_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const g_r18 = ctx_r1.gallery();
    \u0275\u0275advance();
    \u0275\u0275property("src", g_r18.src)("credits", g_r18.credits)("label", s_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r5.pending ? 3 : s_r5.hidden ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("author", s_r5.author)("at", s_r5.createdAt);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r5.with.length ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r5.likeCount && ctx_r1.open() ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r5.note ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_15_0 = s_r5.near) ? 17 : -1, tmp_15_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.open() && !ctx_r1.isMine() ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.mapsUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.open() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r5.photos.length ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.open() ? 25 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r5.comments.length ? s_r5.comments.length + (s_r5.comments.length === 1 ? " comment" : " comments") : "Comments", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.open() ? 30 : 31);
  }
}
function SpotPageComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SpotPageComponent_Case_4_Conditional_0_Template, 32, 21);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.spot()) ? 0 : -1, tmp_1_0);
  }
}
function SpotPageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.notice());
  }
}
function SpotPageComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 78);
    \u0275\u0275listener("deleted", function SpotPageComponent_Conditional_6_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePost());
    })("reported", function SpotPageComponent_Conditional_6_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportPost($event));
    })("closed", function SpotPageComponent_Conditional_6_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r20 = ctx;
    \u0275\u0275property("noun", m_r20.type)("canDelete", m_r20.canDelete)("canReport", !m_r20.own);
  }
}
function SpotPageComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-together-sheet", 79);
    \u0275\u0275listener("closed", function SpotPageComponent_Conditional_7_Template_app_together_sheet_closed_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.together.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const t_r22 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tags", t_r22.tags)("title", (tmp_3_0 = (tmp_3_0 = ctx_r1.spot()) == null ? null : tmp_3_0.title) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "a spot in Malta")("pending", t_r22.pending);
  }
}
var COMMENT_TIP_AFTER_MS = 8e3;
var DRAFT_FRESH_MS = 6e4;
var SpotPageComponent = class _SpotPageComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.community = inject(CommunityService);
    this.analytics = inject(AnalyticsService);
    this.seo = inject(SeoService);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.bridge = inject(MapBridgeService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.tips = inject(TipsService);
    this.composer = viewChild("composer");
    this.spot = signal(null);
    this.state = signal("loading");
    this.draft = signal("");
    this.sending = signal(false);
    this.notice = signal(null);
    this.menu = signal(null);
    this.photoFile = signal(null);
    this.photoPreview = signal(null);
    this.photoCaption = signal("");
    this.photoSending = signal(false);
    this.tagMates = signal([]);
    this.tagInvite = signal(false);
    this.together = signal(null);
    this.myId = computed(() => this.auth.user()?.id ?? null);
    this.isMine = computed(() => !!this.spot() && this.spot().author.id === this.myId());
    this.open = computed(() => !!this.spot() && !this.spot().pending && !this.spot().hidden);
    this.gallery = computed(() => {
      const s = this.spot();
      if (!s)
        return { src: [], credits: [] };
      return {
        src: [s.url, ...s.photos.map((p) => p.url)],
        credits: [`Photo by ${s.author.name}`, ...s.photos.map((p) => p.pending ? "Your photo, waiting for approval" : `Photo by ${p.author.name}`)]
      };
    });
    this.spotXp = computed(() => this.community.rules().find((r) => r.action === "spot_added")?.xp ?? 0);
    this.photoXp = computed(() => {
      const s = this.spot();
      if (!s || this.isMine() || s.photos.some((p) => p.mine))
        return 0;
      return this.community.rules().find((r) => r.action === "spot_photo_added")?.xp ?? 0;
    });
    this.mapsUrl = computed(() => this.spot() ? googleMapsPinUrl(this.spot().lat, this.spot().lon) : "");
    this.shareUrl = computed(() => `${BASE_URL}/malta/spot/?id=${this.spot()?.id ?? ""}`);
    this.formatKm = formatKm;
    this.requestedId = null;
  }
  ngOnInit() {
    this.seo.setPage("spot");
    if (!this.isBrowser)
      return;
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.spotsShown.set("always");
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        void this.router.navigate(["/malta/locations", loc.slug]);
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((q) => {
      const id = q.get("id");
      if (id && id === this.requestedId && this.state() === "ready")
        return;
      void this.load(id, q.get("do"));
    });
  }
  /** The page's "Try again": the id asked for, which a failed load has not forgotten. */
  retry() {
    void this.load(this.requestedId);
  }
  ngOnDestroy() {
    clearTimeout(this.noticeTimer);
    clearTimeout(this.tipTimer);
    this.tips.leave("spot-comment");
    this.clearPhoto();
  }
  // Starts by clearing the spot, so the page shows the skeleton while it loads.
  load(id, action = null) {
    return __async(this, null, function* () {
      this.requestedId = id;
      this.state.set("loading");
      this.spot.set(null);
      this.menu.set(null);
      this.clearPhoto();
      if (!id) {
        this.state.set("missing");
        return;
      }
      try {
        yield this.auth.ready;
        const spot = yield this.community.spot(id);
        if (!spot) {
          this.state.set("missing");
          this.bridge.focusSpot.set(null);
          return;
        }
        this.spot.set(spot);
        this.state.set("ready");
        const listed = this.community.mapSpots().some((s) => s.id === spot.id);
        this.bridge.extraSpot.set(listed ? null : spot);
        this.bridge.focusSpot.set({ id: spot.id, lat: spot.lat, lon: spot.lon });
        this.analytics.event("spot_view", { spot_id: spot.id, pending: spot.pending });
        this.scheduleCommentTip();
        this.takeDraft(spot.id);
        if (action)
          this.runAction(action);
      } catch {
        this.state.set("error");
      }
    });
  }
  /** A photo picked on the map's tap card for this spot: ready to send here. */
  takeDraft(spotId) {
    const d = this.bridge.spotPhotoDraft();
    if (!d)
      return;
    this.bridge.spotPhotoDraft.set(null);
    if (d.spotId === spotId && Date.now() - d.at < DRAFT_FRESH_MS && this.open())
      this.pickPhoto(d.file);
  }
  /** The tap card's Recommend and Comment, done as the page opens; the address is left clean. */
  runAction(action) {
    void this.router.navigate([], { queryParams: { do: null }, queryParamsHandling: "merge", replaceUrl: true });
    const s = this.spot();
    if (!s || !this.open() || this.isMine())
      return;
    if (action === "recommend" && !s.liked)
      void this.toggleLike();
    if (action === "comment")
      setTimeout(() => this.commentNow(), 300);
  }
  commentNow() {
    if (!this.auth.isLoggedIn()) {
      this.signInToComment();
      return;
    }
    const el = this.composer()?.nativeElement;
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
    el?.focus({ preventScroll: true });
  }
  /** A while on someone else's spot without having said anything: invite a comment. */
  scheduleCommentTip() {
    clearTimeout(this.tipTimer);
    this.tips.leave("spot-comment");
    this.tipTimer = setTimeout(() => {
      const s = this.spot();
      if (s && this.open() && !this.isMine() && !s.comments.some((c) => c.mine))
        this.tips.offer("spot-comment");
    }, COMMENT_TIP_AFTER_MS);
  }
  commentFromTip() {
    this.tips.acted("spot-comment");
    this.commentNow();
  }
  /** A like on a spot reads as a recommendation: "Recommended by 3 explorers". */
  toggleLike() {
    return __async(this, null, function* () {
      const s = this.spot();
      if (!s)
        return;
      if (!this.auth.isLoggedIn()) {
        this.auth.openLoginModal("Sign in to recommend the spots explorers find");
        return;
      }
      try {
        const r = yield this.community.toggleLike("spot", s.id);
        this.spot.set(__spreadProps(__spreadValues({}, s), { liked: r.liked, likeCount: r.likeCount }));
        if (r.liked)
          this.say(`You recommend ${s.title}. Thanks!`);
      } catch (e) {
        this.say(e);
      }
    });
  }
  // ── My photo of the spot ────────────────────────────────────────────────────
  onPhotoPicked(event) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = "";
    if (file)
      this.pickPhoto(file);
  }
  pickPhoto(file) {
    if (!file.type.startsWith("image/")) {
      this.say("Pick a photo.");
      return;
    }
    this.clearPhoto();
    this.photoFile.set(file);
    this.photoPreview.set(URL.createObjectURL(file));
  }
  clearPhoto() {
    const url = this.photoPreview();
    if (url)
      URL.revokeObjectURL(url);
    this.photoFile.set(null);
    this.photoPreview.set(null);
    this.photoCaption.set("");
    this.tagMates.set([]);
    this.tagInvite.set(false);
  }
  sendPhoto() {
    return __async(this, null, function* () {
      const s = this.spot();
      const file = this.photoFile();
      if (!s || !file || this.photoSending())
        return;
      if (!this.auth.isLoggedIn()) {
        this.auth.openLoginModal("Sign in to add your photo, with your name on it");
        return;
      }
      this.photoSending.set(true);
      try {
        const { id, pending } = yield this.community.addSpotPhoto(s.id, file, this.photoCaption());
        const mates = this.tagMates(), invite = this.tagInvite();
        this.clearPhoto();
        this.say(pending ? "Thanks! Your photo shows here once it is approved." : "Your photo is on the spot.");
        if (mates.length || invite) {
          try {
            const tags = yield this.community.tagPhoto("spot_photo", id, mates, invite);
            if (tags.length)
              this.together.set({ tags, pending });
          } catch (e) {
            this.say(e);
          }
        }
        const fresh = yield this.community.spot(s.id);
        if (fresh)
          this.spot.set(fresh);
      } catch (e) {
        this.say(e);
      } finally {
        this.photoSending.set(false);
      }
    });
  }
  send() {
    return __async(this, null, function* () {
      const s = this.spot();
      const body = this.draft().trim();
      if (!s || !body || this.sending())
        return;
      this.sending.set(true);
      try {
        const comment = yield this.community.commentOnSpot(s.id, body);
        this.spot.set(__spreadProps(__spreadValues({}, s), { comments: [...s.comments, comment] }));
        this.draft.set("");
        this.tips.acted("spot-comment");
      } catch (e) {
        this.say(e);
      } finally {
        this.sending.set(false);
      }
    });
  }
  signInToComment() {
    this.auth.openLoginModal("Sign in to join the conversation");
  }
  openSpotMenu() {
    const s = this.spot();
    if (!s)
      return;
    this.menu.set({ type: "spot", id: s.id, own: this.isMine(), canDelete: this.isMine() || this.userData.isAdmin() });
  }
  /** A photo of the spot: its author (or an admin) removes it, anyone else can report it. */
  openPhotoMenu(p) {
    this.menu.set({ type: "spot_photo", id: p.id, own: p.mine, canDelete: p.mine || this.userData.isAdmin() });
  }
  /** The spot's author may also remove comments on their own spot (the server checks it too). */
  openCommentMenu(c) {
    this.menu.set({ type: "comment", id: c.id, own: c.mine, canDelete: c.mine || this.isMine() || this.userData.isAdmin() });
  }
  deletePost() {
    return __async(this, null, function* () {
      const m = this.menu();
      const s = this.spot();
      this.menu.set(null);
      if (!m || !s)
        return;
      try {
        if (m.type === "spot") {
          yield this.community.deleteSpot(s.id);
          this.bridge.extraSpot.set(null);
          void this.router.navigate(["/malta"]);
          return;
        }
        yield this.community.deletePost(m.type, m.id);
        if (m.type === "spot_photo")
          this.spot.set(__spreadProps(__spreadValues({}, s), { photos: s.photos.filter((p) => p.id !== m.id) }));
        else
          this.spot.set(__spreadProps(__spreadValues({}, s), { comments: s.comments.filter((c) => c.id !== m.id) }));
      } catch (e) {
        this.say(e);
      }
    });
  }
  reportPost(reason) {
    return __async(this, null, function* () {
      const m = this.menu();
      this.menu.set(null);
      if (!m)
        return;
      try {
        yield this.community.report(m.type, m.id, reason);
        this.say("Thanks. We will take a look.");
      } catch (e) {
        this.say(e);
      }
    });
  }
  onShared() {
    this.analytics.event("spot_shared", { spot_id: this.spot()?.id });
  }
  onMapsOpened() {
    this.analytics.event("spot_google_maps", { spot_id: this.spot()?.id });
  }
  close() {
    void this.router.navigate(["/malta"]);
  }
  say(e) {
    const text = typeof e === "string" ? e : e instanceof CommunityError ? e.message : "Something went wrong. Try again.";
    this.notice.set(text);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 3500);
  }
  static {
    this.\u0275fac = function SpotPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpotPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpotPageComponent, selectors: [["app-spot-page"]], viewQuery: function SpotPageComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.composer, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 8, vars: 5, consts: [["composer", ""], [3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd", "title"], ["aria-hidden", "true", 1, "sp-skel"], [1, "sp-state"], ["role", "status", 1, "sp-notice"], [3, "noun", "canDelete", "canReport"], [3, "tags", "title", "pending"], [1, "sp-skel__photo"], [1, "sp-state__icon"], ["name", "camera", 3, "size"], [1, "sp-state__title"], ["type", "button", 1, "sp-btn", "sp-btn--primary", 3, "click"], ["type", "button", 1, "sp-btn", 3, "click"], [3, "src", "credits", "label"], [1, "sp"], ["role", "status", 1, "sp-banner"], ["role", "status", 1, "sp-banner", "sp-banner--warn"], [1, "sp-head"], [1, "sp-title"], ["type", "button", "aria-label", "More", 1, "sp-icon", 3, "click"], ["name", "more", 3, "size"], [1, "sp-found"], [1, "sp-found__label"], [3, "author", "at"], [1, "sp-with", 3, "people"], [1, "sp-recs"], [1, "sp-note", "text-multiline"], [1, "sp-near", 3, "routerLink"], [1, "sp-actions"], ["type", "button", 1, "sp-pill", 3, "on"], ["target", "_blank", "rel", "noopener", 1, "sp-pill", 3, "click", "href"], ["name", "navigation", 3, "size"], ["label", "Share", 1, "sp-share", 3, "url", "shareTitle"], ["aria-label", "Photos from explorers", 1, "sp-shots"], ["aria-label", "Add your photo", 1, "sp-add"], ["aria-label", "Comments", 1, "sp-talk"], [1, "sp-talk__title"], ["name", "message", 3, "size"], [1, "sp-talk__empty"], ["name", "clock", 3, "size"], ["routerLink", "/malta/admin"], ["name", "flag", 3, "size"], ["name", "thumbsUp", 3, "size"], ["name", "pin", 3, "size"], ["name", "forward", 1, "sp-near__chev", 3, "size"], ["type", "button", 1, "sp-pill", 3, "click"], ["name", "thumbsUp", 3, "size", "filled"], ["label", "Share", 1, "sp-share", 3, "shared", "url", "shareTitle"], [1, "sp-shots__list"], [1, "sp-shot", 3, "sp-shot--waiting"], [1, "sp-shot"], ["width", "84", "height", "84", "loading", "lazy", 1, "sp-shot__img", 3, "src", "alt"], [1, "sp-shot__by"], ["type", "button", "aria-label", "More", 1, "sp-shot__more", 3, "click"], [1, "sp-add__pick"], ["alt", "Your photo", 1, "sp-add__preview", 3, "src"], ["type", "text", "maxlength", "200", "placeholder", "A few words about it (optional)", "aria-label", "A few words about your photo", 1, "sp-add__caption", 3, "input", "value"], [1, "sp-add__row"], ["type", "button", 1, "sp-btn", 3, "click", "disabled"], ["type", "button", 1, "sp-btn", "sp-btn--primary", 3, "click", "disabled"], [1, "sp-add__tags", 3, "selectedChange", "inviteChange", "selected", "invite"], [1, "sp-add__fine"], ["type", "file", "accept", "image/*", "aria-label", "Add your photo of this spot", 3, "change"], [1, "sp-add__icon"], [1, "sp-add__text"], ["name", "plus", 1, "sp-add__go", 3, "size", "stroke"], [1, "sp-comments"], [1, "sp-comment"], ["icon", "message", "arrow", "down", "arrowSide", "start", "text", "Been here too? Leave a comment, it means a lot to whoever found it.", "action", "Write one"], [1, "sp-composer"], ["type", "button", 1, "sp-btn", "sp-btn--wide"], [1, "sp-comment__top"], [1, "sp-comment__body", "text-multiline"], ["icon", "message", "arrow", "down", "arrowSide", "start", "text", "Been here too? Leave a comment, it means a lot to whoever found it.", "action", "Write one", 3, "acted", "dismissed"], [1, "sp-composer", 3, "submit"], ["rows", "2", "maxlength", "500", "placeholder", "Write a comment", "aria-label", "Write a comment", 3, "input", "value"], ["type", "submit", 1, "sp-btn", "sp-btn--primary", 3, "disabled"], ["type", "button", 1, "sp-btn", "sp-btn--wide", 3, "click"], [3, "deleted", "reported", "closed", "noun", "canDelete", "canReport"], [3, "closed", "tags", "title", "pending"]], template: function SpotPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 1);
        \u0275\u0275listener("closeRequested", function SpotPageComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.close();
        })("dragStart", function SpotPageComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function SpotPageComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function SpotPageComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function SpotPageComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function SpotPageComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function SpotPageComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275template(1, SpotPageComponent_Case_1_Template, 4, 0, "div", 2)(2, SpotPageComponent_Case_2_Template, 9, 1, "div", 3)(3, SpotPageComponent_Case_3_Template, 5, 0, "div", 3)(4, SpotPageComponent_Case_4_Template, 1, 1)(5, SpotPageComponent_Conditional_5_Template, 2, 1, "p", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, SpotPageComponent_Conditional_6_Template, 1, 3, "app-post-menu", 5)(7, SpotPageComponent_Conditional_7_Template, 1, 3, "app-together-sheet", 6);
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_1_0;
        let tmp_3_0;
        let tmp_4_0;
        \u0275\u0275property("title", (tmp_0_0 = (tmp_0_0 = ctx.spot()) == null ? null : tmp_0_0.title) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "A spot in Malta");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_1_0 = ctx.state()) === "loading" ? 1 : tmp_1_0 === "missing" ? 2 : tmp_1_0 === "error" ? 3 : 4);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.notice() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_3_0 = ctx.menu()) ? 6 : -1, tmp_3_0);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_4_0 = ctx.together()) ? 7 : -1, tmp_4_0);
      }
    }, dependencies: [RouterLink, PanelShellComponent, ImageGalleryComponent, IconComponent, ShareButtonComponent, PostAuthorComponent, PostMenuComponent, TipBubbleComponent, TagMatesComponent, TogetherSheetComponent, WithLineComponent], styles: ["\n\n.sp[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 14px 14px 90px;\n}\n.sp-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n  font-size: 13px;\n  line-height: 1.45;\n}\n.sp-banner[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.sp-banner[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n  font-weight: 700;\n}\n.sp-banner--warn[_ngcontent-%COMP%] {\n  background: #fdecec;\n  color: #b42318;\n}\n.sp-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n}\n.sp-title[_ngcontent-%COMP%] {\n  flex: 1;\n  margin: 0;\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n  color: var(--color-text-base);\n}\n.sp-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 50%;\n  background: none;\n  color: var(--color-text-muted);\n  cursor: pointer;\n}\n.sp-icon[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.sp-found[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.sp-found__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n.sp-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.sp-near[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.sp-near[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.sp-near__chev[_ngcontent-%COMP%] {\n  margin-left: auto;\n  color: var(--color-text-light) !important;\n}\n.sp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.sp-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 38px;\n  padding: 0 14px;\n  border: none;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n.sp-pill.on[_ngcontent-%COMP%] {\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n}\n.sp-share[_ngcontent-%COMP%] {\n  display: inline-flex;\n}\n.sp-recs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: -4px 0 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n}\n.sp-shots[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sp-shots__list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin: 0 -14px;\n  padding: 0 14px 4px;\n  list-style: none;\n  overflow-x: auto;\n  scroll-snap-type: x proximity;\n  -webkit-overflow-scrolling: touch;\n}\n.sp-shot[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 0 0 84px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  scroll-snap-align: start;\n}\n.sp-shot__img[_ngcontent-%COMP%] {\n  display: block;\n  width: 84px;\n  height: 84px;\n  border-radius: var(--radius-lg);\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.sp-shot--waiting[_ngcontent-%COMP%]   .sp-shot__img[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.sp-shot__by[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sp-shot--waiting[_ngcontent-%COMP%]   .sp-shot__by[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.sp-shot__more[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  display: grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(0, 0, 0, 0.5);\n  color: #fff;\n  cursor: pointer;\n}\n.sp-add[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sp-add__pick[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px;\n  cursor: pointer;\n  border: 1.5px dashed var(--color-cream-line);\n  border-radius: var(--radius-xl);\n  background: var(--color-cream);\n  -webkit-tap-highlight-color: transparent;\n}\n.sp-add__pick[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  cursor: pointer;\n}\n.sp-add__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.sp-add__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n.sp-add__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.sp-add__text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n.sp-add__go[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.sp-add__preview[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-height: 300px;\n  border-radius: var(--radius-xl);\n  object-fit: cover;\n}\n.sp-add__caption[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  min-height: 44px;\n  padding: 10px 12px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  font: inherit;\n  font-size: 16px;\n  color: var(--color-text-base);\n  background: var(--color-bg);\n}\n.sp-add__caption[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.sp-add__row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.sp-add__row[_ngcontent-%COMP%]   .sp-btn[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.sp-add__fine[_ngcontent-%COMP%] {\n  margin: -4px 0 0;\n  font-size: 12px;\n  text-align: center;\n  color: var(--color-text-light);\n}\n.sp-talk[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: 6px;\n  padding-top: 14px;\n  border-top: 1px solid var(--color-border);\n}\n.sp-talk__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.sp-talk__empty[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: var(--color-text-muted);\n}\n.sp-comments[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.sp-comment[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n}\n.sp-comment__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.sp-comment__body[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.sp-composer[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.sp-composer[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  font: inherit;\n  font-size: 16px;\n  line-height: 1.4;\n  resize: vertical;\n  color: var(--color-text-base);\n}\n.sp-composer[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.sp-composer[_ngcontent-%COMP%]   .sp-btn[_ngcontent-%COMP%] {\n  align-self: flex-end;\n}\n.sp-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 44px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n.sp-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n.sp-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.sp-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.sp-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 56px 28px;\n  text-align: center;\n  font-size: 13.5px;\n  color: var(--color-text-muted);\n}\n.sp-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 260px;\n  line-height: 1.5;\n}\n.sp-state[_ngcontent-%COMP%]   .sp-btn[_ngcontent-%COMP%] {\n  margin-top: 10px;\n}\n.sp-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n}\n.sp-state__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.sp-skel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 0 0 20px;\n}\n.sp-skel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 16px;\n  margin: 0 14px;\n  border-radius: 8px;\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_spPulse 1.2s ease-in-out infinite;\n}\n.sp-skel[_ngcontent-%COMP%]   .sp-skel__photo[_ngcontent-%COMP%] {\n  height: 240px;\n  margin: 0;\n  border-radius: 0;\n}\n@keyframes _ngcontent-%COMP%_spPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.sp-notice[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 12px;\n  margin: 0 14px;\n  padding: 10px 14px;\n  border-radius: var(--radius-xl);\n  background: var(--color-charcoal);\n  color: #fff;\n  font-size: 13px;\n  text-align: center;\n}\n/*# sourceMappingURL=spot-page.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpotPageComponent, { className: "SpotPageComponent", filePath: "src/app/map/features/spots/spot-page/spot-page.component.ts", lineNumber: 58 });
})();
export {
  SpotPageComponent
};
//# sourceMappingURL=chunk-LPJGNS7A.js.map
