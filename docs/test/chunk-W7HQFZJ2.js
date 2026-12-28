import {
  GroupsSectionComponent
} from "./chunk-WNFW3MTH.js";
import {
  ConfirmPopupComponent
} from "./chunk-AX3ONHSD.js";
import {
  PhotoViewerComponent,
  PostAuthorComponent,
  PostMenuComponent
} from "./chunk-AQMH62S4.js";
import {
  EventCardComponent
} from "./chunk-YHQIPBWC.js";
import {
  ImageGalleryComponent,
  InteractionTrackingService
} from "./chunk-6I6KUFJF.js";
import {
  ShareButtonComponent
} from "./chunk-TKRWU25G.js";
import "./chunk-JSZLHUHI.js";
import {
  StarRatingComponent
} from "./chunk-OEXZMSDU.js";
import {
  topPlaceNumber
} from "./chunk-GI5NAFGR.js";
import {
  NavigationService
} from "./chunk-T3YWNPXP.js";
import {
  events,
  getEventsNearLocation
} from "./chunk-JGKEDGZR.js";
import {
  ExperienceCardComponent
} from "./chunk-X52HVCCB.js";
import {
  PanelShellComponent
} from "./chunk-ORTCMMCX.js";
import {
  difficultyColor,
  fmtStatCount,
  formatArea,
  getIsland
} from "./chunk-T6DMK5BZ.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  SeoService
} from "./chunk-6DZDZTD4.js";
import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  getExperiencePins,
  getExperiencesNearLocation
} from "./chunk-F6N7FLBJ.js";
import {
  googleMapsPinUrl,
  haversineM
} from "./chunk-QG6YI6MV.js";
import {
  MapBridgeService
} from "./chunk-JVIUO4AB.js";
import "./chunk-PNF2QQM7.js";
import {
  CommunityService
} from "./chunk-GYSVFUFV.js";
import {
  UserDataService
} from "./chunk-6CUX5LFG.js";
import "./chunk-AZW3AVPC.js";
import {
  CommunityError
} from "./chunk-YLTD74ZE.js";
import {
  IconComponent
} from "./chunk-RZKKEL7X.js";
import {
  AuthService
} from "./chunk-KHXE5ETO.js";
import {
  locations
} from "./chunk-L5U6MHPG.js";
import {
  MapPointType
} from "./chunk-5FMFH5XE.js";
import {
  AnalyticsService
} from "./chunk-YJWDBXXE.js";
import {
  takeUntilDestroyed
} from "./chunk-RGFBAFU4.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel
} from "./chunk-QS5VEJAQ.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import "./chunk-7RV5UTLD.js";
import {
  CommonModule,
  DOCUMENT,
  DestroyRef,
  EventEmitter,
  NgIf,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  isPlatformBrowser,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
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
  ɵɵpureFunction4,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuerySignal
} from "./chunk-DSIKVVGE.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/features/community/place-community/place-community.component.ts
var _c0 = ["fileInput"];
var _forTrack0 = ($index, $item) => $item.id;
function PlaceCommunityComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275element(1, "app-icon", 11);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", true);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r1.summary.ratingAvg.toFixed(1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", d_r1.summary.ratingCount, ")");
  }
}
function PlaceCommunityComponent_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275element(1, "app-icon", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r1.summary.visitCount, " been here");
  }
}
function PlaceCommunityComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275element(1, "app-icon", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", d_r1.summary.photoCount, " ", d_r1.summary.photoCount === 1 ? "photo" : "photos", "");
  }
}
function PlaceCommunityComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, PlaceCommunityComponent_Conditional_4_Conditional_1_Template, 6, 4, "span", 9)(2, PlaceCommunityComponent_Conditional_4_Conditional_2_Template, 3, 2, "span", 10)(3, PlaceCommunityComponent_Conditional_4_Conditional_3_Template, 3, 3, "span", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = ctx;
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.summary.ratingAvg !== null ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.summary.visitCount ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.summary.photoCount ? 3 : -1);
  }
}
function PlaceCommunityComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "span")(2, "span")(3, "span");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Couldn't load what explorers shared.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 15);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.load());
    });
    \u0275\u0275text(4, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_2_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.xp()("place_visited_onsite"), " XP");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_2_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.markVisited());
    });
    \u0275\u0275text(1, " Check in now ");
    \u0275\u0275template(2, PlaceCommunityComponent_Conditional_7_Conditional_2_Conditional_4_Conditional_2_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r2.busy() === "visit");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.xp()("place_visited_onsite") ? 2 : -1);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "app-icon", 36);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PlaceCommunityComponent_Conditional_7_Conditional_2_Conditional_4_Template, 3, 2, "button", 37);
    \u0275\u0275elementStart(5, "button", 38);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_2_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.unmarkVisited());
    });
    \u0275\u0275text(6, "Undo");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.mine().onsite ? "Checked in here" : "You've been here");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.mine().onsite && ctx_r2.near() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busy() === "visit");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r8 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.near() ? n_r8 + ctx_r2.xp()("place_visited") : n_r8, " XP");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.markVisited());
    });
    \u0275\u0275element(1, "app-icon", 41);
    \u0275\u0275elementStart(2, "span", 20)(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PlaceCommunityComponent_Conditional_7_Conditional_3_Conditional_5_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.busy() === "visit");
    \u0275\u0275advance();
    \u0275\u0275property("name", ctx_r2.near() ? "pin" : "footprints")("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.near() ? "I'm here now" : "I've been here");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r2.xp()(ctx_r2.near() ? "place_visited_onsite" : "place_visited")) ? 5 : -1, tmp_8_0);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.xp()("photo_posted"), " XP");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "img", 42);
    \u0275\u0275elementStart(2, "div", 43)(3, "input", 44);
    \u0275\u0275listener("ngModelChange", function PlaceCommunityComponent_Conditional_7_Conditional_12_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.photoCaption.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45)(5, "button", 38);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_12_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.cancelPhoto());
    });
    \u0275\u0275text(6, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 46);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_12_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.postPhoto());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx.preview, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.photoCaption());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busy() === "photo");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busy() === "photo");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.busy() === "photo" ? "Posting..." : "Post photo", " ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r10 = ctx;
    \u0275\u0275classProp("pc__notice--error", n_r10.error);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r10.text);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.xp()("place_rated"), " XP");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_20_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate2(" ", ctx_r2.bodyLeft(), " more characters for +", ctx_r2.xp()("place_reviewed"), " XP ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_20_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" Nice, that's a review worth +", ctx_r2.xp()("place_reviewed"), " XP ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "textarea", 48);
    \u0275\u0275listener("ngModelChange", function PlaceCommunityComponent_Conditional_7_Conditional_20_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.draftBody.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 45)(3, "span", 49);
    \u0275\u0275template(4, PlaceCommunityComponent_Conditional_7_Conditional_20_Conditional_4_Template, 1, 2)(5, PlaceCommunityComponent_Conditional_7_Conditional_20_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 50)(7, "button", 51);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_20_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.cancelReview());
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 46);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_20_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submitReview());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.draftBody());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.bodyLeft() > 0 && ctx_r2.xp()("place_reviewed") ? 4 : ctx_r2.xp()("place_reviewed") ? 5 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r2.busy() === "review" || ctx_r2.draftRating() < 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.busy() === "review" ? "Posting..." : ((tmp_7_0 = ctx_r2.mine()) == null ? null : tmp_7_0.review) ? "Update" : "Post", " ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const r_r13 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('"', r_r13.body, '"');
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275template(1, PlaceCommunityComponent_Conditional_7_Conditional_21_Conditional_1_Template, 2, 1, "p", 52);
    \u0275\u0275elementStart(2, "button", 15);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_21_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.writing.set(true));
    });
    \u0275\u0275element(3, "app-icon", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r14 = \u0275\u0275storeLet(\u0275\u0275nextContext(2).mine().review);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r14.body ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r14.body ? "Edit your review" : "Add a few words", " ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_22_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275element(1, "app-icon", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r17 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r17.likeCount, "");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_22_For_2_Template_button_click_0_listener() {
      const \u0275$index_173_r16 = \u0275\u0275restoreView(_r15).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.viewerIndex.set(\u0275$index_173_r16));
    });
    \u0275\u0275element(1, "img", 56);
    \u0275\u0275template(2, PlaceCommunityComponent_Conditional_7_Conditional_22_For_2_Conditional_2_Template, 3, 3, "span", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r17 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("aria-label", "Photo by " + p_r17.author.name);
    \u0275\u0275advance();
    \u0275\u0275property("src", p_r17.thumbUrl, \u0275\u0275sanitizeUrl)("alt", p_r17.caption || "Photo of " + ctx_r2.title() + " by " + p_r17.author.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r17.likeCount ? 2 : -1);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275repeaterCreate(1, PlaceCommunityComponent_Conditional_7_Conditional_22_For_2_Template, 3, 4, "button", 54, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const d_r18 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r18.photos);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.choosePhoto());
    });
    \u0275\u0275element(1, "app-icon", 60);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Be the first to share a photo of ", ctx_r2.title(), "");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275element(1, "app-icon", 72);
    \u0275\u0275text(2, " Been here");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11)("stroke", 2.6);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1, "edited");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const r_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleLike("review", r_r21));
    });
    \u0275\u0275element(1, "app-icon", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", r_r21.liked);
    \u0275\u0275attribute("aria-pressed", r_r21.liked)("aria-label", r_r21.liked ? "Unlike" : "Like");
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", r_r21.liked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r21.likeCount ? r_r21.likeCount : "Helpful", " ");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275element(1, "app-icon", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r21.likeCount, " found it helpful");
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 61)(1, "div", 62);
    \u0275\u0275element(2, "app-post-author", 63);
    \u0275\u0275elementStart(3, "button", 64);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Template_button_click_3_listener() {
      const r_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openMenu("review", r_r21));
    });
    \u0275\u0275element(4, "app-icon", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 66);
    \u0275\u0275element(6, "app-star-rating", 67);
    \u0275\u0275template(7, PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_7_Template, 3, 2, "span", 68)(8, PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_8_Template, 2, 0, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 69);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_11_Template, 3, 7, "button", 70)(12, PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Conditional_12_Template, 3, 3, "span", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r21 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("author", r_r21.author)("at", r_r21.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", r_r21.rating)("size", 13);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r21.visited ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r21.edited ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r21.body);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r21.author.id !== ctx_r2.myId() ? 11 : r_r21.likeCount ? 12 : -1);
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 34);
    \u0275\u0275repeaterCreate(1, PlaceCommunityComponent_Conditional_7_Conditional_24_For_2_Template, 13, 9, "li", 61, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.reviews());
  }
}
function PlaceCommunityComponent_Conditional_7_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "No reviews yet. Been here? Tell the next explorer what it's like.");
    \u0275\u0275elementEnd();
  }
}
function PlaceCommunityComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 16);
    \u0275\u0275template(2, PlaceCommunityComponent_Conditional_7_Conditional_2_Template, 7, 4, "div", 17)(3, PlaceCommunityComponent_Conditional_7_Conditional_3_Template, 6, 5, "button", 18);
    \u0275\u0275elementStart(4, "button", 19);
    \u0275\u0275listener("click", function PlaceCommunityComponent_Conditional_7_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.choosePhoto());
    });
    \u0275\u0275element(5, "app-icon", 14);
    \u0275\u0275elementStart(6, "span", 20)(7, "span", 21);
    \u0275\u0275text(8, "Add a photo");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, PlaceCommunityComponent_Conditional_7_Conditional_9_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "input", 23, 0);
    \u0275\u0275listener("change", function PlaceCommunityComponent_Conditional_7_Template_input_change_10_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPhotoPicked($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, PlaceCommunityComponent_Conditional_7_Conditional_12_Template, 9, 5, "div", 24)(13, PlaceCommunityComponent_Conditional_7_Conditional_13_Template, 2, 3, "p", 25);
    \u0275\u0275elementStart(14, "div", 26)(15, "div", 27)(16, "span", 28);
    \u0275\u0275text(17);
    \u0275\u0275template(18, PlaceCommunityComponent_Conditional_7_Conditional_18_Template, 2, 1, "span", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "app-star-rating", 30);
    \u0275\u0275listener("picked", function PlaceCommunityComponent_Conditional_7_Template_app_star_rating_picked_19_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pickRating($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, PlaceCommunityComponent_Conditional_7_Conditional_20_Template, 11, 4, "div", 31)(21, PlaceCommunityComponent_Conditional_7_Conditional_21_Template, 5, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, PlaceCommunityComponent_Conditional_7_Conditional_22_Template, 3, 0, "div", 32)(23, PlaceCommunityComponent_Conditional_7_Conditional_23_Template, 4, 2, "button", 33)(24, PlaceCommunityComponent_Conditional_7_Conditional_24_Template, 3, 0, "ul", 34)(25, PlaceCommunityComponent_Conditional_7_Conditional_25_Template, 2, 0, "p", 35);
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_14_0;
    let tmp_16_0;
    const ctx_r2 = \u0275\u0275nextContext();
    const d_r23 = \u0275\u0275storeLet(ctx_r2.data());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r2.mine()) == null ? null : tmp_3_0.visited) ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busy() === "photo");
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.xp()("photo_posted") && (ctx_r2.mine() === null || ctx_r2.mine().photoXpLeft > 0) ? 9 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_7_0 = ctx_r2.photoDraft()) ? 12 : -1, tmp_7_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r2.notice()) ? 13 : -1, tmp_8_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_9_0 = ctx_r2.mine()) == null ? null : tmp_9_0.review) ? "Your rating" : "Rate this place", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_10_0 = ctx_r2.mine()) == null ? null : tmp_10_0.review) && ctx_r2.xp()("place_rated") ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.draftRating())("editable", true)("size", 26);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.writing() ? 20 : ((tmp_14_0 = ctx_r2.mine()) == null ? null : tmp_14_0.review) ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r23.photos.length ? 22 : 23);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.reviews().length ? 24 : !ctx_r2.writing() && !((tmp_16_0 = ctx_r2.mine()) == null ? null : tmp_16_0.review) ? 25 : -1);
  }
}
function PlaceCommunityComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-photo-viewer", 74);
    \u0275\u0275listener("indexChange", function PlaceCommunityComponent_Conditional_8_Template_app_photo_viewer_indexChange_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewerIndex.set($event));
    })("closed", function PlaceCommunityComponent_Conditional_8_Template_app_photo_viewer_closed_0_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewerIndex.set(null));
    })("liked", function PlaceCommunityComponent_Conditional_8_Template_app_photo_viewer_liked_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleLike("photo", $event));
    })("menu", function PlaceCommunityComponent_Conditional_8_Template_app_photo_viewer_menu_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openMenu("photo", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("photos", ctx_r2.data().photos)("index", ctx_r2.viewerIndex())("myId", ctx_r2.myId());
  }
}
function PlaceCommunityComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-post-menu", 75);
    \u0275\u0275listener("deleted", function PlaceCommunityComponent_Conditional_9_Template_app_post_menu_deleted_0_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deletePost());
    })("reported", function PlaceCommunityComponent_Conditional_9_Template_app_post_menu_reported_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reportPost($event));
    })("closed", function PlaceCommunityComponent_Conditional_9_Template_app_post_menu_closed_0_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r26 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("noun", ctx_r2.menuNoun())("canDelete", m_r26.own || ctx_r2.isAdmin())("canReport", !m_r26.own);
  }
}
var ONSITE_M = 400;
var REVIEW_XP_CHARS = 40;
var PlaceCommunityComponent = class _PlaceCommunityComponent {
  constructor() {
    this.slug = input.required();
    this.title = input.required();
    this.lat = input.required();
    this.lon = input.required();
    this.userLat = input(null);
    this.userLon = input(null);
    this.community = inject(CommunityService);
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.platformId = inject(PLATFORM_ID);
    this.fileInput = viewChild("fileInput");
    this.data = signal(null);
    this.loading = signal(true);
    this.failed = signal(false);
    this.busy = signal(null);
    this.notice = signal(null);
    this.draftRating = signal(0);
    this.draftBody = signal("");
    this.writing = signal(false);
    this.photoDraft = signal(null);
    this.photoCaption = signal("");
    this.viewerIndex = signal(null);
    this.menu = signal(null);
    this.isAdmin = this.userData.isAdmin;
    this.myId = computed(() => this.auth.user()?.id ?? null);
    this.near = computed(() => {
      const la = this.userLat(), lo = this.userLon();
      return la !== null && lo !== null && haversineM(la, lo, this.lat(), this.lon()) <= ONSITE_M;
    });
    this.xp = computed(() => {
      const m = new Map(this.community.rules().map((r) => [r.action, r.xp]));
      return (action) => m.get(action) ?? 0;
    });
    this.bodyLeft = computed(() => Math.max(0, REVIEW_XP_CHARS - this.draftBody().trim().length));
    this.mine = computed(() => this.data()?.mine ?? null);
    this.reviews = computed(() => (this.data()?.reviews ?? []).filter((r) => r.body.trim()));
    this.menuNoun = computed(() => this.menu()?.type ?? "photo");
    this.loadSeq = 0;
    this.loadedSlug = null;
    if (isPlatformBrowser(this.platformId))
      void this.community.loadRules();
    effect(() => {
      const slug = this.slug();
      this.auth.user()?.id;
      untracked(() => void this.load(slug));
    });
  }
  ngOnDestroy() {
    clearTimeout(this.noticeTimer);
    const draft = this.photoDraft();
    if (draft)
      URL.revokeObjectURL(draft.preview);
  }
  load() {
    return __async(this, arguments, function* (slug = this.slug()) {
      if (!isPlatformBrowser(this.platformId))
        return;
      const seq = ++this.loadSeq;
      this.failed.set(false);
      if (this.loadedSlug !== slug) {
        this.data.set(null);
        this.loading.set(true);
        this.writing.set(false);
        this.cancelPhoto();
      }
      try {
        const data = yield this.community.getPlace(slug);
        if (seq !== this.loadSeq)
          return;
        this.loadedSlug = slug;
        this.data.set(data);
        const review = data.mine?.review;
        if (!this.writing()) {
          this.draftRating.set(review?.rating ?? 0);
          this.draftBody.set(review?.body ?? "");
        }
      } catch {
        if (seq === this.loadSeq)
          this.failed.set(true);
      } finally {
        if (seq === this.loadSeq)
          this.loading.set(false);
      }
    });
  }
  // ── Been here ──────────────────────────────────────────────────────────────
  markVisited() {
    return __async(this, null, function* () {
      if (!this.signedIn(`Sign in to mark ${this.title()} as visited`))
        return;
      this.busy.set("visit");
      try {
        const coords = yield this.locate();
        const { onsite } = yield this.community.markVisited(this.slug(), coords);
        this.say(onsite ? "Checked in on the spot. Enjoy it!" : "Marked as visited.");
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  unmarkVisited() {
    return __async(this, null, function* () {
      this.busy.set("visit");
      try {
        yield this.community.unmarkVisited(this.slug());
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  /**
   * The map's GPS fix when it has one; otherwise ask the browser (the visitor just
   * tapped "I've been here", so a location prompt makes sense). No fix in 6 s, or a
   * refusal, still marks the visit, just without the on-site bonus.
   */
  locate() {
    const la = this.userLat(), lo = this.userLon();
    if (la !== null && lo !== null)
      return Promise.resolve({ lat: la, lon: lo });
    if (!navigator.geolocation)
      return Promise.resolve(null);
    return new Promise((resolve) => navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }), () => resolve(null), { enableHighAccuracy: true, timeout: 6e3, maximumAge: 12e4 }));
  }
  // ── Review ─────────────────────────────────────────────────────────────────
  pickRating(n) {
    if (!this.signedIn(`Sign in to rate ${this.title()}`))
      return;
    this.draftRating.set(n);
    this.writing.set(true);
  }
  cancelReview() {
    const review = this.mine()?.review;
    this.draftRating.set(review?.rating ?? 0);
    this.draftBody.set(review?.body ?? "");
    this.writing.set(false);
  }
  submitReview() {
    return __async(this, null, function* () {
      if (!this.signedIn(`Sign in to review ${this.title()}`))
        return;
      if (this.draftRating() < 1) {
        this.say("Tap the stars to rate it first.", true);
        return;
      }
      this.busy.set("review");
      try {
        yield this.community.postReview(this.slug(), this.draftRating(), this.draftBody());
        this.writing.set(false);
        this.say("Thanks! Your review is up.");
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  // ── Photos ─────────────────────────────────────────────────────────────────
  choosePhoto() {
    if (!this.signedIn(`Sign in to post your photo of ${this.title()}`))
      return;
    this.fileInput()?.nativeElement.click();
  }
  onPhotoPicked(e) {
    const el = e.target;
    const file = el.files?.[0];
    el.value = "";
    if (!file)
      return;
    if (!file.type.startsWith("image/")) {
      this.say("That is not a photo.", true);
      return;
    }
    const old = this.photoDraft();
    if (old)
      URL.revokeObjectURL(old.preview);
    this.photoDraft.set({ file, preview: URL.createObjectURL(file) });
    this.photoCaption.set("");
  }
  cancelPhoto() {
    const draft = this.photoDraft();
    if (draft)
      URL.revokeObjectURL(draft.preview);
    this.photoDraft.set(null);
  }
  postPhoto() {
    return __async(this, null, function* () {
      const draft = this.photoDraft();
      if (!draft)
        return;
      this.busy.set("photo");
      try {
        yield this.community.uploadPhoto(this.slug(), draft.file, this.photoCaption());
        this.cancelPhoto();
        this.say("Photo posted. Thanks for sharing it!");
        yield this.load();
      } catch (e) {
        this.fail(e);
      } finally {
        this.busy.set(null);
      }
    });
  }
  // ── Likes, menu ────────────────────────────────────────────────────────────
  toggleLike(type, item) {
    return __async(this, null, function* () {
      if (!this.signedIn("Sign in to like posts"))
        return;
      if (item.author.id === this.myId()) {
        this.say("That's your own post.", true);
        return;
      }
      const before = { liked: item.liked, likeCount: item.likeCount };
      this.patch(type, item.id, { liked: !before.liked, likeCount: before.likeCount + (before.liked ? -1 : 1) });
      try {
        this.patch(type, item.id, yield this.community.toggleLike(type, item.id));
      } catch (e) {
        this.patch(type, item.id, before);
        this.fail(e);
      }
    });
  }
  openMenu(type, item) {
    if (!this.signedIn("Sign in to report a post"))
      return;
    this.menu.set({ type, id: item.id, own: item.author.id === this.myId() });
  }
  deletePost() {
    return __async(this, null, function* () {
      const m = this.menu();
      if (!m)
        return;
      this.menu.set(null);
      this.viewerIndex.set(null);
      try {
        yield this.community.deletePost(m.type, m.id);
        if (m.type === "review" && m.own)
          this.cancelReview();
        this.say(m.type === "photo" ? "Photo deleted." : "Review deleted.");
        yield this.load();
      } catch (e) {
        this.fail(e);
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
        this.fail(e);
      }
    });
  }
  // ── Helpers ────────────────────────────────────────────────────────────────
  patch(type, id, change) {
    const d = this.data();
    if (!d)
      return;
    this.data.set(type === "photo" ? __spreadProps(__spreadValues({}, d), { photos: d.photos.map((p) => p.id === id ? __spreadValues(__spreadValues({}, p), change) : p) }) : __spreadProps(__spreadValues({}, d), { reviews: d.reviews.map((r) => r.id === id ? __spreadValues(__spreadValues({}, r), change) : r) }));
  }
  signedIn(reason) {
    if (this.auth.isLoggedIn())
      return true;
    this.auth.openLoginModal(reason);
    return false;
  }
  say(text, error = false) {
    clearTimeout(this.noticeTimer);
    this.notice.set({ text, error });
    this.noticeTimer = setTimeout(() => this.notice.set(null), error ? 5e3 : 3500);
  }
  fail(e) {
    if (e instanceof CommunityError && e.code === "unauthenticated") {
      this.auth.openLoginModal();
      return;
    }
    this.say(e instanceof CommunityError ? e.message : "Something went wrong. Try again.", true);
  }
  static {
    this.\u0275fac = function PlaceCommunityComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlaceCommunityComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceCommunityComponent, selectors: [["app-place-community"]], viewQuery: function PlaceCommunityComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.fileInput, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { slug: [1, "slug"], title: [1, "title"], lat: [1, "lat"], lon: [1, "lon"], userLat: [1, "userLat"], userLon: [1, "userLon"] }, decls: 10, vars: 4, consts: [["fileInput", ""], ["aria-labelledby", "pc-title", 1, "pc"], [1, "pc__head"], ["id", "pc-title", 1, "pc__title"], [1, "pc__summary"], ["aria-hidden", "true", 1, "pc__skeleton"], [1, "pc__error"], [3, "photos", "index", "myId"], [3, "noun", "canDelete", "canReport"], [1, "pc__stat", "pc__stat--rating"], [1, "pc__stat"], ["name", "star", 3, "size", "filled"], [1, "pc__muted"], ["name", "footprints", 3, "size"], ["name", "camera", 3, "size"], ["type", "button", 1, "pc__link", 3, "click"], [1, "pc__actions"], [1, "pc__visited"], ["type", "button", 1, "pc__btn", "pc__btn--primary", 3, "disabled"], ["type", "button", 1, "pc__btn", 3, "click", "disabled"], [1, "pc__btn-text"], [1, "pc__btn-label"], [1, "pc__xp"], ["type", "file", "accept", "image/*", "hidden", "", 3, "change"], [1, "pc__draft"], ["role", "status", 1, "pc__notice", 3, "pc__notice--error"], [1, "pc__rate"], [1, "pc__rate-row"], [1, "pc__rate-label"], [1, "pc__xp", "pc__xp--soft"], [3, "picked", "value", "editable", "size"], [1, "pc__write"], [1, "pc__grid"], ["type", "button", 1, "pc__empty"], [1, "pc__reviews"], [1, "pc__muted", "pc__nudge"], ["name", "checkCircle", 3, "size"], ["type", "button", 1, "pc__chip", "pc__chip--gold", 3, "disabled"], ["type", "button", 1, "pc__link", "pc__link--quiet", 3, "click", "disabled"], ["type", "button", 1, "pc__chip", "pc__chip--gold", 3, "click", "disabled"], ["type", "button", 1, "pc__btn", "pc__btn--primary", 3, "click", "disabled"], [3, "name", "size"], ["alt", "Your photo", 1, "pc__draft-img", 3, "src"], [1, "pc__draft-side"], ["type", "text", "maxlength", "200", "placeholder", "Say something about it (optional)", 1, "pc__input", 3, "ngModelChange", "ngModel"], [1, "pc__row"], ["type", "button", 1, "pc__btn", "pc__btn--primary", "pc__btn--sm", 3, "click", "disabled"], ["role", "status", 1, "pc__notice"], ["rows", "3", "maxlength", "1000", "placeholder", "What should the next explorer know? Best time, the path, where to park...", 1, "pc__input", "pc__textarea", 3, "ngModelChange", "ngModel"], [1, "pc__hint"], [1, "pc__row-end"], ["type", "button", 1, "pc__link", "pc__link--quiet", 3, "click"], [1, "pc__mine", "text-multiline"], ["name", "edit", 3, "size"], ["type", "button", 1, "pc__thumb"], ["type", "button", 1, "pc__thumb", 3, "click"], ["loading", "lazy", "decoding", "async", 3, "src", "alt"], [1, "pc__thumb-likes"], ["name", "heart", 3, "size", "filled"], ["type", "button", 1, "pc__empty", 3, "click"], ["name", "image", 3, "size"], [1, "pc__review"], [1, "pc__review-top"], [3, "author", "at"], ["type", "button", "aria-label", "More", 1, "pc__icon-btn", 3, "click"], ["name", "more", 3, "size"], [1, "pc__review-meta"], [3, "value", "size"], [1, "pc__been"], [1, "pc__review-body", "text-multiline"], ["type", "button", 1, "pc__like", 3, "on"], [1, "pc__like", "pc__like--own"], ["name", "check", 3, "size", "stroke"], ["type", "button", 1, "pc__like", 3, "click"], [3, "indexChange", "closed", "liked", "menu", "photos", "index", "myId"], [3, "deleted", "reported", "closed", "noun", "canDelete", "canReport"]], template: function PlaceCommunityComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 1)(1, "header", 2)(2, "h2", 3);
        \u0275\u0275text(3, "From explorers");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, PlaceCommunityComponent_Conditional_4_Template, 4, 3, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, PlaceCommunityComponent_Conditional_5_Template, 4, 0, "div", 5)(6, PlaceCommunityComponent_Conditional_6_Template, 5, 0, "div", 6)(7, PlaceCommunityComponent_Conditional_7_Template, 26, 15);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, PlaceCommunityComponent_Conditional_8_Template, 1, 3, "app-photo-viewer", 7)(9, PlaceCommunityComponent_Conditional_9_Template, 1, 3, "app-post-menu", 8);
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_2_0;
        let tmp_3_0;
        \u0275\u0275advance(4);
        \u0275\u0275conditional((tmp_0_0 = ctx.data()) ? 4 : -1, tmp_0_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 5 : ctx.failed() ? 6 : ctx.data() ? 7 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.viewerIndex() !== null && ((tmp_2_0 = ctx.data()) == null ? null : tmp_2_0.photos == null ? null : tmp_2_0.photos.length) ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_3_0 = ctx.menu()) ? 9 : -1, tmp_3_0);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, IconComponent, StarRatingComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.pc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 0 6px;\n  border-top: 1px solid var(--color-border);\n}\n.pc__head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.pc__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.pc__summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 14px;\n}\n.pc__stat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  color: var(--color-text-secondary);\n}\n.pc__stat--rating[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n}\n.pc__stat--rating[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.pc__muted[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-size: 12px;\n}\n.pc__skeleton[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pc__skeleton[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  border-radius: var(--radius-md);\n  background: var(--color-bg-muted);\n  animation: _ngcontent-%COMP%_pcPulse 1.2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_pcPulse {\n  50% {\n    opacity: 0.55;\n  }\n}\n.pc__error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.pc__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pc__btn[_ngcontent-%COMP%] {\n  flex: 1 1 150px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 52px;\n  padding: 6px 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: background var(--transition), transform var(--transition);\n}\n.pc__btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pc__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.pc__btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  border-color: var(--color-charcoal);\n  color: #fff;\n}\n.pc__btn--sm[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  min-height: 36px;\n  padding: 0 14px;\n  font-size: 13px;\n}\n.pc__btn-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  min-width: 0;\n  line-height: 1.15;\n}\n.pc__btn-label[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.pc__btn-text[_ngcontent-%COMP%]   .pc__xp[_ngcontent-%COMP%] {\n  padding: 1px 6px;\n  font-size: 10.5px;\n}\n.pc__xp[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n}\n.pc__xp--soft[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n}\n.pc__link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  align-self: flex-start;\n  border: none;\n  background: none;\n  padding: 4px 0;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n}\n.pc__link[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.pc__link--quiet[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-weight: 500;\n}\n.pc__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 32px;\n  padding: 0 10px;\n  border-radius: 999px;\n  border: none;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pc__chip--gold[_ngcontent-%COMP%] {\n  background: var(--color-charcoal);\n  color: #fff;\n}\n.pc__icon-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  color: var(--color-text-muted);\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pc__icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.pc__visited[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  min-height: 44px;\n  padding: 6px 12px 6px 14px;\n  border-radius: 999px;\n  background: #eef6ee;\n  color: #2f6b3a;\n  font-size: 14px;\n  font-weight: 600;\n}\n.pc__visited[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n}\n.pc__notice[_ngcontent-%COMP%] {\n  margin: -4px 0 0;\n  font-size: 13px;\n  color: #2f6b3a;\n}\n.pc__notice--error[_ngcontent-%COMP%] {\n  color: var(--color-danger, #c0392b);\n}\n.pc__draft[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 10px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n}\n.pc__draft-img[_ngcontent-%COMP%] {\n  width: 92px;\n  height: 92px;\n  object-fit: cover;\n  border-radius: var(--radius-md);\n  flex-shrink: 0;\n}\n.pc__draft-side[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pc__input[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  font: inherit;\n  font-size: 16px;\n}\n.pc__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.pc__textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.45;\n}\n.pc__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.pc__row-end[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n  margin-left: auto;\n}\n.pc__hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.pc__rate[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n}\n.pc__rate-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px 12px;\n}\n.pc__rate-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  white-space: nowrap;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.pc__write[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pc__mine[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  font-style: italic;\n}\n.pc__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n}\n.pc__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1;\n  padding: 0;\n  border: none;\n  cursor: zoom-in;\n  border-radius: var(--radius-md);\n  overflow: hidden;\n  background: var(--color-bg-muted);\n}\n.pc__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.25s ease;\n}\n.pc__thumb[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.pc__thumb-likes[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 6px;\n  bottom: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 6px;\n  border-radius: 999px;\n  background: rgba(0, 0, 0, 0.55);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 600;\n}\n.pc__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  min-height: 72px;\n  padding: 12px 16px;\n  border: 1.5px dashed var(--color-border);\n  border-radius: var(--radius-xl);\n  background: none;\n  color: var(--color-text-muted);\n  font: inherit;\n  font-size: 13.5px;\n  text-align: left;\n  cursor: pointer;\n}\n.pc__empty[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-primary);\n  color: var(--color-text-secondary);\n}\n.pc__reviews[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pc__review[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--color-border);\n}\n.pc__review[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.pc__review-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pc__review-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.pc__been[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 11px;\n  font-weight: 600;\n  color: #2f6b3a;\n}\n.pc__review-body[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.pc__like[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 10px;\n  border-radius: 999px;\n  border: none;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.pc__like.on[_ngcontent-%COMP%] {\n  background: #fdeef3;\n  color: #d6336c;\n}\n.pc__like--own[_ngcontent-%COMP%] {\n  cursor: default;\n  color: #d6336c;\n  background: #fdeef3;\n}\n.pc__nudge[_ngcontent-%COMP%] {\n  margin: 0;\n}\n/*# sourceMappingURL=place-community.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceCommunityComponent, { className: "PlaceCommunityComponent", filePath: "src/app/map/features/community/place-community/place-community.component.ts", lineNumber: 34 });
})();

// src/app/map/features/locations/location-detail/location-detail.component.ts
var _c02 = (a0, a1, a2, a3) => ({ slug: a0, title: a1, lat: a2, lon: a3 });
var _c1 = (a0) => ["/malta/locations", a0];
var _forTrack02 = ($index, $item) => $item.url;
var _forTrack1 = ($index, $item) => $item.experience.id;
var _forTrack2 = ($index, $item) => $item.id;
var _forTrack3 = ($index, $item) => $item.location.id;
function LocationDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "span", 15);
    \u0275\u0275text(2, "Leave your route?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 16)(4, "button", 17);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelClose());
    });
    \u0275\u0275text(5, "Stay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 18);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmClose());
    });
    \u0275\u0275text(7, "Leave");
    \u0275\u0275elementEnd()()();
  }
}
function LocationDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 19);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275text(3, " You're close to this spot. Starting your walk? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21)(5, "button", 22);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissNearbyPrompt());
    });
    \u0275\u0275text(6, "Just exploring");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 23);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activateHikingMode());
    });
    \u0275\u0275text(8, "I'm heading there");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
  }
}
function LocationDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2, " Route active: closing will ask first");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 5)(1, "span", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "30 Places in Malta 2026");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.seriesNumber < 10 ? "0" + ctx_r1.seriesNumber : ctx_r1.seriesNumber);
  }
}
function LocationDetailComponent_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275element(1, "app-icon", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("size", 13)("filled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r4.ratingAvg.toFixed(1), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", r_r4.ratingCount, ")");
  }
}
function LocationDetailComponent_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275element(1, "app-icon", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, " views");
  }
}
function LocationDetailComponent_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "hidden gem");
    \u0275\u0275elementEnd();
  }
}
function LocationDetailComponent_Conditional_6_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatTag(tag_r5));
  }
}
function LocationDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 26);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, LocationDetailComponent_Conditional_6_Conditional_4_Template, 5, 4, "span", 27);
    \u0275\u0275elementStart(5, "span", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LocationDetailComponent_Conditional_6_Conditional_7_Template, 3, 2, "span", 29)(8, LocationDetailComponent_Conditional_6_Conditional_8_Template, 2, 0, "span", 30);
    \u0275\u0275repeaterCreate(9, LocationDetailComponent_Conditional_6_For_10_Template, 2, 1, "span", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.area, "");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.rating()) ? 4 : -1, tmp_3_0);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.difficultyColor(ctx_r1.location.difficulty));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.location.difficulty);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.views()) ? 7 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.location.hidden ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.displayTags);
  }
}
function LocationDetailComponent_Conditional_9_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 38);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_9_For_5_Template_a_click_0_listener() {
      const pin_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onGoogleMapsOpened(pin_r7));
    });
    \u0275\u0275elementStart(1, "span", 39);
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40)(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 42);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "app-icon", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pin_r7 = ctx.$implicit;
    \u0275\u0275property("href", pin_r7.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pin_r7.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pin_r7.hint);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275element(1, "app-icon", 44);
    \u0275\u0275text(2, " The walking path is drawn on the map. Google Maps only shows the pin.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 9)(1, "h3", 34);
    \u0275\u0275element(2, "app-icon", 35);
    \u0275\u0275text(3, " Getting there");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, LocationDetailComponent_Conditional_9_For_5_Template, 9, 5, "a", 36, _forTrack02);
    \u0275\u0275template(6, LocationDetailComponent_Conditional_9_Conditional_6_Template, 3, 1, "p", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.startPins);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.pathDrawn ? 6 : -1);
  }
}
function LocationDetailComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-place-community", 10);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("slug", ctx_r1.location.slug)("title", ctx_r1.location.title)("lat", ctx_r1.location.lat)("lon", ctx_r1.location.lon)("userLat", ctx_r1.userLat)("userLon", ctx_r1.userLon);
  }
}
function LocationDetailComponent_Conditional_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-experience-card", 48);
    \u0275\u0275listener("selected", function LocationDetailComponent_Conditional_11_For_5_Template_app_experience_card_selected_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.experienceSelected.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r9 = ctx.$implicit;
    \u0275\u0275property("experience", e_r9.experience)("provider", e_r9.provider);
  }
}
function LocationDetailComponent_Conditional_11_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-event-card", 49);
    \u0275\u0275listener("selected", function LocationDetailComponent_Conditional_11_For_7_Template_app_event_card_selected_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.eventSelected.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("event", ev_r11)("now", ctx_r1.now);
  }
}
function LocationDetailComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11)(1, "h3", 34);
    \u0275\u0275element(2, "app-icon", 45);
    \u0275\u0275text(3, " Around this spot");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, LocationDetailComponent_Conditional_11_For_5_Template, 1, 2, "app-experience-card", 46, _forTrack1);
    \u0275\u0275repeaterCreate(6, LocationDetailComponent_Conditional_11_For_7_Template, 1, 2, "app-event-card", 47, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.nearbyExperiences);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.nearbyEvents);
  }
}
function LocationDetailComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 12)(1, "h3", 34);
    \u0275\u0275element(2, "app-icon", 50);
    \u0275\u0275text(3, " Explore together ");
    \u0275\u0275elementStart(4, "span", 51);
    \u0275\u0275text(5, "New");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "app-groups-section", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(4);
    \u0275\u0275property("lockedLocation", \u0275\u0275pureFunction4(2, _c02, ctx_r1.location.slug, ctx_r1.location.title, ctx_r1.location.lat, ctx_r1.location.lon));
  }
}
function LocationDetailComponent_Conditional_13_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatTag(item_r13.location.tags[0]));
  }
}
function LocationDetailComponent_Conditional_13_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 56);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_13_For_6_Template_a_click_0_listener() {
      const item_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRecommendation(item_r13.location));
    });
    \u0275\u0275element(1, "img", 57);
    \u0275\u0275elementStart(2, "div", 58)(3, "span", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, LocationDetailComponent_Conditional_13_For_6_Conditional_5_Template, 2, 1, "span", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 61);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "app-icon", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    const item_r13 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(7, _c1, item_r13.location.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", (tmp_12_0 = item_r13.location.thumb) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : item_r13.location.img, \u0275\u0275sanitizeUrl)("alt", item_r13.location.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r13.location.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r13.location.tags[0] ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r13.distanceKm, " km");
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function LocationDetailComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13)(1, "h3", 34);
    \u0275\u0275element(2, "app-icon", 53);
    \u0275\u0275text(3, " Close by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54);
    \u0275\u0275repeaterCreate(5, LocationDetailComponent_Conditional_13_For_6_Template, 9, 9, "a", 55, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.closestLocations);
  }
}
function LocationDetailComponent_Conditional_14_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-confirm-popup", 73);
    \u0275\u0275listener("confirmed", function LocationDetailComponent_Conditional_14_Conditional_11_Template_app_confirm_popup_confirmed_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmUnsave());
    })("cancelled", function LocationDetailComponent_Conditional_14_Conditional_11_Template_app_confirm_popup_cancelled_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmingUnsave = false);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("danger", true)("above", true);
  }
}
function LocationDetailComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "a", 63);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_14_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onGoogleMapsOpened(ctx_r1.spotPin));
    });
    \u0275\u0275element(2, "app-icon", 64);
    \u0275\u0275elementStart(3, "span", 65)(4, "span", 66);
    \u0275\u0275text(5, "Open in Google Maps");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 67);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 68)(9, "button", 69);
    \u0275\u0275listener("click", function LocationDetailComponent_Conditional_14_Template_button_click_9_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSaveClick($event));
    });
    \u0275\u0275element(10, "app-icon", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, LocationDetailComponent_Conditional_14_Conditional_11_Template, 1, 2, "app-confirm-popup", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "app-share-btn", 72);
    \u0275\u0275listener("shared", function LocationDetailComponent_Conditional_14_Template_app_share_btn_shared_12_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onShared());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.spotPin.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18)("stroke", 2.2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.spotPin.hint);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("dock__btn--on", ctx_r1.isSaved);
    \u0275\u0275attribute("aria-pressed", ctx_r1.isSaved)("aria-label", ctx_r1.isSaved ? "Saved. Tap to remove" : "Save this place");
    \u0275\u0275advance();
    \u0275\u0275property("size", 19)("filled", ctx_r1.isSaved);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.confirmingUnsave ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("large", true)("url", ctx_r1.shareUrl)("shareTitle", ctx_r1.location.title);
  }
}
var HIDDEN_TAGS = /* @__PURE__ */ new Set(["gozo", "comino", "easy", "hard", "hidden"]);
var LocationDetailComponent = class _LocationDetailComponent {
  constructor() {
    this.location = null;
    this.userLat = null;
    this.userLon = null;
    this.activeRouteIndex = -1;
    this.close = new EventEmitter();
    this.experienceSelected = new EventEmitter();
    this.eventSelected = new EventEmitter();
    this.userDataService = inject(UserDataService);
    this.community = inject(CommunityService);
    this.tracking = inject(InteractionTrackingService);
    this.features = FEATURES;
    this.difficultyColor = difficultyColor;
    this.seriesNumber = null;
    this.area = "";
    this.displayTags = [];
    this.slug = signal(null);
    this.rating = computed(() => {
      const slug = this.slug();
      const r = slug ? this.community.ratings().get(slug) : void 0;
      return r && r.ratingAvg !== null && r.ratingCount > 0 ? r : null;
    });
    this.views = computed(() => {
      const slug = this.slug();
      const total = slug ? this.tracking.aggregateStatsFor(slug)?.totalViews ?? 0 : 0;
      return total >= 50 ? fmtStatCount(total) : null;
    });
    this.confirmingUnsave = false;
    this.platformId = inject(PLATFORM_ID);
    this.document = inject(DOCUMENT);
    this.confirmingClose = false;
    this.nearbyMode = false;
    this.showNearbyPrompt = false;
    this.closestLocations = [];
    this.nearbyExperiences = [];
    this.nearbyEvents = [];
    this.now = /* @__PURE__ */ new Date();
    this.prevLocationId = null;
    this.dismissedNearby = false;
    this.spotPin = null;
    this.startPins = [];
    this.pathDrawn = false;
    this.prevRouteIndex = null;
    this.analyticsService = inject(AnalyticsService);
  }
  get isSaved() {
    return !!this.location?.slug && this.userDataService.isLocationSaved(this.location.slug);
  }
  /** Saving needs no account: a guest's places are kept on the phone and merged in when they sign in. */
  onSaveClick(e) {
    e.stopPropagation();
    if (!this.location?.slug)
      return;
    if (this.isSaved) {
      this.confirmingUnsave = true;
      clearTimeout(this.unsaveTimer);
      this.unsaveTimer = setTimeout(() => {
        this.confirmingUnsave = false;
      }, 4e3);
    } else {
      this.userDataService.toggleSaveLocation(this.location.slug);
      this.tracking.trackLocation(this.location.slug, "saved");
    }
  }
  onShared() {
    if (!this.location)
      return;
    this.tracking.trackLocation(this.location.slug, "shared");
    void this.userDataService.awardXp("place_shared", this.location.slug, "Shared a place");
  }
  confirmUnsave() {
    if (!this.location?.slug)
      return;
    clearTimeout(this.unsaveTimer);
    this.confirmingUnsave = false;
    this.userDataService.toggleSaveLocation(this.location.slug);
  }
  getActiveMapPoints() {
    const loc = this.location;
    if (!loc)
      return [];
    if (loc.routes && loc.routes.length >= 2) {
      const idx = this.activeRouteIndex >= 0 ? this.activeRouteIndex : 0;
      return loc.routes[idx]?.mapPoints ?? [];
    }
    return loc.mapPoints ?? [];
  }
  ngOnChanges() {
    const location = this.location;
    if (location && location.id !== this.prevLocationId) {
      this.prevLocationId = location.id;
      this.confirmingClose = false;
      this.nearbyMode = false;
      this.showNearbyPrompt = false;
      this.dismissedNearby = false;
      this.closestLocations = this.getClosestLocations();
      this.slug.set(location.slug);
      this.seriesNumber = topPlaceNumber(location.id);
      this.area = formatArea(location);
      this.displayTags = location.tags.filter((t) => !HIDDEN_TAGS.has(t)).slice(0, 3);
      if (FEATURES.PROMOTIONS) {
        this.nearbyExperiences = getExperiencesNearLocation(location, providers).slice(0, 2);
        this.nearbyEvents = FEATURES.EVENTS ? getEventsNearLocation(location, events, this.now, 1) : [];
      } else {
        this.nearbyExperiences = [];
        this.nearbyEvents = [];
      }
      if (isPlatformBrowser(this.platformId)) {
        const srcs = location.images?.length ? location.images : [location.img];
        srcs.forEach((src) => {
          new Image().src = src;
        });
        void this.community.loadRatings();
      }
      this.prevRouteIndex = null;
    }
    if (location && this.activeRouteIndex !== this.prevRouteIndex) {
      this.prevRouteIndex = this.activeRouteIndex;
      this.buildGoogleMapsPins(location);
    }
    this.checkProximity();
  }
  get galleryImages() {
    const loc = this.location;
    if (!loc)
      return [];
    return loc.images?.length ? loc.images : [loc.img];
  }
  requestClose(onLeave) {
    this.pendingLeave = onLeave;
    if (this.nearbyMode) {
      this.confirmingClose = true;
    } else {
      this.executeLeave();
    }
  }
  confirmClose() {
    this.confirmingClose = false;
    this.executeLeave();
  }
  cancelClose() {
    this.confirmingClose = false;
    this.pendingLeave = void 0;
  }
  executeLeave() {
    if (this.pendingLeave) {
      const action = this.pendingLeave;
      this.pendingLeave = void 0;
      action();
    } else {
      this.close.emit();
    }
  }
  activateHikingMode() {
    this.nearbyMode = true;
    this.showNearbyPrompt = false;
  }
  dismissNearbyPrompt() {
    this.dismissedNearby = true;
    this.showNearbyPrompt = false;
  }
  get shareUrl() {
    if (!this.location)
      return "";
    const origin = isPlatformBrowser(this.platformId) ? this.document.location.origin : "https://johnfabiomb.com";
    return `${origin}/malta/locations/${this.location.slug}`;
  }
  onGoogleMapsOpened(pin) {
    this.analyticsService.event("navigate_to_point", { location_title: this.location?.title, point_type: pin.pointType });
  }
  /**
   * With several routes and none picked, every route's start is offered, labelled by its
   * route; a start two routes share is offered once. A place with no destination point
   * still gets its own map pin, so no page is ever without the button.
   */
  buildGoogleMapsPins(loc) {
    const routes = loc.routes ?? [];
    const sets = routes.length >= 2 && this.activeRouteIndex < 0 ? routes.map((route) => ({ points: route.mapPoints, route })) : [{ points: this.getActiveMapPoints(), route: null }];
    const offered = (p) => p.showButton !== false;
    const spot = sets.flatMap((s) => s.points).find((p) => p.type === MapPointType.Destination && offered(p)) ?? loc;
    this.spotPin = {
      label: "Open in Google Maps",
      hint: "Pinned on the exact spot",
      url: googleMapsPinUrl(spot.lat, spot.lon),
      pointType: MapPointType.Destination
    };
    const starts = /* @__PURE__ */ new Map();
    for (const { points, route } of sets) {
      for (const point of points.filter((p) => p.type === MapPointType.Parking && offered(p))) {
        const key = `${point.lat},${point.lon}`;
        const seen = starts.get(key) ?? { point, routes: [] };
        if (route)
          seen.routes.push(route);
        starts.set(key, seen);
      }
    }
    this.startPins = [...starts.values()].map(({ point, routes: via }) => ({
      label: point.label,
      hint: via.length === 1 ? `${via[0].label} \xB7 start point` : "Start point",
      url: googleMapsPinUrl(point.lat, point.lon),
      pointType: point.type
    }));
    this.pathDrawn = sets.some((s) => s.points.some((p) => p.type === MapPointType.Waypoint));
  }
  /** The card is a real link (so it opens in a new tab and shows its URL); this only records the tap. */
  onRecommendation(loc) {
    this.analyticsService.event("recommendation_click", { from_location: this.location?.title, to_location: loc.title });
  }
  formatTag(tag) {
    return tag.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  ngOnDestroy() {
    clearTimeout(this.unsaveTimer);
  }
  checkProximity() {
    const location = this.location;
    if (!location || this.userLat === null || this.nearbyMode || this.dismissedNearby)
      return;
    const active = this.getActiveMapPoints();
    const points = active.length ? active : [location];
    this.showNearbyPrompt = points.some((p) => haversineM(this.userLat, this.userLon, p.lat, p.lon) <= 500);
  }
  getClosestLocations() {
    const location = this.location;
    if (!location)
      return [];
    const currentIsland = getIsland(location);
    return locations.filter((l) => l.id !== location.id && getIsland(l) === currentIsland).map((l) => ({
      location: l,
      distanceKm: (haversineM(location.lat, location.lon, l.lat, l.lon) / 1e3).toFixed(1)
    })).sort((a, b) => parseFloat(a.distanceKm) - parseFloat(b.distanceKm)).slice(0, 4);
  }
  static {
    this.\u0275fac = function LocationDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocationDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationDetailComponent, selectors: [["app-location-detail"]], inputs: { location: "location", userLat: "userLat", userLon: "userLon", activeRouteIndex: "activeRouteIndex" }, outputs: { close: "close", experienceSelected: "experienceSelected", eventSelected: "eventSelected" }, features: [\u0275\u0275NgOnChangesFeature], decls: 15, vars: 13, consts: [[1, "confirm-banner"], [1, "nearby-banner"], [1, "hiking-active"], [1, "hero"], [3, "src"], ["routerLink", "/malta/30-places-2026", 1, "hero__series"], [1, "facts"], [1, "px-2"], [1, "description", 3, "innerHTML"], [1, "getting"], [3, "slug", "title", "lat", "lon", "userLat", "userLon"], [1, "nearby"], [1, "exploring-section"], [1, "closest-section"], [1, "dock"], [1, "confirm-text"], [1, "confirm-actions"], [1, "confirm-stay", 3, "click"], [1, "confirm-leave", 3, "click"], [1, "nearby-banner__text"], ["name", "pin", 3, "size"], [1, "nearby-banner__actions"], [1, "nearby-btn", "nearby-btn--stay", 3, "click"], [1, "nearby-btn", "nearby-btn--start", 3, "click"], ["name", "footprints", 3, "size"], [1, "hero__series-num"], [1, "facts__area"], ["title", "Rated by explorers", 1, "facts__rating"], [1, "badge"], [1, "facts__muted"], [1, "badge", "badge--hidden"], [1, "facts__tag"], ["name", "star", 3, "size", "filled"], ["name", "eye", 3, "size"], [1, "section-title"], ["name", "navigation", 3, "size"], ["target", "_blank", "rel", "noopener", 1, "getting__pin", 3, "href"], [1, "getting__note"], ["target", "_blank", "rel", "noopener", 1, "getting__pin", 3, "click", "href"], [1, "getting__icon"], [1, "getting__text"], [1, "getting__label"], [1, "getting__hint"], ["name", "external", 1, "getting__ext", 3, "size"], ["name", "route", 3, "size"], ["name", "ticket", 3, "size"], [3, "experience", "provider"], [3, "event", "now"], [3, "selected", "experience", "provider"], [3, "selected", "event", "now"], ["name", "users", 3, "size"], [1, "exploring-new-badge"], [3, "lockedLocation"], ["name", "compass", 3, "size"], [1, "closest-list"], [1, "closest-card", 3, "routerLink"], [1, "closest-card", 3, "click", "routerLink"], ["loading", "lazy", 1, "closest-thumb", 3, "src", "alt"], [1, "closest-info"], [1, "closest-name"], [1, "closest-tag"], [1, "closest-dist"], ["name", "forward", 1, "closest-arrow", 3, "size"], ["target", "_blank", "rel", "noopener", 1, "dock__maps", 3, "click", "href"], ["name", "navigation", 3, "size", "stroke"], [1, "dock__maps-text"], [1, "dock__maps-label"], [1, "dock__maps-hint"], [1, "dock__save"], ["type", "button", 1, "dock__btn", 3, "click"], ["name", "bookmark", 3, "size", "filled"], ["message", "Remove from saved?", "confirmLabel", "Remove", "cancelLabel", "Keep", 3, "danger", "above"], [1, "dock__share", 3, "shared", "large", "url", "shareTitle"], ["message", "Remove from saved?", "confirmLabel", "Remove", "cancelLabel", "Keep", 3, "confirmed", "cancelled", "danger", "above"]], template: function LocationDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, LocationDetailComponent_Conditional_0_Template, 8, 0, "div", 0)(1, LocationDetailComponent_Conditional_1_Template, 9, 1, "div", 1)(2, LocationDetailComponent_Conditional_2_Template, 3, 1, "div", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275element(4, "app-image-gallery", 4);
        \u0275\u0275template(5, LocationDetailComponent_Conditional_5_Template, 5, 1, "a", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, LocationDetailComponent_Conditional_6_Template, 11, 8, "div", 6);
        \u0275\u0275elementStart(7, "div", 7);
        \u0275\u0275element(8, "div", 8);
        \u0275\u0275template(9, LocationDetailComponent_Conditional_9_Template, 7, 2, "section", 9)(10, LocationDetailComponent_Conditional_10_Template, 1, 6, "app-place-community", 10)(11, LocationDetailComponent_Conditional_11_Template, 8, 1, "section", 11)(12, LocationDetailComponent_Conditional_12_Template, 7, 7, "section", 12)(13, LocationDetailComponent_Conditional_13_Template, 7, 1, "section", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, LocationDetailComponent_Conditional_14_Template, 13, 14, "div", 14);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.confirmingClose ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showNearbyPrompt ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.nearbyMode ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("src", ctx.galleryImages);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.seriesNumber ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", ctx.location == null ? null : ctx.location.description, \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.startPins.length || ctx.pathDrawn ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.nearbyExperiences.length || ctx.nearbyEvents.length ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features.GROUPS && ctx.location ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.closestLocations.length ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.location && ctx.spotPin ? 14 : -1);
      }
    }, dependencies: [RouterLink, ImageGalleryComponent, ExperienceCardComponent, EventCardComponent, ShareButtonComponent, ConfirmPopupComponent, GroupsSectionComponent, IconComponent, PlaceCommunityComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.confirm-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  background: #fff8ec;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-lg);\n  padding: 10px 14px;\n  margin-bottom: 12px;\n}\n.confirm-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #92400e;\n}\n.confirm-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.confirm-stay[_ngcontent-%COMP%] {\n  height: 32px;\n  padding: 0 14px;\n  border-radius: var(--radius-md);\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  background: var(--color-bg-muted);\n  color: var(--color-text-secondary);\n  cursor: pointer;\n}\n.confirm-stay[_ngcontent-%COMP%]:hover {\n  background: var(--color-border);\n}\n.confirm-leave[_ngcontent-%COMP%] {\n  height: 32px;\n  padding: 0 14px;\n  border-radius: var(--radius-md);\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  background: var(--color-primary);\n  color: #fff;\n  cursor: pointer;\n}\n.confirm-leave[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.nearby-banner[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-lg);\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.nearby-banner__text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #92400e;\n  line-height: 1.45;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n}\n.nearby-banner__text[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.nearby-banner__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.nearby-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 34px;\n  border-radius: var(--radius-md);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  border: none;\n  transition: opacity var(--transition);\n}\n.nearby-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.85;\n}\n.nearby-btn--stay[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n}\n.nearby-btn--start[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  color: #fff;\n}\n.hiking-active[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: #92400e;\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  border-radius: var(--radius-md);\n  padding: 8px 12px;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.hiking-active[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  padding-top: 14px;\n}\n.hero__series[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 22px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 3;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 4px 11px 4px 4px;\n  border-radius: 999px;\n  background: rgba(21, 23, 28, 0.82);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  color: #fff;\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.hero__series-num[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12px;\n  font-weight: 800;\n}\n.facts[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 6px 10px;\n  padding: 4px 20px 0;\n  font-size: 12.5px;\n  color: var(--color-text-secondary);\n}\n.facts[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  text-transform: capitalize;\n}\n.facts__area[_ngcontent-%COMP%], \n.facts__rating[_ngcontent-%COMP%], \n.facts__muted[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.facts__area[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.facts__rating[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.facts__rating[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n.facts__muted[_ngcontent-%COMP%] {\n  color: var(--color-text-muted);\n  font-weight: 500;\n}\n.facts__tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  background: var(--color-bg-muted);\n  border-radius: 999px;\n  padding: 2px 9px;\n}\n.px-2[_ngcontent-%COMP%] {\n  padding: 16px 20px 8px;\n}\n.description[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: var(--color-text-secondary);\n  line-height: 1.65;\n  margin-bottom: 6px;\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0 0 10px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  letter-spacing: -0.01em;\n}\n.section-title[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.getting[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 14px 0 22px;\n}\n.getting__pin[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 52px;\n  padding: 8px 14px 8px 10px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  background: var(--color-bg);\n  color: inherit;\n  text-decoration: none;\n  transition: background var(--transition), border-color var(--transition);\n}\n.getting__pin[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n  border-color: var(--color-primary);\n}\n.getting__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: var(--color-bg-muted);\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.getting__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.getting__label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.getting__hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.getting__ext[_ngcontent-%COMP%] {\n  color: var(--color-text-light);\n  flex-shrink: 0;\n}\n.getting__note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--color-text-muted);\n}\n.nearby[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 24px;\n}\n.dock[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 16px;\n  padding: 10px 14px calc(10px + env(safe-area-inset-bottom));\n  background: rgba(255, 255, 255, 0.94);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border-top: 1px solid var(--color-border);\n}\n.dock__maps[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  min-height: 46px;\n  padding: 6px 16px;\n  border-radius: 999px;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  text-decoration: none;\n  box-shadow: 0 2px 10px var(--color-primary-shadow);\n  transition: background var(--transition), transform var(--transition);\n}\n.dock__maps[_ngcontent-%COMP%]:hover {\n  background: var(--color-primary-hover);\n}\n.dock__maps[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.dock__maps-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.15;\n}\n.dock__maps-label[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dock__maps-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  opacity: 0.72;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dock__save[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n}\n.dock__btn[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 999px;\n  border: 1px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  cursor: pointer;\n  transition:\n    background var(--transition),\n    color var(--transition),\n    border-color var(--transition);\n}\n.dock__btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-light);\n}\n.dock__btn--on[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n  border-color: var(--color-primary);\n  background: #fdf6e7;\n}\n.closest-section[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.closest-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.closest-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  background: var(--color-bg-light);\n  border: 1px solid #f0f0f0;\n  border-radius: var(--radius-xl);\n  color: inherit;\n  text-decoration: none;\n  cursor: pointer;\n  transition: background var(--transition), border-color var(--transition);\n}\n.closest-card[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n  border-color: var(--color-border);\n}\n.closest-thumb[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  object-fit: cover;\n  border-radius: var(--radius-md);\n  flex-shrink: 0;\n}\n.closest-info[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n.closest-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.closest-tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-text-light);\n}\n.closest-dist[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n  flex-shrink: 0;\n}\n.closest-arrow[_ngcontent-%COMP%] {\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.exploring-section[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.exploring-new-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  color: #fff;\n  background: var(--color-primary);\n  border-radius: 4px;\n  padding: 2px 6px;\n  animation: deals-pulse 2.4s ease-in-out infinite;\n}\n.exploring-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  text-decoration: none;\n  margin-bottom: 8px;\n  transition: box-shadow var(--transition), border-color var(--transition);\n}\n.exploring-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-sm);\n  border-color: var(--color-primary);\n}\n.exploring-card__photo[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n  border: 1.5px solid var(--color-border);\n}\n.exploring-card__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.exploring-card__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.exploring-card__meta[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.confirm-banner[_ngcontent-%COMP%], \n.nearby-banner[_ngcontent-%COMP%], \n.hiking-active[_ngcontent-%COMP%] {\n  margin: 12px 16px 0;\n}\n/*# sourceMappingURL=location-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationDetailComponent, { className: "LocationDetailComponent", filePath: "src/app/map/features/locations/location-detail/location-detail.component.ts", lineNumber: 45 });
})();

