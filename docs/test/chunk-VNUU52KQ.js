import {
  toObservable,
  toSignal
} from "./chunk-MXYX2PDJ.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-BD6RBKPC.js";
import {
  EMPTY_PERIOD,
  ListFiltersComponent,
  countsFor,
  isFilterEmpty
} from "./chunk-SMHOCRVO.js";
import {
  PaginatorComponent,
  paginate
} from "./chunk-PZSEKJWE.js";
import "./chunk-UXUAJ2R3.js";
import {
  ModalComponent
} from "./chunk-FBVB6ZPT.js";
import {
  ConfirmService
} from "./chunk-HUJMPYCS.js";
import {
  ToastService
} from "./chunk-FL4TWET2.js";
import {
  BookingDataService,
  inPeriodAt,
  onScopeChange,
  periodLabel,
  resolvePeriod
} from "./chunk-ONKPIJGZ.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  CheckboxControlValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-6BWV67QS.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-JB5VZMLM.js";
import "./chunk-5BHDWKSK.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  CurrencyPipe,
  DatePipe,
  NgClass,
  computed,
  debounceTime,
  effect,
  inject,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NRF74OSI.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/booking/core/utils/list-filter-url.util.ts
var PRESETS = /* @__PURE__ */ new Set(["all", "this_month", "last_month", "this_quarter", "this_year", "last_year", "custom"]);
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function filtersToParams(state, period, groupKeys) {
  const params = {};
  for (const key of groupKeys) {
    const vals = state[key] ?? [];
    params[key] = vals.length ? vals.join(",") : null;
  }
  params["period"] = period.preset === "all" ? null : period.preset;
  params["by"] = period.field || null;
  params["from"] = period.preset === "custom" ? period.from : null;
  params["to"] = period.preset === "custom" ? period.to : null;
  return params;
}
function filtersFromParams(map, groupKeys, defaultField) {
  const state = {};
  for (const key of groupKeys) {
    const raw = map.get(key);
    state[key] = raw ? raw.split(",").map((v) => v.trim()).filter(Boolean) : [];
  }
  const rawPreset = map.get("period") ?? "all";
  const preset = PRESETS.has(rawPreset) ? rawPreset : "all";
  const field = map.get("by") || defaultField;
  if (preset === "custom") {
    const from = map.get("from"), to = map.get("to");
    return {
      state,
      period: {
        preset,
        field,
        from: from && DATE_RE.test(from) ? from : null,
        to: to && DATE_RE.test(to) ? to : null
      }
    };
  }
  return { state, period: resolvePeriod(preset, __spreadProps(__spreadValues({}, EMPTY_PERIOD), { field })) };
}

