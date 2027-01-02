import {
  GroupsService
} from "./chunk-65N6ZUEZ.js";
import {
  StarRatingComponent
} from "./chunk-76AQAC7W.js";
import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  MapBridgeService,
  googleMapsPinUrl
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  supabase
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
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-RRMHTLCD.js";
import {
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  CommonModule,
  DatePipe,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  output,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/pages/admin/community-moderation/community-moderation.component.ts
var _c0 = (a0) => ({ id: a0 });
var _c1 = (a0) => ["/malta/locations", a0];
var _forTrack0 = ($index, $item) => $item.type + $item.id;
function CommunityModerationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function CommunityModerationComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading...");
    \u0275\u0275elementEnd();
  }
}
function CommunityModerationComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Could not load the posts. ");
    \u0275\u0275elementStart(2, "button", 6);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_8_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275text(3, "Try again");
    \u0275\u0275elementEnd()();
  }
}
function CommunityModerationComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.showAll() ? "Nobody has posted yet." : "No photos waiting, nothing reported. All clear.");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275element(1, "app-icon", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "a", 13);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ', already on the map. If it is the same spot, "Not approved" offers to send them there to add their photo.');
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r3 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", d_r3.m, " m from ");
    \u0275\u0275advance();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(4, _c0, d_r3.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r3.title);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275element(1, "app-icon", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "a", 23);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ", a map place. A photo of it belongs on its page, where it also counts as their visit.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("size", 13);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", d_r4.m, " m from ");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c1, d_r4.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r4.title);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.reports, " report", p_r5.reports === 1 ? "" : "s", "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25)(1, "span");
    \u0275\u0275text(2, "Tell them why (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 26);
    \u0275\u0275listener("input", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_21_Template_textarea_input_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.note.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 27)(5, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_21_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.rejecting.set(null));
    });
    \u0275\u0275text(6, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 29);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.reviewSpot(p_r5, false));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", ctx_r1.defaultSpotNote)("value", ctx_r1.note());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Sending..." : "Not approved, tell them", " ");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 30);
    \u0275\u0275listener("input", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_22_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setSpotName(p_r5.id, $event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 31);
    \u0275\u0275text(5, "Approving puts it on everyone's map, credited to them (+60 XP for them).");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 27)(7, "button", 32);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_22_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.reviewSpot(p_r5, true));
    });
    \u0275\u0275element(8, "app-icon", 33);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_22_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r7);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startReject(p_r5));
    });
    \u0275\u0275text(11, "Not approved");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Its name on the map ", p_r5.name ? "" : "(they left it unnamed)", "");
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", p_r5.title)("value", (tmp_15_0 = (tmp_15_0 = ctx_r1.spotName()[p_r5.id]) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : p_r5.name) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Approving..." : "Approve", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "a", 9);
    \u0275\u0275element(2, "img", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11)(4, "div", 12)(5, "a", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 14);
    \u0275\u0275element(11, "app-icon", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_13_Template, 7, 6, "p", 16)(14, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_14_Template, 7, 6, "p", 16)(15, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_15_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(16, "div", 18)(17, "span", 19);
    \u0275\u0275element(18, "app-icon", 20);
    \u0275\u0275text(19, " Waiting for approval");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_20_Template, 3, 3, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_21_Template, 9, 5)(22, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Conditional_22_Template, 12, 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_21_0;
    let tmp_22_0;
    const p_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275styleProp("aspect-ratio", p_r5.width && p_r5.height ? p_r5.width + " / " + p_r5.height : null);
    \u0275\u0275property("src", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(21, _c0, p_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("New spot \xB7 ", p_r5.title, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", p_r5.author.name, " \xB7 ", \u0275\u0275pipeBind2(9, 18, p_r5.createdAt, "d MMM, HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r1.mapsUrl(p_r5.lat, p_r5.lon), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.lat.toFixed(5), ", ", p_r5.lon.toFixed(5), " \xB7 check it on Google Maps ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_21_0 = p_r5.nearSpot) ? 13 : -1, tmp_21_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = p_r5.atPlace) ? 14 : -1, tmp_22_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.caption ? 15 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 11);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.reports ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.rejecting() === p_r5.id ? 21 : 22);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.reports, " report", p_r5.reports === 1 ? "" : "s", "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25)(1, "span");
    \u0275\u0275text(2, "Tell them why (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 26);
    \u0275\u0275listener("input", function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_16_Template_textarea_input_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.note.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 27)(5, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_16_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.rejecting.set(null));
    });
    \u0275\u0275text(6, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 29);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_16_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.reviewSpotPhoto(p_r5, false));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", ctx_r1.defaultSpotPhotoNote)("value", ctx_r1.note());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Sending..." : "Not approved, tell them", " ");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "Approving adds it to the spot, credited to them (XP the first time they add one to this spot).");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 27)(3, "button", 32);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_17_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.reviewSpotPhoto(p_r5, true));
    });
    \u0275\u0275element(4, "app-icon", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_17_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startReject(p_r5));
    });
    \u0275\u0275text(7, "Not approved");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Approving..." : "Approve", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "a", 9);
    \u0275\u0275element(2, "img", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11)(4, "div", 12)(5, "a", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_10_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(11, "div", 18)(12, "span", 19);
    \u0275\u0275element(13, "app-icon", 20);
    \u0275\u0275text(14, " Waiting for approval");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_15_Template, 3, 3, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_16_Template, 9, 5)(17, CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Conditional_17_Template, 8, 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275styleProp("aspect-ratio", p_r5.width && p_r5.height ? p_r5.width + " / " + p_r5.height : null);
    \u0275\u0275property("src", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(15, _c0, p_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Photo of a spot \xB7 ", p_r5.title, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", p_r5.author.name, " \xB7 ", \u0275\u0275pipeBind2(9, 12, p_r5.createdAt, "d MMM, HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.caption ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 11);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.reports ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.rejecting() === p_r5.id ? 16 : 17);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.reports, " report", p_r5.reports === 1 ? "" : "s", "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25)(1, "span");
    \u0275\u0275text(2, "Tell them why (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 26);
    \u0275\u0275listener("input", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_16_Template_textarea_input_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.note.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 27)(5, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_16_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.rejecting.set(null));
    });
    \u0275\u0275text(6, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 29);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_16_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.review(p_r5, false));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", ctx_r1.defaultNote)("value", ctx_r1.note());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Sending..." : "Not approved, tell them", " ");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "Approving makes it public and counts as their verified visit. A great one can also go in the place's gallery, with their name (+50 XP for them).");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 27)(3, "button", 32);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_17_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r11);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.review(p_r5, true));
    });
    \u0275\u0275element(4, "app-icon", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 34);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_17_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.review(p_r5, true, true));
    });
    \u0275\u0275element(7, "app-icon", 35);
    \u0275\u0275text(8, " Approve + gallery ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_17_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r11);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startReject(p_r5));
    });
    \u0275\u0275text(10, "Not approved");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14)("stroke", 2.6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === p_r5.id ? "Approving..." : "Approve", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "a", 9);
    \u0275\u0275element(2, "img", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11)(4, "div", 12)(5, "a", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_10_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(11, "div", 18)(12, "span", 19);
    \u0275\u0275element(13, "app-icon", 20);
    \u0275\u0275text(14, " Waiting for approval");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_15_Template, 3, 3, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_16_Template, 9, 5)(17, CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Conditional_17_Template, 11, 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275styleProp("aspect-ratio", p_r5.width && p_r5.height ? p_r5.width + " / " + p_r5.height : null);
    \u0275\u0275property("src", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(15, _c1, p_r5.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.title(p_r5.slug));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", p_r5.author.name, " \xB7 ", \u0275\u0275pipeBind2(9, 12, p_r5.createdAt, "d MMM, HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.caption ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 11);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.reports ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.rejecting() === p_r5.id ? 16 : 17);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275element(1, "img", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("href", p_r5.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("src", p_r5.thumbUrl, \u0275\u0275sanitizeUrl);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(2, _c0, p_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Spot \xB7 ", p_r5.title, "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(2, _c0, p_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Photo of a spot \xB7 ", p_r5.title, "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(2, _c0, p_r5.spotId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Comment on ", p_r5.title, "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c1, p_r5.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.title(p_r5.slug));
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.body);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-star-rating", 40);
    \u0275\u0275template(1, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_11_Conditional_1_Template, 2, 1, "p", 17);
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("value", p_r5.rating)("size", 13);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.body ? 1 : -1);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.body);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.caption);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "app-icon", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.reports, " report", p_r5.reports === 1 ? "" : "s", "");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1, "Hidden");
    \u0275\u0275elementEnd();
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275element(1, "app-icon", 35);
    \u0275\u0275text(2, " In the gallery");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 11);
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const p_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.feature(p_r5, !p_r5.featured));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.featured ? "Remove from gallery" : "Add to gallery", " ");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 36);
    \u0275\u0275template(1, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_1_Template, 2, 2, "a", 37);
    \u0275\u0275elementStart(2, "div", 11)(3, "div", 12);
    \u0275\u0275template(4, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_4_Template, 2, 4, "a", 13)(5, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_5_Template, 2, 4, "a", 13)(6, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_6_Template, 2, 4, "a", 13)(7, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Case_7_Template, 2, 4, "a", 23);
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_11_Template, 2, 3)(12, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_12_Template, 2, 1, "p", 17)(13, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_13_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(14, "div", 18);
    \u0275\u0275template(15, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_15_Template, 3, 3, "span", 21)(16, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_16_Template, 2, 0, "span", 38)(17, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_17_Template, 3, 1, "span", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 27);
    \u0275\u0275template(19, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Conditional_19_Template, 2, 2, "button", 39);
    \u0275\u0275elementStart(20, "button", 28);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r12);
      const p_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setHidden(p_r5, !p_r5.hidden));
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 29);
    \u0275\u0275listener("click", function CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r12);
      const p_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.remove(p_r5));
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const p_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("is-hidden", p_r5.hidden);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.type === "photo" || p_r5.type === "spot" || p_r5.type === "spot_photo" ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_14_0 = p_r5.type) === "spot" ? 4 : tmp_14_0 === "spot_photo" ? 5 : tmp_14_0 === "comment" ? 6 : 7);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", p_r5.author.name, " \xB7 ", \u0275\u0275pipeBind2(10, 15, p_r5.createdAt, "d MMM, HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.type === "review" ? 11 : p_r5.type === "comment" ? 12 : p_r5.caption ? 13 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(p_r5.reports ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.hidden ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r5.type === "photo" && p_r5.featured ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(p_r5.type === "photo" && !p_r5.hidden ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r5.hidden ? "Show again" : "Hide", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === p_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.confirming() === p_r5.id ? "Tap again to delete" : "Delete", " ");
  }
}
function CommunityModerationComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CommunityModerationComponent_Conditional_10_For_2_Conditional_0_Template, 23, 23, "li", 7)(1, CommunityModerationComponent_Conditional_10_For_2_Conditional_1_Template, 18, 17, "li", 7)(2, CommunityModerationComponent_Conditional_10_For_2_Conditional_2_Template, 18, 17, "li", 7)(3, CommunityModerationComponent_Conditional_10_For_2_Conditional_3_Template, 24, 18, "li", 8);
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    \u0275\u0275conditional(p_r5.type === "spot" && p_r5.pending ? 0 : p_r5.type === "spot_photo" && p_r5.pending ? 1 : p_r5.type === "photo" && p_r5.pending ? 2 : 3);
  }
}
function CommunityModerationComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 5);
    \u0275\u0275repeaterCreate(1, CommunityModerationComponent_Conditional_10_For_2_Template, 4, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.visible());
  }
}
var DEFAULT_NOTE = "Photos need to show the place itself, taken by you. You are welcome to post another one.";
var DEFAULT_SPOT_NOTE = "Spots need a photo you took of a place in Malta worth visiting. You are welcome to add another one.";
var DEFAULT_SPOT_PHOTO_NOTE = "Photos of a spot need to be ones you took there. You are welcome to add another one.";
var TITLES = new Map(locations.map((l) => [l.slug, l.title]));
var CommunityModerationComponent = class _CommunityModerationComponent {
  constructor() {
    this.community = inject(CommunityService);
    this.flaggedCount = output();
    this.items = signal([]);
    this.loading = signal(true);
    this.failed = signal(false);
    this.showAll = signal(false);
    this.busy = signal(null);
    this.confirming = signal(null);
    this.rejecting = signal(null);
    this.note = signal("");
    this.defaultNote = DEFAULT_NOTE;
    this.defaultSpotNote = DEFAULT_SPOT_NOTE;
    this.defaultSpotPhotoNote = DEFAULT_SPOT_PHOTO_NOTE;
    this.spotName = signal({});
    this.flagged = computed(() => this.items().filter((p) => this.isWaiting(p) || p.reports > 0 || p.hidden));
    this.visible = computed(() => this.showAll() ? this.items() : this.flagged());
    this.actionError = signal(null);
  }
  ngOnInit() {
    void this.load();
  }
  fail(e, what) {
    this.actionError.set(`${what} did not work: ${e instanceof CommunityError ? e.message : "try again."}`);
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      this.failed.set(false);
      try {
        this.items.set(yield this.community.adminQueue());
        this.flaggedCount.emit(this.flagged().length);
      } catch {
        this.failed.set(true);
      } finally {
        this.loading.set(false);
      }
    });
  }
  title(slug) {
    return TITLES.get(slug) ?? slug;
  }
  mapsUrl(lat, lon) {
    return googleMapsPinUrl(lat, lon);
  }
  setSpotName(id, name) {
    this.spotName.update((m) => __spreadProps(__spreadValues({}, m), { [id]: name }));
  }
  /** Approve: on everyone's map under the name given (or theirs), with its XP. Not approved: removed, and told why. */
  reviewSpot(p, approve) {
    return __async(this, null, function* () {
      if (p.type !== "spot")
        return;
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        const name = this.spotName()[p.id] ?? "";
        const { title } = yield this.community.adminReviewSpot(p.id, approve, approve ? "" : this.note().trim(), approve ? name : "");
        this.rejecting.set(null);
        if (approve)
          this.items.update((list) => list.map((x) => x.id === p.id && x.type === "spot" ? __spreadProps(__spreadValues({}, x), { pending: false, title: title ?? x.title }) : x));
        else
          this.items.update((list) => list.filter((x) => !(x.id === p.id && x.type === "spot")));
        this.flaggedCount.emit(this.flagged().length);
      } catch (e) {
        this.fail(e, approve ? "Approving the spot" : "Refusing the spot");
      } finally {
        this.busy.set(null);
      }
    });
  }
  /** A waiting spot that looks like a copy starts with a note that sends its author to the right page. */
  startReject(p) {
    this.note.set(p.type !== "spot" ? "" : p.nearSpot ? `${p.nearSpot.title} is already on the map. Open it and add your photo there: it shows with your name, and earns XP once approved.` : p.atPlace ? `This is ${p.atPlace.title}, already on the map. Add your photo on its page, where it also counts as your visit.` : "");
    this.rejecting.set(p.id);
  }
  /** Approve: on the spot, credited, with its XP. Not approved: removed, and told why. */
  reviewSpotPhoto(p, approve) {
    return __async(this, null, function* () {
      if (p.type !== "spot_photo")
        return;
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        yield this.community.adminReviewSpotPhoto(p.id, approve, approve ? "" : this.note().trim());
        this.rejecting.set(null);
        if (approve)
          this.items.update((list) => list.map((x) => x.id === p.id && x.type === "spot_photo" ? __spreadProps(__spreadValues({}, x), { pending: false }) : x));
        else
          this.items.update((list) => list.filter((x) => !(x.id === p.id && x.type === "spot_photo")));
        this.flaggedCount.emit(this.flagged().length);
      } catch (e) {
        this.fail(e, approve ? "Approving the photo" : "Refusing the photo");
      } finally {
        this.busy.set(null);
      }
    });
  }
  /**
   * Approve: public, verified visit, XP, and the explorer is told (`feature`: in the place's
   * gallery too). Not approved: removed, and told why.
   */
  review(p, approve, feature = false) {
    return __async(this, null, function* () {
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        yield this.community.adminReviewPhoto(p.id, approve, approve ? "" : this.note().trim(), feature);
        this.rejecting.set(null);
        if (approve)
          this.items.update((list) => list.map((x) => x.id === p.id && x.type === "photo" ? __spreadProps(__spreadValues({}, x), { pending: false, featured: feature }) : x));
        else
          this.items.update((list) => list.filter((x) => !(x.id === p.id && x.type === "photo")));
        this.flaggedCount.emit(this.flagged().length);
      } catch (e) {
        this.fail(e, approve ? "Approving the photo" : "Refusing the photo");
      } finally {
        this.busy.set(null);
      }
    });
  }
  /** In or out of the place's gallery, where it shows with the author's name. */
  feature(p, featured) {
    return __async(this, null, function* () {
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        yield this.community.adminFeaturePhoto(p.id, featured);
        this.items.update((list) => list.map((x) => x.id === p.id && x.type === "photo" ? __spreadProps(__spreadValues({}, x), { featured }) : x));
      } catch (e) {
        this.fail(e, featured ? "Adding to the gallery" : "Removing from the gallery");
      } finally {
        this.busy.set(null);
      }
    });
  }
  isWaiting(p) {
    return (p.type === "photo" || p.type === "spot" || p.type === "spot_photo") && p.pending;
  }
  setHidden(p, hidden) {
    return __async(this, null, function* () {
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        yield this.community.adminSetHidden(p.type, p.id, hidden);
        this.patch(p, { hidden, reports: hidden ? p.reports : 0 });
      } catch (e) {
        this.fail(e, hidden ? "Hiding the post" : "Showing the post again");
      } finally {
        this.busy.set(null);
      }
    });
  }
  // Two taps: the first arms the delete (confirming), the second calls delete_post (which also takes back the XP).
  remove(p) {
    return __async(this, null, function* () {
      if (this.confirming() !== p.id) {
        this.confirming.set(p.id);
        return;
      }
      this.confirming.set(null);
      this.busy.set(p.id);
      this.actionError.set(null);
      try {
        yield this.community.deletePost(p.type, p.id);
        this.items.update((list) => list.filter((x) => !(x.id === p.id && x.type === p.type)));
        this.flaggedCount.emit(this.flagged().length);
      } catch (e) {
        this.fail(e, "Deleting the post");
      } finally {
        this.busy.set(null);
      }
    });
  }
  patch(p, change) {
    this.items.update((list) => list.map((x) => x.id === p.id && x.type === p.type ? __spreadValues(__spreadValues({}, x), change) : x));
    this.flaggedCount.emit(this.flagged().length);
  }
  static {
    this.\u0275fac = function CommunityModerationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CommunityModerationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CommunityModerationComponent, selectors: [["app-community-moderation"]], outputs: { flaggedCount: "flaggedCount" }, decls: 11, vars: 8, consts: [[1, "cm"], ["role", "group", "aria-label", "Which posts", 1, "cm__seg"], ["type", "button", 3, "click"], ["role", "alert", 1, "cm__note", "cm__note--error"], [1, "cm__note"], [1, "cm__list"], ["type", "button", 1, "cm__link", 3, "click"], [1, "cm__item", "cm__item--waiting"], [1, "cm__item", 3, "is-hidden"], ["target", "_blank", "rel", "noopener", "title", "Open full size", 1, "cm__big", 3, "href"], ["alt", "", "loading", "lazy", 3, "src"], [1, "cm__body"], [1, "cm__meta"], ["routerLink", "/malta/spot", 3, "queryParams"], ["target", "_blank", "rel", "noopener", 1, "cm__where", 3, "href"], ["name", "pin", 3, "size"], [1, "cm__dup"], [1, "cm__text"], [1, "cm__flags"], [1, "cm__flag", "cm__flag--wait"], ["name", "clock", 3, "size"], [1, "cm__flag", "cm__flag--warn"], ["name", "info", 3, "size"], [3, "routerLink"], ["name", "flag", 3, "size"], [1, "cm__why"], ["rows", "3", "maxlength", "300", 3, "input", "placeholder", "value"], [1, "cm__actions"], ["type", "button", 1, "cm__btn", 3, "click", "disabled"], ["type", "button", 1, "cm__btn", "cm__btn--danger", 3, "click", "disabled"], ["type", "text", "maxlength", "60", 3, "input", "placeholder", "value"], [1, "cm__hint"], ["type", "button", 1, "cm__btn", "cm__btn--approve", 3, "click", "disabled"], ["name", "check", 3, "size", "stroke"], ["type", "button", 1, "cm__btn", "cm__btn--gallery", 3, "click", "disabled"], ["name", "sparkles", 3, "size"], [1, "cm__item"], ["target", "_blank", "rel", "noopener", 1, "cm__photo", 3, "href"], [1, "cm__flag"], ["type", "button", 1, "cm__btn", 3, "disabled"], [3, "value", "size"]], template: function CommunityModerationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function CommunityModerationComponent_Template_button_click_2_listener() {
          return ctx.showAll.set(false);
        });
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275listener("click", function CommunityModerationComponent_Template_button_click_4_listener() {
          return ctx.showAll.set(true);
        });
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, CommunityModerationComponent_Conditional_6_Template, 2, 1, "p", 3)(7, CommunityModerationComponent_Conditional_7_Template, 2, 0, "p", 4)(8, CommunityModerationComponent_Conditional_8_Template, 4, 0, "p", 4)(9, CommunityModerationComponent_Conditional_9_Template, 2, 1, "p", 4)(10, CommunityModerationComponent_Conditional_10_Template, 3, 0, "ul", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_4_0;
        \u0275\u0275advance(2);
        \u0275\u0275classProp("on", !ctx.showAll());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1("Needs a look (", ctx.flagged().length, ")");
        \u0275\u0275advance();
        \u0275\u0275classProp("on", ctx.showAll());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1("All posts (", ctx.items().length, ")");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_4_0 = ctx.actionError()) ? 6 : -1, tmp_4_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 7 : ctx.failed() ? 8 : !ctx.visible().length ? 9 : 10);
      }
    }, dependencies: [DatePipe, RouterLink, IconComponent, StarRatingComponent], styles: ["\n\n.cm[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n}\n.cm__seg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  padding: 3px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n}\n.cm__seg[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 34px;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n}\n.cm__seg[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-base);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.cm__note[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  font-size: 13px;\n  color: var(--color-text-muted);\n}\n.cm__note--error[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  font-weight: 600;\n}\n.cm__link[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 0;\n  font: inherit;\n  color: var(--color-primary-deep);\n  font-weight: 600;\n  cursor: pointer;\n}\n.cm__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cm__item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 12px;\n  border: 1px solid var(--color-border);\n  border-radius: 14px;\n  background: var(--color-bg);\n}\n.cm__item.is-hidden[_ngcontent-%COMP%] {\n  background: var(--color-bg-light);\n}\n.cm__photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 72px;\n  height: 72px;\n  border-radius: 10px;\n  object-fit: cover;\n}\n.cm__body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.cm__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.cm__meta[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  text-decoration: none;\n}\n.cm__text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n  overflow-wrap: anywhere;\n}\n.cm__flags[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.cm__dup[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 0;\n  padding: 8px 10px;\n  border-radius: 10px;\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n  font-size: 12.5px;\n  line-height: 1.45;\n}\n.cm__dup[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.cm__dup[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n  font-weight: 700;\n}\n.cm__flag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: var(--color-bg-muted);\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--color-text-muted);\n}\n.cm__flag--warn[_ngcontent-%COMP%] {\n  background: #fdecec;\n  color: #b42318;\n}\n.cm__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.cm__btn[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  cursor: pointer;\n}\n.cm__btn--danger[_ngcontent-%COMP%] {\n  border-color: #f3c4c0;\n  color: #b42318;\n}\n.cm__btn--approve[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n}\n.cm__btn--gallery[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border-color: var(--color-primary);\n  color: var(--color-primary-deep);\n}\n.cm__item--waiting[_ngcontent-%COMP%] {\n  flex-direction: column;\n  border-color: var(--color-primary);\n}\n.cm__big[_ngcontent-%COMP%] {\n  display: block;\n}\n.cm__big[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-height: 340px;\n  object-fit: contain;\n  border-radius: 10px;\n  background: var(--color-bg-muted);\n}\n.cm__flag--wait[_ngcontent-%COMP%] {\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n}\n.cm__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-text-muted);\n}\n.cm__why[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.cm__why[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid var(--color-border);\n  border-radius: 10px;\n  font: inherit;\n  font-size: 16px;\n  font-weight: 400;\n  line-height: 1.4;\n  resize: vertical;\n  color: var(--color-text-base);\n}\n.cm__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: progress;\n}\n.cm__meta[_ngcontent-%COMP%]   a.cm__where[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-primary-deep);\n}\n.cm__why[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  min-height: 40px;\n  padding: 0 10px;\n  border: 1px solid var(--color-border);\n  border-radius: 10px;\n  font: inherit;\n  font-size: 16px;\n  font-weight: 400;\n  color: var(--color-text-base);\n}\n/*# sourceMappingURL=community-moderation.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CommunityModerationComponent, { className: "CommunityModerationComponent", filePath: "src/app/map/pages/admin/community-moderation/community-moderation.component.ts", lineNumber: 292 });
})();

