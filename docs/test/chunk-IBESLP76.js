import {
  buildMailto,
  defaultCombinedTemplate,
  defaultTemplate,
  renderCombinedEmail,
  renderInvoiceEmail
} from "./chunk-CGN67MVN.js";
import {
  BookingAdminService
} from "./chunk-PCLX7B74.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-BD6RBKPC.js";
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
  BookingDataService
} from "./chunk-BZPRG7K3.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-6BWV67QS.js";
import {
  InvoiceSheetComponent,
  blobToBase64,
  renderElementToPdfBlob
} from "./chunk-ZIGQXEZ7.js";
import {
  RouterLink
} from "./chunk-JB5VZMLM.js";
import {
  bookingsDb
} from "./chunk-6BGAY6QJ.js";
import {
  CurrencyPipe,
  ElementRef,
  SlicePipe,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  viewChildren,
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
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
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
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-NRF74OSI.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/booking/ui/recipients-editor/recipients-editor.component.ts
function RecipientsEditorComponent_Conditional_3_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1, "That doesn't look like an email address");
    \u0275\u0275elementEnd();
  }
}
function RecipientsEditorComponent_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "input", 7);
    \u0275\u0275listener("ngModelChange", function RecipientsEditorComponent_Conditional_3_For_1_Template_input_ngModelChange_1_listener($event) {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.set($index_r2, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 8);
    \u0275\u0275listener("click", function RecipientsEditorComponent_Conditional_3_For_1_Template_button_click_2_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove($index_r2));
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(4, RecipientsEditorComponent_Conditional_3_For_1_Conditional_4_Template, 2, 0, "p", 9);
  }
  if (rf & 2) {
    const email_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("rec__input--invalid", ctx_r2.invalid(email_r4));
    \u0275\u0275property("ngModel", email_r4)("name", ctx_r2.label() + "Email" + $index_r2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Remove " + (email_r4 || "recipient"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.invalid(email_r4) ? 4 : -1);
  }
}
function RecipientsEditorComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, RecipientsEditorComponent_Conditional_3_For_1_Template, 5, 6, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.emails());
  }
}
function RecipientsEditorComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "No one yet \u2014 add an address below.");
    \u0275\u0275elementEnd();
  }
}
function RecipientsEditorComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function RecipientsEditorComponent_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addAll());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" + Add all previous (", ctx_r2.missing().length, ") ");
  }
}
var RecipientsEditorComponent = class _RecipientsEditorComponent {
  constructor() {
    this.emails = model.required();
    this.label = input("To");
    this.suggestions = input([]);
  }
  /**
   * Deliberately permissive. This is a warning shown to the owner, not a gate — the
   * Edge Function validates strictly before sending. Being stricter here would reject
   * perfectly valid addresses (long TLDs, `+` tags, sub-domains) and block a real send.
   */
  invalid(email) {
    const t = email.trim();
    return !!t && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);
  }
  /** Suggestions not already in the list — nothing to re-add if they're all present. */
  missing() {
    const have = new Set(this.emails().map((e) => e.trim().toLowerCase()).filter(Boolean));
    return this.suggestions().filter((s) => !have.has(s.trim().toLowerCase()));
  }
  add() {
    this.emails.update((list) => [...list, ""]);
  }
  addAll() {
    const extra = this.missing();
    if (extra.length) {
      this.emails.update((list) => [...list.filter((e) => e.trim()), ...extra]);
    }
  }
  remove(i) {
    this.emails.update((list) => list.filter((_, idx) => idx !== i));
  }
  set(i, value) {
    this.emails.update((list) => list.map((e, idx) => idx === i ? value : e));
  }
  static {
    this.\u0275fac = function RecipientsEditorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecipientsEditorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecipientsEditorComponent, selectors: [["app-recipients-editor"]], inputs: { emails: [1, "emails"], label: [1, "label"], suggestions: [1, "suggestions"] }, outputs: { emails: "emailsChange" }, decls: 9, vars: 3, consts: [[1, "rec"], [1, "rec__label"], [1, "rec__empty"], [1, "rec__actions"], ["type", "button", 1, "rec__add", 3, "click"], ["type", "button", 1, "rec__add", "rec__add--prev"], [1, "rec__row"], ["type", "email", "placeholder", "name@email.com", 1, "rec__input", 3, "ngModelChange", "ngModel", "name"], ["type", "button", 1, "rec__remove", 3, "click"], [1, "rec__warn"], ["type", "button", 1, "rec__add", "rec__add--prev", 3, "click"]], template: function RecipientsEditorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "span", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, RecipientsEditorComponent_Conditional_3_Template, 2, 0)(4, RecipientsEditorComponent_Conditional_4_Template, 2, 0, "p", 2);
        \u0275\u0275elementStart(5, "div", 3)(6, "button", 4);
        \u0275\u0275listener("click", function RecipientsEditorComponent_Template_button_click_6_listener() {
          return ctx.add();
        });
        \u0275\u0275text(7, "+ Add address");
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, RecipientsEditorComponent_Conditional_8_Template, 2, 1, "button", 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.label());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.emails().length ? 3 : 4);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.missing().length ? 8 : -1);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.rec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.rec__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.rec__row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.rec__input[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  font-size: 14px;\n  color: #0f172a;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 9px 12px;\n  background: #ffffff;\n  box-sizing: border-box;\n}\n.rec__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.rec__input--invalid[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n}\n.rec__remove[_ngcontent-%COMP%] {\n  flex: none;\n  width: 32px;\n  height: 38px;\n  padding: 0;\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: #94a3b8;\n  font-size: 20px;\n  line-height: 1;\n  border-radius: 6px;\n}\n.rec__remove[_ngcontent-%COMP%]:hover {\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n}\n.rec__warn[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: #ef4444;\n}\n.rec__empty[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #94a3b8;\n}\n.rec__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.rec__add[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 2px 0;\n  cursor: pointer;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  font-size: 13px;\n  font-weight: 700;\n  color: #F4A922;\n}\n.rec__add[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.rec__add--prev[_ngcontent-%COMP%] {\n  color: #475569;\n}\n/*# sourceMappingURL=recipients-editor.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecipientsEditorComponent, { className: "RecipientsEditorComponent", filePath: "src/app/booking/ui/recipients-editor/recipients-editor.component.ts", lineNumber: 20 });
})();