// src/app/booking/platform/bookings/booking-list/booking-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function BookingListComponent_Conditional_12_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.data.hiddenByScope());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.data.hiddenByScope() === 1 ? "booking is" : "bookings are", " hidden. ");
  }
}
function BookingListComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 18);
    \u0275\u0275element(2, "path", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4, " Showing only ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, "'s jobs. ");
    \u0275\u0275template(8, BookingListComponent_Conditional_12_Conditional_8_Template, 3, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 21);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_12_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showEveryone());
    });
    \u0275\u0275text(10, "Show everyone");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_1_0 = ctx_r1.auth.activeStaff()) == null ? null : tmp_1_0.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.data.hiddenByScope() > 0 ? 8 : -1);
  }
}
function BookingListComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 22);
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 23);
    \u0275\u0275element(2, "rect", 24)(3, "path", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "No bookings yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 26);
    \u0275\u0275text(7, "Create your first booking");
    \u0275\u0275elementEnd()();
  }
}
function BookingListComponent_Conditional_38_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.deletedRows().length);
  }
}
function BookingListComponent_Conditional_38_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-list-filters", 38);
    \u0275\u0275twoWayListener("stateChange", function BookingListComponent_Conditional_38_Conditional_13_Template_app_list_filters_stateChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.filterState, $event) || (ctx_r1.filterState = $event);
      return \u0275\u0275resetView($event);
    })("periodChange", function BookingListComponent_Conditional_38_Conditional_13_Template_app_list_filters_periodChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.period, $event) || (ctx_r1.period = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("groups", ctx_r1.filterGroups());
    \u0275\u0275twoWayProperty("state", ctx_r1.filterState)("period", ctx_r1.period);
    \u0275\u0275property("summary", ctx_r1.summary());
  }
}
function BookingListComponent_Conditional_38_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 22);
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275text(1, "Nothing deleted. Removed bookings appear here and can be brought back.");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_15_Conditional_1_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 45);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 46);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 47);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 48);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 49)(17, "button", 50);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_15_Conditional_1_For_19_Template_button_click_17_listener() {
      const d_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.restoreBooking(d_r7));
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_15_0;
    const d_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r7.booking_ref);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_14_0 = d_r7.client_name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_15_0 = d_r7.title) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 8, d_r7.start_at, "d MMM y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(12, 11, d_r7.price_total, "EUR", "symbol", "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 16, d_r7.deleted_at, "d MMM y"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.restoring() === d_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.restoring() === d_r7.id ? "Restoring\u2026" : "Restore", " ");
  }
}
function BookingListComponent_Conditional_38_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "table", 40)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Ref");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Job");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "When");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 41);
    \u0275\u0275text(13, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Deleted");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, BookingListComponent_Conditional_38_Conditional_15_Conditional_1_For_19_Template, 19, 19, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "app-paginator", 42);
    \u0275\u0275listener("pageChange", function BookingListComponent_Conditional_38_Conditional_15_Conditional_1_Template_app_paginator_pageChange_20_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pagedDeleted.setPage($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r1.pagedDeleted.items());
    \u0275\u0275advance(2);
    \u0275\u0275property("page", ctx_r1.pagedDeleted.page())("pageCount", ctx_r1.pagedDeleted.pageCount())("total", ctx_r1.pagedDeleted.total());
  }
}
function BookingListComponent_Conditional_38_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BookingListComponent_Conditional_38_Conditional_15_Conditional_0_Template, 2, 0, "div", 37)(1, BookingListComponent_Conditional_38_Conditional_15_Conditional_1_Template, 21, 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.deletedRows().length === 0 ? 0 : 1);
  }
}
function BookingListComponent_Conditional_38_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emptyText());
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1, "NEXT");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("+", ctx_r1.blocksLeft(b_r10), " more block", ctx_r1.blocksLeft(b_r10) > 1 ? "s" : "", "");
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.relative(b_r10));
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 65);
    \u0275\u0275text(1, "Price TBC");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275pipe(3, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind4(2, 2, b_r10.total_paid, "EUR", "symbol", "1.0-0"), " / ", \u0275\u0275pipeBind4(3, 7, b_r10.price_total, "EUR", "symbol", "1.0-0"), "");
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_24_Conditional_2_Template, 4, 12, "span", 71);
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.paymentClass(b_r10.payment_status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.paymentLabel(b_r10.payment_status));
    \u0275\u0275advance();
    \u0275\u0275conditional(!b_r10.is_external && b_r10.payment_status !== "paid" ? 2 : -1);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.workClass(b_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275text(1, "Outsourced");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275text(1, "Shared");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.approve(b_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busyId() === b_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busyId() === b_r10.id ? "\u2026" : "Confirm", " ");
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLink(b_r10.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.copiedId() === b_r10.id ? "\u2713 Copied" : "Client link");
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const b_r10 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goDetail(b_r10));
    });
    \u0275\u0275text(1, "Record payment\u2026");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const b_r10 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyLink(b_r10.id));
    });
    \u0275\u0275text(1, "Copy client link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 86);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_6_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r15);
      const b_r10 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.decline(b_r10));
    });
    \u0275\u0275text(3, "Decline request");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 86);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const b_r10 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancel(b_r10));
    });
    \u0275\u0275text(1, "Cancel booking");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goDetail(b_r10));
    });
    \u0275\u0275text(2, "View details & payments");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_3_Template, 2, 0, "button", 84);
    \u0275\u0275elementStart(4, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r13);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goEdit(b_r10));
    });
    \u0275\u0275text(5, "Edit booking");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_6_Template, 4, 0);
    \u0275\u0275elementStart(7, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r13);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goDuplicate(b_r10));
    });
    \u0275\u0275text(8, "Duplicate booking\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Conditional_9_Template, 2, 0, "button", 85);
    \u0275\u0275elementStart(10, "button", 86);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r13);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.askDelete(b_r10));
    });
    \u0275\u0275text(11, "Delete booking");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(b_r10.payment_status !== "paid" && b_r10.payment_status !== "external" ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isPending(b_r10) ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(b_r10.status !== "cancelled" ? 9 : -1);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275template(1, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_1_Template, 2, 2, "button", 73)(2, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Conditional_2_Template, 2, 1, "button", 74);
    \u0275\u0275elementStart(3, "button", 75);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 76);
    \u0275\u0275element(5, "circle", 77)(6, "circle", 78)(7, "circle", 79);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(8, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_ng_template_8_Template, 12, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const rowMenu_r17 = \u0275\u0275reference(9);
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isPending(b_r10) ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", rowMenu_r17)("disabled", ctx_r1.busyId() === b_r10.id);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "button", 83);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_ng_template_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r18);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goEdit(b_r10));
    });
    \u0275\u0275text(2, "Edit / enrich");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 86);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_ng_template_5_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r18);
      const b_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.askDelete(b_r10));
    });
    \u0275\u0275text(4, "Delete");
    \u0275\u0275elementEnd()();
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 75);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 76);
    \u0275\u0275element(2, "circle", 77)(3, "circle", 78)(4, "circle", 79);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_ng_template_5_Template, 5, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const extMenu_r19 = \u0275\u0275reference(6);
    const b_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("cdkMenuTriggerFor", extMenu_r19)("disabled", ctx_r1.busyId() === b_r10.id);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 52)(2, "button", 53);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Conditional_17_For_21_Template_button_click_2_listener() {
      const b_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goDetail(b_r10));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_4_Template, 2, 0, "span", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 55);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 56);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 57)(10, "span", 58);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementStart(13, "span", 59);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_16_Template, 2, 2, "span", 60)(17, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_17_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 62);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 63)(22, "div", 64);
    \u0275\u0275template(23, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_23_Template, 2, 0, "span", 65)(24, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_24_Template, 3, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 66)(26, "span", 67);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_28_Template, 2, 2, "span", 68)(29, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_29_Template, 2, 0, "span", 69)(30, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_30_Template, 2, 0, "span", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "td", 49);
    \u0275\u0275template(32, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_32_Template, 10, 3)(33, BookingListComponent_Conditional_38_Conditional_17_For_21_Conditional_33_Template, 7, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    let tmp_26_0;
    const b_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("row--external", b_r10.is_external)("row--next", b_r10.id === ctx_r1.nextId());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(b_r10.booking_ref);
    \u0275\u0275advance();
    \u0275\u0275conditional(b_r10.id === ctx_r1.nextId() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r10.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_17_0 = b_r10.client_name) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 20, b_r10.next_start_at, ctx_r1.whenFmt(b_r10.next_start_at)), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u2013", \u0275\u0275pipeBind2(15, 23, b_r10.next_end_at, "HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.blocksLeft(b_r10) > 0 ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.relative(b_r10) ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(20, 26, b_r10.price_total, "EUR", "symbol", "1.0-0"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(b_r10.price_total === 0 ? 23 : 24);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.statusClass(b_r10.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabel(b_r10.status));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_26_0 = ctx_r1.workLabel(b_r10)) ? 28 : -1, tmp_26_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(b_r10.outsourced ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(b_r10.is_shared ? 30 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!b_r10.is_external ? 32 : 33);
  }
}
function BookingListComponent_Conditional_38_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "table", 40)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Ref");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Job");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "When");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Payment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275repeaterCreate(20, BookingListComponent_Conditional_38_Conditional_17_For_21_Template, 34, 31, "tr", 51, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "app-paginator", 42);
    \u0275\u0275listener("pageChange", function BookingListComponent_Conditional_38_Conditional_17_Template_app_paginator_pageChange_22_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.paged.setPage($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(20);
    \u0275\u0275repeater(ctx_r1.paged.items());
    \u0275\u0275advance(2);
    \u0275\u0275property("page", ctx_r1.paged.page())("pageCount", ctx_r1.paged.pageCount())("total", ctx_r1.paged.total());
  }
}
function BookingListComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28)(2, "button", 29);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleted());
    });
    \u0275\u0275text(3, "Bookings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 29);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_38_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleted());
    });
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Deleted");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, BookingListComponent_Conditional_38_Conditional_7_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "label", 31);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 32);
    \u0275\u0275element(10, "circle", 33)(11, "path", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(12, "input", 35);
    \u0275\u0275listener("input", function BookingListComponent_Conditional_38_Template_input_input_12_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.search.set($event.target.value));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, BookingListComponent_Conditional_38_Conditional_13_Template, 1, 4, "app-list-filters", 36)(14, BookingListComponent_Conditional_38_Conditional_14_Template, 2, 0, "div", 15)(15, BookingListComponent_Conditional_38_Conditional_15_Template, 2, 1)(16, BookingListComponent_Conditional_38_Conditional_16_Template, 2, 1, "div", 37)(17, BookingListComponent_Conditional_38_Conditional_17_Template, 23, 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", !ctx_r1.showDeleted());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.showDeleted());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.deletedRows().length ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.search());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.showDeleted() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.rowsLoading() ? 14 : ctx_r1.showDeleted() ? 15 : ctx_r1.rows().length === 0 ? 16 : 17);
  }
}
function BookingListComponent_Conditional_40_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const inv_r22 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", \u0275\u0275pipeBind4(1, 1, inv_r22.amount_paid, "EUR", "symbol", "1.0-2"), " paid ");
  }
}
function BookingListComponent_Conditional_40_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1, "The invoice is kept as a standalone invoice \u2014 its number, lines and payments stay intact.");
    \u0275\u0275elementEnd();
  }
}
function BookingListComponent_Conditional_40_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 88)(1, "input", 93);
    \u0275\u0275listener("ngModelChange", function BookingListComponent_Conditional_40_Conditional_11_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteInvoice.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275template(5, BookingListComponent_Conditional_40_Conditional_11_Conditional_5_Template, 2, 6);
    \u0275\u0275text(6, ") ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, BookingListComponent_Conditional_40_Conditional_11_Conditional_7_Template, 2, 0, "p", 87);
  }
  if (rf & 2) {
    const inv_r22 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.deleteInvoice());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Also delete invoice ", inv_r22.invoice_number, " (", \u0275\u0275pipeBind4(4, 5, inv_r22.amount_gross, "EUR", "symbol", "1.0-2"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(inv_r22.amount_paid > 0 ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.deleteInvoice() ? 7 : -1);
  }
}
function BookingListComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 87);
    \u0275\u0275text(1, "Delete ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, "?");
    \u0275\u0275element(5, "br");
    \u0275\u0275text(6, "This removes it from your bookings and can't be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 88)(8, "input", 89);
    \u0275\u0275listener("ngModelChange", function BookingListComponent_Conditional_40_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeEvent.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Also remove the event from Google Calendar");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, BookingListComponent_Conditional_40_Conditional_11_Template, 8, 10);
    \u0275\u0275elementStart(12, "div", 90)(13, "button", 91);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_40_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDelete());
    });
    \u0275\u0275text(14, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 92);
    \u0275\u0275listener("click", function BookingListComponent_Conditional_40_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.title);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.removeEvent());
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.invoiceForDelete()) ? 11 : -1, tmp_4_0);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.deleting() ? "Deleting\u2026" : "Delete", " ");
  }
}
var PAYMENT_LABELS = {
  unpaid: "Unpaid",
  partial: "Deposit paid",
  paid: "Paid",
  external: "External"
};
var STATUS_LABELS = {
  draft: "Draft",
  pending: "To confirm",
  hold: "Held",
  booked: "Booked",
  in_progress: "In progress",
  done: "Done",
  cancelled: "Cancelled",
  expired: "Expired"
};
var STATUS_CLASSES = {
  pending: "badge--toconfirm",
  hold: "badge--toconfirm",
  cancelled: "badge--off",
  expired: "badge--off"
};
var WORK_LABELS = {
  to_edit: "To edit",
  editing: "Editing",
  to_deliver: "To deliver",
  delivered: "Delivered"
};
var PAYMENT_CLASSES = {
  unpaid: "badge--unpaid",
  partial: "badge--partial",
  paid: "badge--paid",
  external: "badge--external"
};
var GROUP_KEYS = ["when", "status", "pay", "kind"];
var BookingListComponent = class _BookingListComponent {
  goEdit(b) {
    this.router.navigate(["/bookings", b.id, "edit"]);
  }
  /** Clone this job into a new booking — same client, charges and settings, no times.
   *  Lands on /bookings/new because the result is a new booking, not an edit of this one. */
  goDuplicate(b) {
    this.router.navigate(["/bookings/new"], { queryParams: { from: b.id } });
  }
  goDetail(b) {
    this.router.navigate(["/bookings", b.id]);
  }
  optionMatches(b, group, value) {
    switch (group) {
      case "when":
        return value === "upcoming" ? new Date(b.next_end_at ?? b.end_at).getTime() >= this.nowMs() : new Date(b.next_end_at ?? b.end_at).getTime() < this.nowMs();
      case "status":
        return b.status === value;
      case "pay":
        return b.payment_status === value;
      case "kind":
        return value === "external" ? !!b.is_external : value === "outsourced" ? !!b.outsourced : value === "shared" ? !!b.is_shared : false;
      default:
        return true;
    }
  }
  /** `skip` leaves one dimension out, which is what makes its own counts meaningful. */
  passesAll(b, st, skip) {
    for (const key of GROUP_KEYS) {
      if (key === skip)
        continue;
      const sel = st[key] ?? [];
      if (sel.length && !sel.some((v) => this.optionMatches(b, key, v)))
        return false;
    }
    return true;
  }
  constructor() {
    this.data = inject(BookingDataService);
    this.auth = inject(BookingsAuthService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.copiedId = signal(null);
    this.busyId = signal(null);
    this.search = signal("");
    this.debouncedSearch = toSignal(toObservable(this.search).pipe(debounceTime(250)), { initialValue: "" });
    this.filterState = signal({});
    this.period = signal(__spreadProps(__spreadValues({}, EMPTY_PERIOD), { field: "start_at" }));
    this.showDeleted = signal(false);
    this.rows = signal([]);
    this.rowsLoading = signal(true);
    this.nowMs = signal(Date.now());
    this.inWindow = computed(() => this.rows().filter((b) => inPeriodAt(b.next_start_at ?? b.start_at, this.period())));
    this.visible = computed(() => {
      const st = this.filterState();
      const toCome = (b) => this.optionMatches(b, "when", "upcoming");
      return this.inWindow().filter((b) => this.passesAll(b, st)).sort((a, b) => {
        const ua = toCome(a), ub = toCome(b);
        if (ua !== ub)
          return ua ? -1 : 1;
        return ua ? this.startMs(a) - this.startMs(b) : this.startMs(b) - this.startMs(a);
      });
    });
    this.filterGroups = computed(() => {
      const st = this.filterState(), base = this.inWindow();
      const build = (key, label, opts, alert = "") => {
        const counts = countsFor(base, opts.map((o) => o[0]), (b) => this.passesAll(b, st, key), (b, v) => this.optionMatches(b, key, v));
        return {
          key,
          label,
          options: opts.map(([value, text]) => ({
            value,
            label: text,
            count: counts[value] ?? 0,
            alert: value === alert
          }))
        };
      };
      return [
        build("when", "When", [["upcoming", "Upcoming"], ["past", "Past"]]),
        build("status", "Status", [
          ["pending", "To confirm"],
          ["booked", "Confirmed"],
          ["in_progress", "In progress"],
          ["done", "Done"],
          ["cancelled", "Cancelled"],
          ["expired", "Expired"]
        ]),
        build("pay", "Payment", [["unpaid", "Unpaid"], ["partial", "Partial"], ["paid", "Paid"]], "unpaid"),
        build("kind", "Kind", [["external", "From calendar"], ["outsourced", "Outsourced"], ["shared", "Shared"]])
      ];
    });
    this.summary = computed(() => {
      const v = this.visible();
      if (!v.length)
        return "";
      const owed = v.reduce((n, b) => n + Math.max(0, (b.price_total ?? 0) - (b.total_paid ?? 0)), 0);
      const total = v.reduce((n, b) => n + (b.price_total ?? 0), 0);
      const money = (x) => `\u20AC${Math.round(x).toLocaleString("en")}`;
      return `${v.length} booking${v.length === 1 ? "" : "s"} \xB7 ${money(total)} billed` + (owed > 5e-3 ? ` \xB7 ${money(owed)} still owed` : "") + ` \xB7 ${periodLabel(this.period())}`;
    });
    this.emptyText = computed(() => this.search().trim() ? "No bookings match your search." : isFilterEmpty(this.filterState(), this.period()) ? "No bookings yet." : "No bookings match these filters. Loosen one, or clear them.");
    this.VIEW_STORE = "jm.bookings.view";
    this.paged = paginate(this.visible);
    this.deletedRows = signal([]);
    this.pagedDeleted = paginate(this.deletedRows);
    this.restoring = signal("");
    this.nextId = computed(() => {
      const now = Date.now();
      const up = this.data.bookings().filter((b) => (b.status === "booked" || b.status === "in_progress") && this.endMs(b) >= now).sort((a, b) => this.startMs(a) - this.startMs(b));
      return up.length ? up[0].id : null;
    });
    this.CONFIRMED_STATES = ["booked", "in_progress", "done"];
    this.confirmedJobs = computed(() => this.data.bookings().filter((b) => this.CONFIRMED_STATES.includes(b.status) && !b.is_external));
    this.expectedRevenue = computed(() => this.confirmedJobs().reduce((s, b) => s + b.price_revenue, 0));
    this.collected = computed(() => this.confirmedJobs().reduce((s, b) => s + b.total_paid, 0));
    this.unpaidCount = computed(() => this.confirmedJobs().filter((b) => b.payment_status === "unpaid" || b.payment_status === "partial").length);
    this.deleteOpen = signal(false);
    this.deleteTarget = signal(null);
    this.removeEvent = signal(true);
    this.deleting = signal(false);
    this.invoiceForDelete = signal(null);
    this.deleteInvoice = signal(false);
    const seeded = filtersFromParams(this.route.snapshot.queryParamMap, GROUP_KEYS, "start_at");
    const hasUrl = GROUP_KEYS.some((k) => this.route.snapshot.queryParamMap.get(k)) || !!this.route.snapshot.queryParamMap.get("period");
    const restored = hasUrl ? seeded : this.readPersisted() ?? seeded;
    this.filterState.set(restored.state);
    this.period.set(restored.period);
    this.showDeleted.set(this.route.snapshot.queryParamMap.get("view") === "deleted");
    effect(() => {
      const p = this.period();
      const q = this.debouncedSearch();
      this.auth.staffId();
      this.paged.reset();
      void this.loadRows(p, q);
    });
    effect(() => {
      const params = filtersToParams(this.filterState(), this.period(), GROUP_KEYS);
      params["view"] = this.showDeleted() ? "deleted" : null;
      this.persist();
      void this.router.navigate([], {
        queryParams: params,
        queryParamsHandling: "merge",
        replaceUrl: true
      });
    });
    onScopeChange(this.auth, () => {
      void this.loadDeleted();
    });
  }
  /** Drop the worker filter and show the whole organisation. The effect watching
   *  `auth.staffId()` reloads the rows and the Deleted view by itself. */
  showEveryone() {
    this.auth.setActiveStaff(null);
  }
  openDeleted() {
    this.showDeleted.set(true);
    void this.loadDeleted();
  }
  closeDeleted() {
    this.showDeleted.set(false);
  }
  persist() {
    try {
      localStorage.setItem(this.VIEW_STORE, JSON.stringify({ state: this.filterState(), period: this.period() }));
    } catch {
    }
  }
  readPersisted() {
    try {
      const raw = localStorage.getItem(this.VIEW_STORE);
      if (!raw)
        return null;
      const v = JSON.parse(raw);
      if (!v?.state || !v?.period?.preset)
        return null;
      return v;
    } catch {
      return null;
    }
  }
  loadRows(period, search) {
    return __async(this, null, function* () {
      this.rowsLoading.set(true);
      this.nowMs.set(Date.now());
      this.rows.set(yield this.data.queryBookingsInPeriod(period, search));
      this.rowsLoading.set(false);
    });
  }
  loadDeleted() {
    return __async(this, null, function* () {
      this.deletedRows.set(yield this.data.listDeletedBookings());
    });
  }
  restoreBooking(d) {
    return __async(this, null, function* () {
      if (this.restoring())
        return;
      if (!(yield this.confirm.ask({
        title: "Restore booking",
        message: `Bring ${d.booking_ref} back, with its time blocks, invoice and payments?`,
        confirmLabel: "Restore"
      })))
        return;
      this.restoring.set(d.id);
      try {
        const res = yield this.data.restoreBooking(d.id);
        if (!res.restored) {
          this.toast.error(res.error ?? "Could not restore.");
          return;
        }
        const clashes = res.slots_conflicted?.length ?? 0;
        if (clashes) {
          this.toast.error(`${d.booking_ref} restored, but ${clashes} time block${clashes > 1 ? "s" : ""} could not be \u2014 that time is now taken. Re-pick them on the booking.`, 9e3);
        } else {
          this.toast.success(`${d.booking_ref} restored`);
        }
        yield Promise.all([this.refresh(), this.loadDeleted()]);
      } finally {
        this.restoring.set("");
      }
    });
  }
  /** After a mutation, re-pull the current tab's rows + the counts (stay fresh, no local edits). */
  refresh() {
    return __async(this, null, function* () {
      yield Promise.all([this.loadRows(this.period(), this.debouncedSearch()), this.loadDeleted()]);
    });
  }
  // Both key off the block that matters NOW. start_at/end_at span the whole booking, so a
  // job with planning on Tuesday and filming on Friday kept reporting Tuesday all week.
  startMs(b) {
    return new Date(b.next_start_at ?? b.start_at).getTime();
  }
  endMs(b) {
    return new Date(b.next_end_at ?? b.end_at).getTime();
  }
  /**
   * Date format for the When column. The year appears only when it is not the current
   * one: BK-2026-116 is a 2027 job and rendered as "Thu 9 Sep, 16:00", which reads as
   * this September and looks badly out of order in a list sorted by date.
   */
  whenFmt(iso) {
    return new Date(iso).getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? "EEE d MMM, HH:mm" : "EEE d MMM y, HH:mm";
  }
  /** Blocks after this one that are still to come. 0 once the job is finished. */
  blocksLeft(b) {
    return Math.max(0, (b.upcoming_slot_count ?? 0) - 1);
  }
  /** Post-production stage for a job, or '' when no work covers it. */
  workLabel(b) {
    if (!b.work_count)
      return "";
    const l = WORK_LABELS[b.work_status ?? ""] ?? "";
    return b.work_count > 1 ? `${l} +${b.work_count - 1}` : l;
  }
  workClass(b) {
    return b.work_status === "delivered" ? "badge--work-done" : "badge--work";
  }
  statusLabel(st) {
    return STATUS_LABELS[st] ?? st;
  }
  statusClass(st) {
    return STATUS_CLASSES[st] ?? "badge--status";
  }
  /** A job the client has asked for but you have not accepted yet. */
  isPending(b) {
    return b.status === "pending";
  }
  /** Friendly relative day for the schedule ("Today", "Tomorrow", "in 3 days"). */
  relative(b) {
    const days = Math.round((this.startMs(b) - Date.now()) / 864e5);
    if (days === 0)
      return "Today";
    if (days === 1)
      return "Tomorrow";
    if (days === -1)
      return "Yesterday";
    if (days > 1 && days <= 14)
      return `in ${days} days`;
    if (days < -1 && days >= -14)
      return `${-days} days ago`;
    return "";
  }
  copyLink(bookingId) {
    return __async(this, null, function* () {
      const url = yield this.data.generateLink(bookingId);
      if (!url) {
        this.toast.error("Could not generate the client link.");
        return;
      }
      yield navigator.clipboard.writeText(url);
      this.copiedId.set(bookingId);
      setTimeout(() => this.copiedId.set(null), 2e3);
      this.toast.success("Client link copied to clipboard");
    });
  }
  approve(b) {
    return __async(this, null, function* () {
      this.busyId.set(b.id);
      try {
        const res = yield this.data.approveRequest(b.id);
        if (res.error === "slot_taken")
          this.toast.error(`${b.booking_ref}: that slot was just taken \u2014 decline this one.`);
        else if (res.error === "not_pending")
          this.toast.error(`${b.booking_ref} is no longer pending.`);
        else if (res.error)
          this.toast.error(`Could not approve ${b.booking_ref}.`);
        else {
          this.toast.success(`${b.booking_ref} approved \u2014 added to your calendar`);
          yield this.refresh();
        }
      } catch {
        this.toast.error(`Could not approve ${b.booking_ref}. Please try again.`);
      } finally {
        this.busyId.set(null);
      }
    });
  }
  decline(b) {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({ title: "Decline request", message: `Decline ${b.booking_ref}?`, confirmLabel: "Decline", danger: true })))
        return;
      this.busyId.set(b.id);
      try {
        const res = yield this.data.declineRequest(b.id);
        if (res.calendarCleared)
          this.toast.info(`${b.booking_ref} declined`);
        else
          this.toast.error(`${b.booking_ref} declined, but its Google Calendar event could NOT be removed: check the calendar connection.`);
        yield this.refresh();
      } catch {
        this.toast.error(`Could not decline ${b.booking_ref}.`);
      } finally {
        this.busyId.set(null);
      }
    });
  }
  cancel(b) {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({
        title: "Cancel booking",
        message: `Cancel ${b.booking_ref} (${b.client_name ?? "no client"})? This frees the slot and removes it from your calendar. This cannot be undone.`,
        confirmLabel: "Cancel booking",
        cancelLabel: "Keep it",
        danger: true
      })))
        return;
      let refund = false;
      if (b.total_paid > 0) {
        refund = yield this.confirm.ask({
          title: "Refund card payments?",
          message: `\u20AC${b.total_paid} has been paid on this booking. Refund any CARD payments via Stripe now? (Cash / Revolut / bank payments are settled by you directly.)`,
          confirmLabel: "Refund now",
          cancelLabel: "Don\u2019t refund"
        });
      }
      this.busyId.set(b.id);
      try {
        const res = yield this.data.cancelBooking(b.id, refund);
        if (res.error) {
          this.toast.error(`Could not cancel ${b.booking_ref}.`);
          return;
        }
        yield this.refresh();
        if (res.calendar_cleared === false) {
          this.toast.error(`${b.booking_ref} cancelled, but its calendar event couldn't be removed \u2014 delete it manually.`);
        } else if (res.refunded) {
          this.toast.success(`${b.booking_ref} cancelled \u2014 \u20AC${res.refunded} refunded`);
        } else {
          this.toast.success(`${b.booking_ref} cancelled`);
        }
      } catch {
        this.toast.error(`Could not cancel ${b.booking_ref}. Please try again.`);
      } finally {
        this.busyId.set(null);
      }
    });
  }
  askDelete(b) {
    return __async(this, null, function* () {
      this.deleteTarget.set(b);
      this.removeEvent.set(true);
      this.invoiceForDelete.set(null);
      this.deleteInvoice.set(false);
      this.deleteOpen.set(true);
      const inv = yield this.data.getInvoiceSummary(b.id);
      this.invoiceForDelete.set(inv);
      this.deleteInvoice.set(!!inv && inv.amount_paid === 0);
    });
  }
  closeDelete() {
    this.deleteOpen.set(false);
    this.deleteTarget.set(null);
    this.invoiceForDelete.set(null);
  }
  confirmDelete() {
    return __async(this, null, function* () {
      const b = this.deleteTarget();
      if (!b)
        return;
      this.deleting.set(true);
      try {
        const remove = this.removeEvent();
        const keepInvoice = !this.deleteInvoice();
        const res = yield this.data.deleteBooking(b.id, remove, keepInvoice);
        if (res.error) {
          this.toast.error(`Could not delete ${b.booking_ref}.`);
          return;
        }
        if (res.keptInvoice) {
          this.toast.info(`Invoice ${this.invoiceForDelete()?.invoice_number ?? ""} kept \u2014 it's now a standalone invoice.`);
        }
        if (remove && res.calendarCleared === false) {
          this.toast.error(`${b.booking_ref} deleted, but its Google Calendar event could NOT be removed: check the calendar connection.`);
        } else {
          this.toast.success(`${b.booking_ref} deleted${remove ? " \xB7 removed from Google Calendar" : ""}`);
        }
        yield this.refresh();
        this.closeDelete();
      } catch {
        this.toast.error(`Could not delete ${b.booking_ref}. Please try again.`);
      } finally {
        this.deleting.set(false);
      }
    });
  }
  paymentLabel(status) {
    return PAYMENT_LABELS[status] ?? status;
  }
  paymentClass(status) {
    return PAYMENT_CLASSES[status] ?? "";
  }
  static {
    this.\u0275fac = function BookingListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookingListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingListComponent, selectors: [["app-booking-list"]], decls: 41, vars: 20, consts: [["rowMenu", ""], ["extMenu", ""], [1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "head-actions"], ["data-tour", "new-booking", "routerLink", "/bookings/new", 1, "btn", "btn--primary"], ["viewBox", "0 0 16 16", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M8 3v10M3 8h10"], ["role", "status", 1, "scope-bar"], [1, "stats"], [1, "stat"], [1, "stat__value"], [1, "stat__label"], [1, "loading"], [1, "empty"], ["title", "Delete booking", 3, "openChange", "open"], ["viewBox", "0 0 16 16", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", 1, "scope-bar__icon"], ["d", "M2 3h12l-4.5 5v4L6.5 13.5V8L2 3z"], [1, "scope-bar__text"], ["type", "button", 1, "btn", "btn--sm", 3, "click"], [1, "spinner"], ["viewBox", "0 0 48 48", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5"], ["x", "8", "y", "10", "width", "32", "height", "30", "rx", "4"], ["d", "M16 6v8M32 6v8M8 22h32"], ["routerLink", "/bookings/new", 1, "btn", "btn--primary"], [1, "toolbar"], [1, "toolbar__views"], [1, "tab", 3, "click"], [1, "tab__count"], ["data-tour", "booking-search", 1, "search"], ["viewBox", "0 0 16 16", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["cx", "7", "cy", "7", "r", "4.5"], ["d", "M11 11l3 3"], ["type", "search", "placeholder", "Search ref, client or job\u2026", 3, "input", "value"], ["data-tour", "booking-tabs", 3, "groups", "state", "period", "summary"], [1, "empty-tab"], ["data-tour", "booking-tabs", 3, "stateChange", "periodChange", "groups", "state", "period", "summary"], [1, "table-wrap"], [1, "table"], [1, "num"], [3, "pageChange", "page", "pageCount", "total"], ["data-label", "Ref", 1, "mono"], ["data-label", "Client", 1, "ellipsis"], ["data-label", "Job", 1, "ellipsis"], ["data-label", "When"], ["data-label", "Total", 1, "num"], ["data-label", "Deleted"], ["data-label", "", 1, "cell--actions"], [1, "link-btn", 3, "click", "disabled"], [3, "row--external", "row--next"], ["data-label", "Ref", 1, "cell--mono"], [1, "ref-link", 3, "click"], [1, "next-badge"], ["data-label", "Job", 1, "cell--title"], ["data-label", "Client", 1, "cell--client"], ["data-label", "When", 1, "cell--date"], [1, "when__abs"], [1, "when__to"], ["title", "This job has more time blocks after this one", 1, "when__blocks"], [1, "when__rel"], ["data-label", "Total"], ["data-label", "Payment"], [1, "pay-cell"], [1, "badge", "badge--tbc"], ["data-label", "Status"], [1, "badge", 3, "ngClass"], ["title", "Post-production", 1, "badge", 3, "ngClass"], ["title", "Somebody outside the team is doing this job, so it reserves no time", 1, "badge", "badge--outsourced"], ["title", "Two of you are on this job and its money is divided", 1, "badge", "badge--shared"], [1, "pay-cell__amt"], [1, "row-actions"], [1, "link-btn", "link-btn--go", 3, "disabled"], [1, "link-btn"], ["aria-label", "More actions", 1, "kebab", 3, "cdkMenuTriggerFor", "disabled"], ["viewBox", "0 0 20 20", "width", "18", "height", "18", "fill", "currentColor"], ["cx", "10", "cy", "4", "r", "1.7"], ["cx", "10", "cy", "10", "r", "1.7"], ["cx", "10", "cy", "16", "r", "1.7"], [1, "link-btn", "link-btn--go", 3, "click", "disabled"], [1, "link-btn", 3, "click"], ["cdkMenu", "", 1, "menu"], ["cdkMenuItem", "", 1, "menu__item", 3, "click"], ["cdkMenuItem", "", 1, "menu__item"], ["cdkMenuItem", "", 1, "menu__item", "menu__item--danger"], ["cdkMenuItem", "", 1, "menu__item", "menu__item--danger", 3, "click"], [1, "del-text"], [1, "del-check"], ["type", "checkbox", "name", "removeEvent", 3, "ngModelChange", "ngModel"], [1, "del-actions"], ["type", "button", 1, "btn", "btn--ghost", 3, "click"], ["type", "button", 1, "btn", "btn--danger", 3, "click", "disabled"], ["type", "checkbox", "name", "deleteInvoice", 3, "ngModelChange", "ngModel"]], template: function BookingListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div")(3, "h1", 4);
        \u0275\u0275text(4, "Bookings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 5);
        \u0275\u0275text(6, "All jobs, shoots and appointments");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 6)(8, "a", 7);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(9, "svg", 8);
        \u0275\u0275element(10, "path", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275text(11, " New booking ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(12, BookingListComponent_Conditional_12_Template, 11, 2, "div", 10);
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(13, "div", 11)(14, "div", 12)(15, "span", 13);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "span", 14);
        \u0275\u0275text(18, "Confirmed bookings");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 12)(20, "span", 13);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "currency");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "span", 14);
        \u0275\u0275text(24, "Expected revenue");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 12)(26, "span", 13);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "currency");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "span", 14);
        \u0275\u0275text(30, "Collected");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "div", 12)(32, "span", 13);
        \u0275\u0275text(33);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "span", 14);
        \u0275\u0275text(35, "Awaiting payment");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(36, BookingListComponent_Conditional_36_Template, 2, 0, "div", 15)(37, BookingListComponent_Conditional_37_Template, 8, 0, "div", 16)(38, BookingListComponent_Conditional_38_Template, 18, 8);
        \u0275\u0275elementStart(39, "app-modal", 17);
        \u0275\u0275listener("openChange", function BookingListComponent_Template_app_modal_openChange_39_listener($event) {
          return $event || ctx.closeDelete();
        });
        \u0275\u0275template(40, BookingListComponent_Conditional_40_Template, 17, 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_8_0;
        \u0275\u0275advance(12);
        \u0275\u0275conditional(!ctx.auth.isOrgScope() ? 12 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.confirmedJobs().length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(22, 10, ctx.expectedRevenue(), "EUR", "symbol", "1.0-0"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(28, 15, ctx.collected(), "EUR", "symbol", "1.0-0"));
        \u0275\u0275advance(4);
        \u0275\u0275classProp("stat--warn", ctx.unpaidCount() > 0);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.unpaidCount());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.data.loading() ? 36 : ctx.data.bookings().length === 0 ? 37 : 38);
        \u0275\u0275advance(3);
        \u0275\u0275property("open", ctx.deleteOpen());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_8_0 = ctx.deleteTarget()) ? 40 : -1, tmp_8_0);
      }
    }, dependencies: [RouterLink, NgClass, DatePipe, CurrencyPipe, CdkMenuTrigger, CdkMenu, CdkMenuItem, FormsModule, CheckboxControlValueAccessor, NgControlStatus, NgModel, ModalComponent, PaginatorComponent, ListFiltersComponent], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n.page[_ngcontent-%COMP%] {\n  max-width: 1600px;\n  padding: 36px 48px;\n}\n@media (max-width: 900px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 24px 20px;\n  }\n}\n.scope-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n  padding: 12px 16px;\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  border-radius: 12px;\n}\n.scope-bar__icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex: none;\n  color: #b45309;\n}\n.scope-bar__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font-size: 14px;\n  color: #78350f;\n}\n.scope-bar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 650;\n}\n.scope-bar[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  flex: none;\n}\n@media (max-width: 640px) {\n  .scope-bar[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-wrap: wrap;\n  }\n  .scope-bar__text[_ngcontent-%COMP%] {\n    flex-basis: calc(100% - 28px);\n  }\n  .scope-bar[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    margin-left: 28px;\n  }\n}\n.stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.stat[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 18px 22px;\n  min-width: 140px;\n  flex: 1;\n}\n.stat__value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 24px;\n  font-weight: 700;\n  color: #0f172a;\n  letter-spacing: -0.03em;\n  line-height: 1.1;\n}\n.stat__label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #94a3b8;\n  margin-top: 4px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.stat--warn[_ngcontent-%COMP%]   .stat__value[_ngcontent-%COMP%] {\n  color: #f97316;\n}\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 18px;\n  flex-wrap: wrap;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 4px;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  max-width: 100%;\n  min-width: 0;\n  scrollbar-width: none;\n}\n.tabs[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.tabs__sep[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  align-self: stretch;\n  width: 1px;\n  margin: 3px 5px;\n  background: #e2e8f0;\n}\n.tab[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 14px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  font-size: 13px;\n  font-weight: 600;\n  color: #475569;\n  border-radius: 8px;\n  transition: all 0.15s ease;\n  white-space: nowrap;\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n}\n.tab--active[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #0f172a;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tab__count[_ngcontent-%COMP%] {\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 700;\n  background: #e2e8f0;\n  color: #475569;\n}\n.tab--active[_ngcontent-%COMP%]   .tab__count[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n  color: #0f172a;\n}\n.tab__count--alert[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.search[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0 12px;\n  min-width: 220px;\n  transition: border-color 0.15s ease;\n}\n.search[_ngcontent-%COMP%]:focus-within {\n  border-color: #F4A922;\n}\n.search[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  color: #94a3b8;\n  flex-shrink: 0;\n}\n.search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  background: none;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  font-size: 13.5px;\n  color: #0f172a;\n  padding: 9px 0;\n  width: 100%;\n}\n.search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n}\n.empty-tab[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 48px 24px;\n  text-align: center;\n  color: #94a3b8;\n  font-size: 14px;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  overflow-x: auto;\n}\n@media (max-width: 760px) {\n  .table-wrap[_ngcontent-%COMP%] {\n    border: none;\n    background: none;\n    overflow: visible;\n  }\n}\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n@media (max-width: 760px) {\n  .table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 12px;\n    padding: 10px 14px;\n    margin: 0 0 10px;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n    margin-bottom: 0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 7px 0;\n    border: none;\n    text-align: right;\n    white-space: normal;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]    + td[_ngcontent-%COMP%] {\n    border-top: 1px solid #e2e8f0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    margin-right: auto;\n    flex: none;\n    font-size: 12px;\n    font-weight: 600;\n    color: #475569;\n    text-align: left;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%] {\n    max-width: none;\n    white-space: normal;\n    overflow: visible;\n    text-overflow: clip;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%]::before {\n    content: none;\n  }\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: #94a3b8;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n  white-space: nowrap;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 11px 14px;\n  font-size: 13.5px;\n  color: #475569;\n  border-bottom: 1px solid #e2e8f0;\n  white-space: nowrap;\n}\n.table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: #fafbfc;\n}\n.row--external[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.cell--mono[_ngcontent-%COMP%] {\n  font-family:\n    "SF Mono",\n    "Fira Mono",\n    monospace;\n  font-size: 12.5px;\n  color: #0f172a;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.cell--title[_ngcontent-%COMP%] {\n  max-width: 320px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.cell--client[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #475569;\n}\n.cell--date[_ngcontent-%COMP%]   .when__abs[_ngcontent-%COMP%] {\n  display: block;\n  color: #0f172a;\n  white-space: nowrap;\n}\n.cell--date[_ngcontent-%COMP%]   .when__to[_ngcontent-%COMP%] {\n  color: #475569;\n  font-weight: 600;\n}\n.cell--date[_ngcontent-%COMP%]   .when__rel[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11.5px;\n  color: #94a3b8;\n  margin-top: 1px;\n}\n.cell--date[_ngcontent-%COMP%]   .when__blocks[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 2px;\n  padding: 1px 6px;\n  border-radius: 6px;\n  font-size: 10.5px;\n  font-weight: 700;\n  background: rgba(244, 169, 34, 0.12);\n  color: #F4A922;\n}\n.row--next[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n}\n.row--next[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n}\n.next-badge[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  padding: 1px 7px;\n  border-radius: 20px;\n  background: #F4A922;\n  color: #000;\n  font-size: 9.5px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  vertical-align: middle;\n}\n.badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 11.5px;\n  font-weight: 600;\n}\n.badge--paid[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.badge--partial[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #a16207;\n}\n.badge--unpaid[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.badge--external[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.badge--status[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  text-decoration: none;\n}\n.btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  border-color: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.92);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  font-size: 12.5px;\n}\n.btn--danger[_ngcontent-%COMP%] {\n  background: #dc2626;\n  border-color: #dc2626;\n  color: #fff;\n}\n.btn--danger[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.92);\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.del-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #475569;\n  line-height: 1.5;\n  margin: 0 0 16px;\n}\n.del-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0f172a;\n}\n.del-check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  cursor: pointer;\n  margin-bottom: 4px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.del-check[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  margin-top: 1px;\n  flex-shrink: 0;\n  cursor: pointer;\n  accent-color: #F4A922;\n}\n.del-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 22px;\n}\n.cell--actions[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.ref-link[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  font-family:\n    "SF Mono",\n    "Fira Mono",\n    monospace;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.ref-link[_ngcontent-%COMP%]:hover {\n  color: #F4A922;\n  text-decoration: underline;\n}\n.pay-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  align-items: flex-start;\n}\n.pay-cell__amt[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n}\n.kebab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  color: #64748b;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.kebab[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f8fafc;\n  color: #0f172a;\n}\n.kebab[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.kebab[aria-expanded=true][_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #0f172a;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: background 0.15s ease;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 60px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 2.5px solid #e2e8f0;\n  border-top-color: #F4A922;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  padding: 64px 40px;\n  color: #94a3b8;\n  text-align: center;\n}\n.empty[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  opacity: 0.35;\n}\n.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n  max-width: 300px;\n}\n.badge--toconfirm[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.16);\n  color: #b45309;\n}\n.badge--off[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #94a3b8;\n}\n.link-btn--go[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.link-btn--go[_ngcontent-%COMP%]:hover {\n  background: rgba(22, 163, 74, 0.1);\n}\n.badge--outsourced[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  color: #475569;\n  margin-left: 4px;\n}\n.badge--shared[_ngcontent-%COMP%] {\n  background: #e0e7ff;\n  color: #3730a3;\n  margin-left: 4px;\n}\n.badge--tbc[_ngcontent-%COMP%] {\n  background: #eef2f6;\n  color: #475569;\n  font-style: italic;\n}\n.badge--work[_ngcontent-%COMP%] {\n  background: #e0e7ff;\n  color: #4338ca;\n  margin-left: 4px;\n}\n.badge--work-done[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n  margin-left: 4px;\n}\n.toolbar__views[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 4px;\n  flex: 0 0 auto;\n}\n/*# sourceMappingURL=booking-list.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingListComponent, { className: "BookingListComponent", filePath: "src/app/booking/platform/bookings/booking-list/booking-list.component.ts", lineNumber: 58 });
})();
export {
  BookingListComponent
};
//# sourceMappingURL=chunk-VNUU52KQ.js.map
