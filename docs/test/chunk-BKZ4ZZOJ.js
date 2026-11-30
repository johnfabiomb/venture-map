import {
  InvoiceActionsComponent,
  InvoiceSendComponent
} from "./chunk-N4FMJJCZ.js";
import "./chunk-CGN67MVN.js";
import {
  ExpenseDialogComponent
} from "./chunk-GE6LTNOJ.js";
import {
  PaymentDialogComponent
} from "./chunk-WP3GZDSR.js";
import "./chunk-LGATPQCA.js";
import {
  BookingAdminService
} from "./chunk-PCLX7B74.js";
import "./chunk-BD6RBKPC.js";
import {
  EMPTY_PERIOD,
  ListFiltersComponent,
  countsFor,
  isFilterEmpty
} from "./chunk-RRIASIRC.js";
import {
  PaginatorComponent,
  paginate
} from "./chunk-PZSEKJWE.js";
import "./chunk-UXUAJ2R3.js";
import "./chunk-FBVB6ZPT.js";
import {
  ConfirmService
} from "./chunk-HUJMPYCS.js";
import {
  ToastService
} from "./chunk-FL4TWET2.js";
import {
  BookingDataService,
  inPeriod,
  onScopeChange,
  periodLabel
} from "./chunk-L2YC77UF.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import "./chunk-6BWV67QS.js";
import "./chunk-ZIGQXEZ7.js";
import "./chunk-7VIBRFOE.js";
import {
  RouterLink
} from "./chunk-JB5VZMLM.js";
import "./chunk-5BHDWKSK.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  CurrencyPipe,
  DatePipe,
  computed,
  effect,
  inject,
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
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NRF74OSI.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/booking/platform/invoices/invoices-admin.component.ts
var _c0 = (a0) => ["/bookings", a0];
var _forTrack0 = ($index, $item) => $item.id;
function InvoicesAdminComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportCsv());
    });
    \u0275\u0275text(1, "Export CSV");
    \u0275\u0275elementEnd();
  }
}
function InvoicesAdminComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoicesAdminComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "No invoices yet.");
    \u0275\u0275elementEnd();
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.deleted().length);
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-list-filters", 23);
    \u0275\u0275twoWayListener("stateChange", function InvoicesAdminComponent_Conditional_13_Conditional_37_Template_app_list_filters_stateChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.filterState, $event) || (ctx_r1.filterState = $event);
      return \u0275\u0275resetView($event);
    })("periodChange", function InvoicesAdminComponent_Conditional_13_Conditional_37_Template_app_list_filters_periodChange_0_listener($event) {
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
    \u0275\u0275property("dateFields", ctx_r1.dateFields)("summary", ctx_r1.summary());
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind4(2, 1, ctx_r1.pickedBalance(), ctx_r1.currency(), "symbol", "1.0-2"), " outstanding");
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_4_Conditional_2_Template, 3, 6, "span", 32);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r1.pickedClientName()) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "this client");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.pickedBalance() > 0 ? 2 : -1);
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" These are ", ctx_r1.pickedClientKeys().size, " different clients. One email goes to one client, so untick all but one. ");
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pickRestForClient());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Add this client's other ", ctx_r1.restForClient().length, " ");
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSendPicked("reminder"));
    });
    \u0275\u0275text(1, " Send reminder ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r1.oneClient());
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 24)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_4_Template, 3, 2)(5, InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_5_Template, 2, 1, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275template(7, InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_7_Template, 2, 1, "button", 27)(8, InvoicesAdminComponent_Conditional_13_Conditional_38_Conditional_8_Template, 2, 1, "button", 28);
    \u0275\u0275elementStart(9, "button", 29);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_38_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openSendPicked("invoice"));
    });
    \u0275\u0275text(10, " Send together ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 30);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_38_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearPicked());
    });
    \u0275\u0275text(12, "Clear");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.pickedRows().length, " selected");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.oneClient() ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.restForClient().length ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.allPickedOwe() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.oneClient());
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Nothing deleted. Removed invoices appear here and can be brought back.");
    \u0275\u0275elementEnd();
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 40);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 41);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 42);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 43)(15, "button", 44);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_For_17_Template_button_click_15_listener() {
      const d_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.restore(d_r10));
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_14_0;
    const d_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_13_0 = d_r10.invoice_number) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "Draft");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_14_0 = d_r10.client_name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r10.service_date ? \u0275\u0275pipeBind2(7, 7, d_r10.service_date, "d MMM y") : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(10, 10, d_r10.amount_gross, ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 15, d_r10.deleted_at, "d MMM y"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.restoring() === d_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.restoring() === d_r10.id ? "Restoring\u2026" : "Restore", " ");
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Invoice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 36);
    \u0275\u0275text(11, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Deleted");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_For_17_Template, 17, 18, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "app-paginator", 37);
    \u0275\u0275listener("pageChange", function InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_Template_app_paginator_pageChange_18_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pagedDeleted.setPage($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r1.pagedDeleted.items());
    \u0275\u0275advance(2);
    \u0275\u0275property("page", ctx_r1.pagedDeleted.page())("pageCount", ctx_r1.pagedDeleted.pageCount())("total", ctx_r1.pagedDeleted.total());
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_0_Template, 2, 0, "p", 7)(1, InvoicesAdminComponent_Conditional_13_Conditional_39_Conditional_1_Template, 19, 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.deleted().length === 0 ? 0 : 1);
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emptyText());
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 63);
    \u0275\u0275listener("change", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_2_Template_input_change_0_listener() {
      \u0275\u0275restoreView(_r14);
      const r_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.togglePick(r_r13));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const r_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("checked", ctx_r1.isPicked(r_r13));
    \u0275\u0275attribute("aria-label", "Select invoice " + ((tmp_14_0 = r_r13.invoice_number) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : ""));
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 64);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_5_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r15);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, r_r13.booking_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r13.booking_ref);
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1, "No booking");
    \u0275\u0275elementEnd();
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", r_r13.days_overdue, "d overdue");
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 48);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_tr_click_0_listener() {
      const r_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.open(r_r13));
    });
    \u0275\u0275elementStart(1, "td", 49);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_td_click_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(2, InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_2_Template, 1, 2, "input", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 38);
    \u0275\u0275text(4);
    \u0275\u0275template(5, InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_5_Template, 2, 4, "a", 51)(6, InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_6_Template, 2, 0, "span", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 40);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 53);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 39);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 54);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 55);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 56);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 41);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td", 57);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "td", 58);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "td", 59)(31, "span", 60);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Conditional_33_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "td", 43)(35, "app-invoice-actions", 62);
    \u0275\u0275listener("send", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_app_invoice_actions_send_35_listener($event) {
      const r_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSend(r_r13, $event));
    })("addCost", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_app_invoice_actions_addCost_35_listener() {
      const r_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openCost(r_r13));
    })("recordPayment", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_app_invoice_actions_recordPayment_35_listener() {
      const r_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openPay(r_r13));
    })("changed", function InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template_app_invoice_actions_changed_35_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.reload());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    let tmp_22_0;
    const r_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("row--picked", ctx_r1.isPicked(r_r13));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canPick(r_r13) ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_14_0 = r_r13.invoice_number) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r13.has_booking && r_r13.booking_id ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r13.service_date ? \u0275\u0275pipeBind2(9, 31, r_r13.service_date, "d MMM y") : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("due", r_r13.is_overdue);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r13.due_date ? \u0275\u0275pipeBind2(12, 34, r_r13.due_date, "d MMM y") : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_19_0 = r_r13.client_name) !== null && tmp_19_0 !== void 0 ? tmp_19_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_20_0 = r_r13.staff_name) !== null && tmp_20_0 !== void 0 ? tmp_20_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_21_0 = r_r13.created_by_name) !== null && tmp_21_0 !== void 0 ? tmp_21_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_22_0 = r_r13.service_name) !== null && tmp_22_0 !== void 0 ? tmp_22_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(23, 37, r_r13.amount_gross, ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(26, 42, r_r13.amount_paid, ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("due", r_r13.balance_due > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(29, 47, r_r13.balance_due, ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("badge--paid", r_r13.payment_status === "paid")("badge--partial", r_r13.payment_status === "partial")("badge--unpaid", r_r13.payment_status === "unpaid")("badge--void", r_r13.payment_status === "void")("badge--draft", r_r13.payment_status === "draft");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabel(r_r13));
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r13.is_overdue ? 33 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("invoice", r_r13);
  }
}
function InvoicesAdminComponent_Conditional_13_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "table", 35)(2, "thead")(3, "tr")(4, "th", 45)(5, "span", 46);
    \u0275\u0275text(6, "Select");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Invoice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Due");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Worker");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Raised by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th", 36);
    \u0275\u0275text(22, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th", 36);
    \u0275\u0275text(24, "Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th", 36);
    \u0275\u0275text(26, "Balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th");
    \u0275\u0275text(28, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "tbody");
    \u0275\u0275repeaterCreate(31, InvoicesAdminComponent_Conditional_13_Conditional_41_For_32_Template, 36, 52, "tr", 47, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "app-paginator", 37);
    \u0275\u0275listener("pageChange", function InvoicesAdminComponent_Conditional_13_Conditional_41_Template_app_paginator_pageChange_33_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.paged.setPage($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(31);
    \u0275\u0275repeater(ctx_r1.paged.items());
    \u0275\u0275advance(2);
    \u0275\u0275property("page", ctx_r1.paged.page())("pageCount", ctx_r1.paged.pageCount())("total", ctx_r1.paged.total());
  }
}
function InvoicesAdminComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3, "Invoices");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 13)(7, "span", 14);
    \u0275\u0275text(8, "Billed (gross)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "span", 14);
    \u0275\u0275text(14, "Collected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 16);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "span", 14);
    \u0275\u0275text(20, "Outstanding");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 17);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 13)(25, "span", 14);
    \u0275\u0275text(26, "Overdue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 15);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 18)(31, "button", 19);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleted());
    });
    \u0275\u0275text(32, "Invoices");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 19);
    \u0275\u0275listener("click", function InvoicesAdminComponent_Conditional_13_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleted());
    });
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35, "Deleted");
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, InvoicesAdminComponent_Conditional_13_Conditional_36_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(37, InvoicesAdminComponent_Conditional_13_Conditional_37_Template, 1, 5, "app-list-filters", 21)(38, InvoicesAdminComponent_Conditional_13_Conditional_38_Template, 13, 5, "div", 22)(39, InvoicesAdminComponent_Conditional_13_Conditional_39_Template, 2, 1)(40, InvoicesAdminComponent_Conditional_13_Conditional_40_Template, 2, 1, "p", 7)(41, InvoicesAdminComponent_Conditional_13_Conditional_41_Template, 34, 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.inWindow().length);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(11, 15, ctx_r1.totalBilled(), ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(17, 20, ctx_r1.totalPaid(), ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(23, 25, ctx_r1.outstanding(), ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(5);
    \u0275\u0275classProp("summary__val--due", ctx_r1.overdueTotal() > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(29, 30, ctx_r1.overdueTotal(), ctx_r1.currency(), "symbol", "1.0-2"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("tab--active", !ctx_r1.showDeleted());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.showDeleted());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.deleted().length ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.showDeleted() ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.showDeleted() && ctx_r1.pickedRows().length ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showDeleted() ? 39 : ctx_r1.visible().length === 0 ? 40 : 41);
  }
}
var GROUP_KEYS = ["pay", "flag", "status", "link"];
var STATUS_LABEL = {
  unpaid: "Unpaid",
  partial: "Partial",
  paid: "Paid",
  void: "Void",
  draft: "Draft"
};
var InvoicesAdminComponent = class _InvoicesAdminComponent {
  /**
   * Which client a row belongs to, for the "one email, one client" rule.
   *
   * A walk-in has no client record, only a typed name, so the name is the identity there.
   * A row with NEITHER is its own key: two nameless invoices are not evidence of one
   * client, and quietly batching them would email one person someone else's bill.
   */
  clientKey(r) {
    if (r.client_id)
      return `id:${r.client_id}`;
    const n = (r.client_name ?? "").trim().toLowerCase();
    return n ? `name:${n}` : `row:${r.id}`;
  }
  /** A draft has no number and was never handed to anyone, so InvoiceActionsComponent
   *  refuses to send it. A checkbox on one would offer what the row's own menu won't. */
  canPick(r) {
    return r.status !== "draft";
  }
  isPicked(r) {
    return this.picked().has(r.id);
  }
  togglePick(r) {
    if (!this.canPick(r))
      return;
    const next = new Set(this.picked());
    if (!next.delete(r.id))
      next.add(r.id);
    this.picked.set(next);
  }
  clearPicked() {
    this.picked.set(/* @__PURE__ */ new Set());
  }
  pickRestForClient() {
    const next = new Set(this.picked());
    for (const r of this.restForClient())
      next.add(r.id);
    this.picked.set(next);
  }
  openSendPicked(kind) {
    if (!this.oneClient())
      return;
    this.sendIds.set(this.pickedRows().map((r) => r.id));
    this.sendKind.set(kind);
    this.sendOpen.set(true);
  }
  /** After a send: the selection is spent, and sending can issue a draft or change a
   *  row's tab, so the list is re-pulled too. */
  onSent() {
    this.clearPicked();
    void this.reload();
  }
  loadDeleted() {
    return __async(this, null, function* () {
      this.deleted.set(yield this.data.listDeletedInvoices());
    });
  }
  restore(d) {
    return __async(this, null, function* () {
      if (this.restoring())
        return;
      if (!(yield this.confirm.ask({
        title: "Restore invoice",
        message: `Bring ${d.invoice_number ?? "this invoice"} back, with its lines and share links?`,
        confirmLabel: "Restore"
      })))
        return;
      this.restoring.set(d.id);
      try {
        const res = yield this.data.restoreInvoice(d.id);
        if (!res.restored) {
          this.toast.error(res.error ?? "Could not restore.");
          return;
        }
        this.toast.success("Invoice restored");
        yield Promise.all([this.reload(), this.loadDeleted()]);
      } finally {
        this.restoring.set("");
      }
    });
  }
  openCost(r) {
    if (!r.booking_id)
      return;
    this.costBookingId.set(r.booking_id);
    this.costOpen.set(true);
  }
  openPay(r) {
    this.payRow.set(r);
    this.payOpen.set(true);
  }
  openSend(r, kind) {
    this.sendIds.set([r.id]);
    this.sendKind.set(kind);
    this.sendOpen.set(true);
  }
  rowDate(r) {
    return this.period().field === "issue_date" ? r.issue_date ?? r.service_date : r.service_date ?? r.issue_date;
  }
  optionMatches(r, group, value) {
    switch (group) {
      case "status":
        return r.status === value;
      case "pay":
        return r.payment_status === value;
      // Overdue CUTS ACROSS payment status rather than being one, which is why it is
      // its own dimension and not another payment chip.
      case "flag":
        return value === "overdue" ? !!r.is_overdue : false;
      case "link":
        return value === "linked" ? !!r.has_booking : !r.has_booking;
      default:
        return true;
    }
  }
  passesAll(r, st, skip) {
    for (const key of GROUP_KEYS) {
      if (key === skip)
        continue;
      const sel = st[key] ?? [];
      if (sel.length && !sel.some((v) => this.optionMatches(r, key, v)))
        return false;
    }
    return true;
  }
  openDeleted() {
    this.showDeleted.set(true);
  }
  closeDeleted() {
    this.showDeleted.set(false);
  }
  constructor() {
    this.data = inject(BookingDataService);
    this.admin = inject(BookingAdminService);
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.currency = signal("EUR");
    this.invoices = signal([]);
    this.loading = signal(true);
    this.sendOpen = signal(false);
    this.sendIds = signal([]);
    this.sendKind = signal("invoice");
    this.picked = signal(/* @__PURE__ */ new Set());
    this.pickedRows = computed(() => {
      const ids = this.picked();
      return ids.size ? this.visible().filter((r) => ids.has(r.id)) : [];
    });
    this.pickedClientKeys = computed(() => new Set(this.pickedRows().map((r) => this.clientKey(r))));
    this.oneClient = computed(() => this.pickedClientKeys().size === 1);
    this.pickedClientName = computed(() => this.pickedRows()[0]?.client_name ?? null);
    this.pickedBalance = computed(() => this.pickedRows().reduce((s, r) => s + r.balance_due, 0));
    this.allPickedOwe = computed(() => this.pickedRows().length > 0 && this.pickedRows().every((r) => r.balance_due > 0));
    this.restForClient = computed(() => {
      if (!this.oneClient())
        return [];
      const [key] = [...this.pickedClientKeys()];
      const ids = this.picked();
      return this.visible().filter((r) => this.canPick(r) && !ids.has(r.id) && this.clientKey(r) === key);
    });
    this.deleted = signal([]);
    this.restoring = signal("");
    this.costOpen = signal(false);
    this.costBookingId = signal(null);
    this.payOpen = signal(false);
    this.payRow = signal(null);
    this.filterState = signal({});
    this.period = signal(__spreadProps(__spreadValues({}, EMPTY_PERIOD), { field: "service_date" }));
    this.dateFields = [
      { value: "service_date", label: "service date" },
      { value: "issue_date", label: "issue date" }
    ];
    this.showDeleted = signal(false);
    this.inWindow = computed(() => this.invoices().filter((r) => inPeriod(this.rowDate(r), this.period())));
    this.visible = computed(() => this.inWindow().filter((r) => this.passesAll(r, this.filterState())));
    this.filterGroups = computed(() => {
      const st = this.filterState(), base = this.inWindow();
      const build = (key, label, opts, alert = "") => {
        const counts = countsFor(base, opts.map((o) => o[0]), (r) => this.passesAll(r, st, key), (r, v) => this.optionMatches(r, key, v));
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
        build("pay", "Payment", [["unpaid", "Unpaid"], ["partial", "Partially paid"], ["paid", "Paid"]], "unpaid"),
        build("flag", "Flags", [["overdue", "Overdue"]], "overdue"),
        build("status", "State", [["draft", "Draft"], ["issued", "Issued"], ["void", "Void"]]),
        build("link", "Job", [["linked", "Has a booking"], ["standalone", "Standalone"]])
      ];
    });
    this.summary = computed(() => {
      const v = this.visible();
      if (!v.length)
        return "";
      const money = (x) => `\u20AC${Math.round(x).toLocaleString("en")}`;
      const owed = v.reduce((s, r) => s + r.balance_due, 0);
      const late = v.reduce((s, r) => s + (r.is_overdue ? r.balance_due : 0), 0);
      return `${v.length} invoice${v.length === 1 ? "" : "s"} \xB7 ${money(v.reduce((s, r) => s + r.amount_gross, 0))} billed` + (owed > 5e-3 ? ` \xB7 ${money(owed)} outstanding` : "") + (late > 5e-3 ? ` \xB7 ${money(late)} overdue` : "") + ` \xB7 ${periodLabel(this.period())} by ${this.period().field === "issue_date" ? "issue date" : "service date"}`;
    });
    this.emptyText = computed(() => isFilterEmpty(this.filterState(), this.period()) ? "No invoices yet." : "No invoices match these filters. Loosen one, or clear them.");
    this.paged = paginate(this.visible);
    this.pagedDeleted = paginate(this.deleted);
    this.totalBilled = computed(() => this.inWindow().reduce((s, r) => s + r.amount_gross, 0));
    this.totalNet = computed(() => this.inWindow().reduce((s, r) => s + r.amount_net, 0));
    this.overdueTotal = computed(() => this.inWindow().reduce((s, r) => s + (r.is_overdue ? r.balance_due : 0), 0));
    this.totalPaid = computed(() => this.inWindow().reduce((s, r) => s + r.amount_paid, 0));
    this.outstanding = computed(() => this.inWindow().reduce((s, r) => s + r.balance_due, 0));
    effect(() => {
      this.filterState();
      this.period();
      this.paged.reset();
    });
    effect(() => {
      const visible = new Set(this.visible().map((r) => r.id));
      untracked(() => {
        const current = this.picked();
        if (!current.size)
          return;
        const kept = [...current].filter((id) => visible.has(id));
        if (kept.length !== current.size)
          this.picked.set(new Set(kept));
      });
    });
    onScopeChange(this.auth, () => void this.loadAll());
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.auth.initialize();
    });
  }
  loadAll() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (org) {
        const s = yield this.admin.getOrgSettings(org);
        this.currency.set(s?.currency || "EUR");
      }
      this.invoices.set(yield this.data.queryInvoices());
      this.loading.set(false);
      void this.loadDeleted();
    });
  }
  /** Re-pull the rows. Sending can ISSUE a draft, which gives it a number and changes
   *  which tab it belongs to — so the list must refresh, not just the dialog. */
  reload() {
    return __async(this, null, function* () {
      this.invoices.set(yield this.data.queryInvoices());
    });
  }
  statusLabel(r) {
    return STATUS_LABEL[r.payment_status];
  }
  /** Open the printable invoice. A booking-linked one keeps its existing URL so old
   *  links stay valid; a standalone invoice is addressed by its own id via `?inv=`. */
  open(r) {
    const url = r.booking_id ? `/book/invoice/${r.booking_id}` : `/book/invoice?inv=${r.id}`;
    window.open(url, "_blank", "noopener");
  }
  /** Booking-linked invoices keep the booking-keyed editor route (the booking detail
   *  page links there); a standalone invoice opens by its own id. */
  editLink(r) {
    return r.booking_id ? ["/bookings/invoice-edit", r.booking_id] : ["/bookings/invoices/edit", r.id];
  }
  /** Copy the client-shareable (no-login) invoice link.
   *  A booking-linked invoice reuses its pay-link token so nothing changes for existing
   *  clients. A standalone invoice mints an INVOICE token, which grants only "view this
   *  invoice" — not the pay page and the deliverables a pay link would also open. */
  copyShareLink(r) {
    return __async(this, null, function* () {
      const url = r.booking_id ? yield this.data.invoiceShareLink(r.booking_id) : yield this.data.invoiceShareLinkById(r.id);
      if (!url) {
        this.toast.error("Could not create the invoice link.");
        return;
      }
      yield navigator.clipboard.writeText(url);
      this.toast.success("Invoice link copied \u2014 share it with your client");
    });
  }
  /** Download the visible list as CSV for the accountant. */
  exportCsv() {
    const rows = [["Invoice", "Date", "Client", "Worker", "Service", "Gross", "Net", "Paid", "Balance", "Status"]];
    for (const r of this.visible()) {
      rows.push([
        r.invoice_number ?? "",
        (r.service_date ?? "").slice(0, 10),
        (r.client_name ?? "").replace(/"/g, '""'),
        (r.staff_name ?? "").replace(/"/g, '""'),
        (r.service_name ?? "").replace(/"/g, '""'),
        r.amount_gross.toFixed(2),
        r.amount_net.toFixed(2),
        r.amount_paid.toFixed(2),
        r.balance_due.toFixed(2),
        r.payment_status
      ]);
    }
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoices-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  static {
    this.\u0275fac = function InvoicesAdminComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InvoicesAdminComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InvoicesAdminComponent, selectors: [["app-invoices-admin"]], decls: 17, vars: 11, consts: [[1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "head-tools"], [1, "btn", "btn--ghost"], ["routerLink", "/bookings/invoices/new", "data-tour", "inv-new", 1, "btn", "btn--primary"], [1, "muted"], [3, "openChange", "saved", "open", "forBookingId"], [3, "openChange", "kindChange", "sent", "open", "invoiceIds", "kind"], [3, "openChange", "saved", "open", "invoiceId", "balance", "reference"], [1, "btn", "btn--ghost", 3, "click"], ["data-tour", "inv-summary", 1, "summary"], [1, "summary__card"], [1, "summary__label"], [1, "summary__val"], [1, "summary__val", "summary__val--ok"], [1, "summary__val", "summary__val--due"], ["role", "tablist", 1, "tabs"], [1, "tab", 3, "click"], [1, "tab__count"], [3, "groups", "state", "period", "dateFields", "summary"], ["role", "status", 1, "bulk"], [3, "stateChange", "periodChange", "groups", "state", "period", "dateFields", "summary"], [1, "bulk__what"], [1, "bulk__warn"], [1, "bulk__acts"], [1, "btn", "btn--ghost", "btn--sm"], [1, "btn", "btn--ghost", "btn--sm", 3, "disabled"], [1, "btn", "btn--primary", "btn--sm", 3, "click", "disabled"], [1, "btn", "btn--ghost", "btn--sm", 3, "click"], [1, "bulk__who"], [1, "bulk__sum"], [1, "btn", "btn--ghost", "btn--sm", 3, "click", "disabled"], [1, "table-wrap"], [1, "table"], [1, "num"], [3, "pageChange", "page", "pageCount", "total"], ["data-label", "Invoice", 1, "mono"], ["data-label", "Client", 1, "ellipsis"], ["data-label", "Date"], ["data-label", "Total", 1, "num"], ["data-label", "Deleted"], ["data-label", "", 1, "actions"], [1, "link-btn", 3, "click", "disabled"], [1, "pick"], [1, "sr-only"], [1, "row", 3, "row--picked"], [1, "row", 3, "click"], ["data-label", "", 1, "pick", 3, "click"], ["type", "checkbox", 3, "checked"], ["title", "Open the booking", 1, "inv-job", 3, "routerLink"], [1, "inv-job", "inv-job--none"], ["data-label", "Due"], ["data-label", "Worker", 1, "ellipsis"], ["data-label", "Raised by", 1, "ellipsis"], ["data-label", "Service", 1, "ellipsis"], ["data-label", "Paid", 1, "num"], ["data-label", "Balance", 1, "num"], ["data-label", "Status"], [1, "badge"], [1, "badge", "badge--overdue"], [3, "send", "addCost", "recordPayment", "changed", "invoice"], ["type", "checkbox", 3, "change", "checked"], ["title", "Open the booking", 1, "inv-job", 3, "click", "routerLink"]], template: function InvoicesAdminComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "Invoices");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, "Your money record. An invoice can sit on a job in the calendar, or stand on its own.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275template(8, InvoicesAdminComponent_Conditional_8_Template, 2, 0, "button", 5);
        \u0275\u0275elementStart(9, "a", 6);
        \u0275\u0275text(10, "New invoice");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(11, InvoicesAdminComponent_Conditional_11_Template, 2, 0, "p", 7)(12, InvoicesAdminComponent_Conditional_12_Template, 2, 0, "p", 7)(13, InvoicesAdminComponent_Conditional_13_Template, 42, 35);
        \u0275\u0275elementStart(14, "app-expense-dialog", 8);
        \u0275\u0275twoWayListener("openChange", function InvoicesAdminComponent_Template_app_expense_dialog_openChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.costOpen, $event) || (ctx.costOpen = $event);
          return $event;
        });
        \u0275\u0275listener("saved", function InvoicesAdminComponent_Template_app_expense_dialog_saved_14_listener() {
          return ctx.reload();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "app-invoice-send", 9);
        \u0275\u0275twoWayListener("openChange", function InvoicesAdminComponent_Template_app_invoice_send_openChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sendOpen, $event) || (ctx.sendOpen = $event);
          return $event;
        })("kindChange", function InvoicesAdminComponent_Template_app_invoice_send_kindChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sendKind, $event) || (ctx.sendKind = $event);
          return $event;
        });
        \u0275\u0275listener("sent", function InvoicesAdminComponent_Template_app_invoice_send_sent_15_listener() {
          return ctx.onSent();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "app-payment-dialog", 10);
        \u0275\u0275twoWayListener("openChange", function InvoicesAdminComponent_Template_app_payment_dialog_openChange_16_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.payOpen, $event) || (ctx.payOpen = $event);
          return $event;
        });
        \u0275\u0275listener("saved", function InvoicesAdminComponent_Template_app_payment_dialog_saved_16_listener() {
          return ctx.reload();
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_8_0;
        let tmp_9_0;
        let tmp_10_0;
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.invoices().length > 0 ? 8 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 11 : ctx.invoices().length === 0 ? 12 : 13);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("open", ctx.costOpen);
        \u0275\u0275property("forBookingId", ctx.costBookingId());
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("open", ctx.sendOpen);
        \u0275\u0275property("invoiceIds", ctx.sendIds());
        \u0275\u0275twoWayProperty("kind", ctx.sendKind);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("open", ctx.payOpen);
        \u0275\u0275property("invoiceId", (tmp_8_0 = (tmp_8_0 = ctx.payRow()) == null ? null : tmp_8_0.id) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : null)("balance", (tmp_9_0 = (tmp_9_0 = ctx.payRow()) == null ? null : tmp_9_0.balance_due) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : 0)("reference", (tmp_10_0 = (tmp_10_0 = ctx.payRow()) == null ? null : tmp_10_0.invoice_number) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : "");
      }
    }, dependencies: [DatePipe, CurrencyPipe, RouterLink, InvoiceSendComponent, ExpenseDialogComponent, PaginatorComponent, InvoiceActionsComponent, PaymentDialogComponent, ListFiltersComponent], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.page[_ngcontent-%COMP%] {\n  max-width: 1640px;\n  padding: 36px 48px;\n}\n@media (max-width: 900px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 24px 20px;\n  }\n}\n.head-tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.year-select[_ngcontent-%COMP%] {\n  min-width: 110px;\n}\n.summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 2px;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 4px;\n}\n.tab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 14px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: #475569;\n  border-radius: 8px;\n  transition: all 0.15s ease;\n  white-space: nowrap;\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n}\n.tab--active[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #0f172a;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n}\n.tab__count[_ngcontent-%COMP%] {\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 700;\n  background: #e2e8f0;\n  color: #475569;\n}\n.tab--active[_ngcontent-%COMP%]   .tab__count[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n  color: #0f172a;\n}\n.badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  white-space: nowrap;\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.badge--paid[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.badge--partial[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #a16207;\n}\n.badge--unpaid[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.badge--void[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n  text-decoration: line-through;\n}\n.badge--draft[_ngcontent-%COMP%] {\n  background: var(--color-bg-muted);\n  color: var(--color-text-muted);\n}\n.badge--overdue[_ngcontent-%COMP%] {\n  background: #b45309;\n  color: #fff;\n  margin-left: 6px;\n}\n.summary__card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.summary__label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.summary__val[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: #0f172a;\n}\n.summary__val--ok[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.summary__val--due[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  overflow-x: auto;\n}\n@media (max-width: 760px) {\n  .table-wrap[_ngcontent-%COMP%] {\n    border: none;\n    background: none;\n    overflow: visible;\n  }\n}\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n@media (max-width: 760px) {\n  .table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 12px;\n    padding: 10px 14px;\n    margin: 0 0 10px;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n    margin-bottom: 0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 7px 0;\n    border: none;\n    text-align: right;\n    white-space: normal;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]    + td[_ngcontent-%COMP%] {\n    border-top: 1px solid #e2e8f0;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    margin-right: auto;\n    flex: none;\n    font-size: 12px;\n    font-weight: 600;\n    color: #475569;\n    text-align: left;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%] {\n    max-width: none;\n    white-space: normal;\n    overflow: visible;\n    text-overflow: clip;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n  .table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label=""][_ngcontent-%COMP%]::before {\n    content: none;\n  }\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: #94a3b8;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n  white-space: nowrap;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 11px 14px;\n  font-size: 13.5px;\n  color: #475569;\n  border-bottom: 1px solid #e2e8f0;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\nth.num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.actions[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.kebab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  color: #64748b;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.kebab[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #0f172a;\n}\n.kebab[aria-expanded=true][_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #0f172a;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  text-decoration: none;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.mono[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n  color: #0f172a;\n}\n.inv-job[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 2px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--color-text-muted);\n  text-decoration: none;\n}\n.inv-job[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-base);\n  text-decoration: underline;\n}\n.inv-job--none[_ngcontent-%COMP%] {\n  font-style: italic;\n}\n.inv-job--none[_ngcontent-%COMP%]:hover {\n  text-decoration: none;\n  color: var(--color-text-muted);\n}\n.ellipsis[_ngcontent-%COMP%] {\n  max-width: 200px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.due[_ngcontent-%COMP%] {\n  color: #b45309;\n  font-weight: 600;\n}\n.table[_ngcontent-%COMP%]   th.pick[_ngcontent-%COMP%], \n.table[_ngcontent-%COMP%]   td.pick[_ngcontent-%COMP%] {\n  width: 40px;\n  min-width: 40px;\n  max-width: 40px;\n  padding-left: 12px;\n  padding-right: 0;\n  text-align: left;\n}\n.table[_ngcontent-%COMP%]   th.pick[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.table[_ngcontent-%COMP%]   td.pick[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: #F4A922;\n  cursor: pointer;\n  margin: 0;\n}\n.row--picked[_ngcontent-%COMP%]    > td[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.12);\n}\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  border: 0;\n}\n.bulk[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px 16px;\n  margin: 0 0 14px;\n  padding: 11px 16px;\n  border: 1.5px solid #F4A922;\n  border-radius: 8px;\n  background: rgba(244, 169, 34, 0.12);\n}\n.bulk__what[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 6px 12px;\n  font-size: 13px;\n}\n.bulk[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.bulk__who[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.bulk__sum[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #b45309;\n}\n.bulk__warn[_ngcontent-%COMP%] {\n  color: #475569;\n  max-width: 52ch;\n}\n.bulk__acts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n@media (max-width: 760px) {\n  .bulk__acts[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .bulk__acts[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=invoices-admin.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InvoicesAdminComponent, { className: "InvoicesAdminComponent", filePath: "src/app/booking/platform/invoices/invoices-admin.component.ts", lineNumber: 55 });
})();
export {
  InvoicesAdminComponent
};
//# sourceMappingURL=chunk-BKZ4ZZOJ.js.map