// src/app/booking/core/utils/zip.util.ts
var CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++)
      c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 4294967295;
  for (let i = 0; i < bytes.length; i++)
    c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function dosDateTime(d) {
  return {
    time: d.getHours() << 11 | d.getMinutes() << 5 | Math.floor(d.getSeconds() / 2),
    date: d.getFullYear() - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate()
  };
}
var Writer = class {
  constructor() {
    this.buf = new Uint8Array(1024);
    this.len = 0;
  }
  fit(n) {
    if (this.len + n <= this.buf.length)
      return;
    let size = this.buf.length * 2;
    while (size < this.len + n)
      size *= 2;
    const next = new Uint8Array(size);
    next.set(this.buf.subarray(0, this.len));
    this.buf = next;
  }
  u16(v) {
    this.fit(2);
    this.buf[this.len++] = v & 255;
    this.buf[this.len++] = v >>> 8 & 255;
  }
  u32(v) {
    this.u16(v & 65535);
    this.u16(v >>> 16 & 65535);
  }
  raw(b) {
    this.fit(b.length);
    this.buf.set(b, this.len);
    this.len += b.length;
  }
  get offset() {
    return this.len;
  }
  done() {
    return this.buf.slice(0, this.len);
  }
};
function makeZip(entries, now = /* @__PURE__ */ new Date()) {
  const { time, date } = dosDateTime(now);
  const enc = new TextEncoder();
  const w = new Writer();
  const central = [];
  for (const e of entries) {
    const name = enc.encode(e.name);
    const crc = crc32(e.bytes);
    const offset = w.offset;
    w.u32(67324752);
    w.u16(20);
    w.u16(2048);
    w.u16(0);
    w.u16(time);
    w.u16(date);
    w.u32(crc);
    w.u32(e.bytes.length);
    w.u32(e.bytes.length);
    w.u16(name.length);
    w.u16(0);
    w.raw(name);
    w.raw(e.bytes);
    central.push({ name, crc, size: e.bytes.length, offset });
  }
  const cdStart = w.offset;
  for (const c of central) {
    w.u32(33639248);
    w.u16(20);
    w.u16(20);
    w.u16(2048);
    w.u16(0);
    w.u16(time);
    w.u16(date);
    w.u32(c.crc);
    w.u32(c.size);
    w.u32(c.size);
    w.u16(c.name.length);
    w.u16(0);
    w.u16(0);
    w.u16(0);
    w.u16(0);
    w.u32(0);
    w.u32(c.offset);
    w.raw(c.name);
  }
  const cdSize = w.offset - cdStart;
  w.u32(101010256);
  w.u16(0);
  w.u16(0);
  w.u16(central.length);
  w.u16(central.length);
  w.u32(cdSize);
  w.u32(cdStart);
  w.u16(0);
  return w.done();
}

