import {
  SelectComponent
} from "./chunk-LGATPQCA.js";
import {
  BookingAdminService,
  PICKABLE_COLORS,
  colorHex
} from "./chunk-PCLX7B74.js";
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
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-6BWV67QS.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-JB5VZMLM.js";
import "./chunk-5BHDWKSK.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  computed,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NRF74OSI.js";
import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/booking/platform/staff/staff-admin.component.ts
var _forTrack0 = ($index, $item) => $item.serviceId;
var _forTrack1 = ($index, $item) => $item.id;
function StaffAdminComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "button", 12);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.askingInvite.set(true));
    });
    \u0275\u0275text(2, "Invite someone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 15);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_7_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addStaff());
    });
    \u0275\u0275text(4, "+ Add worker");
    \u0275\u0275elementEnd()();
  }
}
function StaffAdminComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label", 8)(2, "span");
    \u0275\u0275text(3, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_8_Template_input_ngModelChange_4_listener($event) {
      const f_r4 = \u0275\u0275restoreView(_r3);
      \u0275\u0275twoWayBindingSet(f_r4.name, $event) || (f_r4.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "label", 8)(6, "span");
    \u0275\u0275text(7, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_8_Template_input_ngModelChange_8_listener($event) {
      const f_r4 = \u0275\u0275restoreView(_r3);
      \u0275\u0275twoWayBindingSet(f_r4.email, $event) || (f_r4.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 18)(10, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_8_Template_input_ngModelChange_10_listener($event) {
      const f_r4 = \u0275\u0275restoreView(_r3);
      \u0275\u0275twoWayBindingSet(f_r4.is_bookable, $event) || (f_r4.is_bookable = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Bookable (shown to clients)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "label", 8)(13, "span");
    \u0275\u0275text(14, "Signs in as");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-select", 20);
    \u0275\u0275listener("changed", function StaffAdminComponent_Conditional_8_Template_app_select_changed_15_listener($event) {
      const f_r4 = \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView(f_r4.loginEmail = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 21);
    \u0275\u0275text(17, " Links this worker to someone who can sign in. They must already be under ");
    \u0275\u0275elementStart(18, "strong");
    \u0275\u0275text(19, "Settings \u2192 Team");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, ". One login belongs to one worker. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 22)(22, "button", 13);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_8_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveStaff());
    });
    \u0275\u0275text(23, "Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 12);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_8_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelStaff());
    });
    \u0275\u0275text(25, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const f_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", f_r4.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", f_r4.email);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", f_r4.is_bookable);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", f_r4.loginEmail)("options", ctx_r1.loginOptions())("clearable", true);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", !f_r4.name.trim());
  }
}
function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "span");
    \u0275\u0275text(2, "from");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Conditional_4_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const r_r7 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(r_r7.start, $event) || (r_r7.start = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "to");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Conditional_4_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r8);
      const r_r7 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(r_r7.end, $event) || (r_r7.end = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "(0\u201324)");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", r_r7.start);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", r_r7.end);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "label", 28)(2, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Template_input_ngModelChange_2_listener($event) {
      const r_r7 = \u0275\u0275restoreView(_r6).$implicit;
      \u0275\u0275twoWayBindingSet(r_r7.assigned, $event) || (r_r7.assigned = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, StaffAdminComponent_Conditional_9_Conditional_0_For_8_Conditional_4_Template, 9, 2, "div", 29);
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_0_For_8_Template_button_click_5_listener() {
      const r_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveRow(r_r7));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", r_r7.assigned);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r7.name, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r7.assigned ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.savingRow() === r_r7.serviceId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.savingRow() === r_r7.serviceId ? "\u2026" : "Save", " ");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "Create a service first (Services tab).");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeManage());
    });
    \u0275\u0275text(1, "\u2039 Back to staff");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5, "One shared calendar: a booking for any service blocks that time for all of them.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275repeaterCreate(7, StaffAdminComponent_Conditional_9_Conditional_0_For_8_Template, 7, 5, "div", 27, _forTrack0);
    \u0275\u0275template(9, StaffAdminComponent_Conditional_9_Conditional_0_Conditional_9_Template, 2, 0, "p", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx.name, " \u2014 services & hours");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.rows());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.rows().length === 0 ? 9 : -1);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "No workers yet.");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1, "not bookable");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("signs in as ", ctx, "");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "cannot sign in yet");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const s_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.inviteWorker(s_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.invitingId() === s_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.invitingId() === s_r11.id ? "Creating\u2026" : "Invite to sign in", " ");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Own diary & availability");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1, "No calendar permission \u2014 reconnect");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Sends their own invoices");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1, "Cannot send email \u2014 reconnect to allow it");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r14 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("last error: ", c_r14.last_error, "");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275element(1, "span", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 51);
    \u0275\u0275template(4, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_4_Template, 2, 0, "span")(5, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_5_Template, 2, 0, "span", 52)(6, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_6_Template, 2, 0, "span")(7, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_7_Template, 2, 0, "span", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Conditional_8_Template, 2, 1, "span", 52);
    \u0275\u0275elementStart(9, "button", 53);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r13);
      const s_r11 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.disconnectCalendar(s_r11));
    });
    \u0275\u0275text(10, "Disconnect");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r14 = \u0275\u0275nextContext();
    const s_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.hex(c_r14.calendar_color_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r14.google_email, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r14.can_calendar ? 4 : 5);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r14.can_send ? 6 : 7);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r14.last_error ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.calendarBusy() === s_r11.id);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1, " No Google account \u2014 their jobs reach no diary, and their invoices go out from the business address ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 46);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_1_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r15);
      const s_r11 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.connectCalendar(s_r11));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.calendarBusy() === s_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.calendarBusy() === s_r11.id ? "Opening Google\u2026" : "Connect Google", " ");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_0_Template, 11, 7)(1, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Conditional_1_Template, 4, 2);
    \u0275\u0275elementStart(2, "label", 47)(3, "span");
    \u0275\u0275text(4, "Colour");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-select", 48);
    \u0275\u0275listener("changed", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Template_app_select_changed_5_listener($event) {
      \u0275\u0275restoreView(_r12);
      const s_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setColor(s_r11, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const c_r14 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(c_r14.connected ? 0 : 1);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", (tmp_15_0 = c_r14.calendar_color_id) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : "")("options", ctx_r1.colorOptions)("searchable", false);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
    \u0275\u0275text(1, "Paid directly into their own Stripe account");
    \u0275\u0275elementEnd();
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1, " Stripe setup unfinished, so their jobs are still paid to the business ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 46);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_1_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r16);
      const s_r11 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.connectStaffStripe(s_r11));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.stripeBusy() === s_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.stripeBusy() === s_r11.id ? "Opening Stripe\u2026" : "Continue their setup", " ");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1, "No Stripe account, so their jobs are paid to the business");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 46);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r17);
      const s_r11 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.connectStaffStripe(s_r11));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.stripeBusy() === s_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.stripeBusy() === s_r11.id ? "Opening Stripe\u2026" : "Set up their payouts", " ");
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_0_Template, 2, 0, "span", 55)(1, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_1_Template, 4, 2)(2, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Conditional_2_Template, 4, 2);
  }
  if (rf & 2) {
    const p_r18 = ctx;
    \u0275\u0275conditional(p_r18.ready ? 0 : p_r18.connected ? 1 : 2);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275template(1, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Conditional_1_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const s_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = ctx_r1.paymentFor(s_r11.id)) ? 1 : -1, tmp_13_0);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 35)(2, "div", 36);
    \u0275\u0275text(3);
    \u0275\u0275template(4, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_4_Template, 2, 0, "span", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38);
    \u0275\u0275text(6);
    \u0275\u0275template(7, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_7_Template, 2, 1, "span", 37)(8, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_8_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_9_Template, 2, 2, "button", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 41);
    \u0275\u0275template(11, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_11_Template, 6, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Conditional_12_Template, 2, 1, "div", 42);
    \u0275\u0275elementStart(13, "div", 43)(14, "button", 44);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Template_button_click_14_listener() {
      const s_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.manageServices(s_r11));
    });
    \u0275\u0275text(15, "Services & hours");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 44);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Template_button_click_16_listener() {
      const s_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.editStaff(s_r11));
    });
    \u0275\u0275text(17, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 45);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_9_Conditional_2_For_11_Template_button_click_18_listener() {
      const s_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeStaff(s_r11));
    });
    \u0275\u0275text(19, "Remove");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_18_0;
    const s_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("item--off", !s_r11.is_bookable);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", s_r11.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!s_r11.is_bookable ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.servicesFor(s_r11.id).join(" \xB7 ") || "No services assigned", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.loginFor(s_r11)) ? 7 : 8, tmp_16_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canInvite(s_r11) ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_18_0 = ctx_r1.calendarFor(s_r11.id)) ? 11 : -1, tmp_18_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.paymentsMode() === "person" ? 12 : -1);
  }
}
function StaffAdminComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StaffAdminComponent_Conditional_9_Conditional_2_Conditional_0_Template, 2, 0, "p", 23);
    \u0275\u0275elementStart(1, "p", 32);
    \u0275\u0275text(2, " A worker who can sign in connects their own calendar, mailbox and payouts under ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "My account");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". The buttons here do the same thing for them, but Google and Stripe will ask for ");
    \u0275\u0275elementStart(6, "em");
    \u0275\u0275text(7, "their");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " sign-in, not yours. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 26);
    \u0275\u0275repeaterCreate(10, StaffAdminComponent_Conditional_9_Conditional_2_For_11_Template, 20, 9, "div", 33, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.staff().length === 0 ? 0 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r1.staff());
  }
}
function StaffAdminComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StaffAdminComponent_Conditional_9_Conditional_0_Template, 10, 2)(1, StaffAdminComponent_Conditional_9_Conditional_1_Template, 2, 0, "p", 23)(2, StaffAdminComponent_Conditional_9_Conditional_2_Template, 12, 1);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.managing()) ? 0 : ctx_r1.loading() ? 1 : 2, tmp_1_0);
  }
}
function StaffAdminComponent_Conditional_28_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " is already on your roster, so this link attaches a sign-in to that same person and keeps every job already assigned to them. ");
  }
  if (rf & 2) {
    const l_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r20.name);
  }
}
function StaffAdminComponent_Conditional_28_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const l_r20 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Send this to ", l_r20.name || "them", ". They will be added to your roster when they open it. ");
  }
}
function StaffAdminComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275template(1, StaffAdminComponent_Conditional_28_Conditional_1_Template, 3, 1)(2, StaffAdminComponent_Conditional_28_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 58);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 59)(6, "button", 12);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_28_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyInvite("link"));
    });
    \u0275\u0275text(7, "Copy link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 15);
    \u0275\u0275listener("click", function StaffAdminComponent_Conditional_28_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyInvite("message"));
    });
    \u0275\u0275text(9, "Copy message to send");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 10);
    \u0275\u0275text(11, " Works once, expires in two weeks, and you can cancel it any time from ");
    \u0275\u0275elementStart(12, "strong");
    \u0275\u0275text(13, "Settings \u2192 Team");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, ". ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r20 = ctx;
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r20.forExisting ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r20.url);
  }
}
var StaffAdminComponent = class _StaffAdminComponent {
  constructor() {
    this.admin = inject(BookingAdminService);
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.staff = signal([]);
    this.services = signal([]);
    this.assignments = [];
    this.loading = signal(true);
    this.calendars = signal([]);
    this.calendarBusy = signal("");
    this.colorOptions = [
      { value: "", label: "No colour" },
      ...PICKABLE_COLORS.map((c) => ({ value: c.id, label: c.name, color: c.hex }))
    ];
    this.memberLogins = signal([]);
    this.loginOptions = computed(() => [
      { value: "", label: "Not linked", hint: "this worker has no login" },
      ...this.memberLogins().map((m) => ({
        value: m.email,
        label: m.email,
        hint: m.staff_name ? `${m.role} \xB7 already linked to ${m.staff_name}` : m.role
      }))
    ]);
    this.inviteLink = signal(null);
    this.invitingId = signal("");
    this.copied = signal(false);
    this.newInviteName = signal("");
    this.askingInvite = signal(false);
    this.editingStaff = signal(null);
    this.managing = signal(null);
    this.rows = signal([]);
    this.savingRow = signal(null);
    this.payments = signal([]);
    this.calendarMode = signal("person");
    this.paymentsMode = signal("org");
    this.emailMode = signal("person");
    this.stripeBusy = signal("");
  }
  calendarFor(staffId) {
    return this.calendars().find((c) => c.staff_id === staffId);
  }
  hex(id) {
    return colorHex(id);
  }
  connectCalendar(s) {
    return __async(this, null, function* () {
      if (this.calendarBusy())
        return;
      this.calendarBusy.set(s.id);
      try {
        const res = yield this.admin.connectStaffCalendar(s.id, "/bookings/staff");
        if (!res.url) {
          this.toast.error(res.error ?? "Could not start the Google connection.");
          return;
        }
        window.location.href = res.url;
      } finally {
        this.calendarBusy.set("");
      }
    });
  }
  disconnectCalendar(s) {
    return __async(this, null, function* () {
      const cal = this.calendarFor(s.id);
      if (!(yield this.confirm.ask({
        title: `Disconnect ${s.name}'s calendar`,
        message: `New jobs for ${s.name} will stop appearing on ${cal?.google_email ?? "their calendar"}, and their real diary will no longer block bookings. Events already created are left alone.`,
        confirmLabel: "Disconnect",
        danger: true
      })))
        return;
      this.calendarBusy.set(s.id);
      try {
        const res = yield this.admin.disconnectStaffCalendar(s.id);
        if (!res.ok) {
          this.toast.error(res.error ?? "Could not disconnect.");
          return;
        }
        yield this.reload();
        this.toast.info("Calendar disconnected");
      } finally {
        this.calendarBusy.set("");
      }
    });
  }
  setColor(s, colorId) {
    return __async(this, null, function* () {
      yield this.admin.setStaffCalendarColor(s.id, colorId || null);
      yield this.reload();
    });
  }
  /** The login currently linked to a worker, for the roster line. */
  loginFor(s) {
    return this.memberLogins().find((m) => m.user_id === s.user_id)?.email ?? null;
  }
  /** A worker with no login yet is the one case where an invitation means something:
   *  it attaches a sign-in to the roster row that already holds their jobs. */
  canInvite(s) {
    return !s.user_id;
  }
  /**
   * Mint a link for an existing roster row, or (with no argument) for somebody new.
   *
   * Passing the roster row matters: without it the person who accepts gets a SECOND
   * worker row, and every job already assigned to the first one stays there, invisible
   * to them.
   */
  inviteWorker(s) {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || this.invitingId())
        return;
      this.invitingId.set(s?.id ?? "new");
      try {
        const res = yield this.admin.createInviteLink(org, s ? { role: "staff", staffId: s.id } : { role: "staff", staffName: this.newInviteName().trim() || null });
        if (!res.ok || !res.token) {
          this.toast.error(res.error === "worker_unavailable" ? "That worker already has a login." : res.error ?? "Could not create the invitation.");
          return;
        }
        this.inviteLink.set({
          url: this.admin.inviteUrl(res.token),
          name: s?.name ?? this.newInviteName().trim(),
          forExisting: !!s
        });
        this.copied.set(false);
        this.newInviteName.set("");
      } finally {
        this.invitingId.set("");
      }
    });
  }
  /** The organisation's own name, for the message. There is no orgName() on the auth
   *  service; the list of memberships it already holds is where the name lives. */
  orgName() {
    const id = this.auth.orgId();
    return this.auth.orgs().find((o) => o.id === id)?.name ?? "the team";
  }
  /** The whole message, not just the URL: a bare link in a chat says nothing about what
   *  it is or who sent it, and that is the one most likely to be ignored. */
  inviteMessage() {
    const l = this.inviteLink();
    if (!l)
      return "";
    const who = l.name ? `${l.name}, ` : "";
    return `${who}here is your link to join ${this.orgName()} on the booking system. Open it and sign in with any account you like:

${l.url}

The link works once and expires in two weeks.`;
  }
  copyInvite(what) {
    return __async(this, null, function* () {
      const l = this.inviteLink();
      if (!l)
        return;
      try {
        yield navigator.clipboard.writeText(what === "link" ? l.url : this.inviteMessage());
        this.copied.set(true);
        this.toast.success(what === "link" ? "Link copied" : "Message copied");
      } catch {
        this.toast.error("Could not copy \u2014 select the text and copy it by hand.");
      }
    });
  }
  closeInvite() {
    this.inviteLink.set(null);
    this.askingInvite.set(false);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.auth.initialize();
      yield this.reload();
      const g = this.route.snapshot.queryParamMap.get("google");
      if (g) {
        const reason = this.route.snapshot.queryParamMap.get("reason");
        this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
        if (g === "connected")
          this.toast.success("Calendar connected");
        else if (g === "denied")
          this.toast.info("Google sign-in was cancelled");
        else if (reason === "scope")
          this.toast.error("The calendar permission wasn't granted. Connect again and allow it.");
        else
          this.toast.error("Could not connect the calendar. Please try again.");
      }
    });
  }
  reload() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (org) {
        const [st, sv, asg, logins, cals, pays, settings] = yield Promise.all([
          this.admin.listStaff(org),
          this.admin.listServices(org),
          this.admin.listStaffServices(),
          this.admin.listMemberLogins(org),
          this.admin.listStaffCalendars(org),
          this.admin.listStaffPayments(org),
          this.admin.getOrgSettings(org)
        ]);
        this.staff.set(st);
        this.services.set(sv);
        this.assignments = asg;
        this.memberLogins.set(logins);
        this.calendars.set(cals);
        this.payments.set(pays);
        this.calendarMode.set(settings?.calendar_mode ?? "person");
        this.paymentsMode.set(settings?.payments_mode ?? "org");
        this.emailMode.set(settings?.email_mode ?? "person");
      }
      this.loading.set(false);
    });
  }
  paymentFor(staffId) {
    return this.payments().find((p) => p.staff_id === staffId);
  }
  /**
   * Start Stripe onboarding FOR a worker.
   *
   * Kept even though the worker can do it themselves, because somebody has to be able to
   * set up the person who will not. It is a worse route and the page says so: Stripe asks
   * whoever is at the keyboard for their own identity and bank details, so an admin doing
   * this either hands the screen over or fills in the wrong person.
   */
  connectStaffStripe(s) {
    return __async(this, null, function* () {
      if (this.stripeBusy())
        return;
      this.stripeBusy.set(s.id);
      try {
        const res = yield this.admin.connectStaffStripe(s.id, "staff");
        if (!res.url) {
          this.toast.error(res.error ?? "Could not start the Stripe setup.");
          return;
        }
        window.location.href = res.url;
      } finally {
        this.stripeBusy.set("");
      }
    });
  }
  servicesFor(staffId) {
    const ids = this.assignments.filter((a) => a.staff_id === staffId).map((a) => a.service_id);
    return this.services().filter((s) => ids.includes(s.id)).map((s) => s.name);
  }
  // ── Staff add/edit ────────────────────────────────────────────────
  addStaff() {
    this.editingStaff.set({ name: "", email: "", is_bookable: true, loginEmail: "", originalLogin: "" });
  }
  editStaff(s) {
    this.editingStaff.set({
      id: s.id,
      name: s.name,
      email: s.email ?? "",
      is_bookable: s.is_bookable,
      loginEmail: this.loginFor(s) ?? "",
      originalLogin: this.loginFor(s) ?? ""
    });
  }
  cancelStaff() {
    this.editingStaff.set(null);
  }
  saveStaff() {
    return __async(this, null, function* () {
      const f = this.editingStaff();
      const org = this.auth.orgId();
      if (!f || !f.name.trim() || !org)
        return;
      const isNew = !f.id;
      try {
        const id = yield this.admin.saveStaff(org, {
          id: f.id,
          name: f.name.trim(),
          email: f.email.trim() || null,
          is_bookable: f.is_bookable
        });
        if (!id) {
          this.toast.error("Could not save the worker. Please try again.");
          return;
        }
        const wanted = f.loginEmail.trim();
        if (wanted !== f.originalLogin) {
          const res = yield this.admin.linkStaffUser(id, wanted || null);
          if (!res.ok) {
            yield this.reload();
            this.editingStaff.set(null);
            this.toast.error(res.error === "already_linked" ? `Worker saved, but ${wanted} is already the login for "${res.staff_name}". One login, one worker.` : res.error === "not_a_member" ? `Worker saved, but ${wanted} has no access to this organization yet. Add them under Settings \u2192 Team first.` : "Worker saved, but the login could not be linked.", 9e3);
            return;
          }
        }
        this.editingStaff.set(null);
        yield this.reload();
        this.toast.success(`Worker "${f.name.trim()}" ${isNew ? "added" : "updated"}`);
      } catch {
        this.toast.error("Could not save the worker. Please try again.");
      }
    });
  }
  removeStaff(s) {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({ title: "Remove worker", message: `Remove worker "${s.name}"?`, confirmLabel: "Remove", danger: true })))
        return;
      try {
        yield this.admin.deleteStaff(s.id);
        yield this.reload();
        this.toast.success(`Worker "${s.name}" removed`);
      } catch {
        this.toast.error("Could not remove the worker.");
      }
    });
  }
  // ── Service assignment + schedule ─────────────────────────────────
  manageServices(s) {
    this.managing.set(s);
    this.rows.set(this.services().map((svc) => {
      const a = this.assignments.find((x) => x.staff_id === s.id && x.service_id === svc.id);
      const range = a?.working_hours?.default?.[0];
      return { serviceId: svc.id, name: svc.name, assigned: !!a, start: range?.start ?? 9, end: range?.end ?? 17 };
    }));
  }
  closeManage() {
    this.managing.set(null);
  }
  saveRow(r) {
    return __async(this, null, function* () {
      const s = this.managing();
      if (!s)
        return;
      this.savingRow.set(r.serviceId);
      try {
        if (r.assigned)
          yield this.admin.assignService(s.id, r.serviceId, { default: [{ start: Number(r.start), end: Number(r.end) }] });
        else
          yield this.admin.unassignService(s.id, r.serviceId);
        yield this.reload();
        this.toast.success(`${r.name} ${r.assigned ? "assigned to" : "removed from"} ${s.name}`);
      } catch {
        this.toast.error("Could not update the assignment.");
      } finally {
        this.savingRow.set(null);
      }
    });
  }
  static {
    this.\u0275fac = function StaffAdminComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StaffAdminComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffAdminComponent, selectors: [["app-staff-admin"]], decls: 29, vars: 8, consts: [[1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "head-actions"], [1, "card", "editor"], ["title", "Invite someone", 3, "openChange", "open"], [1, "dlg-text"], [1, "field"], ["type", "text", "placeholder", "e.g. Andrew", 3, "ngModelChange", "ngModel"], [1, "dlg-note"], [1, "dlg-actions"], [1, "btn", "btn--ghost", 3, "click"], [1, "btn", "btn--primary", 3, "click", "disabled"], ["title", "Send this link", 3, "openChange", "open"], [1, "btn", "btn--primary", 3, "click"], ["type", "text", "placeholder", "Worker name", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "optional", 3, "ngModelChange", "ngModel"], [1, "check"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["placeholder", "Not linked", 3, "changed", "value", "options", "clearable"], [1, "hint"], [1, "editor__actions"], [1, "muted"], [1, "back", 3, "click"], [1, "sub-h"], [1, "list"], [1, "svc"], [1, "svc__toggle"], [1, "svc__hours"], [1, "btn", "btn--sm", "btn--primary", 3, "click", "disabled"], ["type", "number", "min", "0", "max", "24", 3, "ngModelChange", "ngModel"], [1, "roster-note"], [1, "item", 3, "item--off"], [1, "item"], [1, "item__main"], [1, "item__name"], [1, "tag"], [1, "item__meta"], [1, "tag", "tag--quiet"], [1, "link-btn", 3, "disabled"], [1, "cal"], [1, "pay"], [1, "item__actions"], [1, "link-btn", 3, "click"], [1, "link-btn", "link-btn--danger", 3, "click"], [1, "link-btn", 3, "click", "disabled"], [1, "cal__color"], ["size", "sm", "placeholder", "No colour", 3, "changed", "value", "options", "searchable"], [1, "cal__state", "cal__state--on"], [1, "cal__dot"], [1, "cal__caps"], [1, "cal__warn"], [1, "link-btn", "link-btn--danger", 3, "click", "disabled"], [1, "cal__state"], [1, "pay__state", "pay__state--on"], [1, "pay__state", "pay__state--warn"], [1, "pay__state"], [1, "invite-url"], [1, "dlg-actions", "dlg-actions--split"]], template: function StaffAdminComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "Staff");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, "Your workers, the services they do, and their hours.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(7, StaffAdminComponent_Conditional_7_Template, 5, 0, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, StaffAdminComponent_Conditional_8_Template, 26, 7, "div", 5)(9, StaffAdminComponent_Conditional_9_Template, 3, 1);
        \u0275\u0275elementStart(10, "app-modal", 6);
        \u0275\u0275listener("openChange", function StaffAdminComponent_Template_app_modal_openChange_10_listener($event) {
          return ctx.askingInvite.set($event);
        });
        \u0275\u0275elementStart(11, "p", 7);
        \u0275\u0275text(12, " They will get a link to open. Signing in with any account sets them up as a worker here, with their own jobs page and their own calendar, mailbox and payout settings. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "label", 8)(14, "span");
        \u0275\u0275text(15, "Their name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "input", 9);
        \u0275\u0275listener("ngModelChange", function StaffAdminComponent_Template_input_ngModelChange_16_listener($event) {
          return ctx.newInviteName.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "p", 10);
        \u0275\u0275text(18, " A link works ");
        \u0275\u0275elementStart(19, "strong");
        \u0275\u0275text(20, "once");
        \u0275\u0275elementEnd();
        \u0275\u0275text(21, " and expires in two weeks. Anyone who opens it can join, so send it to them directly rather than posting it anywhere. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 11)(23, "button", 12);
        \u0275\u0275listener("click", function StaffAdminComponent_Template_button_click_23_listener() {
          return ctx.closeInvite();
        });
        \u0275\u0275text(24, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "button", 13);
        \u0275\u0275listener("click", function StaffAdminComponent_Template_button_click_25_listener() {
          return ctx.inviteWorker();
        });
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "app-modal", 14);
        \u0275\u0275listener("openChange", function StaffAdminComponent_Template_app_modal_openChange_27_listener() {
          return ctx.closeInvite();
        });
        \u0275\u0275template(28, StaffAdminComponent_Conditional_28_Template, 15, 2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_7_0;
        \u0275\u0275advance(7);
        \u0275\u0275conditional(!ctx.editingStaff() && !ctx.managing() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_1_0 = ctx.editingStaff()) ? 8 : 9, tmp_1_0);
        \u0275\u0275advance(2);
        \u0275\u0275property("open", ctx.askingInvite() && !ctx.inviteLink());
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.newInviteName());
        \u0275\u0275advance(9);
        \u0275\u0275property("disabled", ctx.invitingId() === "new");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.invitingId() === "new" ? "Creating\u2026" : "Create the link", " ");
        \u0275\u0275advance();
        \u0275\u0275property("open", !!ctx.inviteLink());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_7_0 = ctx.inviteLink()) ? 28 : -1, tmp_7_0);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel, SelectComponent, ModalComponent], styles: ['@charset "UTF-8";\n\n\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.sub-h[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 6px 0 4px;\n}\n.back[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #475569;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0 0 10px;\n}\n.back[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n}\n.editor[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.editor__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 6px;\n}\n.svc[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 12px 16px;\n}\n.svc__toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14.5px;\n  font-weight: 600;\n  color: #0f172a;\n  min-width: 180px;\n}\n.svc__hours[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  color: #475569;\n}\n.svc__hours[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 56px;\n  padding: 7px 9px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 13.5px;\n}\n.svc[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.cal[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px 12px;\n  margin-top: 8px;\n  font-size: 12px;\n}\n.cal__state[_ngcontent-%COMP%] {\n  color: var(--color-text-muted, #6b7280);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.cal__state--on[_ngcontent-%COMP%] {\n  color: var(--color-text-secondary, #374151);\n  font-weight: 600;\n}\n.cal__dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.cal__warn[_ngcontent-%COMP%] {\n  color: #b45309;\n  font-weight: 600;\n}\n.cal__caps[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 10px;\n  color: var(--color-text-muted, #6b7280);\n}\n.cal__color[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.cal__color[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--color-text-muted, #6b7280);\n}\n.cal__color[_ngcontent-%COMP%]   app-select[_ngcontent-%COMP%] {\n  min-width: 132px;\n}\n@media (max-width: 560px) {\n  .cal[_ngcontent-%COMP%] {\n    gap: 6px 10px;\n  }\n  .cal__color[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.roster-note[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 12.5px;\n  color: #94a3b8;\n  line-height: 1.55;\n}\n.pay[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px dashed #e2e8f0;\n}\n.pay__state[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n}\n.pay__state--on[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.pay__state--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.tag--quiet[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px dashed #e2e8f0;\n  color: #94a3b8;\n}\n.dlg-text[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  color: #475569;\n  line-height: 1.6;\n}\n.dlg-note[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  font-size: 12px;\n  color: #94a3b8;\n  line-height: 1.55;\n}\n.invite-url[_ngcontent-%COMP%] {\n  margin: 4px 0 2px;\n  padding: 11px 13px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  color: #0f172a;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n  -webkit-user-select: all;\n  user-select: all;\n}\n.dlg-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 18px;\n}\n.dlg-actions--split[_ngcontent-%COMP%] {\n  justify-content: stretch;\n}\n.dlg-actions--split[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=staff-admin.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffAdminComponent, { className: "StaffAdminComponent", filePath: "src/app/booking/platform/staff/staff-admin.component.ts", lineNumber: 27 });
})();
export {
  StaffAdminComponent
};
//# sourceMappingURL=chunk-BG4UVB6A.js.map
