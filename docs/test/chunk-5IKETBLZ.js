import {
  DocumentDialogComponent,
  DocumentsService
} from "./chunk-KOAKFJQQ.js";
import {
  DEFAULT_INVOICE_EMAIL,
  DEFAULT_REMINDER_EMAIL,
  INVOICE_EMAIL_KEY_DEFS
} from "./chunk-CGN67MVN.js";
import {
  InfoHintComponent
} from "./chunk-Q4NT7T4P.js";
import {
  SelectComponent
} from "./chunk-LGATPQCA.js";
import {
  BookingAdminService,
  PICKABLE_COLORS
} from "./chunk-PCLX7B74.js";
import "./chunk-UXUAJ2R3.js";
import "./chunk-FBVB6ZPT.js";
import {
  ConfirmService
} from "./chunk-HUJMPYCS.js";
import {
  ToastService
} from "./chunk-FL4TWET2.js";
import {
  BookingDataService
} from "./chunk-L2YC77UF.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-6BWV67QS.js";
import "./chunk-7VIBRFOE.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-JB5VZMLM.js";
import "./chunk-5BHDWKSK.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  DatePipe,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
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

// src/app/booking/platform/settings/settings-admin.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
var _forTrack2 = ($index, $item) => $item.user_id;
function SettingsAdminComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_17_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "\u2713 Saved");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "section", 10)(2, "h2", 11);
    \u0275\u0275text(3, "General");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 12)(5, "div", 13)(6, "div", 14)(7, "label");
    \u0275\u0275text(8, "Timezone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-info-hint", 15);
    \u0275\u0275text(10, " Every time in the app is shown in this zone \u2014 availability, calendar events and what a client sees on their link. Times are stored in UTC, so changing this re-labels existing bookings rather than moving them. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "app-select", 16);
    \u0275\u0275listener("changed", function SettingsAdminComponent_Conditional_8_Case_17_Template_app_select_changed_11_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.timezone = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "div", 14)(14, "label");
    \u0275\u0275text(15, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "app-info-hint", 17);
    \u0275\u0275text(17, " Used on invoices, payment pages and every total in the app. It does not convert anything \u2014 existing figures keep their numbers and are simply shown in this currency. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "app-select", 16);
    \u0275\u0275listener("changed", function SettingsAdminComponent_Conditional_8_Case_17_Template_app_select_changed_18_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.currency = $event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "label", 18)(20, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_17_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.workBoard, $event) || (ctx_r1.workBoard = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Enable ");
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23, "Work board");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " \u2014 post-production to-do for confirmed jobs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 20)(26, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_17_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, SettingsAdminComponent_Conditional_8_Case_17_Conditional_28_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r1.timezone)("options", ctx_r1.tzOptions);
    \u0275\u0275advance(7);
    \u0275\u0275property("value", ctx_r1.currency)("options", ctx_r1.currencyOptions);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.workBoard);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving() ? "Saving\u2026" : "Save settings");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saved() ? 28 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_18_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "\u2713 Saved");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "section", 10)(2, "h2", 11);
    \u0275\u0275text(3, "Booking rules");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23)(5, "div", 13)(6, "div", 14)(7, "label");
    \u0275\u0275text(8, "Deposit %");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-info-hint", 24);
    \u0275\u0275text(10, " How much of the total a client pays up front to confirm a job. The rest is due later. Set per booking as well \u2014 changing it here never alters a payment link you have already sent. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_18_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.depositPercent, $event) || (ctx_r1.depositPercent = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "div", 14)(14, "label");
    \u0275\u0275text(15, "Hold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "app-info-hint", 26);
    \u0275\u0275text(17, " How long a slot stays reserved while a client is part-way through paying by card. If they abandon it, the time is released automatically so it does not sit blocked for ever. Minutes. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_18_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.holdMinutes, $event) || (ctx_r1.holdMinutes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "div", 14)(21, "label");
    \u0275\u0275text(22, "Min lead time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "app-info-hint", 28);
    \u0275\u0275text(24, " How much notice you need. Clients cannot book a slot starting sooner than this, which is what stops someone booking you for 20 minutes from now. It does not restrict bookings you create yourself. Minutes. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_18_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.minLeadMinutes, $event) || (ctx_r1.minLeadMinutes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "label", 18)(27, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_18_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.depositAllowed, $event) || (ctx_r1.depositAllowed = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Allow deposits by default ");
    \u0275\u0275elementStart(29, "app-info-hint", 30);
    \u0275\u0275text(30, " Off means clients pay in full to confirm. Either way it can be overridden on an individual booking. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "label", 18)(32, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_18_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.cashAllowed, $event) || (ctx_r1.cashAllowed = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(33, " Allow cash requests");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 13)(35, "div", 14)(36, "label");
    \u0275\u0275text(37, "Colour for shoots on your calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "app-info-hint", 31);
    \u0275\u0275text(39, " Shoots and post-production share one calendar, so colour is what tells them apart at a glance. Post-production takes its colour from its board stage instead \u2014 yellow to start with \u2014 which you set under the Work board's cog. Any booking can override this one. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "app-select", 32);
    \u0275\u0275listener("changed", function SettingsAdminComponent_Conditional_8_Case_18_Template_app_select_changed_40_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.bookingColorId = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 20)(42, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_18_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, SettingsAdminComponent_Conditional_8_Case_18_Conditional_44_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.depositPercent);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.holdMinutes);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.minLeadMinutes);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.depositAllowed);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.cashAllowed);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", ctx_r1.bookingColorId)("options", ctx_r1.bookingColorOptions)("searchable", false);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving() ? "Saving\u2026" : "Save settings");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saved() ? 44 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_19_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "label", 13)(2, "span");
    \u0275\u0275text(3, "VAT number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Conditional_29_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.vatNumber, $event) || (ctx_r1.vatNumber = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "label", 13)(6, "span");
    \u0275\u0275text(7, "VAT rate %");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Conditional_29_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.vatRate, $event) || (ctx_r1.vatRate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "p", 34);
    \u0275\u0275text(10, "Invoices will show your VAT number and a net / VAT / gross breakdown (prices treated as VAT-inclusive).");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.vatNumber);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.vatRate);
  }
}
function SettingsAdminComponent_Conditional_8_Case_19_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "No VAT breakdown is shown on invoices. Turn this on once you register for VAT.");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_19_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "\u2713 Saved");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "h2", 33);
    \u0275\u0275text(2, "Company & Invoicing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 34);
    \u0275\u0275text(4, "These details appear on every invoice you issue. Fill them in before sending invoices to clients.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "label", 13)(6, "span");
    \u0275\u0275text(7, "Registered business name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 35);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.legalName, $event) || (ctx_r1.legalName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 13)(10, "span");
    \u0275\u0275text(11, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "textarea", 36);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_textarea_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.companyAddress, $event) || (ctx_r1.companyAddress = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 37)(14, "label", 13)(15, "span");
    \u0275\u0275text(16, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.companyPhone, $event) || (ctx_r1.companyPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "label", 13)(19, "span");
    \u0275\u0275text(20, "Invoicing email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.companyEmail, $event) || (ctx_r1.companyEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "label", 18)(23, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.vatRegistered, $event) || (ctx_r1.vatRegistered = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " I am ");
    \u0275\u0275elementStart(25, "strong");
    \u0275\u0275text(26, "VAT-registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 40);
    \u0275\u0275text(28, "(off = Article 11 small undertaking \u2014 no VAT charged)");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, SettingsAdminComponent_Conditional_8_Case_19_Conditional_29_Template, 11, 2)(30, SettingsAdminComponent_Conditional_8_Case_19_Conditional_30_Template, 2, 0, "p", 34);
    \u0275\u0275elementStart(31, "div", 13)(32, "div", 14)(33, "label");
    \u0275\u0275text(34, "VAT / legal note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "app-info-hint", 41);
    \u0275\u0275text(36, " Printed on every invoice, under the totals. Where an Article 11 exemption or any wording your accountant requires belongs. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "textarea", 42);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_textarea_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.vatNote, $event) || (ctx_r1.vatNote = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 37)(39, "label", 13)(40, "span");
    \u0275\u0275text(41, "Invoice number prefix");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_input_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.invoicePrefix, $event) || (ctx_r1.invoicePrefix = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 13)(44, "span");
    \u0275\u0275text(45, "Example invoice number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 44);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "label", 13)(49, "span");
    \u0275\u0275text(50, "Invoice footer ");
    \u0275\u0275elementStart(51, "span", 40);
    \u0275\u0275text(52, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "textarea", 45);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_19_Template_textarea_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.invoiceFooter, $event) || (ctx_r1.invoiceFooter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "span", 46);
    \u0275\u0275text(55, " Tip: use these keys and each invoice fills in its own figures \u2014 ");
    \u0275\u0275elementStart(56, "code");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275text(58, " deposit % (e.g. 30%), ");
    \u0275\u0275elementStart(59, "code");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275text(61, " deposit amount, ");
    \u0275\u0275elementStart(62, "code");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275text(64, " remaining % (e.g. 70%), ");
    \u0275\u0275elementStart(65, "code");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd();
    \u0275\u0275text(67, " remaining amount, ");
    \u0275\u0275elementStart(68, "code");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275text(70, " full total. ");
    \u0275\u0275element(71, "br");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 20)(74, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_19_Template_button_click_74_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275template(76, SettingsAdminComponent_Conditional_8_Case_19_Conditional_76_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.legalName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.companyAddress);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.companyPhone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.companyEmail);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.vatRegistered);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.vatRegistered ? 29 : 30);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.vatNote);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.invoicePrefix);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.invoicePrefix || "INV", "-2026-007");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.invoiceFooter);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate("{depositPercent}");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("{deposit}");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("{balancePercent}");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("{balance}");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("{total}");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("e.g. \u201C", "{depositPercent}", " upfront payment is required to begin the project. The remaining ", "{balancePercent}", " balance is due upon completion.\u201D ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving() ? "Saving\u2026" : "Save settings");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saved() ? 76 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Nothing here yet.");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("expired ", \u0275\u0275pipeBind2(2, 1, d_r9.expires_on, "d MMM y"), "");
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("expires ", \u0275\u0275pipeBind2(2, 1, d_r9.expires_on, "d MMM y"), "");
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("valid to ", \u0275\u0275pipeBind2(2, 1, d_r9.expires_on, "d MMM y"), "");
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "button", 51);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Template_button_click_1_listener() {
      const d_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openDoc(d_r9));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_3_Template, 3, 4, "span", 52)(4, SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_4_Template, 3, 4, "span", 52)(5, SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Case_5_Template, 3, 4, "span", 53);
    \u0275\u0275elementStart(6, "span", 53);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 54);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Template_button_click_8_listener() {
      const d_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.deleteDoc(d_r9));
    });
    \u0275\u0275text(9, "Delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const d_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.title);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = ctx_r1.docExpiry(d_r9)) === "expired" ? 3 : tmp_14_0 === "soon" ? 4 : tmp_14_0 === "ok" ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r9.file_name);
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275repeaterCreate(1, SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_For_2_Template, 10, 3, "div", 50, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.library());
  }
}
function SettingsAdminComponent_Conditional_8_Case_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "section", 10)(2, "h2", 11);
    \u0275\u0275text(3, "Your documents");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 34);
    \u0275\u0275text(5, " The paperwork clients ask you to prove \u2014 public liability insurance, your UAS operator registration, a remote pilot certificate. Keep each one here once and attach it to a booking when it is asked for, instead of digging through email. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SettingsAdminComponent_Conditional_8_Case_20_Conditional_6_Template, 2, 0, "p", 4)(7, SettingsAdminComponent_Conditional_8_Case_20_Conditional_7_Template, 3, 0, "div", 48);
    \u0275\u0275elementStart(8, "div", 20)(9, "button", 49);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_20_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.docDialogOpen.set(true));
    });
    \u0275\u0275text(10, "+ Add a document");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 34);
    \u0275\u0275text(12, " An expiry is worth filling in for anything that lapses: a certificate that ran out last month still looks handled on a booking until someone checks the date. ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.library().length === 0 ? 6 : 7);
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Can send email \u2713 ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Connected, but the send-email permission is missing \u2014 reconnect to grant it. ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Last error: ", ctx_r1.gmail().last_error, "");
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "div", 69);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 70);
    \u0275\u0275template(5, SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_5_Template, 1, 0)(6, SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_6_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 71)(8, "button", 72);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.disconnectGoogle());
    });
    \u0275\u0275text(9, "Disconnect");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(10, SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Conditional_10_Template, 2, 1, "p", 73);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Connected as ", ctx_r1.gmail().email, "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.gmail().can_send ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.gmailBusy());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.gmail().last_error ? 10 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_21_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.connectGoogle());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.gmailBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.gmailBusy() ? "Opening Google\u2026" : "Connect Google", " ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_For_78_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_For_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275template(3, SettingsAdminComponent_Conditional_8_Case_21_For_78_Conditional_3_Template, 1, 0);
  }
  if (rf & 2) {
    const k_r13 = ctx.$implicit;
    const \u0275$index_526_r14 = ctx.$index;
    const \u0275$count_526_r15 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(k_r13.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", k_r13.describe, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_526_r14 === \u0275$count_526_r15 - 1) ? 3 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "\u2713 Saved");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "p", 56);
    \u0275\u0275text(2, " Invoices currently leave ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementStart(6, "button", 57);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_21_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTab("team"));
    });
    \u0275\u0275text(7, "Change this under Team");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 9)(9, "h2", 33);
    \u0275\u0275text(10, "Send invoices from your own address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 34);
    \u0275\u0275text(12, " Connect your Google account and invoices go out from you, with the PDF attached. Without it you can still email them \u2014 the message is prepared and opens in your own mail app. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SettingsAdminComponent_Conditional_8_Case_21_Conditional_13_Template, 11, 4)(14, SettingsAdminComponent_Conditional_8_Case_21_Conditional_14_Template, 2, 2, "button", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 9)(16, "h2", 33);
    \u0275\u0275text(17, "Sender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 34);
    \u0275\u0275text(19, " The address clients see when the ");
    \u0275\u0275elementStart(20, "strong");
    \u0275\u0275text(21, "business");
    \u0275\u0275elementEnd();
    \u0275\u0275text(22, " sends. A worker who has connected their own Google account under ");
    \u0275\u0275elementStart(23, "strong");
    \u0275\u0275text(24, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " sends their own jobs from their own mailbox instead, so replies reach the person who did the work. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 34);
    \u0275\u0275text(27, " A From address other than your own must be added to your Google account under ");
    \u0275\u0275elementStart(28, "strong");
    \u0275\u0275text(29, "Gmail \u2192 Settings \u2192 Accounts \u2192 Send mail as");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30, " and verified, or Google will quietly send from your main address instead. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 37)(32, "label", 13)(33, "span");
    \u0275\u0275text(34, "From address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.emailFrom, $event) || (ctx_r1.emailFrom = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "label", 13)(37, "span");
    \u0275\u0275text(38, "From name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.emailFromName, $event) || (ctx_r1.emailFromName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 37)(41, "label", 13)(42, "span");
    \u0275\u0275text(43, "Reply-to ");
    \u0275\u0275elementStart(44, "span", 40);
    \u0275\u0275text(45, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "input", 61);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.emailReplyTo, $event) || (ctx_r1.emailReplyTo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "label", 13)(48, "span");
    \u0275\u0275text(49, "Default payment terms");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_50_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.paymentTermsDays, $event) || (ctx_r1.paymentTermsDays = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 34);
    \u0275\u0275text(52, "Days after the issue date \u2014 sets each invoice's due date. Overridable per invoice.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "label", 18)(54, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_54_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.emailBccSelf, $event) || (ctx_r1.emailBccSelf = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(55, " Send me a copy of every invoice email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "label", 13)(57, "span");
    \u0275\u0275text(58, "Copy everything to ");
    \u0275\u0275elementStart(59, "span", 40);
    \u0275\u0275text(60, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.emailArchiveBcc, $event) || (ctx_r1.emailArchiveBcc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 34);
    \u0275\u0275text(63, " Blind-copied on every invoice email the business sends, including those sent by a worker from their own mailbox. This is how one general address keeps the whole record once each person sends under their own name. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 9)(65, "h2", 33);
    \u0275\u0275text(66, "Invoice email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "label", 13)(68, "span");
    \u0275\u0275text(69, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_70_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.invoiceSubject, $event) || (ctx_r1.invoiceSubject = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "label", 13)(72, "span");
    \u0275\u0275text(73, "Message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "textarea", 65);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_textarea_ngModelChange_74_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.invoiceBody, $event) || (ctx_r1.invoiceBody = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "span", 46);
    \u0275\u0275text(76, " Each invoice fills these in: ");
    \u0275\u0275repeaterCreate(77, SettingsAdminComponent_Conditional_8_Case_21_For_78_Template, 4, 3, null, null, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 9)(80, "h2", 33);
    \u0275\u0275text(81, "Reminder email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "p", 34);
    \u0275\u0275text(83, "Used when you chase an unpaid invoice. Same keys \u2014 ");
    \u0275\u0275elementStart(84, "code");
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275text(86, " is how late it is.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "label", 13)(88, "span");
    \u0275\u0275text(89, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_input_ngModelChange_90_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.reminderSubject, $event) || (ctx_r1.reminderSubject = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "label", 13)(92, "span");
    \u0275\u0275text(93, "Message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "textarea", 66);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_21_Template_textarea_ngModelChange_94_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.reminderBody, $event) || (ctx_r1.reminderBody = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 20)(96, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_21_Template_button_click_96_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275template(98, SettingsAdminComponent_Conditional_8_Case_21_Conditional_98_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.emailMode() === "person" ? "from the worker who did the job" : "from the business address");
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.gmail().connected ? 13 : 14);
    \u0275\u0275advance(22);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.emailFrom);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.emailFromName);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.emailReplyTo);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.paymentTermsDays);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.emailBccSelf);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.emailArchiveBcc);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.invoiceSubject);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.invoiceBody);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.emailKeys);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate("{daysOverdue}");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.reminderSubject);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.reminderBody);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving() ? "Saving\u2026" : "Save settings");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saved() ? 98 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_For_80_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_For_80_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const m_r18 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeMember(m_r18));
    });
    \u0275\u0275text(1, "Remove");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_For_80_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "owner \u2014 cannot be removed");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_For_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 85);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 86);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SettingsAdminComponent_Conditional_8_Case_22_For_80_Conditional_5_Template, 2, 0, "button", 87)(6, SettingsAdminComponent_Conditional_8_Case_22_For_80_Conditional_6_Template, 2, 0, "span", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r18 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r18.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r18.role);
    \u0275\u0275advance();
    \u0275\u0275conditional(m_r18.role !== "owner" ? 5 : 6);
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("worker: ", i_r20.staff_name, "");
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1, "expired");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 85);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 86);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Conditional_5_Template, 2, 1, "span", 86)(6, SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Conditional_6_Template, 2, 0, "span", 52);
    \u0275\u0275elementStart(7, "button", 54);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Template_button_click_7_listener() {
      const i_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.revokeInvite(i_r20));
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r20 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r20.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r20.role);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r20.staff_name ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r20.expired ? 6 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 82);
    \u0275\u0275text(1, "Waiting to be claimed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 34);
    \u0275\u0275text(3, "These people get access automatically the first time they sign in with that address. Nothing else to do.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 48);
    \u0275\u0275repeaterCreate(5, SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_For_6_Template, 9, 4, "div", 50, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.invites());
  }
}
function SettingsAdminComponent_Conditional_8_Case_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "h2", 33);
    \u0275\u0275text(2, "How this business is set up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 74);
    \u0275\u0275text(4, " Three choices, and each one says whether something belongs to the business or to the person doing the work. You can mix them freely. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 75)(6, "div", 76)(7, "div", 77);
    \u0275\u0275text(8, "Calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 78)(10, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("calendar", "org"));
    });
    \u0275\u0275elementStart(11, "span", 80);
    \u0275\u0275text(12, "One diary for everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 81);
    \u0275\u0275text(14, "Every job on the business calendar. It blocks new bookings, so only one job can run at a time.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("calendar", "person"));
    });
    \u0275\u0275elementStart(16, "span", 80);
    \u0275\u0275text(17, "Each person their own");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 81);
    \u0275\u0275text(19, "Their jobs on their calendar, their own diary blocks their bookings. Two people can be booked at once.");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div", 76)(21, "div", 77);
    \u0275\u0275text(22, "Invoice email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 78)(24, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("email", "org"));
    });
    \u0275\u0275elementStart(25, "span", 80);
    \u0275\u0275text(26, "One address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 81);
    \u0275\u0275text(28, "Everything leaves from the business address, whoever did the job.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("email", "person"));
    });
    \u0275\u0275elementStart(30, "span", 80);
    \u0275\u0275text(31, "Each person sends their own");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 81);
    \u0275\u0275text(33, "From the mailbox of the worker who did the job, so the client can reply to them. Falls back to the business address.");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 76)(35, "div", 77);
    \u0275\u0275text(36, "Card payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 78)(38, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("payments", "org"));
    });
    \u0275\u0275elementStart(39, "span", 80);
    \u0275\u0275text(40, "All to the business");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 81);
    \u0275\u0275text(42, "Every card payment lands in the business Stripe account.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 79);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setMode("payments", "person"));
    });
    \u0275\u0275elementStart(44, "span", 80);
    \u0275\u0275text(45, "Each person paid directly");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 81);
    \u0275\u0275text(47, "Straight into the worker's own Stripe account. Anyone not set up yet is still paid through the business.");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(48, "p", 34);
    \u0275\u0275text(49, " Each person connects their own calendar, mailbox and account on their ");
    \u0275\u0275elementStart(50, "strong");
    \u0275\u0275text(51, "My account");
    \u0275\u0275elementEnd();
    \u0275\u0275text(52, " page. You can also do it for them from ");
    \u0275\u0275elementStart(53, "strong");
    \u0275\u0275text(54, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55, ", but then they have to be at your screen for the Google and Stripe sign-in. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 9)(57, "h2", 33);
    \u0275\u0275text(58, "Team");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "p", 34);
    \u0275\u0275text(60, "People who can manage this organization.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "p", 34);
    \u0275\u0275text(62, " An ");
    \u0275\u0275elementStart(63, "strong");
    \u0275\u0275text(64, "admin");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65, " has full access: they can see and change every booking, invoice and client in this organization, and remove other admins. A ");
    \u0275\u0275elementStart(66, "strong");
    \u0275\u0275text(67, "worker");
    \u0275\u0275elementEnd();
    \u0275\u0275text(68, " signs in to their own jobs and their own account page and sees nothing else of the business: no other people's bookings, no invoices, no clients, no settings. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "p", 34);
    \u0275\u0275text(70, " Fill in ");
    \u0275\u0275elementStart(71, "strong");
    \u0275\u0275text(72, "Also add as a worker");
    \u0275\u0275elementEnd();
    \u0275\u0275text(73, " below and they arrive on the roster ready to be booked. Someone already on the roster is linked to their login under ");
    \u0275\u0275elementStart(74, "strong");
    \u0275\u0275text(75, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275text(76, " with \u201CSigns in as\u201D. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(77, SettingsAdminComponent_Conditional_8_Case_22_Conditional_77_Template, 2, 0, "p", 4);
    \u0275\u0275elementStart(78, "div", 48);
    \u0275\u0275repeaterCreate(79, SettingsAdminComponent_Conditional_8_Case_22_For_80_Template, 7, 3, "div", 50, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(81, SettingsAdminComponent_Conditional_8_Case_22_Conditional_81_Template, 7, 0);
    \u0275\u0275elementStart(82, "h3", 82);
    \u0275\u0275text(83, "Invite someone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "div", 37)(85, "label", 13)(86, "span");
    \u0275\u0275text(87, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "input", 83);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_22_Template_input_ngModelChange_88_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newMemberEmail, $event) || (ctx_r1.newMemberEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "label", 13)(90, "span");
    \u0275\u0275text(91, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "app-select", 32);
    \u0275\u0275listener("changed", function SettingsAdminComponent_Conditional_8_Case_22_Template_app_select_changed_92_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newMemberRole = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "label", 13)(94, "span");
    \u0275\u0275text(95, "Also add as a worker ");
    \u0275\u0275elementStart(96, "em");
    \u0275\u0275text(97, "optional");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "input", 84);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_22_Template_input_ngModelChange_98_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newMemberStaffName, $event) || (ctx_r1.newMemberStaffName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(99, "label", 13)(100, "span");
    \u0275\u0275text(101, "Their colour on the shared calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "app-select", 32);
    \u0275\u0275listener("changed", function SettingsAdminComponent_Conditional_8_Case_22_Template_app_select_changed_102_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newMemberColor = $event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(103, "div", 20)(104, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_22_Template_button_click_104_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addMember());
    });
    \u0275\u0275text(105);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(106, "p", 34);
    \u0275\u0275text(107, " They don't need an account yet. If they already have one they are added straight away; if not, the invitation waits and is applied the moment they first sign in. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "p", 34);
    \u0275\u0275text(109, "To create or switch organizations, use the org name at the top of the sidebar.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275classProp("mode--on", ctx_r1.calendarMode() === "org");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("mode--on", ctx_r1.calendarMode() === "person");
    \u0275\u0275advance(9);
    \u0275\u0275classProp("mode--on", ctx_r1.emailMode() === "org");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("mode--on", ctx_r1.emailMode() === "person");
    \u0275\u0275advance(9);
    \u0275\u0275classProp("mode--on", ctx_r1.paymentsMode() === "org");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("mode--on", ctx_r1.paymentsMode() === "person");
    \u0275\u0275advance(34);
    \u0275\u0275conditional(ctx_r1.membersLoading() ? 77 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.members());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.invites().length ? 81 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMemberEmail);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.newMemberRole)("options", ctx_r1.roleOptions)("searchable", false);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMemberStaffName);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.newMemberColor)("options", ctx_r1.colorOptions)("searchable", false);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.addingMember() || !ctx_r1.newMemberEmail.trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.addingMember() ? "Sending\u2026" : "Send invitation", " ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r22 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r22.error);
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 85);
    \u0275\u0275text(2, "Your Stripe account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 91);
    \u0275\u0275text(4, "Connected \u2014 charges enabled");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 34);
    \u0275\u0275text(6, "Card payments for your bookings are paid out to your own Stripe account.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 20)(8, "button", 92);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.connecting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.connecting() ? "Opening\u2026" : "Manage on Stripe");
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 85);
    \u0275\u0275text(2, "Your Stripe account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 93);
    \u0275\u0275text(4, "Setup incomplete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 34);
    \u0275\u0275text(6, "You started connecting Stripe but haven't finished. Card payments stay disabled until onboarding is complete.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 20)(8, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.connecting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.connecting() ? "Opening\u2026" : "Resume Stripe setup");
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 85);
    \u0275\u0275text(2, "Your Stripe account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 93);
    \u0275\u0275text(4, "Not connected");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 34);
    \u0275\u0275text(6, "Connect your own Stripe account to receive card payments directly. You'll be taken to Stripe to sign in or create an account \u2014 we never see your Stripe password or keys.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 20)(8, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.connecting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.connecting() ? "Opening\u2026" : "Connect Stripe");
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_0_Template, 2, 1, "p", 90)(1, SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_1_Template, 10, 2)(2, SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_2_Template, 10, 2)(3, SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Conditional_3_Template, 10, 2);
  }
  if (rf & 2) {
    const c_r22 = ctx;
    \u0275\u0275conditional(c_r22.error ? 0 : c_r22.connected && c_r22.chargesEnabled ? 1 : c_r22.connected && !c_r22.chargesEnabled ? 2 : 3);
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Checking\u2026");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "p", 56);
    \u0275\u0275text(2, " Card payments currently go ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementStart(6, "button", 57);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_23_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTab("team"));
    });
    \u0275\u0275text(7, "Change this under Team");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 9)(9, "div", 88)(10, "h2", 33);
    \u0275\u0275text(11, "Payments (Stripe)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 89);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_23_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadConnect());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, SettingsAdminComponent_Conditional_8_Case_23_Conditional_14_Template, 4, 1)(15, SettingsAdminComponent_Conditional_8_Case_23_Conditional_15_Template, 2, 0, "p", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.paymentsMode() === "person" ? "to each worker's own account" : "to the business account");
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.connectLoading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.connectLoading() ? "Checking\u2026" : "Refresh");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.connect()) ? 14 : ctx_r1.connectLoading() ? 15 : -1, tmp_5_0);
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.intError());
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 53);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r27 = ctx;
    \u0275\u0275classProp("badge--ok", st_r27.ok)("badge--bad", !st_r27.ok);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(st_r27.ok ? "Connected" : "Not connected");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(st_r27.detail);
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275text(1, "checking\u2026");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 53);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r28 = ctx;
    \u0275\u0275classProp("badge--ok", g_r28.ok)("badge--bad", !g_r28.ok);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(g_r28.ok ? "Connected" : "Not connected");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r28.detail);
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275text(1, "checking\u2026");
    \u0275\u0275elementEnd();
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "label", 13)(2, "span");
    \u0275\u0275text(3, "Calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 95);
    \u0275\u0275listener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_24_Conditional_33_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.calendarIdValue.set($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "p", 34)(6, "strong");
    \u0275\u0275text(7, "primary");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " is the main calendar of the Google account connected under ");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, ". To use a separate one, paste its Calendar ID from Google Calendar \u2192 Settings \u2192 that calendar \u2192 Integrate calendar. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 20)(13, "button", 21);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_24_Conditional_33_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveCalendarSettings());
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.calendarIdValue());
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving\u2026" : "Save calendar settings", " ");
  }
}
function SettingsAdminComponent_Conditional_8_Case_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 88)(2, "h2", 33);
    \u0275\u0275text(3, "Integration status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 89);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Case_24_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.checkIntegrations());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SettingsAdminComponent_Conditional_8_Case_24_Conditional_6_Template, 2, 1, "p", 90);
    \u0275\u0275elementStart(7, "div", 48)(8, "div", 50)(9, "span", 85);
    \u0275\u0275text(10, "Stripe (card payments)");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SettingsAdminComponent_Conditional_8_Case_24_Conditional_11_Template, 4, 6)(12, SettingsAdminComponent_Conditional_8_Case_24_Conditional_12_Template, 2, 0, "span", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 50)(14, "span", 85);
    \u0275\u0275text(15, "Google Calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, SettingsAdminComponent_Conditional_8_Case_24_Conditional_16_Template, 4, 6)(17, SettingsAdminComponent_Conditional_8_Case_24_Conditional_17_Template, 2, 0, "span", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "h3", 82);
    \u0275\u0275text(19, "Shared team calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 34);
    \u0275\u0275text(21, " Each worker's jobs always go to ");
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23, "their own");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " calendar \u2014 connect those under ");
    \u0275\u0275elementStart(25, "strong");
    \u0275\u0275text(26, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27, ". This is an extra, read-only overview: a single calendar showing everyone, each person in their own colour. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 34);
    \u0275\u0275text(29, " Overlaps on it are normal and mean nothing \u2014 two people can shoot at the same time. It is never used to decide whether someone is free; that always comes from that one worker's own calendar. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "label", 18)(31, "input", 94);
    \u0275\u0275listener("ngModelChange", function SettingsAdminComponent_Conditional_8_Case_24_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setCalendarMirror($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(32, " Copy every booking to one shared calendar ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, SettingsAdminComponent_Conditional_8_Case_24_Conditional_33_Template, 15, 3);
    \u0275\u0275elementStart(34, "p", 34);
    \u0275\u0275text(35, " To connect or fix these, follow the step-by-step guide in ");
    \u0275\u0275elementStart(36, "strong");
    \u0275\u0275text(37, "documentation/BOOKING_SETUP.md");
    \u0275\u0275elementEnd();
    \u0275\u0275text(38, " (Stripe keys + webhook, Google OAuth refresh token, and the Supabase secrets each one needs). ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.checking());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.checking() ? "Checking\u2026" : "Re-check");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.intError() ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.stripe()) ? 11 : ctx_r1.checking() ? 12 : -1, tmp_5_0);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.google()) ? 16 : ctx_r1.checking() ? 17 : -1, tmp_6_0);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngModel", ctx_r1.calendarMirror());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.calendarMirror() ? 33 : -1);
  }
}
function SettingsAdminComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 6)(1, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("general"));
    });
    \u0275\u0275text(2, "General");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("booking"));
    });
    \u0275\u0275text(4, "Booking rules");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("company"));
    });
    \u0275\u0275text(6, "Company & Invoicing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("documents"));
    });
    \u0275\u0275text(8, "Documents");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("email"));
    });
    \u0275\u0275text(10, "Email & sending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("team"));
    });
    \u0275\u0275text(12, "Team");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("payments"));
    });
    \u0275\u0275text(14, "Payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 7);
    \u0275\u0275listener("click", function SettingsAdminComponent_Conditional_8_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("integrations"));
    });
    \u0275\u0275text(16, "Integrations");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, SettingsAdminComponent_Conditional_8_Case_17_Template, 29, 8, "div", 8)(18, SettingsAdminComponent_Conditional_8_Case_18_Template, 45, 11, "div", 8)(19, SettingsAdminComponent_Conditional_8_Case_19_Template, 77, 20, "div", 9)(20, SettingsAdminComponent_Conditional_8_Case_20_Template, 13, 1, "div", 8)(21, SettingsAdminComponent_Conditional_8_Case_21_Template, 99, 16)(22, SettingsAdminComponent_Conditional_8_Case_22_Template, 110, 24)(23, SettingsAdminComponent_Conditional_8_Case_23_Template, 16, 4)(24, SettingsAdminComponent_Conditional_8_Case_24_Template, 39, 7, "div", 9);
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "general");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "booking");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "company");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "documents");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "email");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "team");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "payments");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tab--active", ctx_r1.tab() === "integrations");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.tab()) === "general" ? 17 : tmp_9_0 === "booking" ? 18 : tmp_9_0 === "company" ? 19 : tmp_9_0 === "documents" ? 20 : tmp_9_0 === "email" ? 21 : tmp_9_0 === "team" ? 22 : tmp_9_0 === "payments" ? 23 : tmp_9_0 === "integrations" ? 24 : -1);
  }
}
function supportedList(key, fallback) {
  try {
    const fn = Intl.supportedValuesOf;
    if (typeof fn === "function")
      return fn(key);
  } catch {
  }
  return fallback;
}
var SettingsAdminComponent = class _SettingsAdminComponent {
  constructor() {
    this.admin = inject(BookingAdminService);
    this.data = inject(BookingDataService);
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.loading = signal(true);
    this.saving = signal(false);
    this.saved = signal(false);
    this.tabs = ["general", "booking", "company", "documents", "email", "team", "payments", "integrations"];
    this.tab = signal("general");
    this.members = signal([]);
    this.membersLoading = signal(false);
    this.invites = signal([]);
    this.docs = inject(DocumentsService);
    this.library = signal([]);
    this.docDialogOpen = signal(false);
    this.calendarMirror = signal(false);
    this.calendarIdValue = signal("primary");
    this.calendarMode = signal("person");
    this.emailMode = signal("person");
    this.paymentsMode = signal("org");
    this.newMemberStaffName = "";
    this.newMemberColor = "";
    this.colorOptions = [
      { value: "", label: "No colour" },
      ...PICKABLE_COLORS.map((c) => ({ value: c.id, label: c.name, color: c.hex }))
    ];
    this.bookingColorId = "9";
    this.loadedBookingParams = {};
    this.bookingColorOptions = PICKABLE_COLORS.map((c) => ({ value: c.id, label: c.name, color: c.hex }));
    this.newMemberEmail = "";
    this.newMemberRole = "admin";
    this.addingMember = signal(false);
    this.legalName = "";
    this.companyAddress = "";
    this.companyPhone = "";
    this.companyEmail = "";
    this.vatNumber = "";
    this.vatRegistered = false;
    this.vatRate = 18;
    this.vatNote = "";
    this.invoicePrefix = "INV";
    this.invoiceFooter = "";
    this.paymentTermsDays = 14;
    this.emailFrom = "";
    this.emailFromName = "";
    this.emailReplyTo = "";
    this.emailBccSelf = false;
    this.emailArchiveBcc = "";
    this.invoiceSubject = "";
    this.invoiceBody = "";
    this.reminderSubject = "";
    this.reminderBody = "";
    this.emailKeys = INVOICE_EMAIL_KEY_DEFS;
    this.gmail = signal({ connected: false });
    this.gmailBusy = signal(false);
    this.loadedInvoiceDetails = {};
    this.loadedInvoiceSettings = {};
    this.settingsLoaded = false;
    this.connect = signal(null);
    this.connectLoading = signal(false);
    this.connecting = signal(false);
    this.timezone = "Europe/Malta";
    this.currency = "EUR";
    this.timezones = supportedList("timeZone", ["UTC", "Europe/Malta", "Europe/London", "Europe/Madrid", "America/New_York"]);
    this.currencies = supportedList("currency", ["EUR", "USD", "GBP", "CHF", "AUD", "CAD"]);
    this.depositPercent = 30;
    this.depositAllowed = true;
    this.holdMinutes = 15;
    this.minLeadMinutes = 120;
    this.cashAllowed = true;
    this.workBoard = false;
    this.checking = signal(false);
    this.stripe = signal(null);
    this.google = signal(null);
    this.intError = signal(null);
    this.tzOptions = this.timezones.map((t) => ({ value: t, label: t }));
    this.currencyOptions = this.currencies.map((c) => ({ value: c, label: c }));
    this.roleOptions = [
      { value: "admin", label: "Admin", hint: "full access to this organization" },
      // §38: a worker can sign in now. Before this they could be on the roster but not have
      // an account, so "add them as a worker" and "give them a login" were different jobs
      // with no way to do the second one.
      { value: "staff", label: "Worker", hint: "their own jobs and their own setup, nothing else" }
    ];
  }
  setTab(t) {
    this.tab.set(t);
  }
  /** Open a named tab from `?tab=…`, so another page can link straight to the thing it is
   *  telling you to fix — the dashboard's "card payments are off" points at Payments. */
  applyTabParam() {
    const t = this.route.snapshot.queryParamMap.get("tab");
    if (t && this.tabs.includes(t)) {
      this.tab.set(t);
    }
  }
  loadLibrary() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (org)
        this.library.set(yield this.docs.listLibrary(org));
    });
  }
  openDoc(d) {
    return __async(this, null, function* () {
      if (!d.file_path) {
        this.toast.error("That document has no file.");
        return;
      }
      const url = yield this.docs.signedUrl(d.file_path);
      if (!url) {
        this.toast.error("Could not open that document.");
        return;
      }
      window.open(url, "_blank", "noopener");
    });
  }
  deleteDoc(d) {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({
        title: `Delete ${d.title}`,
        message: "The file is removed and it comes off every booking it is attached to. This cannot be undone.",
        confirmLabel: "Delete",
        danger: true
      })))
        return;
      yield this.docs.remove(d);
      yield this.loadLibrary();
      this.toast.info("Document deleted");
    });
  }
  docExpiry(d) {
    return this.docs.expiryState(d);
  }
  /**
   * Each switch saves on the spot, like the shared-calendar toggle: a two-option setting
   * with a Save button invites you to walk away mid-decision.
   *
   * Every change is confirmed first, and the message is the CONSEQUENCE rather than the
   * setting — these decide where a client's money lands and which diary blocks a booking,
   * and "are you sure?" with no stakes named is not a question anyone can answer.
   */
  setMode(which, value) {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      const current = which === "calendar" ? this.calendarMode() : which === "email" ? this.emailMode() : this.paymentsMode();
      if (!org || value === current)
        return;
      const asks = {
        calendar: {
          org: {
            title: "One diary for the whole business",
            message: "Every job goes on the business calendar, and that calendar is what blocks new bookings \u2014 so two jobs cannot be booked for the same time even with different people on them. Anyone who connected their own diary keeps it for themselves; it stops being used for their work here, and jobs already written to it stay on it."
          },
          person: {
            title: "Each person their own diary",
            message: "Each worker connects their own calendar. Their jobs go on theirs, and only their own diary blocks their bookings, so two people can be booked at once. The business calendar, if connected, still receives a copy of everything."
          }
        },
        email: {
          org: {
            title: "One sending address",
            message: "Every invoice leaves from the business address, whoever did the job. Workers who connected their own Google keep it for their calendar."
          },
          person: {
            title: "Each person sends their own",
            message: "An invoice for a job goes out from the mailbox of the worker who did it, under their name, so the client can reply to the person they dealt with. Anyone who has not connected their Google sends from the business address as before."
          }
        },
        payments: {
          org: {
            title: "All card payments to the business",
            message: "Every card payment lands in the business Stripe account. Workers who connected their own account stop being paid directly."
          },
          person: {
            title: "Each person paid into their own account",
            message: "A card payment for a job goes straight into the account of the worker who does it, and the business never holds that money \u2014 so refunds on their jobs come from their side. Anyone who has not finished their own Stripe setup is still paid through the business, and no payment is ever refused for it."
          }
        }
      };
      const ask = asks[which][value];
      if (!(yield this.confirm.ask({ title: ask.title, message: ask.message, confirmLabel: "Use this" })))
        return;
      const patch = which === "calendar" ? { calendar_mode: value } : which === "email" ? { email_mode: value } : { payments_mode: value };
      yield this.admin.updateOrgSettings(org, patch);
      if (which === "calendar")
        this.calendarMode.set(value);
      else if (which === "email")
        this.emailMode.set(value);
      else
        this.paymentsMode.set(value);
      this.toast.success(ask.title);
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.auth.initialize();
      const org = this.auth.orgId();
      if (org) {
        const s = yield this.admin.getOrgSettings(org);
        if (s) {
          this.timezone = s.timezone;
          this.currency = s.currency;
          const p = s.booking_params ?? {};
          this.depositPercent = p.deposit_percent ?? 30;
          this.depositAllowed = p.deposit_allowed ?? true;
          this.holdMinutes = p.hold_minutes ?? 15;
          this.minLeadMinutes = p.min_lead_minutes ?? 120;
          this.cashAllowed = p.cash_allowed ?? true;
          this.bookingColorId = p["booking_color_id"] ?? "9";
          this.loadedBookingParams = __spreadValues({}, p);
          this.workBoard = s.features?.work_board ?? false;
          this.calendarMirror.set(s.calendar_mirror ?? false);
          this.calendarIdValue.set(s.calendar_id || "primary");
          this.calendarMode.set(s.calendar_mode ?? "person");
          this.emailMode.set(s.email_mode ?? "person");
          this.paymentsMode.set(s.payments_mode ?? "org");
          const inv = s.invoice_details ?? {};
          this.legalName = inv.legal_name ?? "";
          this.companyAddress = inv.address ?? "";
          this.companyPhone = inv.phone ?? "";
          this.companyEmail = inv.email ?? "";
          this.vatNumber = inv.vat_number ?? "";
          this.vatRegistered = inv.vat_registered ?? false;
          this.vatRate = inv.vat_rate ?? 18;
          this.vatNote = inv.vat_note ?? "";
          this.invoicePrefix = (inv.invoice_prefix ?? "INV").toUpperCase();
          this.invoiceFooter = inv.invoice_footer ?? "";
          this.loadedInvoiceDetails = inv;
          const es = s.invoice_settings ?? {};
          this.loadedInvoiceSettings = es;
          this.paymentTermsDays = es.payment_terms_days ?? 14;
          this.emailFrom = es.email_from ?? "";
          this.emailFromName = es.email_from_name ?? "";
          this.emailReplyTo = es.email_reply_to ?? "";
          this.emailBccSelf = es.email_bcc_self ?? false;
          this.emailArchiveBcc = es.email_archive_bcc ?? "";
          this.invoiceSubject = es.templates?.invoice?.subject ?? DEFAULT_INVOICE_EMAIL.subject;
          this.invoiceBody = es.templates?.invoice?.body ?? DEFAULT_INVOICE_EMAIL.body;
          this.reminderSubject = es.templates?.reminder?.subject ?? DEFAULT_REMINDER_EMAIL.subject;
          this.reminderBody = es.templates?.reminder?.body ?? DEFAULT_REMINDER_EMAIL.body;
          this.settingsLoaded = true;
        }
      }
      this.loading.set(false);
      this.applyTabParam();
      void this.loadLibrary();
      this.checkIntegrations();
      this.loadMembers();
      const stripeParam = this.route.snapshot.queryParamMap.get("stripe");
      if (stripeParam) {
        this.router.navigate([], { queryParams: { stripe: null }, queryParamsHandling: "merge", replaceUrl: true });
        if (stripeParam === "return")
          this.toast.info("Checking your Stripe connection\u2026");
      }
      this.loadConnect();
      const g = this.route.snapshot.queryParamMap.get("google");
      if (g) {
        const reason = this.route.snapshot.queryParamMap.get("reason");
        this.router.navigate([], { queryParams: { google: null, reason: null }, queryParamsHandling: "merge", replaceUrl: true });
        if (g === "connected")
          this.toast.success("Google connected");
        else if (g === "denied")
          this.toast.info("Google sign-in was cancelled");
        else if (reason === "no_refresh_token")
          this.toast.error("Google didn't return a lasting permission. Remove this app at myaccount.google.com \u2192 Third-party access, then connect again.");
        else if (reason === "scope")
          this.toast.error("The send-email permission wasn't granted. Connect again and allow it.");
        else
          this.toast.error("Could not connect Google. Please try again.");
        this.tab.set("email");
      }
      this.loadGmail();
    });
  }
  loadConnect() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return;
      this.connectLoading.set(true);
      try {
        this.connect.set(yield this.admin.connectStripeStatus(org));
      } finally {
        this.connectLoading.set(false);
      }
    });
  }
  // ── Google / Gmail sending ────────────────────────────────────────
  /** Status only — the refresh token is service-role-only and never reaches the browser. */
  loadGmail() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return;
      this.gmail.set(yield this.data.googleStatus(org));
    });
  }
  /** Redirects to Google's consent screen, exactly like connectStripe does for Stripe. */
  connectGoogle() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.gmailBusy())
        return;
      this.gmailBusy.set(true);
      try {
        const res = yield this.admin.connectGoogleStart(org, "/bookings/settings");
        if (res.url) {
          window.location.href = res.url;
          return;
        }
        this.toast.error(res.error ?? "Could not start Google sign-in.");
      } catch {
        this.toast.error("Could not start Google sign-in. Please try again.");
      } finally {
        this.gmailBusy.set(false);
      }
    });
  }
  disconnectGoogle() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.gmailBusy())
        return;
      if (!(yield this.confirm.ask({
        title: "Disconnect Google",
        message: "Invoices will stop sending automatically. You can still email them from your own mail app.",
        confirmLabel: "Disconnect",
        danger: true
      })))
        return;
      this.gmailBusy.set(true);
      try {
        yield this.admin.disconnectGoogle(org);
        yield this.loadGmail();
        this.toast.success("Google disconnected");
      } catch {
        this.toast.error("Could not disconnect.");
      } finally {
        this.gmailBusy.set(false);
      }
    });
  }
  /** Begin (or resume) onboarding — redirects to Stripe's hosted flow. */
  connectStripe() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.connecting())
        return;
      this.connecting.set(true);
      try {
        const res = yield this.admin.connectStripeStart(org);
        if (res.url) {
          window.location.href = res.url;
          return;
        }
        this.toast.error(res.error ?? "Could not start Stripe onboarding.");
      } catch {
        this.toast.error("Could not start Stripe onboarding. Please try again.");
      } finally {
        this.connecting.set(false);
      }
    });
  }
  save() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.saving())
        return;
      this.saving.set(true);
      this.saved.set(false);
      try {
        yield this.admin.updateOrgSettings(org, __spreadValues({
          timezone: this.timezone.trim(),
          currency: this.currency.trim().toUpperCase(),
          // The spread matters here for the same reason it does on invoice_details below —
          // and it was missing. booking_params also carries `work_archive_days` (the Work
          // board's History window) and `calendar_detail`, neither of which this page knows
          // about, so every save from ANY tab silently reset them to their defaults.
          booking_params: __spreadProps(__spreadValues({}, this.loadedBookingParams), {
            deposit_percent: Number(this.depositPercent),
            deposit_allowed: this.depositAllowed,
            hold_minutes: Number(this.holdMinutes),
            min_lead_minutes: Number(this.minLeadMinutes),
            cash_allowed: this.cashAllowed,
            booking_color_id: this.bookingColorId
          }),
          features: { work_board: this.workBoard },
          // The spread is load-bearing. This rebuilds the blob from the fields on this page,
          // so WITHOUT it any key written by another code path is silently dropped the next
          // time anyone saves Settings — from any tab, since there is one save() for all.
          invoice_details: __spreadProps(__spreadValues({}, this.loadedInvoiceDetails), {
            legal_name: this.legalName.trim(),
            address: this.companyAddress.trim(),
            phone: this.companyPhone.trim(),
            email: this.companyEmail.trim(),
            vat_number: this.vatNumber.trim(),
            vat_registered: this.vatRegistered,
            vat_rate: Number(this.vatRate) || 18,
            vat_note: this.vatNote.trim(),
            invoice_prefix: (this.invoicePrefix.trim() || "INV").toUpperCase(),
            invoice_footer: this.invoiceFooter.trim()
          })
        }, this.settingsLoaded ? {
          invoice_settings: __spreadProps(__spreadValues({}, this.loadedInvoiceSettings), {
            payment_terms_days: Number(this.paymentTermsDays) || 14,
            email_from: this.emailFrom.trim(),
            email_from_name: this.emailFromName.trim(),
            email_reply_to: this.emailReplyTo.trim(),
            email_bcc_self: this.emailBccSelf,
            email_archive_bcc: this.emailArchiveBcc.trim(),
            templates: {
              invoice: { subject: this.invoiceSubject.trim(), body: this.invoiceBody.trim() },
              reminder: { subject: this.reminderSubject.trim(), body: this.reminderBody.trim() }
            }
          })
        } : {}));
        this.saved.set(true);
        setTimeout(() => this.saved.set(false), 2500);
        this.toast.success("Settings saved");
      } catch {
        this.toast.error("Could not save settings. Please try again.");
      } finally {
        this.saving.set(false);
      }
    });
  }
  /** Turning the overview on/off saves immediately: a checkbox that silently needs a
   *  separate Save is how people end up believing a setting is on when it is not. */
  setCalendarMirror(on) {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return;
      this.calendarMirror.set(on);
      yield this.admin.updateOrgSettings(org, { calendar_mirror: on });
      this.toast.success(on ? "Shared calendar on" : "Shared calendar off");
    });
  }
  saveCalendarSettings() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.saving())
        return;
      this.saving.set(true);
      try {
        yield this.admin.updateOrgSettings(org, {
          calendar_mirror: this.calendarMirror(),
          calendar_id: this.calendarIdValue().trim() || "primary"
        });
        this.toast.success("Calendar settings saved");
      } finally {
        this.saving.set(false);
      }
    });
  }
  loadMembers() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return;
      this.membersLoading.set(true);
      try {
        const [members, invites] = yield Promise.all([
          this.admin.listMembers(org),
          this.admin.listInvites(org)
        ]);
        this.members.set(members);
        this.invites.set(invites);
      } finally {
        this.membersLoading.set(false);
      }
    });
  }
  /**
   * Invite rather than add. `invite_org_member` adds them immediately if they already have
   * an account and otherwise leaves an invitation to be claimed on their first sign-in —
   * so there is no longer a "tell them to register, wait, then come back" step, and no
   * "no access" wall for them to hit in the middle of it.
   */
  addMember() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      const email = this.newMemberEmail.trim();
      if (!org || !email || this.addingMember())
        return;
      this.addingMember.set(true);
      try {
        const res = yield this.admin.inviteMember(org, email, this.newMemberRole, this.newMemberStaffName.trim(), this.newMemberColor || null);
        if (!res.ok) {
          this.toast.error(res.error === "bad_email" ? "That does not look like an email address." : res.error === "owner_only" ? "Only the owner can invite another owner." : "Could not send that invitation.");
          return;
        }
        this.newMemberEmail = "";
        this.newMemberStaffName = "";
        this.newMemberColor = "";
        this.loadMembers();
        this.auth.refresh();
        this.toast.success(res.added_now ? "Added \u2014 they already had an account, so they have access now." : "Invitation saved. They get access the first time they sign in with that address.", 8e3);
      } finally {
        this.addingMember.set(false);
      }
    });
  }
  revokeInvite(i) {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({
        title: "Cancel invitation",
        message: `Cancel the invitation for ${i.email}? They will not get access if they sign in.`,
        confirmLabel: "Cancel invitation",
        danger: true
      })))
        return;
      yield this.admin.revokeInvite(i.id);
      this.loadMembers();
      this.toast.info("Invitation cancelled");
    });
  }
  removeMember(m) {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return;
      if (!(yield this.confirm.ask({ title: "Remove member", message: `Remove ${m.email} from this organization?`, confirmLabel: "Remove", danger: true })))
        return;
      const res = yield this.admin.removeMember(org, m.user_id);
      if (res.error) {
        this.toast.error(res.error.includes("last_owner") ? "You can't remove the only owner." : "Could not remove member.");
      } else {
        this.toast.success("Member removed");
        this.loadMembers();
      }
    });
  }
  checkIntegrations() {
    return __async(this, null, function* () {
      this.checking.set(true);
      this.intError.set(null);
      try {
        const res = yield this.admin.checkIntegrations();
        if (res.error) {
          this.intError.set(res.error);
        } else {
          this.stripe.set(res.stripe ?? null);
          this.google.set(res.google ?? null);
        }
      } catch (e) {
        this.intError.set(e.message);
      } finally {
        this.checking.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function SettingsAdminComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettingsAdminComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsAdminComponent, selectors: [["app-settings-admin"]], decls: 10, vars: 4, consts: [[1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "muted"], [3, "openChange", "saved", "open", "forceLibrary", "allowLibraryChoice"], ["role", "tablist", 1, "tabs"], [1, "tab", 3, "click"], [1, "card", "form"], [1, "card"], [1, "sec"], [1, "sec__title"], [1, "field-row"], [1, "field"], [1, "field__top"], ["label", "Timezone"], [3, "changed", "value", "options"], ["label", "Currency"], [1, "check"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "actions"], [1, "btn", "btn--primary", 3, "click", "disabled"], [1, "ok-tag"], [1, "field-row", "field-row--three"], ["label", "Deposit"], ["type", "number", "min", "0", "max", "100", 3, "ngModelChange", "ngModel"], ["label", "Hold"], ["type", "number", "min", "1", 3, "ngModelChange", "ngModel"], ["label", "Minimum lead time"], ["type", "number", "min", "0", 3, "ngModelChange", "ngModel"], ["label", "Allow deposits"], ["label", "Shoot colour"], [3, "changed", "value", "options", "searchable"], [1, "card__h"], [1, "hint"], ["placeholder", "e.g. John F. Monta\xF1o / FPV Drone Malta Ltd", 3, "ngModelChange", "ngModel"], ["rows", "3", "placeholder", "Street, town, postcode, Malta", 3, "ngModelChange", "ngModel"], [1, "grid"], ["placeholder", "+356 \u2026", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "billing@\u2026", 3, "ngModelChange", "ngModel"], [1, "opt"], ["label", "VAT / legal note"], ["rows", "2", "placeholder", "e.g. Reverse charge \u2014 VAT to be accounted for by the recipient. (Ask your accountant for the exact wording.)", 3, "ngModelChange", "ngModel"], ["maxlength", "8", "placeholder", "INV", 3, "ngModelChange", "ngModel"], [1, "field__static"], ["rows", "3", "placeholder", "Payment terms, bank details, thank-you note\u2026", 3, "ngModelChange", "ngModel"], [1, "hint", "hint--keys"], ["placeholder", "MT\u2026", 3, "ngModelChange", "ngModel"], [1, "int"], ["data-tour", "doc-add", 1, "btn", "btn--primary", 3, "click"], [1, "int__row"], ["type", "button", 1, "link-btn", "int__name", 3, "click"], [1, "badge", "badge--overdue"], [1, "int__detail"], [1, "link-btn", "link-btn--danger", 3, "click"], [1, "card", "card--note"], [1, "note-line"], ["type", "button", 1, "link-btn", 3, "click"], [1, "btn", "btn--primary", 3, "disabled"], ["type", "email", "placeholder", "invoices@yourdomain.com", 3, "ngModelChange", "ngModel"], ["placeholder", "e.g. JM Booking", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "you@yourdomain.com", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "180", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "office@yourdomain.com", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["rows", "10", 3, "ngModelChange", "ngModel"], ["rows", "9", 3, "ngModelChange", "ngModel"], [1, "item"], [1, "item__main"], [1, "item__name"], [1, "item__meta"], [1, "item__actions"], [1, "link-btn", "link-btn--danger", 3, "click", "disabled"], [1, "hint", "err-hint"], [1, "hint", "hint--lead"], [1, "modes"], [1, "modes__block"], [1, "modes__title"], [1, "modes__opts"], ["type", "button", 1, "mode", 3, "click"], [1, "mode__name"], [1, "mode__why"], [1, "sub-h"], ["type", "email", "placeholder", "person@email.com", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Their name on the roster", 3, "ngModelChange", "ngModel"], [1, "int__name"], [1, "badge"], [1, "link-btn", "link-btn--danger"], [1, "card__head"], [1, "link-btn", 3, "click", "disabled"], [1, "err"], [1, "badge", "badge--ok"], [1, "btn", 3, "click", "disabled"], [1, "badge", "badge--bad"], ["type", "checkbox", "name", "calMirror", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "calId", "placeholder", "primary", 3, "ngModelChange", "ngModel"]], template: function SettingsAdminComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "Settings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, "Your organization, booking rules, invoicing and integrations.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, SettingsAdminComponent_Conditional_7_Template, 2, 0, "p", 4)(8, SettingsAdminComponent_Conditional_8_Template, 25, 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "app-document-dialog", 5);
        \u0275\u0275twoWayListener("openChange", function SettingsAdminComponent_Template_app_document_dialog_openChange_9_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.docDialogOpen, $event) || (ctx.docDialogOpen = $event);
          return $event;
        });
        \u0275\u0275listener("saved", function SettingsAdminComponent_Template_app_document_dialog_saved_9_listener() {
          return ctx.loadLibrary();
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.loading() ? 7 : 8);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("open", ctx.docDialogOpen);
        \u0275\u0275property("forceLibrary", true)("allowLibraryChoice", false);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, MaxValidator, NgModel, SelectComponent, InfoHintComponent, DocumentDialogComponent, DatePipe], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.err[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-size: 13px;\n}\n.card[_ngcontent-%COMP%] {\n  padding: 22px;\n  margin-bottom: 18px;\n}\n.card__h[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0 0 16px;\n}\n.card__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 14px;\n}\n.card__head[_ngcontent-%COMP%]   .card__h[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 14px;\n  margin-bottom: 14px;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n}\n.ok-tag[_ngcontent-%COMP%] {\n  color: #16a34a;\n  font-size: 13px;\n  font-weight: 600;\n}\n.int[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.int__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.int__name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #0f172a;\n  min-width: 170px;\n}\n.int__detail[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #475569;\n}\n.badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 12px;\n  background: #eef2f6;\n  color: #475569;\n}\n.badge--ok[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.badge--bad[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.hint[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  font-size: 12.5px;\n  color: #94a3b8;\n  line-height: 1.5;\n}\n.hint--keys[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.hint--keys[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  font-family:\n    "SF Mono",\n    "Fira Mono",\n    monospace;\n  font-size: 11.5px;\n  background: rgba(0, 0, 0, 0.05);\n  color: #475569;\n  padding: 1px 5px;\n  border-radius: 4px;\n  border: 1px solid #e2e8f0;\n  white-space: nowrap;\n}\n.opt[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-weight: 400;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  border-bottom: 1px solid #e2e8f0;\n  margin-bottom: 18px;\n}\n.tab[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  padding: 9px 14px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  font-family: inherit;\n  border-radius: 6px 6px 0 0;\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n  background: rgba(244, 169, 34, 0.12);\n}\n.tab--active[_ngcontent-%COMP%] {\n  color: #0f172a;\n  border-bottom-color: #F4A922;\n}\n.field__static[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px dashed #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  color: #475569;\n  background: transparent;\n  font-variant-numeric: tabular-nums;\n}\n.card[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n}\n.err-hint[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.modes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.modes__block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.modes__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.modes__opts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n@media (max-width: 700px) {\n  .modes__opts[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.mode[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  align-items: flex-start;\n  padding: 12px 14px;\n  text-align: left;\n  cursor: pointer;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: inherit;\n  transition: 0.15s ease;\n}\n.mode[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n}\n.mode--on[_ngcontent-%COMP%] {\n  border-color: #F4A922;\n  background: rgba(244, 169, 34, 0.12);\n  box-shadow: inset 3px 0 0 #F4A922;\n}\n.mode__name[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.mode__why[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #475569;\n  line-height: 1.45;\n}\n.card--note[_ngcontent-%COMP%] {\n  padding: 14px 18px;\n  margin-bottom: 14px;\n  background: #f8fafc;\n}\n.note-line[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #475569;\n  line-height: 1.5;\n}\n.note-line[_ngcontent-%COMP%]   .link-btn[_ngcontent-%COMP%] {\n  margin-left: 6px;\n}\n/*# sourceMappingURL=settings-admin.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsAdminComponent, { className: "SettingsAdminComponent", filePath: "src/app/booking/platform/settings/settings-admin.component.ts", lineNumber: 36 });
})();
export {
  SettingsAdminComponent
};
//# sourceMappingURL=chunk-5IKETBLZ.js.map