// src/app/booking/ui/invoice-send/invoice-send.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function InvoiceSendComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceSendComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error() || "Could not load this invoice.");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.count(), " invoices");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r0.clientName()) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind4(6, 3, ctx_r0.totalBalance(), ctx_r0.currency(), "symbol", "1.0-2"), " outstanding");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Due ", ctx_r0.loaded()[0].bundle.invoice.due_date, "");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, InvoiceSendComponent_Conditional_3_Conditional_2_Conditional_4_Template, 2, 1, "span", 21);
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r0.loaded()[0].bundle.invoice.number) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : "Draft");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r0.clientName()) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loaded()[0].bundle.invoice.due_date ? 4 : -1);
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 22)(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 25);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const it_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_12_0 = it_r3.bundle.invoice.number) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "Draft");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(it_r3.bundle.invoice.title || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(7, 3, it_r3.bundle.invoice.total, ctx_r0.currency(), "symbol", "1.0-2"));
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 4);
    \u0275\u0275repeaterCreate(1, InvoiceSendComponent_Conditional_3_Conditional_3_For_2_Template, 8, 8, "li", 22, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.loaded());
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", s_r4.staff_name, "'s own mailbox");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("replies go to ", s_r4.reply_to, "");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " From ");
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Conditional_3_Template, 2, 1, "span", 26)(4, InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Conditional_4_Template, 2, 1, "span", 26);
  }
  if (rf & 2) {
    const s_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4.from_email);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r4.kind === "worker" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r4.reply_to ? 4 : -1);
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Will open in ");
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2, "your own mail app");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " \u2014 no Google account is connected. ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_0_Template, 5, 3)(1, InvoiceSendComponent_Conditional_3_Conditional_7_Conditional_1_Template, 4, 0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.canSendViaGmail ? 0 : 1);
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "These invoices were done by different people, so they would go out from different mailboxes. Send each person's invoices separately.");
    \u0275\u0275elementEnd();
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" All ", ctx_r0.count(), " invoices are inside it. ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "One thing left: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " that was just downloaded \u2014 email drafts can't carry a file. ");
    \u0275\u0275template(5, InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_3_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("attach the ", ctx_r0.isBatch() ? "zip" : "PDF", "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isBatch() ? 5 : -1);
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "The message was too long for your mail app, so it was shortened \u2014 the full text is on your clipboard, paste it in.");
    \u0275\u0275elementEnd();
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "p", 27);
    \u0275\u0275text(2, "Your mail app should have opened.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_3_Template, 6, 2, "p", 28)(4, InvoiceSendComponent_Conditional_3_Conditional_24_Conditional_4_Template, 2, 0, "p", 28);
    \u0275\u0275elementStart(5, "div", 29)(6, "button", 30);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_24_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.redownloadPdf());
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 30);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_24_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyBody());
    });
    \u0275\u0275text(9, "Copy the message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 31);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_24_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.close());
    });
    \u0275\u0275text(11, "Done");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.attachPdf ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.truncated() ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Download the ", ctx_r0.isBatch() ? "zip" : "PDF", " again ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.prepared() && ctx_r0.isBatch() ? "Preparing " + ctx_r0.prepared() + " of " + ctx_r0.count() + "\u2026" : "Sending\u2026", " ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", "Send" + (ctx_r0.recipientCount > 1 ? " to " + ctx_r0.recipientCount + " people" : ""), " ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.sendViaGmail());
    });
    \u0275\u0275template(1, InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Conditional_1_Template, 1, 1)(2, InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 33);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.sendAsDraft());
    });
    \u0275\u0275text(4, "Open in my mail app");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.recipientCount || ctx_r0.senderMixed());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.busy() ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.sendAsDraft());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.recipientCount);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.busy() ? "Preparing\u2026" : "Open in my mail app", " ");
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275template(1, InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_1_Template, 5, 3)(2, InvoiceSendComponent_Conditional_3_Conditional_25_Conditional_2_Template, 2, 2, "button", 32);
    \u0275\u0275elementStart(3, "button", 33);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Conditional_25_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.close());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canSendViaGmail ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_26_For_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275text(2, "failed");
    \u0275\u0275elementEnd();
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_26_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 37)(1, "div", 38)(2, "div", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 40);
    \u0275\u0275text(5);
    \u0275\u0275template(6, InvoiceSendComponent_Conditional_3_Conditional_26_For_5_Conditional_6_Template, 3, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 41);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "slice");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r9 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(h_r9.to_emails.join(", "));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", h_r9.kind === "reminder" ? "Reminder" : "Invoice", " \xB7 ", h_r9.channel === "gmail" ? "Sent by email" : "Drafted in your mail app", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(h_r9.status === "failed" ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(9, 5, h_r9.created_at, 0, 10));
  }
}
function InvoiceSendComponent_Conditional_3_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "p", 35);
    \u0275\u0275text(2, "Already sent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 36);
    \u0275\u0275repeaterCreate(4, InvoiceSendComponent_Conditional_3_Conditional_26_For_5_Template, 10, 9, "li", 37, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.history());
  }
}
function InvoiceSendComponent_Conditional_3_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-invoice-sheet", 18);
  }
  if (rf & 2) {
    const it_r10 = ctx.$implicit;
    \u0275\u0275property("bundle", it_r10.bundle);
  }
}
function InvoiceSendComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275template(1, InvoiceSendComponent_Conditional_3_Conditional_1_Template, 7, 8)(2, InvoiceSendComponent_Conditional_3_Conditional_2_Template, 5, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, InvoiceSendComponent_Conditional_3_Conditional_3_Template, 3, 0, "ul", 4);
    \u0275\u0275elementStart(4, "app-recipients-editor", 5);
    \u0275\u0275twoWayListener("emailsChange", function InvoiceSendComponent_Conditional_3_Template_app_recipients_editor_emailsChange_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.to, $event) || (ctx_r0.to = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-recipients-editor", 6);
    \u0275\u0275twoWayListener("emailsChange", function InvoiceSendComponent_Conditional_3_Template_app_recipients_editor_emailsChange_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.cc, $event) || (ctx_r0.cc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 7);
    \u0275\u0275template(7, InvoiceSendComponent_Conditional_3_Conditional_7_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, InvoiceSendComponent_Conditional_3_Conditional_8_Template, 2, 0, "p", 2);
    \u0275\u0275elementStart(9, "label", 8)(10, "span");
    \u0275\u0275text(11, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 9);
    \u0275\u0275twoWayListener("ngModelChange", function InvoiceSendComponent_Conditional_3_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.subject, $event) || (ctx_r0.subject = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "label", 8)(14, "span");
    \u0275\u0275text(15, "Message ");
    \u0275\u0275elementStart(16, "button", 10);
    \u0275\u0275listener("click", function InvoiceSendComponent_Conditional_3_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.resetTemplate());
    });
    \u0275\u0275text(17, "Reset to template");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "textarea", 11);
    \u0275\u0275twoWayListener("ngModelChange", function InvoiceSendComponent_Conditional_3_Template_textarea_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.body, $event) || (ctx_r0.body = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "label", 12)(20, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function InvoiceSendComponent_Conditional_3_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.attachPdf, $event) || (ctx_r0.attachPdf = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, InvoiceSendComponent_Conditional_3_Conditional_23_Template, 2, 1, "p", 2)(24, InvoiceSendComponent_Conditional_3_Conditional_24_Template, 12, 3, "div", 14)(25, InvoiceSendComponent_Conditional_3_Conditional_25_Template, 5, 2, "div", 15)(26, InvoiceSendComponent_Conditional_3_Conditional_26_Template, 6, 0, "div", 16);
    \u0275\u0275elementStart(27, "div", 17);
    \u0275\u0275repeaterCreate(28, InvoiceSendComponent_Conditional_3_For_29_Template, 1, 1, "app-invoice-sheet", 18, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isBatch() ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isBatch() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("emails", ctx_r0.to);
    \u0275\u0275property("suggestions", ctx_r0.prior());
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("emails", ctx_r0.cc);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r0.sender()) ? 7 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.senderMixed() ? 8 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.subject);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.body);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.attachPdf);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.isBatch() ? "Attach all " + ctx_r0.count() + " invoice PDFs" : "Attach the invoice PDF");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.drafted() ? 24 : 25);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.history().length ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.loaded());
  }
}
var SEND_ERRORS = {
  google_not_connected: "No Google account can send this yet. Connect one in Settings \u2192 Email for the business, or on the Staff page for this worker, or send from your own mail app instead.",
  google_disconnected: "Google access was revoked. Reconnect it in Settings \u2192 Email.",
  from_not_verified: `That From address isn't a verified "Send mail as" alias on your Google account. Add it in Gmail \u2192 Settings \u2192 Accounts, then try again.`,
  in_progress: "This one is already being sent \u2014 give it a moment.",
  invalid_recipient: "One of the addresses isn't valid.",
  attachment_too_large: "Too many PDFs to attach in one email. Send them in two smaller batches, or send without the attachments \u2014 the links still work.",
  too_many_invoices: "That is more invoices than one email can carry. Send them in smaller batches.",
  // §37: the sender is a property of the invoice, so a batch spanning two workers has no
  // honest From address. Says which addresses, because the fix is to split the batch.
  mixed_senders: "These invoices would go out from different mailboxes, because different people did the work. Send each person's invoices separately.",
  forbidden: "You don't have permission to send for this organisation."
};
var InvoiceSendComponent = class _InvoiceSendComponent {
  constructor() {
    this.data = inject(BookingDataService);
    this.admin = inject(BookingAdminService);
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.open = model(false);
    this.invoiceIds = input.required();
    this.kind = model("invoice");
    this.sent = output();
    this.loading = signal(true);
    this.busy = signal(false);
    this.loaded = signal([]);
    this.sender = signal(null);
    this.senderMixed = signal(false);
    this.history = signal([]);
    this.prior = signal([]);
    this.error = signal("");
    this.drafted = signal(false);
    this.truncated = signal(false);
    this.prepared = signal(0);
    this.count = computed(() => this.loaded().length);
    this.isBatch = computed(() => this.count() > 1);
    this.title = computed(() => {
      const n = this.count();
      const what = n > 1 ? `${n} invoices` : "invoice";
      return this.kind() === "reminder" ? `Send a reminder for ${what}` : `Send ${what}`;
    });
    this.clientName = computed(() => {
      const b = this.loaded()[0]?.bundle;
      return b?.client?.company || b?.client?.name || null;
    });
    this.totalBalance = computed(() => this.loaded().reduce((s, it) => s + Math.max(0, Number(it.bundle.invoice.total ?? 0) - Number(it.bundle.total_paid ?? 0)), 0));
    this.currency = computed(() => this.loaded()[0]?.bundle.org.currency ?? "EUR");
    this.to = [];
    this.cc = [];
    this.subject = "";
    this.body = "";
    this.attachPdf = true;
    this.settings = {};
    this.orgId = "";
    this.sheets = viewChildren(InvoiceSheetComponent, { read: ElementRef });
    this.lastAttachment = null;
    effect(() => {
      const isOpen = this.open();
      const ids = this.invoiceIds();
      this.kind();
      if (isOpen && ids.length)
        void this.load();
    });
  }
  get canSendViaGmail() {
    const s = this.sender();
    return !!s && s.kind !== "none" && !!s.from_email;
  }
  get recipientCount() {
    return [...this.to, ...this.cc].filter((e) => e.trim()).length;
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      this.error.set("");
      this.drafted.set(false);
      this.truncated.set(false);
      this.prepared.set(0);
      this.lastAttachment = null;
      try {
        const org = this.auth.orgId();
        if (!org) {
          this.error.set("No organisation.");
          return;
        }
        this.orgId = org;
        const ids = this.invoiceIds();
        const bundles = yield Promise.all(ids.map((id) => bookingsDb.rpc("get_invoice_by_id", { p_invoice: id })));
        const ok = [];
        ids.forEach((id, i) => {
          const b = bundles[i]?.data;
          if (b)
            ok.push({ id, bundle: b });
        });
        if (!ok.length) {
          this.error.set("Could not load this invoice.");
          return;
        }
        if (ok.length < ids.length) {
          this.error.set(`${ids.length - ok.length} of these invoices could not be loaded and will not be sent.`);
        }
        const links = yield Promise.all(ok.map((it) => it.bundle.booking ? this.data.invoiceShareLink(it.bundle.booking.id) : this.data.invoiceShareLinkById(it.id)));
        this.loaded.set(ok.map((it, i) => __spreadProps(__spreadValues({}, it), { link: links[i] })));
        const [settings, senders, histories, priors] = yield Promise.all([
          this.admin.getOrgSettings(org),
          Promise.all(ok.map((it) => this.admin.invoiceSender(it.id))),
          Promise.all(ok.map((it) => this.data.listInvoiceSends(it.id))),
          Promise.all(ok.map((it) => this.data.priorRecipients(it.id)))
        ]);
        this.settings = settings?.invoice_settings ?? {};
        this.sender.set(senders[0] ?? null);
        this.senderMixed.set(new Set(senders.map((s) => (s?.from_email ?? "").toLowerCase())).size > 1);
        this.history.set(histories.flat().sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? "")));
        const prior = [...new Set(priors.flat())];
        this.prior.set(prior);
        const clientEmail = (ok[0].bundle.client?.email ?? "").trim();
        this.to = prior.length ? [...prior] : clientEmail ? [clientEmail] : [""];
        this.cc = [];
        this.resetTemplate();
      } finally {
        this.loading.set(false);
      }
    });
  }
  /** (Re)render the stored template against these invoices' real figures. */
  resetTemplate() {
    const list = this.loaded();
    if (!list.length)
      return;
    if (list.length > 1) {
      const b0 = list[0].bundle;
      const rendered2 = renderCombinedEmail(defaultCombinedTemplate(this.kind()), {
        clientName: b0.client?.company || b0.client?.name || null,
        invoices: list.map((it) => {
          const total2 = Number(it.bundle.invoice.total ?? 0);
          const paid2 = Number(it.bundle.total_paid ?? 0);
          return {
            number: it.bundle.invoice.number,
            title: it.bundle.invoice.title,
            total: total2,
            balance: Math.max(0, total2 - paid2),
            dueDate: it.bundle.invoice.due_date,
            link: it.link
          };
        }),
        businessName: b0.org.invoice_details?.legal_name?.trim() || b0.org.name,
        paymentTermsDays: this.settings.payment_terms_days ?? null,
        currency: b0.org.currency ?? "EUR"
      });
      this.subject = rendered2.subject;
      this.body = rendered2.body;
      return;
    }
    const b = list[0].bundle;
    const stored = this.settings.templates?.[this.kind()];
    const tpl = {
      subject: stored?.subject?.trim() || defaultTemplate(this.kind()).subject,
      body: stored?.body?.trim() || defaultTemplate(this.kind()).body
    };
    const total = Number(b.invoice.total ?? 0);
    const paid = Number(b.total_paid ?? 0);
    const due = b.invoice.due_date;
    const daysOverdue = due ? Math.max(0, Math.floor((Date.now() - new Date(due).getTime()) / 864e5)) : 0;
    const rendered = renderInvoiceEmail(tpl, {
      clientName: b.client?.company || b.client?.name || null,
      invoiceNumber: b.invoice.number,
      invoiceTitle: b.invoice.title,
      total,
      balance: Math.max(0, total - paid),
      amountPaid: paid,
      issueDate: b.invoice.issue_date,
      serviceDate: b.invoice.service_date,
      dueDate: due,
      daysOverdue,
      invoiceLink: list[0].link,
      businessName: b.org.invoice_details?.legal_name?.trim() || b.org.name,
      paymentTermsDays: this.settings.payment_terms_days ?? null,
      currency: b.org.currency ?? "EUR"
    });
    this.subject = rendered.subject;
    this.body = rendered.body;
  }
  clean(list) {
    const seen = /* @__PURE__ */ new Set();
    for (const e of list) {
      const t = e.trim().toLowerCase();
      if (t)
        seen.add(t);
    }
    return [...seen];
  }
  /**
   * Render every offscreen sheet to PDF bytes, in `loaded()` order.
   *
   * SEQUENTIAL on purpose: html2canvas rasterises on the main thread, so starting nine at
   * once finishes no sooner and makes the page unresponsive while it happens. The counter
   * is what the Send button reads to say "3 of 9".
   */
  renderPdfs() {
    return __async(this, null, function* () {
      const els = this.sheets();
      const list = this.loaded();
      const out = [];
      this.prepared.set(0);
      for (let i = 0; i < list.length; i++) {
        const el = els[i]?.nativeElement;
        if (!el)
          continue;
        const blob = yield renderElementToPdfBlob(el);
        out.push({ id: list[i].id, filename: `${list[i].bundle.invoice.number ?? "invoice"}.pdf`, blob });
        this.prepared.set(i + 1);
      }
      return out;
    });
  }
  /** A filename stem from the client's name, so a downloaded batch says whose it is. */
  clientSlug() {
    const n = (this.clientName() ?? "").trim();
    const slug = n.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    return slug || "invoices";
  }
  sendViaGmail() {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      const to = this.clean(this.to);
      if (!to.length) {
        this.error.set("Add at least one recipient.");
        return;
      }
      this.busy.set(true);
      this.error.set("");
      try {
        const pdfs = this.attachPdf ? yield this.renderPdfs() : [];
        const byId = /* @__PURE__ */ new Map();
        for (const p of pdfs)
          byId.set(p.id, { filename: p.filename, base64: yield blobToBase64(p.blob) });
        const res = yield this.data.sendInvoiceEmail({
          orgId: this.orgId,
          invoices: this.loaded().map((it) => ({
            id: it.id,
            shareUrl: it.link,
            pdfBase64: byId.get(it.id)?.base64,
            pdfFilename: byId.get(it.id)?.filename
          })),
          kind: this.kind(),
          to,
          cc: this.clean(this.cc),
          subject: this.subject,
          bodyText: this.body,
          // One key per attempt, so a double-click or a retried invoke cannot land twice
          // in a real client's inbox. The server derives one key per invoice from it.
          idempotencyKey: crypto.randomUUID()
        });
        if (!res.ok) {
          this.error.set(SEND_ERRORS[res.error ?? ""] ?? res.error ?? "Could not send.");
          return;
        }
        const n = this.count();
        this.toast.success(res.alreadySent ? "Already sent" : n > 1 ? `${n} invoices sent in one email` : "Invoice sent");
        this.sent.emit();
        this.open.set(false);
      } catch (e) {
        this.error.set(e.message);
      } finally {
        this.busy.set(false);
        this.prepared.set(0);
      }
    });
  }
  /** Put a file in front of the browser's downloader. */
  saveFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
  }
  /**
   * Build the one file the owner has to attach.
   *
   * A batch is ZIPPED rather than downloaded as N separate PDFs. Nine downloads means a
   * browser "allow multiple downloads?" prompt and nine chances to attach eight — the
   * whole point of sending them together is that the client gets all of them.
   */
  buildAttachment() {
    return __async(this, null, function* () {
      const pdfs = yield this.renderPdfs();
      if (!pdfs.length)
        return null;
      if (pdfs.length === 1)
        return { name: pdfs[0].filename, blob: pdfs[0].blob };
      const entries = yield Promise.all(pdfs.map((p) => __async(this, null, function* () {
        return {
          name: p.filename,
          bytes: new Uint8Array(yield p.blob.arrayBuffer())
        };
      })));
      const zip = makeZip(entries);
      return {
        name: `${this.clientSlug()}-${pdfs.length}-invoices.zip`,
        blob: new Blob([zip], { type: "application/zip" })
      };
    });
  }
  /**
   * Hand off to the owner's own mail client.
   *
   * Order matters: the attachment is saved and awaited FIRST, so the file is already on
   * disk when the mail window steals focus. `location.href` rather than `window.open` —
   * assigning it isn't popup-blocked and doesn't navigate the page away, because the OS
   * mail handler takes over.
   */
  sendAsDraft() {
    return __async(this, null, function* () {
      if (this.busy())
        return;
      const to = this.clean(this.to);
      if (!to.length) {
        this.error.set("Add at least one recipient.");
        return;
      }
      this.busy.set(true);
      this.error.set("");
      try {
        let attached = false;
        if (this.attachPdf) {
          const file = yield this.buildAttachment();
          if (file) {
            this.lastAttachment = file;
            this.saveFile(file.blob, file.name);
            attached = true;
          }
        }
        for (const it of this.loaded()) {
          yield this.data.logInvoiceDraft({
            invoiceId: it.id,
            kind: this.kind(),
            to,
            cc: this.clean(this.cc),
            subject: this.subject,
            body: this.body,
            shareUrl: it.link,
            attached
          });
        }
        const { url, truncated } = buildMailto(to, this.clean(this.cc), this.subject, this.body);
        this.truncated.set(truncated);
        if (truncated) {
          yield navigator.clipboard.writeText(this.body).catch(() => void 0);
        }
        window.location.href = url;
        this.drafted.set(true);
        this.history.set((yield Promise.all(this.loaded().map((it) => this.data.listInvoiceSends(it.id)))).flat().sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? "")));
        this.sent.emit();
      } catch (e) {
        this.error.set(e.message);
      } finally {
        this.busy.set(false);
        this.prepared.set(0);
      }
    });
  }
  copyBody() {
    return __async(this, null, function* () {
      yield navigator.clipboard.writeText(this.body);
      this.toast.success("Message copied");
    });
  }
  /** Re-save the file from the draft panel. Reuses the bytes already rendered. */
  redownloadPdf() {
    return __async(this, null, function* () {
      const file = this.lastAttachment ?? (yield this.buildAttachment());
      if (!file)
        return;
      this.lastAttachment = file;
      this.saveFile(file.blob, file.name);
    });
  }
  close() {
    this.open.set(false);
  }
  static {
    this.\u0275fac = function InvoiceSendComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InvoiceSendComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InvoiceSendComponent, selectors: [["app-invoice-send"]], viewQuery: function InvoiceSendComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.sheets, InvoiceSheetComponent, 5, ElementRef);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { open: [1, "open"], invoiceIds: [1, "invoiceIds"], kind: [1, "kind"] }, outputs: { open: "openChange", kind: "kindChange", sent: "sent" }, decls: 4, vars: 3, consts: [[3, "openChange", "open", "title"], [1, "muted"], [1, "err"], [1, "head"], [1, "batch"], ["label", "To", 3, "emailsChange", "emails", "suggestions"], ["label", "Cc", 3, "emailsChange", "emails"], [1, "from"], [1, "field"], ["type", "text", "name", "subject", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "link-btn", 3, "click"], ["rows", "11", "name", "body", 3, "ngModelChange", "ngModel"], [1, "check"], ["type", "checkbox", "name", "attachPdf", 3, "ngModelChange", "ngModel"], [1, "draft-done"], [1, "acts"], [1, "hist"], ["aria-hidden", "true", 1, "pdf-stage"], [3, "bundle"], [1, "head__num"], [1, "head__who"], [1, "head__due"], [1, "batch__item"], [1, "batch__num"], [1, "batch__title"], [1, "batch__amt"], [1, "from__who"], [1, "draft-done__title"], [1, "draft-done__todo"], [1, "draft-done__acts"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", 3, "click"], ["type", "button", 1, "btn", "btn--primary", "btn--sm", 3, "click"], ["type", "button", 1, "btn", "btn--primary", 3, "disabled"], ["type", "button", 1, "btn", "btn--ghost", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn--primary", 3, "click", "disabled"], [1, "hist__h"], [1, "list"], [1, "item"], [1, "item__main"], [1, "item__name"], [1, "item__meta"], [1, "tag"], [1, "err-inline"]], template: function InvoiceSendComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-modal", 0);
        \u0275\u0275twoWayListener("openChange", function InvoiceSendComponent_Template_app_modal_openChange_0_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.open, $event) || (ctx.open = $event);
          return $event;
        });
        \u0275\u0275template(1, InvoiceSendComponent_Conditional_1_Template, 2, 0, "p", 1)(2, InvoiceSendComponent_Conditional_2_Template, 2, 1, "p", 2)(3, InvoiceSendComponent_Conditional_3_Template, 30, 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275twoWayProperty("open", ctx.open);
        \u0275\u0275property("title", ctx.title());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 1 : ctx.loaded().length === 0 ? 2 : 3);
      }
    }, dependencies: [CurrencyPipe, SlicePipe, FormsModule, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgModel, ModalComponent, RecipientsEditorComponent, InvoiceSheetComponent], styles: ['\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.err[_ngcontent-%COMP%] {\n  margin: 10px 0 0;\n  font-size: 13px;\n  color: #ef4444;\n}\n.err-inline[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-weight: 600;\n}\n.head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 6px 12px;\n  padding-bottom: 12px;\n  margin-bottom: 14px;\n  border-bottom: 1px solid #e2e8f0;\n}\n.head__num[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 15px;\n  color: #0f172a;\n}\n.head__who[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n}\n.head__due[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #b45309;\n}\n.batch[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 14px;\n  padding: 0;\n  max-height: 180px;\n  overflow-y: auto;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n}\n.batch__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  padding: 7px 11px;\n  font-size: 12.5px;\n}\n.batch__item[_ngcontent-%COMP%]    + .batch__item[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n}\n.batch__num[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #0f172a;\n  white-space: nowrap;\n}\n.batch__title[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  color: #475569;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.batch__amt[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #0f172a;\n  white-space: nowrap;\n}\napp-recipients-editor[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 12px;\n}\n.from[_ngcontent-%COMP%] {\n  margin: 4px 0 14px;\n  font-size: 12.5px;\n  color: #475569;\n}\n.from[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0f172a;\n}\n.from[_ngcontent-%COMP%]   .from__who[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.from[_ngcontent-%COMP%]   .from__who[_ngcontent-%COMP%]::before {\n  content: " (";\n}\n.from[_ngcontent-%COMP%]   .from__who[_ngcontent-%COMP%]::after {\n  content: ")";\n}\n.field[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.check[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.acts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 18px;\n}\n.acts[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  justify-content: center;\n}\n.draft-done[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  padding: 14px 16px;\n  border: 1.5px solid #F4A922;\n  border-radius: 8px;\n  background: rgba(244, 169, 34, 0.12);\n}\n.draft-done__title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.draft-done__todo[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 13px;\n  color: #475569;\n}\n.draft-done__acts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 10px;\n}\n.hist[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding-top: 16px;\n  border-top: 1px solid #e2e8f0;\n}\n.hist__h[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: #94a3b8;\n}\n.hist[_ngcontent-%COMP%]   .item__name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.pdf-stage[_ngcontent-%COMP%] {\n  position: fixed;\n  left: -10000px;\n  top: 0;\n  width: 794px;\n  pointer-events: none;\n}\n/*# sourceMappingURL=invoice-send.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InvoiceSendComponent, { className: "InvoiceSendComponent", filePath: "src/app/booking/ui/invoice-send/invoice-send.component.ts", lineNumber: 68 });
})();

