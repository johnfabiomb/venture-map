import {
  TagMatesComponent,
  TogetherSheetComponent
} from "./chunk-UAVUZNHQ.js";
import {
  spotAt
} from "./chunk-N2CEEMHO.js";
import "./chunk-ZKEIOEUI.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  DEFAULT_PICK_LABEL,
  MapBridgeService,
  inMalta,
  placeAt
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
import "./chunk-T22XEAAA.js";
import "./chunk-3BPSI5JX.js";
import {
  CommunityService
} from "./chunk-XJASCQBA.js";
import "./chunk-UPGHHYZC.js";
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
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/core/utils/photo-gps.util.ts
function photoGps(file) {
  return __async(this, null, function* () {
    try {
      const view = new DataView(yield file.slice(0, HEAD_BYTES).arrayBuffer());
      return readJpegGps(view);
    } catch {
      return null;
    }
  });
}
var HEAD_BYTES = 256 * 1024;
var TAG_GPS_IFD = 34853;
var TAG_LAT_REF = 1;
var TAG_LAT = 2;
var TAG_LON_REF = 3;
var TAG_LON = 4;
function readJpegGps(view) {
  if (view.byteLength < 4 || view.getUint16(0) !== 65496)
    return null;
  let offset = 2;
  while (offset + 4 <= view.byteLength) {
    const marker = view.getUint16(offset);
    const size = view.getUint16(offset + 2);
    if ((marker & 65280) !== 65280 || size < 2)
      return null;
    if (marker === 65505 && offset + 10 <= view.byteLength && view.getUint32(offset + 4) === 1165519206 && view.getUint16(offset + 8) === 0) {
      return readTiffGps(view, offset + 10);
    }
    if (marker === 65498)
      return null;
    offset += 2 + size;
  }
  return null;
}
function readTiffGps(view, tiff) {
  const little = view.getUint16(tiff) === 18761;
  const u16 = (at) => view.getUint16(at, little);
  const u32 = (at) => view.getUint32(at, little);
  const entries = (ifd) => {
    const out = /* @__PURE__ */ new Map();
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const at = ifd + 2 + i * 12;
      out.set(u16(at), at);
    }
    return out;
  };
  const ifd0 = entries(tiff + u32(tiff + 4));
  const gpsAt = ifd0.get(TAG_GPS_IFD);
  if (gpsAt === void 0)
    return null;
  const gps = entries(tiff + u32(gpsAt + 8));
  const ref = (tag) => {
    const at = gps.get(tag);
    return at === void 0 ? "" : String.fromCharCode(view.getUint8(at + 8));
  };
  const degrees = (tag) => {
    const at = gps.get(tag);
    if (at === void 0 || u16(at + 2) !== 5 || u32(at + 4) !== 3)
      return null;
    const data = tiff + u32(at + 8);
    const part = (i) => {
      const den = u32(data + i * 8 + 4);
      return den ? u32(data + i * 8) / den : 0;
    };
    return part(0) + part(1) / 60 + part(2) / 3600;
  };
  const lat = degrees(TAG_LAT);
  const lon = degrees(TAG_LON);
  if (lat === null || lon === null || lat === 0 && lon === 0)
    return null;
  return {
    lat: ref(TAG_LAT_REF) === "S" ? -lat : lat,
    lon: ref(TAG_LON_REF) === "W" ? -lon : lon
  };
}

