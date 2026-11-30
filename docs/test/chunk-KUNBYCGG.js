import {
  BookingAdminService
} from "./chunk-PCLX7B74.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  DatePipe,
  computed,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMapInterpolate1,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NRF74OSI.js";
import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/booking/platform/my-jobs/my-jobs.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function MyJobsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function MyJobsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 4);
    \u0275\u0275text(2, "Nothing assigned to you yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 6);
    \u0275\u0275text(4, " If you expected to see work here, check that your name is saved under ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "My account");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, ": jobs are assigned to a name on the roster. ");
    \u0275\u0275elementEnd()();
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.service_name);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.location);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.notes);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.client_name);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.client_phone);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.client_email);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "span", 11);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 12);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 13)(10, "div", 14);
    \u0275\u0275text(11);
    \u0275\u0275elementStart(12, "span", 15);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 16);
    \u0275\u0275template(15, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_15_Template, 2, 1, "span")(16, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_16_Template, 2, 1, "span");
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_19_Template, 2, 1, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 18);
    \u0275\u0275template(21, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_21_Template, 2, 1, "div", 19);
    \u0275\u0275elementStart(22, "div", 20);
    \u0275\u0275template(23, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_23_Template, 2, 2, "a", 21)(24, MyJobsComponent_Conditional_9_Conditional_0_For_4_Conditional_24_Template, 2, 2, "a", 21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_22_0;
    let tmp_23_0;
    const j_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 15, j_r1.start_at, "EEE d MMM"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(7, 18, j_r1.start_at, "HH:mm"), " \u2013 ", \u0275\u0275pipeBind2(8, 21, j_r1.end_at, "HH:mm"), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", j_r1.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(j_r1.booking_ref);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(j_r1.service_name ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(j_r1.location ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("tag tag--", j_r1.status, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r1.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(j_r1.notes ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(j_r1.client_name ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_22_0 = ctx_r1.telHref(j_r1)) ? 23 : -1, tmp_22_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_23_0 = ctx_r1.mailHref(j_r1)) ? 24 : -1, tmp_23_0);
  }
}
function MyJobsComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 7);
    \u0275\u0275text(1, "Coming up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 8);
    \u0275\u0275repeaterCreate(3, MyJobsComponent_Conditional_9_Conditional_0_For_4_Template, 25, 24, "div", 9, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.upcoming());
  }
}
function MyJobsComponent_Conditional_9_Conditional_1_For_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r3.client_name);
  }
}
function MyJobsComponent_Conditional_9_Conditional_1_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 10)(2, "span", 11);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 12);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 13)(9, "div", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementStart(11, "span", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 16);
    \u0275\u0275template(14, MyJobsComponent_Conditional_9_Conditional_1_For_4_Conditional_14_Template, 2, 1, "span");
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const j_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 9, j_r3.start_at, "EEE d MMM"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 12, j_r3.start_at, "HH:mm"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", j_r3.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(j_r3.booking_ref);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(j_r3.client_name ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("tag tag--", j_r3.status, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r3.status);
  }
}
function MyJobsComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 7);
    \u0275\u0275text(1, "Done");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 8);
    \u0275\u0275repeaterCreate(3, MyJobsComponent_Conditional_9_Conditional_1_For_4_Template, 17, 15, "div", 22, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.past());
  }
}
function MyJobsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, MyJobsComponent_Conditional_9_Conditional_0_Template, 5, 0)(1, MyJobsComponent_Conditional_9_Conditional_1_Template, 5, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.upcoming().length ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.past().length ? 1 : -1);
  }
}
var MyJobsComponent = class _MyJobsComponent {
  constructor() {
    this.admin = inject(BookingAdminService);
    this.auth = inject(BookingsAuthService);
    this.loading = signal(true);
    this.jobs = signal([]);
    this.upcoming = computed(() => {
      const now = Date.now();
      return this.jobs().filter((j) => new Date(j.end_at).getTime() >= now);
    });
    this.past = computed(() => {
      const now = Date.now();
      return this.jobs().filter((j) => new Date(j.end_at).getTime() < now).sort((a, b) => b.start_at.localeCompare(a.start_at));
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.auth.initialize();
      const org = this.auth.orgId();
      if (org)
        this.jobs.set(yield this.admin.myJobs(org));
      this.loading.set(false);
    });
  }
  /** Blank when there is no number to call, so the template needs no second check. */
  telHref(j) {
    return j.client_phone ? `tel:${j.client_phone}` : null;
  }
  mailHref(j) {
    return j.client_email ? `mailto:${j.client_email}` : null;
  }
  static {
    this.\u0275fac = function MyJobsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MyJobsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MyJobsComponent, selectors: [["app-my-jobs"]], decls: 10, vars: 1, consts: [[1, "page"], [1, "page__head"], [1, "page__title"], [1, "page__sub"], [1, "muted"], [1, "card"], [1, "hint"], [1, "sub-h"], [1, "list"], [1, "job"], [1, "job__when"], [1, "job__date"], [1, "job__time"], [1, "job__main"], [1, "job__title"], [1, "job__ref"], [1, "job__meta"], [1, "job__notes"], [1, "job__who"], [1, "job__client"], [1, "job__links"], [1, "link-btn", 3, "href"], [1, "job", "job--past"]], template: function MyJobsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "My jobs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, "The work assigned to you, and how to reach the client.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, MyJobsComponent_Conditional_7_Template, 2, 0, "p", 4)(8, MyJobsComponent_Conditional_8_Template, 8, 0, "div", 5)(9, MyJobsComponent_Conditional_9_Template, 2, 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.loading() ? 7 : ctx.jobs().length === 0 ? 8 : 9);
      }
    }, dependencies: [DatePipe], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.card[_ngcontent-%COMP%] {\n  padding: 22px;\n}\n.sub-h[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #475569;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  margin: 22px 0 10px;\n}\n.sub-h[_ngcontent-%COMP%]:first-of-type {\n  margin-top: 0;\n}\n.hint[_ngcontent-%COMP%] {\n  margin: 10px 0 0;\n  font-size: 12.5px;\n  color: #94a3b8;\n  line-height: 1.55;\n}\n.job[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 120px 1fr 220px;\n  gap: 16px;\n  align-items: start;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n@media (max-width: 760px) {\n  .job[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 8px;\n  }\n}\n.job--past[_ngcontent-%COMP%] {\n  opacity: 0.72;\n}\n.job__when[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.job__date[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.job__time[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n}\n.job__title[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.job__ref[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #94a3b8;\n  font-weight: 500;\n  margin-left: 6px;\n}\n.job__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n  margin-top: 4px;\n  font-size: 12.5px;\n  color: #475569;\n}\n.job__notes[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  font-size: 12.5px;\n  color: #475569;\n  line-height: 1.5;\n}\n.job__who[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.job__client[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #0f172a;\n}\n.job__links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 10px;\n  background: #eef2f6;\n  color: #475569;\n  text-transform: capitalize;\n}\n.tag--pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.tag--cancelled[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n}\n.tag--booked[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n/*# sourceMappingURL=my-jobs.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MyJobsComponent, { className: "MyJobsComponent", filePath: "src/app/booking/platform/my-jobs/my-jobs.component.ts", lineNumber: 29 });
})();
export {
  MyJobsComponent
};
//# sourceMappingURL=chunk-KUNBYCGG.js.map