// src/app/booking/ui/invoice-actions/invoice-actions.component.ts
var _c0 = (a0) => ["/bookings", a0];
function InvoiceActionsComponent_ng_template_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.issue());
    });
    \u0275\u0275text(1, "Issue invoice\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_2_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.send.emit("reminder"));
    });
    \u0275\u0275text(1, "Send reminder\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.send.emit("invoice"));
    });
    \u0275\u0275text(1, "Send by email\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, InvoiceActionsComponent_ng_template_5_Conditional_2_Conditional_2_Template, 2, 0, "button", 7);
    \u0275\u0275elementStart(3, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.copyShareLink());
    });
    \u0275\u0275text(4, "Copy share link");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.invoice().balance_due > 0 ? 2 : -1);
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.recordPayment.emit());
    });
    \u0275\u0275text(1, "Record a payment\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, ctx_r3.invoice().booking_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Open booking ", ctx_r3.invoice().booking_ref, "");
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.voidIt());
    });
    \u0275\u0275text(1, "Void invoice\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.unvoid());
    });
    \u0275\u0275text(1, "Un-void invoice");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.deleteDraft());
    });
    \u0275\u0275text(1, "Delete draft\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addCost.emit());
    });
    \u0275\u0275text(1, "Add a cost\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoiceActionsComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, InvoiceActionsComponent_ng_template_5_Conditional_1_Template, 2, 0, "button", 7)(2, InvoiceActionsComponent_ng_template_5_Conditional_2_Template, 5, 1);
    \u0275\u0275elementStart(3, "button", 8);
    \u0275\u0275listener("click", function InvoiceActionsComponent_ng_template_5_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openPrintable());
    });
    \u0275\u0275text(4, "View / print");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 9);
    \u0275\u0275text(6, "Edit invoice");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, InvoiceActionsComponent_ng_template_5_Conditional_7_Template, 2, 0, "button", 7)(8, InvoiceActionsComponent_ng_template_5_Conditional_8_Template, 2, 4, "a", 9)(9, InvoiceActionsComponent_ng_template_5_Conditional_9_Template, 2, 0, "button", 10)(10, InvoiceActionsComponent_ng_template_5_Conditional_10_Template, 2, 0, "button", 7)(11, InvoiceActionsComponent_ng_template_5_Conditional_11_Template, 2, 0, "button", 10)(12, InvoiceActionsComponent_ng_template_5_Conditional_12_Template, 2, 0, "button", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isDraft() ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", ctx_r3.editLink());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.inBooking() && ctx_r3.invoice().balance_due > 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.inBooking() && ctx_r3.invoice().has_booking && ctx_r3.invoice().booking_id ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.canVoid() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.invoice().status === "void" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.invoice().status === "draft" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.invoice().booking_id ? 12 : -1);
  }
}
var InvoiceActionsComponent = class _InvoiceActionsComponent {
  constructor() {
    this.data = inject(BookingDataService);
    this.toast = inject(ToastService);
    this.confirm = inject(ConfirmService);
    this.invoice = input.required();
    this.inBooking = input(false);
    this.send = output();
    this.addCost = output();
    this.recordPayment = output();
    this.changed = output();
    this.isDraft = computed(() => this.invoice().status === "draft");
  }
  /**
   * Issuing is ONE WAY: the number it consumes cannot be handed back without leaving a
   * hole in the series, so an invoice issued by mistake is voided instead. That is why
   * it asks first, unlike the other non-destructive actions here.
   */
  issue() {
    return __async(this, null, function* () {
      const r = this.invoice();
      if (!(yield this.confirm.ask({
        title: "Issue this invoice",
        message: "It takes the next number in your series, dated today, and can then be sent and paid. This cannot be undone: an invoice issued by mistake is voided, which keeps its number.",
        confirmLabel: "Issue invoice"
      })))
        return;
      const res = yield this.data.setInvoiceIssued(r.id);
      if (res.error) {
        this.toast.error(res.error);
        return;
      }
      this.toast.success(res.number ? `Issued as ${res.number}` : "Invoice issued");
      this.changed.emit();
    });
  }
  /**
   * Mirrors set_invoice_void, so the menu never offers what the server refuses: issued,
   * nothing paid, and no booking that is still on (that booking's total comes from it).
   */
  canVoid() {
    const r = this.invoice();
    return r.status === "issued" && r.amount_paid <= 0 && (!r.has_booking || r.booking_status === "cancelled" || r.booking_status === "expired");
  }
  voidIt() {
    return __async(this, null, function* () {
      const r = this.invoice();
      if (!(yield this.confirm.ask({
        title: "Void invoice",
        message: `Void ${r.invoice_number ?? "this invoice"}? It stops counting as owed and as earnings, and the client can no longer pay it. Its number stays in your series. You can un-void it later.`,
        confirmLabel: "Void invoice",
        danger: true
      })))
        return;
      const res = yield this.data.setInvoiceVoid(r.id, true);
      if (res.error) {
        this.toast.error(res.error);
        return;
      }
      this.toast.success(`${r.invoice_number ?? "Invoice"} voided`);
      this.changed.emit();
    });
  }
  unvoid() {
    return __async(this, null, function* () {
      const r = this.invoice();
      const res = yield this.data.setInvoiceVoid(r.id, false);
      if (res.error) {
        this.toast.error(res.error);
        return;
      }
      this.toast.success(`${r.invoice_number ?? "Invoice"} is open again`);
      this.changed.emit();
    });
  }
  deleteDraft() {
    return __async(this, null, function* () {
      if (!(yield this.confirm.ask({
        title: "Delete draft",
        message: "Delete this draft invoice? It was never issued, so no number is lost. You can restore it from Invoices \u2192 Deleted.",
        confirmLabel: "Delete draft",
        danger: true
      })))
        return;
      const res = yield this.data.deleteDraftInvoice(this.invoice().id);
      if (res.error) {
        this.toast.error("Could not delete the draft.");
        return;
      }
      this.toast.info("Draft deleted");
      this.changed.emit();
    });
  }
  /**
   * ALWAYS the invoice-keyed route.
   *
   * The booking-keyed one (`/bookings/invoice-edit/:bookingId`) resolves to a booking's
   * OLDEST invoice, so using it for any booking-linked row meant editing a booking's
   * second invoice silently opened its first — live today on BK-2026-094. Keyed on the
   * invoice there is exactly one thing it can open. The booking-keyed route still exists,
   * so links already in the wild keep working.
   */
  editLink() {
    return ["/bookings/invoices/edit", this.invoice().id];
  }
  openPrintable() {
    const r = this.invoice();
    const url = r.booking_id ? `/book/invoice/${r.booking_id}` : `/book/invoice?inv=${r.id}`;
    window.open(url, "_blank", "noopener");
  }
  copyShareLink() {
    return __async(this, null, function* () {
      const r = this.invoice();
      const url = r.booking_id ? yield this.data.invoiceShareLink(r.booking_id) : yield this.data.invoiceShareLinkById(r.id);
      if (!url) {
        this.toast.error("Could not create the invoice link.");
        return;
      }
      yield navigator.clipboard.writeText(url);
      this.toast.success("Invoice link copied \u2014 share it with your client");
    });
  }
  static {
    this.\u0275fac = function InvoiceActionsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InvoiceActionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InvoiceActionsComponent, selectors: [["app-invoice-actions"]], inputs: { invoice: [1, "invoice"], inBooking: [1, "inBooking"] }, outputs: { send: "send", addCost: "addCost", recordPayment: "recordPayment", changed: "changed" }, decls: 7, vars: 1, consts: [["menu", ""], ["aria-label", "Invoice actions", 1, "ia__kebab", 3, "click", "cdkMenuTriggerFor"], ["viewBox", "0 0 20 20", "width", "18", "height", "18", "fill", "currentColor"], ["cx", "10", "cy", "4", "r", "1.7"], ["cx", "10", "cy", "10", "r", "1.7"], ["cx", "10", "cy", "16", "r", "1.7"], ["cdkMenu", "", 1, "ia__menu"], ["cdkMenuItem", "", 1, "ia__item"], ["cdkMenuItem", "", 1, "ia__item", 3, "click"], ["cdkMenuItem", "", 1, "ia__item", 3, "routerLink"], ["cdkMenuItem", "", 1, "ia__item", "ia__item--danger"], ["cdkMenuItem", "", 1, "ia__item", "ia__item--danger", 3, "click"]], template: function InvoiceActionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 1);
        \u0275\u0275listener("click", function InvoiceActionsComponent_Template_button_click_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView($event.stopPropagation());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 2);
        \u0275\u0275element(2, "circle", 3)(3, "circle", 4)(4, "circle", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(5, InvoiceActionsComponent_ng_template_5_Template, 13, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const menu_r12 = \u0275\u0275reference(6);
        \u0275\u0275property("cdkMenuTriggerFor", menu_r12);
      }
    }, dependencies: [RouterLink, CdkMenuTrigger, CdkMenu, CdkMenuItem], styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n}\n.ia__kebab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  background: none;\n  border: none;\n  color: #94a3b8;\n  cursor: pointer;\n}\n.ia__kebab[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #475569;\n}\n.ia__menu[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);\n  padding: 5px;\n  min-width: 190px;\n}\n.ia__item[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  text-align: left;\n  padding: 9px 12px;\n  background: none;\n  border: none;\n  border-radius: 7px;\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 13px;\n  color: #0f172a;\n  text-decoration: none;\n}\n.ia__item[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.ia__item--danger[_ngcontent-%COMP%] {\n  color: #b91c1c;\n}\n/*# sourceMappingURL=invoice-actions.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InvoiceActionsComponent, { className: "InvoiceActionsComponent", filePath: "src/app/booking/ui/invoice-actions/invoice-actions.component.ts", lineNumber: 101 });
})();

export {
  InvoiceSendComponent,
  InvoiceActionsComponent
};
//# sourceMappingURL=chunk-IBESLP76.js.map