// src/app/map/features/spots/add-spot/add-spot.component.ts
var _c0 = (a0) => ({ id: a0 });
var _c1 = (a0) => ["/malta/locations", a0];
var _c2 = () => ({ been: 1 });
function AddSpotComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "Your spot is on its way");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "It's on your map now, marked waiting. Once it's approved everyone sees it, credited to you, and you earn ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ".");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("+", ctx_r1.spotXp(), " XP");
  }
}
function AddSpotComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "Your spot is on the map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Everyone can see it now, credited to you.");
    \u0275\u0275elementEnd();
  }
}
function AddSpotComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_1_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendOpen.set(true));
    });
    \u0275\u0275element(1, "app-icon", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.tags().length === 1 && !ctx_r1.tags()[0].mate ? "Send your friend the invite" : "Send your mates the link", " ");
  }
}
function AddSpotComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AddSpotComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 5);
    \u0275\u0275element(2, "app-icon", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AddSpotComponent_Conditional_1_Conditional_3_Template, 7, 1)(4, AddSpotComponent_Conditional_1_Conditional_4_Template, 4, 0)(5, AddSpotComponent_Conditional_1_Conditional_5_Template, 3, 2, "button", 7)(6, AddSpotComponent_Conditional_1_Conditional_6_Template, 2, 1, "p", 8);
    \u0275\u0275elementStart(7, "a", 9);
    \u0275\u0275text(8, "See your spot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 10);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.another());
    });
    \u0275\u0275element(10, "app-icon", 11);
    \u0275\u0275text(11, " Add another");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 30);
    \u0275\u0275advance();
    \u0275\u0275conditional(a_r4.pending ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tags().length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("as-btn--primary", !ctx_r1.tags().length);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(8, _c0, a_r4.id));
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
  }
}
function AddSpotComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "app-icon", 37);
    \u0275\u0275elementStart(2, "span")(3, "button", 38);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Conditional_3_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.signIn());
    });
    \u0275\u0275text(4, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " first, so nothing you fill in is lost. It's free and takes ten seconds.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function AddSpotComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 39);
    \u0275\u0275elementStart(1, "span", 40);
    \u0275\u0275element(2, "app-icon", 41);
    \u0275\u0275text(3, " Change photo");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
  }
}
function AddSpotComponent_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275element(1, "app-icon", 41);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Choose a photo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "One you took there yourself");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 28);
  }
}
function AddSpotComponent_Conditional_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "app-icon", 43);
    \u0275\u0275elementStart(2, "span", 44)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("as-where--bad", ctx_r1.outside());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.outside() ? "Outside Malta" : "Pinned on the map");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.outside() ? "Spots need to be in Malta, Gozo or Comino." : ctx_r1.sourceLabel());
  }
}
function AddSpotComponent_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1, "Put the pin where the spot is: tap the map, or use where you are if you're there now.");
    \u0275\u0275elementEnd();
  }
}
function AddSpotComponent_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "img", 45);
    \u0275\u0275elementStart(2, "div", 46)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 47)(8, "button", 48);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Conditional_21_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addToSameSpot());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 49);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Conditional_21_Template_button_click_10_listener() {
      const same_r9 = \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.differentFrom.set(same_r9.spot.id));
    });
    \u0275\u0275text(11, "It's a different spot");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const same_r9 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", same_r9.spot.thumbUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Already on the map: ", same_r9.spot.title, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", same_r9.m < 10 ? "Right where your pin is" : same_r9.m + " m from your pin", ". Add your photo to it, so explorers find every photo of it in one place.");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", same_r9.spot.pending ? "Open your spot" : ctx_r1.file() ? same_r9.spot.mine ? "Add it to your spot" : "Add my photo there" : "Open " + same_r9.spot.title, " ");
  }
}
function AddSpotComponent_Conditional_2_Conditional_22_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " This is right at ");
    \u0275\u0275elementStart(2, "a", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". A photo of it belongs on its page, where it also counts as your visit. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const place_r10 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c1, place_r10.slug))("queryParams", \u0275\u0275pureFunction0(5, _c2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(place_r10.title);
  }
}
function AddSpotComponent_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddSpotComponent_Conditional_2_Conditional_22_Conditional_0_Template, 5, 6, "p", 50);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.atPlace()) ? 0 : -1, tmp_3_0);
  }
}
function AddSpotComponent_Conditional_2_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 17)(1, "h2", 18)(2, "span", 19);
    \u0275\u0275text(3, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Who was with you? ");
    \u0275\u0275elementStart(5, "span", 31);
    \u0275\u0275text(6, "optional");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-tag-mates", 52);
    \u0275\u0275twoWayListener("selectedChange", function AddSpotComponent_Conditional_2_Conditional_45_Template_app_tag_mates_selectedChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.tagMates, $event) || (ctx_r1.tagMates = $event);
      return \u0275\u0275resetView($event);
    })("inviteChange", function AddSpotComponent_Conditional_2_Conditional_45_Template_app_tag_mates_inviteChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.tagInvite, $event) || (ctx_r1.tagInvite = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("titled", false);
    \u0275\u0275twoWayProperty("selected", ctx_r1.tagMates)("invite", ctx_r1.tagInvite);
  }
}
function AddSpotComponent_Conditional_2_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AddSpotComponent_Conditional_2_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Adding your spot... ");
  }
}
function AddSpotComponent_Conditional_2_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-icon", 53);
    \u0275\u0275text(1, " Add the spot ");
  }
  if (rf & 2) {
    \u0275\u0275property("size", 16)("stroke", 2.6);
  }
}
function AddSpotComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "p", 15);
    \u0275\u0275text(2, "Found somewhere in Malta that's not on the map? A hidden cove, a viewpoint, a perfect photo corner. Pin it with your photo for the other explorers.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AddSpotComponent_Conditional_2_Conditional_3_Template, 6, 1, "div", 16);
    \u0275\u0275elementStart(4, "section", 17)(5, "h2", 18)(6, "span", 19);
    \u0275\u0275text(7, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " Your photo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "label", 20);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Template_label_click_9_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPhotoTap($event));
    });
    \u0275\u0275template(10, AddSpotComponent_Conditional_2_Conditional_10_Template, 4, 2)(11, AddSpotComponent_Conditional_2_Conditional_11_Template, 6, 1, "span", 21);
    \u0275\u0275elementStart(12, "input", 22, 0);
    \u0275\u0275listener("change", function AddSpotComponent_Conditional_2_Template_input_change_12_listener() {
      \u0275\u0275restoreView(_r5);
      const picker_r7 = \u0275\u0275reference(13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFile(picker_r7));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "section", 17)(15, "h2", 18)(16, "span", 19);
    \u0275\u0275text(17, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " Where it is");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, AddSpotComponent_Conditional_2_Conditional_19_Template, 7, 5, "div", 23)(20, AddSpotComponent_Conditional_2_Conditional_20_Template, 2, 0, "p", 24)(21, AddSpotComponent_Conditional_2_Conditional_21_Template, 12, 4, "div", 25)(22, AddSpotComponent_Conditional_2_Conditional_22_Template, 1, 1);
    \u0275\u0275elementStart(23, "div", 26)(24, "button", 27);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.picking() ? ctx_r1.stopPicking() : ctx_r1.startPicking());
    });
    \u0275\u0275element(25, "app-icon", 28);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 29);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.useMyLocation());
    });
    \u0275\u0275element(28, "app-icon", 30);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "section", 17)(31, "h2", 18)(32, "span", 19);
    \u0275\u0275text(33, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275text(34, " A few words ");
    \u0275\u0275elementStart(35, "span", 31);
    \u0275\u0275text(36, "optional");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "label", 32)(38, "span");
    \u0275\u0275text(39, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "input", 33);
    \u0275\u0275listener("input", function AddSpotComponent_Conditional_2_Template_input_input_40_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.name.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "label", 32)(42, "span");
    \u0275\u0275text(43, "What's special about it?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "textarea", 34);
    \u0275\u0275listener("input", function AddSpotComponent_Conditional_2_Template_textarea_input_44_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.note.set($event.target.value));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(45, AddSpotComponent_Conditional_2_Conditional_45_Template, 8, 3, "section", 17)(46, AddSpotComponent_Conditional_2_Conditional_46_Template, 2, 1, "p", 8);
    \u0275\u0275elementStart(47, "button", 35);
    \u0275\u0275listener("click", function AddSpotComponent_Conditional_2_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275template(48, AddSpotComponent_Conditional_2_Conditional_48_Template, 1, 0)(49, AddSpotComponent_Conditional_2_Conditional_49_Template, 2, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "p", 36);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.auth.isLoggedIn() ? 3 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("as-photo--set", ctx_r1.preview());
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.preview()) ? 10 : 11, tmp_4_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.state() === "sending");
    \u0275\u0275advance(7);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.point()) ? 19 : 20, tmp_6_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_7_0 = ctx_r1.sameSpot()) ? 21 : 22, tmp_7_0);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("as-btn--on", ctx_r1.picking());
    \u0275\u0275advance();
    \u0275\u0275property("name", ctx_r1.picking() ? "close" : "map")("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.picking() ? "Cancel" : ctx_r1.point() ? "Move the pin" : "Tap the map", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.locating());
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.locating() ? "Finding you..." : "Use where I am", " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r1.name());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.note());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.auth.isLoggedIn() ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.ready());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.state() === "sending" ? 48 : 49);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("An admin checks every spot before others see it. +", ctx_r1.spotXp(), " XP once it's approved.");
  }
}
function AddSpotComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-together-sheet", 54);
    \u0275\u0275listener("closed", function AddSpotComponent_Conditional_3_Template_app_together_sheet_closed_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendOpen.set(false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tags", ctx_r1.tags())("title", ctx_r1.name().trim() || "a spot in Malta")("pending", !!((tmp_3_0 = ctx_r1.added()) == null ? null : tmp_3_0.pending));
  }
}
var SOURCE_LABEL = {
  tap: "Where you tapped on the map",
  photo: "From your photo's location",
  gps: "Where you are now",
  map: "Where you put it on the map"
};
var PICK_LABEL = "Tap the map where the spot is";
var AddSpotComponent = class _AddSpotComponent {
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
    this.file = signal(null);
    this.preview = signal(null);
    this.point = signal(null);
    this.source = signal(null);
    this.picking = signal(false);
    this.locating = signal(false);
    this.name = signal("");
    this.note = signal("");
    this.state = signal("form");
    this.added = signal(null);
    this.error = signal(null);
    this.tagMates = signal([]);
    this.tagInvite = signal(false);
    this.tags = signal([]);
    this.sendOpen = signal(false);
    this.sourceLabel = computed(() => this.source() ? SOURCE_LABEL[this.source()] : null);
    this.outside = computed(() => !!this.point() && !inMalta(this.point().lat, this.point().lon));
    this.atPlace = computed(() => {
      const p = this.point();
      return p ? placeAt(p.lat, p.lon, locations, 0.1)?.location ?? null : null;
    });
    this.sameSpot = computed(() => {
      const p = this.point();
      const same = p ? spotAt(p.lat, p.lon, this.community.mapSpots()) : null;
      return same && same.spot.id !== this.differentFrom() ? same : null;
    });
    this.differentFrom = signal(null);
    this.ready = computed(() => !!this.file() && !!this.point() && !this.outside() && this.state() === "form");
    this.spotXp = computed(() => this.community.rules().find((r) => r.action === "spot_added")?.xp ?? 0);
  }
  ngOnInit() {
    this.seo.setPage("add-spot");
    if (!this.isBrowser)
      return;
    void this.community.loadMapSpots();
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.spotsShown.set("always");
    this.bridge.coordPicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((at) => this.placePin(at, "map"));
    const q = this.route.snapshot.queryParamMap;
    const lat = Number(q.get("lat"));
    const lon = Number(q.get("lon"));
    if (q.get("lat") && q.get("lon") && Number.isFinite(lat) && Number.isFinite(lon))
      this.placePin({ lat, lon }, "tap");
    this.differentFrom.set(q.get("different"));
  }
  ngOnDestroy() {
    this.stopPicking();
    this.bridge.draftPin.set(null);
    const url = this.preview();
    if (url)
      URL.revokeObjectURL(url);
  }
  // A guest is asked for an account at the first tap, before anything is filled in: Google sign-in leaves the page, and a
  // picked photo cannot survive the trip (the return path keeps ?lat=&lon=, so the pin does).
  onPhotoTap(e) {
    if (this.auth.isLoggedIn())
      return;
    e.preventDefault();
    this.signIn();
  }
  onFile(input) {
    return __async(this, null, function* () {
      const file = input.files?.[0];
      input.value = "";
      if (!file)
        return;
      if (!file.type.startsWith("image/")) {
        this.error.set("Pick a photo.");
        return;
      }
      this.error.set(null);
      const old = this.preview();
      if (old)
        URL.revokeObjectURL(old);
      this.file.set(file);
      this.preview.set(URL.createObjectURL(file));
      const gps = yield photoGps(file);
      if (gps && inMalta(gps.lat, gps.lon) && this.source() !== "map" && this.source() !== "gps")
        this.placePin(gps, "photo");
    });
  }
  useMyLocation() {
    if (!navigator.geolocation) {
      this.error.set("This browser cannot tell where you are. Tap the map instead.");
      return;
    }
    this.locating.set(true);
    this.error.set(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.locating.set(false);
        const at = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        if (!inMalta(at.lat, at.lon)) {
          this.error.set("You don't seem to be in Malta right now. Tap the map where the spot is instead.");
          return;
        }
        this.placePin(at, "gps");
      },
      () => {
        this.locating.set(false);
        this.error.set("Could not get your location. Allow it in your browser, or tap the map instead.");
      },
      // Wait up to 12 s for a GPS fix; a fix up to a minute old is fine for a pin.
      { enableHighAccuracy: true, timeout: 12e3, maximumAge: 6e4 }
    );
  }
  /** The panel steps aside so the map can be tapped; the next tap places the pin and brings it back. */
  startPicking() {
    this.picking.set(true);
    this.bridge.pickLabel.set(PICK_LABEL);
    this.bridge.pickMode.set(true);
    this.bridge.panel.minimize();
  }
  stopPicking() {
    if (!this.picking())
      return;
    this.picking.set(false);
    this.bridge.pickMode.set(false);
    this.bridge.pickLabel.set(DEFAULT_PICK_LABEL);
  }
  placePin(at, source) {
    const wasPicking = this.picking();
    this.stopPicking();
    this.point.set(at);
    this.source.set(source);
    this.bridge.draftPin.set(at);
    if (wasPicking)
      this.bridge.panel.expand();
  }
  submit() {
    return __async(this, null, function* () {
      const file = this.file();
      const at = this.point();
      if (!this.ready() || !file || !at)
        return;
      if (!this.auth.isLoggedIn()) {
        this.auth.openLoginModal("Sign in to add your spot to the map");
        return;
      }
      this.state.set("sending");
      this.error.set(null);
      try {
        const added = yield this.community.addSpot(file, at, this.name(), this.note());
        this.added.set(added);
        this.state.set("done");
        this.bridge.draftPin.set(null);
        this.bridge.focusSpot.set(__spreadValues({ id: added.id }, at));
        this.analytics.event("spot_added_from", { source: this.source() });
        yield this.tagSpot(added.id);
      } catch (e) {
        this.state.set("form");
        this.error.set(e instanceof CommunityError ? e.message : "The spot could not be added. Check your connection and try again.");
      }
    });
  }
  /** The spot is added whatever happens here: a refused tag is said on the done screen, never a lost spot. */
  tagSpot(id) {
    return __async(this, null, function* () {
      const mates = this.tagMates(), invite = this.tagInvite();
      if (!mates.length && !invite)
        return;
      try {
        const tags = yield this.community.tagPhoto("spot", id, mates, invite);
        this.tags.set(tags);
        this.sendOpen.set(tags.length > 0);
      } catch (e) {
        this.error.set(e instanceof CommunityError ? e.message : "Your mates could not be tagged. Try again from the spot.");
      }
    });
  }
  signIn() {
    this.auth.openLoginModal("Sign in to add your spot to the map");
  }
  another() {
    const old = this.preview();
    if (old)
      URL.revokeObjectURL(old);
    this.file.set(null);
    this.preview.set(null);
    this.point.set(null);
    this.source.set(null);
    this.name.set("");
    this.note.set("");
    this.added.set(null);
    this.tagMates.set([]);
    this.tagInvite.set(false);
    this.tags.set([]);
    this.sendOpen.set(false);
    this.error.set(null);
    this.state.set("form");
    this.bridge.focusSpot.set(null);
  }
  /** The pin is on a spot already on the map: take the photo there (its page picks it up), credited the same way. */
  addToSameSpot() {
    const same = this.sameSpot();
    if (!same)
      return;
    const file = this.file();
    if (file && !same.spot.pending)
      this.bridge.spotPhotoDraft.set({ spotId: same.spot.id, file, at: Date.now() });
    this.analytics.event("spot_same_spot", { spot_id: same.spot.id, with_photo: !!file });
    void this.router.navigate(["/malta/spot"], { queryParams: { id: same.spot.id } });
  }
  close() {
    void this.router.navigate(["/malta"]);
  }
  static {
    this.\u0275fac = function AddSpotComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AddSpotComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddSpotComponent, selectors: [["app-add-spot"]], decls: 4, vars: 2, consts: [["picker", ""], ["title", "Add a spot", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], [1, "as-done"], [1, "as"], [3, "tags", "title", "pending"], [1, "as-done__icon"], ["name", "checkCircle", 3, "size"], ["type", "button", 1, "as-btn", "as-btn--primary", "as-btn--wide"], ["role", "alert", 1, "as-error"], ["routerLink", "/malta/spot", 1, "as-btn", "as-btn--wide", 3, "queryParams"], ["type", "button", 1, "as-btn", "as-btn--wide", 3, "click"], ["name", "plus", 3, "size"], [1, "as-done__title"], ["type", "button", 1, "as-btn", "as-btn--primary", "as-btn--wide", 3, "click"], ["name", "share", 3, "size"], [1, "as-lead"], [1, "as-guest"], [1, "as-sec"], [1, "as-sec__title"], [1, "as-step"], [1, "as-photo", 3, "click"], [1, "as-photo__empty"], ["type", "file", "accept", "image/*", 3, "change", "disabled"], [1, "as-where", 3, "as-where--bad"], [1, "as-hint"], ["role", "status", 1, "as-dup"], [1, "as-where__actions"], ["type", "button", 1, "as-btn", 3, "click"], [3, "name", "size"], ["type", "button", 1, "as-btn", 3, "click", "disabled"], ["name", "locate", 3, "size"], [1, "as-optional"], [1, "as-field"], ["type", "text", "maxlength", "60", "placeholder", "e.g. The hidden rock pool", "autocomplete", "off", 3, "input", "value"], ["rows", "3", "maxlength", "500", "placeholder", "The view, the best time to go, how to get there", 3, "input", "value"], ["type", "button", 1, "as-btn", "as-btn--primary", "as-btn--wide", "as-submit", 3, "click", "disabled"], [1, "as-fine"], ["name", "user", 3, "size"], ["type", "button", 3, "click"], ["alt", "Your photo of the spot", 3, "src"], [1, "as-photo__change"], ["name", "camera", 3, "size"], [1, "as-where"], ["name", "pin", 3, "size"], [1, "as-where__text"], ["alt", "", "width", "48", "height", "48", 1, "as-dup__img", 3, "src"], [1, "as-dup__text"], [1, "as-dup__row"], ["type", "button", 1, "as-dup__go", 3, "click"], ["type", "button", 1, "as-dup__no", 3, "click"], [1, "as-place"], [3, "routerLink", "queryParams"], [3, "selectedChange", "inviteChange", "titled", "selected", "invite"], ["name", "plus", 3, "size", "stroke"], [3, "closed", "tags", "title", "pending"]], template: function AddSpotComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 1);
        \u0275\u0275listener("closeRequested", function AddSpotComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.close();
        })("dragStart", function AddSpotComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function AddSpotComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function AddSpotComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function AddSpotComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function AddSpotComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function AddSpotComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275template(1, AddSpotComponent_Conditional_1_Template, 12, 10, "div", 2)(2, AddSpotComponent_Conditional_2_Template, 52, 22, "div", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, AddSpotComponent_Conditional_3_Template, 1, 3, "app-together-sheet", 4);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_0_0 = ctx.state() === "done" && ctx.added()) ? 1 : 2, tmp_0_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.sendOpen() && ctx.tags().length ? 3 : -1);
      }
    }, dependencies: [RouterLink, PanelShellComponent, IconComponent, TagMatesComponent, TogetherSheetComponent], styles: ["\n\n.as[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 14px 14px 90px;\n}\n.as-lead[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: var(--color-text-muted);\n}\n.as-guest[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: #fdf6e7;\n  color: var(--color-primary-deep);\n  font-size: 13px;\n  line-height: 1.45;\n}\n.as-guest[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.as-guest[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 0;\n  font: inherit;\n  font-weight: 700;\n  color: inherit;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.as-sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.as-sec__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.as-step[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--color-primary);\n  color: var(--color-charcoal);\n  font-size: 12px;\n  font-weight: 800;\n}\n.as-optional[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--color-text-light);\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n}\n.as-photo[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  overflow: hidden;\n  border-radius: var(--radius-xl);\n  cursor: pointer;\n  border: 2px dashed var(--color-cream-line);\n  background: var(--color-cream);\n}\n.as-photo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  cursor: pointer;\n}\n.as-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-height: 320px;\n  object-fit: cover;\n}\n.as-photo--set[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-color: transparent;\n}\n.as-photo__empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 30px 16px;\n  text-align: center;\n  color: var(--color-primary-deep);\n}\n.as-photo__empty[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--color-text-base);\n}\n.as-photo__empty[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--color-text-muted);\n}\n.as-photo__change[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  bottom: 10px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  background: rgba(0, 0, 0, 0.6);\n  color: #fff;\n  font-size: 12.5px;\n  font-weight: 700;\n}\n.as-where[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: #eef6ee;\n  color: #2f6b3a;\n}\n.as-where[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.as-where--bad[_ngcontent-%COMP%] {\n  background: #fdecec;\n  color: #b42318;\n}\n.as-where__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  font-size: 12.5px;\n}\n.as-where__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.as-where__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.as-where__actions[_ngcontent-%COMP%]   .as-btn[_ngcontent-%COMP%] {\n  flex: 1 1 140px;\n}\n.as-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--color-text-muted);\n}\n.as-place[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: var(--color-bg-light);\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--color-text-secondary);\n}\n.as-place[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--color-primary-deep);\n}\n.as-dup[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: #fdf6e7;\n  border: 1px solid var(--color-cream-line);\n}\n.as-dup__img[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 48px;\n  height: 48px;\n  border-radius: 10px;\n  object-fit: cover;\n  background: var(--color-bg-muted);\n}\n.as-dup__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  font-size: 12.5px;\n  line-height: 1.45;\n  color: var(--color-text-secondary);\n}\n.as-dup__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--color-text-base);\n}\n.as-dup__row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 14px;\n  margin-top: 4px;\n}\n.as-dup__go[_ngcontent-%COMP%], \n.as-dup__no[_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n  background: none;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--color-primary-deep);\n  text-decoration: underline;\n  cursor: pointer;\n}\n.as-dup__no[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-text-muted);\n}\n.as-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.as-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.as-field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-xl);\n  font: inherit;\n  font-size: 16px;\n  font-weight: 400;\n  line-height: 1.4;\n  color: var(--color-text-base);\n  background: var(--color-bg);\n}\n.as-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.as-field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n  box-shadow: 0 0 0 3px var(--color-primary-shadow);\n}\n.as-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-height: 44px;\n}\n.as-field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.as-error[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 10px 12px;\n  border-radius: var(--radius-xl);\n  background: #fdecec;\n  color: #b42318;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.as-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 44px;\n  padding: 0 16px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--color-text-base);\n  cursor: pointer;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.as-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.as-btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n  box-shadow: 0 2px 10px var(--color-primary-shadow);\n}\n.as-btn--on[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  color: var(--color-primary-deep);\n}\n.as-btn--wide[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.as-submit[_ngcontent-%COMP%] {\n  min-height: 50px;\n  font-size: 15px;\n}\n.as-fine[_ngcontent-%COMP%] {\n  margin: -6px 0 0;\n  font-size: 12px;\n  text-align: center;\n  color: var(--color-text-light);\n}\n.as-done[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 40px 22px 90px;\n  text-align: center;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--color-text-muted);\n}\n.as-done[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 300px;\n}\n.as-done[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.as-done[_ngcontent-%COMP%]   .as-btn--primary[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.as-done__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #eef6ee;\n  color: #2f6b3a;\n}\n.as-done__title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--color-text-base);\n}\n/*# sourceMappingURL=add-spot.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddSpotComponent, { className: "AddSpotComponent", filePath: "src/app/map/features/spots/add-spot/add-spot.component.ts", lineNumber: 52 });
})();
export {
  AddSpotComponent
};
//# sourceMappingURL=chunk-YAL2JXQN.js.map