// src/app/map/features/locations/location-page/location-page.component.ts
function LocationPageComponent_app_location_detail_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-location-detail", 2);
    \u0275\u0275listener("close", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_close_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    })("experienceSelected", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_experienceSelected_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExperience($event));
    })("eventSelected", function LocationPageComponent_app_location_detail_1_Template_app_location_detail_eventSelected_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEvent($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("location", ctx_r1.location)("userLat", ctx_r1.userLat)("userLon", ctx_r1.userLon)("activeRouteIndex", ctx_r1.bridge.activeRouteIndex());
  }
}
var LocationPageComponent = class _LocationPageComponent {
  constructor() {
    this.location = null;
    this.userLat = null;
    this.userLon = null;
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.nav = inject(NavigationService);
    this.destroyRef = inject(DestroyRef);
    this.platformId = inject(PLATFORM_ID);
    this.seo = inject(SeoService);
    this.userData = inject(UserDataService);
    this.bridge = inject(MapBridgeService);
    this.tracking = inject(InteractionTrackingService);
  }
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const gps = this.bridge.lastGps();
      if (gps) {
        this.userLat = gps.lat;
        this.userLon = gps.lon;
      }
      this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.navigateBack());
      this.bridge.providerPinSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((p) => this.router.navigate(["/malta/providers", p.id], {
        queryParams: this.buildProviderParams()
      }));
      this.bridge.gpsCoord$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((coord) => {
        this.userLat = coord.lat;
        this.userLon = coord.lon;
      });
      this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
        if (loc)
          this.router.navigate(["/malta/locations", loc.slug]);
      });
    }
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => this.loadLocation(params.get("slug") ?? ""));
  }
  loadLocation(slug) {
    const numId = parseInt(slug, 10);
    this.location = isNaN(numId) ? locations.find((l) => l.slug === slug || l.slugAliases?.includes(slug)) ?? null : locations.find((l) => l.id === numId) ?? null;
    if (!this.location) {
      this.router.navigate(["/not-found"], { skipLocationChange: true });
      return;
    }
    if (slug !== this.location.slug) {
      this.router.navigate(["/malta/locations", this.location.slug], { replaceUrl: true, queryParamsHandling: "preserve" });
      return;
    }
    this.seo.updateMetaData(this.location);
    if (!isPlatformBrowser(this.platformId))
      return;
    void this.userData.awardXp("location_viewed", this.location.slug);
    this.tracking.trackLocation(this.location.slug, "viewed");
    this.bridge.enterLocationMode(this.location, this.resolveBackBtn());
    this.showExperiencePins();
  }
  onClose() {
    this.navigateBack();
  }
  openEvent(event) {
    this.router.navigate(["/malta/events"], { queryParams: { venue: event.venue } });
  }
  openExperience(experience) {
    this.router.navigate(["/malta/experiences", experience.id], {
      queryParams: this.buildProviderParams()
    });
  }
  buildProviderParams() {
    const params = {
      fromLocation: this.location.slug,
      backTo: "location"
    };
    const upstream = this.route.snapshot.queryParamMap.get("backTo");
    if (upstream)
      params["locationBackTo"] = upstream;
    return params;
  }
  navigateBack() {
    this.nav.back(this.route.snapshot.queryParamMap);
  }
  resolveBackBtn() {
    const backTo = this.route.snapshot.queryParamMap.get("backTo");
    if (backTo === "30-places-2026")
      return { label: "Back to list", accent: true };
    if (backTo === "list")
      return { label: "Back", accent: true };
    return { label: "Back" };
  }
  showExperiencePins() {
    this.bridge.providerPins.set([]);
    this.bridge.experiencePins.set(getExperiencePins(providers));
  }
  static {
    this.\u0275fac = function LocationPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocationPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationPageComponent, selectors: [["app-location-page"]], decls: 2, vars: 2, consts: [[3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd", "title"], [3, "location", "userLat", "userLon", "activeRouteIndex", "close", "experienceSelected", "eventSelected", 4, "ngIf"], [3, "close", "experienceSelected", "eventSelected", "location", "userLat", "userLon", "activeRouteIndex"]], template: function LocationPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function LocationPageComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.onClose();
        })("dragStart", function LocationPageComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function LocationPageComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function LocationPageComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function LocationPageComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function LocationPageComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function LocationPageComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275template(1, LocationPageComponent_app_location_detail_1_Template, 1, 4, "app-location-detail", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275property("title", (tmp_0_0 = ctx.location == null ? null : ctx.location.title) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.location);
      }
    }, dependencies: [CommonModule, NgIf, PanelShellComponent, LocationDetailComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n/*# sourceMappingURL=location-page.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationPageComponent, { className: "LocationPageComponent", filePath: "src/app/map/features/locations/location-page/location-page.component.ts", lineNumber: 48 });
})();
export {
  LocationPageComponent
};
//# sourceMappingURL=chunk-W7HQFZJ2.js.map