// src/app/map/pages/admin/admin-panel.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function AdminPanelComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.communityFlagged());
  }
}
function AdminPanelComponent_Conditional_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.reports().length);
  }
}
function AdminPanelComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.adminView.set("groups"));
    });
    \u0275\u0275text(1, "Groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 3);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_6_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.adminView.set("users"));
    });
    \u0275\u0275text(3, "Users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 3);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_6_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.adminView.set("reports");
      return \u0275\u0275resetView(ctx_r0.loadReports());
    });
    \u0275\u0275text(5, " Reports ");
    \u0275\u0275template(6, AdminPanelComponent_Conditional_6_Conditional_6_Template, 2, 1, "span", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ap-tab--active", ctx_r0.adminView() === "groups");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("ap-tab--active", ctx_r0.adminView() === "users");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("ap-tab--active", ctx_r0.adminView() === "reports");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.reports().length ? 6 : -1);
  }
}
function AdminPanelComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-community-moderation", 6);
    \u0275\u0275listener("flaggedCount", function AdminPanelComponent_Conditional_9_Template_app_community_moderation_flaggedCount_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.communityFlagged.set($event));
    });
    \u0275\u0275elementEnd();
  }
}
function AdminPanelComponent_Conditional_10_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.migrateResult());
  }
}
function AdminPanelComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 7);
    \u0275\u0275text(2, "Data maintenance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 8)(4, "div", 9)(5, "span", 10);
    \u0275\u0275text(6, "Fix groups data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 11);
    \u0275\u0275text(8, "Backfill leaderIsAdmin + completedAt on all group docs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 12);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_10_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.runMigration());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, AdminPanelComponent_Conditional_10_Conditional_11_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.migrating());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.migrating() ? "Updating\u2026" : "Run", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.migrateResult() ? 11 : -1);
  }
}
function AdminPanelComponent_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.activateResult());
  }
}
function AdminPanelComponent_Conditional_11_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.guideResult());
  }
}
function AdminPanelComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 7);
    \u0275\u0275text(2, "Early access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 14);
    \u0275\u0275text(4, "Enter the user's email to grant Groups access. Takes effect on their next login.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15)(6, "input", 16);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_11_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateEmail.set($event));
    })("keydown.enter", function AdminPanelComponent_Conditional_11_Template_input_keydown_enter_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateGroupsForUser());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_11_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateGroupsForUser());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, AdminPanelComponent_Conditional_11_Conditional_9_Template, 2, 1, "p", 13);
    \u0275\u0275elementStart(10, "p", 18);
    \u0275\u0275text(11, "Grant guide role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 14);
    \u0275\u0275text(13, "Guides can set a price on their group tours. Takes effect on their next login.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 15)(15, "input", 16);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_11_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.guideEmail.set($event));
    })("keydown.enter", function AdminPanelComponent_Conditional_11_Template_input_keydown_enter_15_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateGuideForUser());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 17);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_11_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateGuideForUser());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, AdminPanelComponent_Conditional_11_Conditional_18_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", ctx_r0.activateEmail());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.activating() || !ctx_r0.activateEmail().trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.activating() ? "\u2026" : "Activate", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.activateResult() ? 9 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", ctx_r0.guideEmail());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.activatingGuide() || !ctx_r0.guideEmail().trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.activatingGuide() ? "\u2026" : "Grant", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.guideResult() ? 18 : -1);
  }
}
function AdminPanelComponent_Conditional_12_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.notifResult());
  }
}
function AdminPanelComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 7);
    \u0275\u0275text(2, "Send notification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 14);
    \u0275\u0275text(4, "Leave target email blank to broadcast to all users.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 19);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifType.set($event));
    });
    \u0275\u0275elementStart(6, "option", 20);
    \u0275\u0275text(7, "Announcement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "option", 21);
    \u0275\u0275text(9, "Info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 22);
    \u0275\u0275text(11, "New location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 23);
    \u0275\u0275text(13, "Deal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option", 24);
    \u0275\u0275text(15, "Achievement");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "input", 25);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifTitle.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "textarea", 26);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_textarea_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifBody.set($event));
    });
    \u0275\u0275text(18, "            ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 27);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifTarget.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 28);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifActionUrl.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 29);
    \u0275\u0275listener("ngModelChange", function AdminPanelComponent_Conditional_12_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.notifActionLabel.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 30);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_12_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.sendNotification());
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AdminPanelComponent_Conditional_12_Conditional_24_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r0.notifType());
    \u0275\u0275advance(11);
    \u0275\u0275property("ngModel", ctx_r0.notifTitle());
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.notifBody());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.notifTarget());
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.notifActionUrl());
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.notifActionLabel());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.notifSending() || !ctx_r0.notifTitle().trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.notifSending() ? "Sending\u2026" : "Send", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.notifResult() ? 24 : -1);
  }
}
function AdminPanelComponent_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function AdminPanelComponent_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1, "No reports. All clear.");
    \u0275\u0275elementEnd();
  }
}
function AdminPanelComponent_Conditional_13_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 35);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 36);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 37);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 38)(12, "button", 39);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_13_Conditional_5_For_2_Template_button_click_12_listener() {
      const r_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.dismissReport(r_r8.id));
    });
    \u0275\u0275text(13, "Dismiss");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 40);
    \u0275\u0275listener("click", function AdminPanelComponent_Conditional_13_Conditional_5_For_2_Template_button_click_14_listener() {
      const r_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.deleteReportedMessage(r_r8));
    });
    \u0275\u0275text(15, "Delete message");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r8.group_title || r_r8.group_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 4, r_r8.created_at, "d MMM \xB7 HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1('"', r_r8.message_text, '"');
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Reported by ", r_r8.reporter_name, "");
  }
}
function AdminPanelComponent_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, AdminPanelComponent_Conditional_13_Conditional_5_For_2_Template, 16, 7, "div", 32, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.reports());
  }
}
function AdminPanelComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 7);
    \u0275\u0275text(2, "Reported messages");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AdminPanelComponent_Conditional_13_Conditional_3_Template, 2, 0, "p", 14)(4, AdminPanelComponent_Conditional_13_Conditional_4_Template, 2, 0, "p", 14)(5, AdminPanelComponent_Conditional_13_Conditional_5_Template, 3, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.reportsLoading() ? 3 : ctx_r0.reports().length === 0 ? 4 : 5);
  }
}
var AdminPanelComponent = class _AdminPanelComponent {
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.router = inject(Router);
    this.bridge = inject(MapBridgeService);
    this.seo = inject(SeoService);
    this.destroyRef = inject(DestroyRef);
    this.groupsService = inject(GroupsService);
    this.adminView = signal("community");
    this.groupsOn = FEATURES.GROUPS;
    this.communityFlagged = signal(0);
    this.migrating = signal(false);
    this.migrateResult = signal(null);
    this.activating = signal(false);
    this.activateEmail = signal("");
    this.activateResult = signal(null);
    this.activatingGuide = signal(false);
    this.guideEmail = signal("");
    this.guideResult = signal(null);
    this.reports = signal([]);
    this.reportsLoading = signal(false);
    this.notifType = signal("announcement");
    this.notifTitle = signal("");
    this.notifBody = signal("");
    this.notifTarget = signal("");
    this.notifActionUrl = signal("");
    this.notifActionLabel = signal("");
    this.notifSending = signal(false);
    this.notifResult = signal(null);
  }
  ngOnInit() {
    this.seo.setPage("admin");
    if (!isPlatformBrowser(this.platformId))
      return;
    this.bridge.enterPanelMode([]);
    this.bridge.floatingBackBtn.set(null);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.router.navigate(["/malta/locations", loc.slug]);
    });
  }
  // One-time data fix button. The screen says it backfills leaderIsAdmin and completedAt, but GroupsService.migrateCompletedAt only fills groups.completed_at from updated_at for completed groups; it counts a row even if its update failed.
  runMigration() {
    return __async(this, null, function* () {
      this.migrating.set(true);
      this.migrateResult.set(null);
      try {
        const completedAtCount = yield this.groupsService.migrateCompletedAt();
        const parts = [];
        if (completedAtCount > 0)
          parts.push(`${completedAtCount} completedAt backfilled`);
        this.migrateResult.set(parts.length ? `Done: ${parts.join(", ")}.` : "Nothing to fix, all data is up to date.");
      } catch (e) {
        this.migrateResult.set(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
      } finally {
        this.migrating.set(false);
      }
    });
  }
  loadReports() {
    return __async(this, null, function* () {
      if (this.reportsLoading())
        return;
      this.reportsLoading.set(true);
      try {
        this.reports.set(yield this.groupsService.fetchReports());
      } finally {
        this.reportsLoading.set(false);
      }
    });
  }
  // dismissReport / deleteReportedMessage: GroupsService ignores the result of its delete calls, so the row leaves this list even if the server refused (RLS); it would reappear on the next load.
  dismissReport(reportId) {
    return __async(this, null, function* () {
      yield this.groupsService.dismissReport(reportId);
      this.reports.update((rs) => rs.filter((r) => r.id !== reportId));
    });
  }
  deleteReportedMessage(r) {
    return __async(this, null, function* () {
      yield this.groupsService.deleteReportedMessage(r.group_id, r.message_id, r.id);
      this.reports.update((rs) => rs.filter((x) => x.id !== r.id));
    });
  }
  activateGroupsForUser() {
    return __async(this, null, function* () {
      const email = this.activateEmail().trim();
      if (!email)
        return;
      this.activating.set(true);
      this.activateResult.set(null);
      try {
        const result = yield this.groupsService.activateGroupsAccess(email);
        if (result === "not_found") {
          this.activateResult.set("No user found with that email.");
        } else {
          this.activateResult.set(`Groups activated for ${email}`);
          this.activateEmail.set("");
        }
      } catch (e) {
        this.activateResult.set(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
      } finally {
        this.activating.set(false);
      }
    });
  }
  activateGuideForUser() {
    return __async(this, null, function* () {
      const email = this.guideEmail().trim();
      if (!email)
        return;
      this.activatingGuide.set(true);
      this.guideResult.set(null);
      try {
        const result = yield this.groupsService.activateGuideRole(email);
        if (result === "not_found") {
          this.guideResult.set("No user found with that email.");
        } else {
          this.guideResult.set(`Guide role granted to ${email}`);
          this.guideEmail.set("");
        }
      } catch (e) {
        this.guideResult.set(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
      } finally {
        this.activatingGuide.set(false);
      }
    });
  }
  // Empty target = broadcast to every user (p_target_user null). A target email is turned into users.id first (readable only by admins under RLS). The RPC admin_create_notification re-checks is_admin() on the server.
  sendNotification() {
    return __async(this, null, function* () {
      const title = this.notifTitle().trim();
      if (!title)
        return;
      this.notifSending.set(true);
      this.notifResult.set(null);
      try {
        let targetUserId = null;
        const email = this.notifTarget().trim();
        if (email) {
          const { data } = yield supabase.from("users").select("id").eq("email", email).maybeSingle();
          if (!data) {
            this.notifResult.set("No user found with that email.");
            return;
          }
          targetUserId = data["id"];
        }
        const { error } = yield supabase.rpc("admin_create_notification", {
          p_type: this.notifType(),
          p_title: title,
          p_body: this.notifBody().trim() || null,
          p_target_user: targetUserId,
          p_action_url: this.notifActionUrl().trim() || null,
          p_action_label: this.notifActionLabel().trim() || null,
          p_image_url: null,
          p_expires_at: null
        });
        if (error)
          throw error;
        this.notifResult.set(targetUserId ? `Notification sent to ${email}` : "Broadcast sent to all users");
        this.notifTitle.set("");
        this.notifBody.set("");
        this.notifTarget.set("");
        this.notifActionUrl.set("");
        this.notifActionLabel.set("");
      } catch (e) {
        this.notifResult.set(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
      } finally {
        this.notifSending.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function AdminPanelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminPanelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminPanelComponent, selectors: [["app-admin-panel"]], decls: 14, vars: 11, consts: [["title", "Admin Panel", 3, "closeRequested"], [1, "ap-content"], [1, "ap-tabs"], [1, "ap-tab", 3, "click"], [1, "ap-tab__badge"], [1, "ap-view"], [3, "flaggedCount"], [1, "ap-view__title"], [1, "ap-action"], [1, "ap-action__info"], [1, "ap-action__label"], [1, "ap-action__desc"], [1, "ap-action__btn", 3, "click", "disabled"], [1, "ap-result"], [1, "ap-view__desc"], [1, "ap-input-row"], ["type", "email", "placeholder", "user@email.com", 1, "ap-email-input", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "ap-submit-btn", 3, "click", "disabled"], [1, "ap-view__title", 2, "margin-top", "20px"], [1, "ap-email-input", 2, "height", "38px", 3, "ngModelChange", "ngModel"], ["value", "announcement"], ["value", "info"], ["value", "new_location"], ["value", "deal"], ["value", "achievement"], ["type", "text", "placeholder", "Title *", 1, "ap-email-input", 3, "ngModelChange", "ngModel"], ["rows", "4", "placeholder", "Body (HTML supported)", 1, "ap-email-input", 2, "height", "auto", "padding", "9px 12px", "resize", "vertical", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "Target email (blank = everyone)", 1, "ap-email-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Action URL (e.g. /malta/locations/babu-valley)", 1, "ap-email-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Action label (e.g. View location)", 1, "ap-email-input", 3, "ngModelChange", "ngModel"], [1, "ap-submit-btn", 2, "align-self", "flex-start", "padding", "9px 20px", 3, "click", "disabled"], [1, "ap-reports"], [1, "ap-report"], [1, "ap-report__meta"], [1, "ap-report__group"], [1, "ap-report__time"], [1, "ap-report__text"], [1, "ap-report__reporter"], [1, "ap-report__actions"], [1, "ap-report__btn", "ap-report__btn--dismiss", 3, "click"], [1, "ap-report__btn", "ap-report__btn--delete", 3, "click"]], template: function AdminPanelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function AdminPanelComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.router.navigate(["/malta"]);
        });
        \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "button", 3);
        \u0275\u0275listener("click", function AdminPanelComponent_Template_button_click_3_listener() {
          return ctx.adminView.set("community");
        });
        \u0275\u0275text(4, " Community ");
        \u0275\u0275template(5, AdminPanelComponent_Conditional_5_Template, 2, 1, "span", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, AdminPanelComponent_Conditional_6_Template, 7, 7);
        \u0275\u0275elementStart(7, "button", 3);
        \u0275\u0275listener("click", function AdminPanelComponent_Template_button_click_7_listener() {
          return ctx.adminView.set("notifications");
        });
        \u0275\u0275text(8, "Notify");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, AdminPanelComponent_Conditional_9_Template, 1, 0, "app-community-moderation")(10, AdminPanelComponent_Conditional_10_Template, 12, 3, "div", 5)(11, AdminPanelComponent_Conditional_11_Template, 19, 8, "div", 5)(12, AdminPanelComponent_Conditional_12_Template, 25, 9, "div", 5)(13, AdminPanelComponent_Conditional_13_Template, 6, 1, "div", 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275classProp("ap-tab--active", ctx.adminView() === "community");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.communityFlagged() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.groupsOn ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("ap-tab--active", ctx.adminView() === "notifications");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.adminView() === "community" ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.adminView() === "groups" ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.adminView() === "users" ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.adminView() === "notifications" ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.adminView() === "reports" ? 13 : -1);
      }
    }, dependencies: [CommonModule, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, PanelShellComponent, CommunityModerationComponent], styles: ["\n\n.ap-content[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.ap-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  overflow-x: auto;\n  scrollbar-width: none;\n  border-bottom: 1px solid var(--color-border);\n  background: var(--color-bg-light);\n}\n.ap-tab[_ngcontent-%COMP%] {\n  flex: 1 0 auto;\n  padding: 12px 12px;\n  white-space: nowrap;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-muted);\n  background: none;\n  border: none;\n  border-bottom: 2px solid transparent;\n  cursor: pointer;\n  transition: all var(--transition);\n}\n.ap-tab[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-secondary);\n  background: var(--color-bg-muted);\n}\n.ap-tab--active[_ngcontent-%COMP%] {\n  color: var(--color-text-base);\n  background: var(--color-bg);\n  border-bottom-color: var(--color-primary);\n}\n.ap-view[_ngcontent-%COMP%] {\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.ap-view__title[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.07em;\n  color: var(--color-text-muted);\n  margin: 0;\n}\n.ap-view__desc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-text-muted);\n  line-height: 1.5;\n  margin: 0;\n}\n.ap-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n}\n.ap-action__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n.ap-action__label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n}\n.ap-action__desc[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--color-text-muted);\n}\n.ap-action__btn[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  font-size: 12.5px;\n  font-weight: 600;\n  border-radius: var(--radius-md);\n  border: 1px solid var(--color-border);\n  background: var(--color-bg);\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background var(--transition);\n}\n.ap-action__btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-bg-muted);\n}\n.ap-action__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.ap-input-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.ap-email-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: 9px 12px;\n  font-size: 13px;\n  font-family: inherit;\n  color: var(--color-text-base);\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  outline: none;\n}\n.ap-email-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-primary);\n}\n.ap-email-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-text-light);\n}\n.ap-submit-btn[_ngcontent-%COMP%] {\n  padding: 9px 16px;\n  font-size: 13px;\n  font-weight: 700;\n  border-radius: var(--radius-md);\n  border: none;\n  background: var(--color-primary);\n  color: #fff;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: opacity var(--transition);\n}\n.ap-submit-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n}\n.ap-submit-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.ap-result[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-text-secondary);\n  margin: 0;\n  padding: 10px 14px;\n  background: var(--color-bg-light);\n  border-radius: var(--radius-md);\n  border: 1px solid var(--color-border);\n}\n.ap-tab__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 8px;\n  background: #ef4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 700;\n  margin-left: 5px;\n  line-height: 1;\n}\n.ap-reports[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.ap-report[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 14px;\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n}\n.ap-report__meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n}\n.ap-report__group[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--color-text-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ap-report__time[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  color: var(--color-text-light);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.ap-report__text[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-base);\n  margin: 0;\n  line-height: 1.45;\n  word-break: break-word;\n}\n.ap-report__reporter[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-text-muted);\n  margin: 0;\n}\n.ap-report__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 7px;\n  margin-top: 2px;\n}\n.ap-report__btn[_ngcontent-%COMP%] {\n  padding: 5px 12px;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: var(--radius-md);\n  border: 1px solid var(--color-border);\n  cursor: pointer;\n  transition: opacity var(--transition);\n}\n.ap-report__btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.ap-report__btn--dismiss[_ngcontent-%COMP%] {\n  background: var(--color-bg);\n  color: var(--color-text-secondary);\n}\n.ap-report__btn--delete[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n  border-color: #fecaca;\n}\n/*# sourceMappingURL=admin-panel.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminPanelComponent, { className: "AdminPanelComponent", filePath: "src/app/map/pages/admin/admin-panel.component.ts", lineNumber: 450 });
})();
export {
  AdminPanelComponent
};
//# sourceMappingURL=chunk-TTZ56OOL.js.map
