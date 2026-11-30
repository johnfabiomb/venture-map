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
  ConfirmService
} from "./chunk-HUJMPYCS.js";
import {
  ToastService
} from "./chunk-FL4TWET2.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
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
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/booking/platform/account/my-account.component.ts
function MyAccountComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Could not load your account. Reload the page.");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, " Save your name to join the roster. Jobs can be assigned to you from then on, and your calendar and payment setup below become yours to connect. Which services you offer, and your hours, stay with an admin. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.profile().role);
  }
}
function MyAccountComponent_Conditional_9_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.profile().org.name, " runs one calendar and one sending address for everybody, so there is nothing for you to connect here. ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Google last reported: ", g_r4.last_error, "");
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "span", 32);
    \u0275\u0275elementStart(2, "span", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 34);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_29_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.disconnectGoogle());
    });
    \u0275\u0275text(5, " Disconnect ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, MyAccountComponent_Conditional_9_Conditional_29_Conditional_0_Conditional_6_Template, 2, 1, "p", 35);
  }
  if (rf & 2) {
    const g_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r4.email);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy() === "google");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(g_r4.last_error ? 6 : -1);
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_29_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.connectGoogle());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy() === "google");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === "google" ? "Opening Google\u2026" : "Connect my Google account", " ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Save your name above first.");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1, " The business keeps one calendar for everyone, so your jobs go there. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1, " Your jobs are written to your calendar, and anything already in your diary stops clients booking you at that time. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, " Not allowed yet. Reconnect and tick the calendar permission. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, " Not connected: your jobs reach no diary of yours, and your own appointments do not block bookings. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1, " Everything leaves from the business address. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Go out from ", ctx_r1.google().email, ", under your name, so the client can simply reply. ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, " Not allowed yet. Reconnect and tick the send permission, or they keep leaving from the business address. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, " Not connected: they leave from the business address. ");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, MyAccountComponent_Conditional_9_Conditional_29_Conditional_0_Template, 7, 3)(1, MyAccountComponent_Conditional_9_Conditional_29_Conditional_1_Template, 2, 2, "button", 23)(2, MyAccountComponent_Conditional_9_Conditional_29_Conditional_2_Template, 2, 0, "p", 17);
    \u0275\u0275elementStart(3, "div", 24)(4, "div", 25)(5, "span", 26);
    \u0275\u0275text(6, "Your diary");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, MyAccountComponent_Conditional_9_Conditional_29_Conditional_7_Template, 2, 0, "span", 27)(8, MyAccountComponent_Conditional_9_Conditional_29_Conditional_8_Template, 2, 0, "span", 28)(9, MyAccountComponent_Conditional_9_Conditional_29_Conditional_9_Template, 2, 0, "span", 29)(10, MyAccountComponent_Conditional_9_Conditional_29_Conditional_10_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 25)(12, "span", 26);
    \u0275\u0275text(13, "Invoices you are credited for");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, MyAccountComponent_Conditional_9_Conditional_29_Conditional_14_Template, 2, 0, "span", 27)(15, MyAccountComponent_Conditional_9_Conditional_29_Conditional_15_Template, 2, 1, "span", 28)(16, MyAccountComponent_Conditional_9_Conditional_29_Conditional_16_Template, 2, 0, "span", 29)(17, MyAccountComponent_Conditional_9_Conditional_29_Conditional_17_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.google()) ? 0 : ctx_r1.onRoster() ? 1 : 2, tmp_2_0);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(!ctx_r1.ownCalendar() ? 7 : ((tmp_3_0 = ctx_r1.google()) == null ? null : tmp_3_0.can_calendar) ? 8 : ctx_r1.google() ? 9 : 10);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(!ctx_r1.ownEmail() ? 14 : ((tmp_4_0 = ctx_r1.google()) == null ? null : tmp_4_0.can_send) ? 15 : ctx_r1.google() ? 16 : 17);
  }
}
function MyAccountComponent_Conditional_9_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.profile().org.name, " takes all card payments into the business account, so there is nothing to set up here. ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Save your name above first.");
    \u0275\u0275elementEnd();
  }
}
function MyAccountComponent_Conditional_9_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "span", 32);
    \u0275\u0275elementStart(2, "span", 33);
    \u0275\u0275text(3, "Your Stripe account is ready");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 36);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_35_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshStripe(true));
    });
    \u0275\u0275text(5, "Re-check");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 22);
    \u0275\u0275text(7, " When a client pays by card for a job assigned to you, the money goes straight into your account. The business sees the payment in its books but never holds it, so a refund on one of your jobs has to come from your side. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 37);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_35_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(9, " Update my Stripe details ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.busy() === "stripe");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.busy() === "stripe");
  }
}
function MyAccountComponent_Conditional_9_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "span", 38);
    \u0275\u0275elementStart(2, "span", 33);
    \u0275\u0275text(3, "Stripe still needs a few details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 36);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_36_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshStripe(true));
    });
    \u0275\u0275text(5, "Re-check");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 35);
    \u0275\u0275text(7, " Until you finish, card payments for your jobs go to the business as before. Nothing is lost and no payment is refused: you will just have to be paid by the business rather than directly. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 15);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_36_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.busy() === "stripe");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.busy() === "stripe");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === "stripe" ? "Opening Stripe\u2026" : "Finish at Stripe", " ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, " Connect your own Stripe account and card payments for the jobs you do are paid straight to you. Stripe asks you for your own identity and bank details, on their site: nobody here sees them, and nobody else can set this up on your behalf. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 15);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Conditional_37_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.connectStripe());
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 22);
    \u0275\u0275text(5, " Skip it and nothing breaks: card payments for your jobs go to the business, which is how it works today. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy() === "stripe");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.busy() === "stripe" ? "Opening Stripe\u2026" : "Connect my Stripe account", " ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " You can change these under Settings \u2192 Team, and they apply to everyone. ");
  }
}
function MyAccountComponent_Conditional_9_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Only an admin can change these. ");
  }
}
function MyAccountComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "h2", 6);
    \u0275\u0275text(2, "You");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, MyAccountComponent_Conditional_9_Conditional_3_Template, 2, 0, "p", 7);
    \u0275\u0275elementStart(4, "div", 8)(5, "label", 9)(6, "span");
    \u0275\u0275text(7, "Your name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 10);
    \u0275\u0275twoWayListener("ngModelChange", function MyAccountComponent_Conditional_9_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.name, $event) || (ctx_r1.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 9)(10, "span");
    \u0275\u0275text(11, "Your email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function MyAccountComponent_Conditional_9_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.email, $event) || (ctx_r1.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 12);
    \u0275\u0275text(14, "Where clients reply when you send them something.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "label", 9)(16, "span");
    \u0275\u0275text(17, "Your colour on the shared calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "app-select", 13);
    \u0275\u0275listener("changed", function MyAccountComponent_Conditional_9_Template_app_select_changed_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.color = $event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 14)(20, "button", 15);
    \u0275\u0275listener("click", function MyAccountComponent_Conditional_9_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProfile());
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, MyAccountComponent_Conditional_9_Conditional_22_Template, 2, 1, "span", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 5)(24, "h2", 6);
    \u0275\u0275text(25, "Your Google account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 7);
    \u0275\u0275text(27, " One connection, two jobs: your diary and the address your invoices leave from. You grant them on Google's own screen, so you can allow one and not the other. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, MyAccountComponent_Conditional_9_Conditional_28_Template, 2, 1, "p", 17)(29, MyAccountComponent_Conditional_9_Conditional_29_Template, 18, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 5)(31, "h2", 6);
    \u0275\u0275text(32, "Getting paid");
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, MyAccountComponent_Conditional_9_Conditional_33_Template, 2, 1, "p", 17)(34, MyAccountComponent_Conditional_9_Conditional_34_Template, 2, 0, "p", 17)(35, MyAccountComponent_Conditional_9_Conditional_35_Template, 10, 2)(36, MyAccountComponent_Conditional_9_Conditional_36_Template, 10, 3)(37, MyAccountComponent_Conditional_9_Conditional_37_Template, 6, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 5)(39, "h2", 6);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 18)(42, "div", 19)(43, "span", 20);
    \u0275\u0275text(44, "Calendar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 21);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 19)(48, "span", 20);
    \u0275\u0275text(49, "Invoice email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 21);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 19)(53, "span", 20);
    \u0275\u0275text(54, "Card payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 21);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "p", 22);
    \u0275\u0275template(58, MyAccountComponent_Conditional_9_Conditional_58_Template, 1, 0)(59, MyAccountComponent_Conditional_9_Conditional_59_Template, 1, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.onRoster() ? 3 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.email);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r1.color)("options", ctx_r1.colorOptions)("searchable", false);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving() || !ctx_r1.name.trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving\u2026" : "Save", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.profile().role ? 22 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(!ctx_r1.ownCalendar() && !ctx_r1.ownEmail() ? 28 : 29);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r1.ownPayments() ? 33 : !ctx_r1.onRoster() ? 34 : ((tmp_11_0 = ctx_r1.stripe()) == null ? null : tmp_11_0.ready) ? 35 : ((tmp_11_0 = ctx_r1.stripe()) == null ? null : tmp_11_0.connected) ? 36 : 37);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("How ", ctx_r1.profile().org.name, " is set up");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.ownCalendar() ? "Each person their own diary" : "One diary for the whole business");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.ownEmail() ? "Each person sends their own" : "One address for the whole business");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.ownPayments() ? "Each person paid into their own account" : "All into the business account");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.profile().is_admin ? 58 : 59);
  }
}
var MyAccountComponent = class _MyAccountComponent {
  constructor() {
    this.admin = inject(BookingAdminService);
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.loading = signal(true);
    this.profile = signal(null);
    this.saving = signal(false);
    this.busy = signal("");
    this.name = "";
    this.email = "";
    this.color = "";
    this.colorOptions = [
      { value: "", label: "No colour" },
      ...PICKABLE_COLORS.map((c) => ({ value: c.id, label: c.name, color: c.hex }))
    ];
    this.ownCalendar = computed(() => this.profile()?.org.calendar_mode === "person");
    this.ownEmail = computed(() => this.profile()?.org.email_mode === "person");
    this.ownPayments = computed(() => this.profile()?.org.payments_mode === "person");
    this.onRoster = computed(() => !!this.profile()?.staff);
    this.google = computed(() => this.profile()?.google ?? null);
    this.stripe = computed(() => this.profile()?.stripe ?? null);
  }
  hex(id) {
    return colorHex(id);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.auth.initialize();
      yield this.reload();
      if (this.route.snapshot.queryParamMap.get("stripe")) {
        yield this.refreshStripe(true);
        this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
      }
      const g = this.route.snapshot.queryParamMap.get("google");
      if (g) {
        const reason = this.route.snapshot.queryParamMap.get("reason");
        this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
        if (g === "connected") {
          const email = this.google()?.email;
          this.toast.success(email ? `Connected as ${email}` : "Google connected");
        } else if (g === "denied") {
          this.toast.info("Google sign-in was cancelled");
        } else if (reason === "no_refresh_token") {
          this.toast.error("Google didn't return a lasting permission. Remove this app at myaccount.google.com \u2192 Third-party access, then connect again.");
        } else if (reason === "scope") {
          this.toast.error("The calendar permission wasn't granted. Connect again and allow it.");
        } else {
          this.toast.error("Could not connect your Google account. Please try again.");
        }
      }
    });
  }
  reload() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org) {
        this.loading.set(false);
        return;
      }
      const p = yield this.admin.myProfile(org);
      this.profile.set(p);
      if (p?.staff) {
        this.name = p.staff.name;
        this.email = p.staff.email ?? "";
        this.color = p.staff.calendar_color_id ?? "";
      }
      this.loading.set(false);
      if (p?.stripe?.connected && !p.stripe.ready)
        void this.refreshStripe(false);
    });
  }
  // ── You ───────────────────────────────────────────────────────────────────
  saveProfile() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org || !this.name.trim())
        return;
      this.saving.set(true);
      try {
        const res = yield this.admin.updateMyProfile(org, this.name.trim(), this.email.trim() || null, this.color || null);
        if (!res.ok) {
          const says = {
            name_required: "Your name cannot be empty.",
            // They still have a login but an admin took them off the roster: a real state
            // with a real answer, rather than "could not save" over a constraint violation.
            removed_from_roster: "You are no longer on the roster here. An admin has to add you back."
          };
          this.toast.error(says[res.error ?? ""] ?? res.error ?? "Could not save.");
          return;
        }
        yield this.reload();
        this.toast.info(res.created ? "You are on the roster now" : "Saved");
      } finally {
        this.saving.set(false);
      }
    });
  }
  // ── Google: one connection, two halves (§37/§38) ──────────────────────────
  connectGoogle() {
    return __async(this, null, function* () {
      const staff = this.profile()?.staff;
      if (!staff || this.busy())
        return;
      this.busy.set("google");
      try {
        const res = yield this.admin.connectStaffCalendar(staff.id);
        if (!res.url) {
          this.toast.error(res.error ?? "Could not start the Google connection.");
          return;
        }
        window.location.href = res.url;
      } finally {
        this.busy.set("");
      }
    });
  }
  disconnectGoogle() {
    return __async(this, null, function* () {
      const staff = this.profile()?.staff;
      const g = this.google();
      if (!staff || !g)
        return;
      if (!(yield this.confirm.ask({
        title: "Disconnect your Google account",
        message: `New jobs will stop appearing on ${g.email}, your own diary will no longer block your bookings, and invoices for your jobs will go out from the business address instead of yours. Events already on your calendar are left alone.`,
        confirmLabel: "Disconnect",
        danger: true
      })))
        return;
      this.busy.set("google");
      try {
        const res = yield this.admin.disconnectStaffCalendar(staff.id);
        if (!res.ok) {
          this.toast.error(res.error ?? "Could not disconnect.");
          return;
        }
        yield this.reload();
        this.toast.info("Google account disconnected");
      } finally {
        this.busy.set("");
      }
    });
  }
  // ── Getting paid ──────────────────────────────────────────────────────────
  connectStripe() {
    return __async(this, null, function* () {
      const staff = this.profile()?.staff;
      if (!staff || this.busy())
        return;
      this.busy.set("stripe");
      try {
        const res = yield this.admin.connectStaffStripe(staff.id, "me");
        if (!res.url) {
          this.toast.error(res.error ?? "Could not start the Stripe setup.");
          return;
        }
        window.location.href = res.url;
      } finally {
        this.busy.set("");
      }
    });
  }
  /** Re-ask Stripe and show the answer. `announce` only when they asked for it. */
  refreshStripe(announce) {
    return __async(this, null, function* () {
      const staff = this.profile()?.staff;
      if (!staff)
        return;
      const before = this.stripe()?.ready ?? false;
      const res = yield this.admin.connectStaffStripeStatus(staff.id);
      yield this.reload();
      if (!announce)
        return;
      if (res.error) {
        this.toast.error(res.error);
        return;
      }
      if (res.chargesEnabled && !before)
        this.toast.info("You are set up to be paid directly");
      else if (!res.chargesEnabled && res.connected)
        this.toast.info("Stripe still needs a few details from you");
    });
  }
  static {
    this.\u0275fac = function MyAccountComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MyAccountComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MyAccountComponent, selectors: [["app-my-account"]], decls: 10, vars: 1, consts: [[1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "muted"], [1, "card"], [1, "card__h"], [1, "hint", "hint--lead"], [1, "grid"], [1, "field"], ["type", "text", "placeholder", "How clients see you", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "you@email.com", 3, "ngModelChange", "ngModel"], [1, "note"], ["placeholder", "No colour", 3, "changed", "value", "options", "searchable"], [1, "actions"], [1, "btn", "btn--primary", 3, "click", "disabled"], [1, "badge"], [1, "cap", "cap--off"], [1, "modes"], [1, "modes__row"], [1, "modes__label"], [1, "modes__value"], [1, "hint"], [1, "btn", "btn--primary", 3, "disabled"], [1, "caps"], [1, "caps__row"], [1, "caps__label"], [1, "caps__state", "caps__state--off"], [1, "caps__state", "caps__state--on"], [1, "caps__state", "caps__state--warn"], [1, "caps__state"], [1, "conn"], [1, "conn__dot", "conn__dot--on"], [1, "conn__email"], [1, "link-btn", "link-btn--danger", 3, "click", "disabled"], [1, "warn"], [1, "link-btn", 3, "click", "disabled"], [1, "btn", "btn--ghost", 3, "click", "disabled"], [1, "conn__dot", "conn__dot--warn"]], template: function MyAccountComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "My account");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, "Your details, and how your work reaches your calendar, your clients and your bank.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, MyAccountComponent_Conditional_7_Template, 2, 0, "p", 4)(8, MyAccountComponent_Conditional_8_Template, 2, 0, "p", 4)(9, MyAccountComponent_Conditional_9_Template, 60, 16);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.loading() ? 7 : !ctx.profile() ? 8 : 9);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, SelectComponent], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.card[_ngcontent-%COMP%] {\n  padding: 22px;\n  margin-bottom: 18px;\n}\n.card__h[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0 0 12px;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\n  gap: 14px;\n  margin-bottom: 14px;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n}\n.badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 12px;\n  background: #eef2f6;\n  color: #475569;\n  text-transform: capitalize;\n}\n.hint[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  font-size: 12.5px;\n  color: #94a3b8;\n  line-height: 1.55;\n}\n.hint--lead[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 16px;\n  color: #475569;\n}\n.warn[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  font-size: 12.5px;\n  color: #b45309;\n  line-height: 1.55;\n}\n.conn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 4px;\n}\n.conn__dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #94a3b8;\n  flex-shrink: 0;\n}\n.conn__dot--on[_ngcontent-%COMP%] {\n  background: #16a34a;\n}\n.conn__dot--warn[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.conn__email[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.caps[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: 16px;\n  border-top: 1px solid #e2e8f0;\n  padding-top: 14px;\n}\n.caps__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 210px 1fr;\n  gap: 12px;\n  align-items: baseline;\n}\n@media (max-width: 680px) {\n  .caps__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 3px;\n  }\n}\n.caps__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.caps__state[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  line-height: 1.5;\n}\n.caps__state--on[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.caps__state--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.caps__state--off[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.cap[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.55;\n  color: #475569;\n}\n.cap--off[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.modes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.modes__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 160px 1fr;\n  gap: 12px;\n  align-items: baseline;\n}\n@media (max-width: 680px) {\n  .modes__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2px;\n  }\n}\n.modes__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.modes__value[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #475569;\n}\n/*# sourceMappingURL=my-account.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MyAccountComponent, { className: "MyAccountComponent", filePath: "src/app/booking/platform/account/my-account.component.ts", lineNumber: 32 });
})();
export {
  MyAccountComponent
};
//# sourceMappingURL=chunk-OFF63TNH.js.map
