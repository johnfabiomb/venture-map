import {
  colorHex
} from "./chunk-PCLX7B74.js";
import {
  BookingDataService
} from "./chunk-VYL6QJH5.js";
import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  Router
} from "./chunk-JB5VZMLM.js";
import "./chunk-5BHDWKSK.js";
import "./chunk-6BGAY6QJ.js";
import "./chunk-QLTQPINZ.js";
import {
  computed,
  effect,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵcomponentInstance,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NRF74OSI.js";
import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/booking/core/utils/calendar-grid.util.ts
var DAY_MS = 864e5;
var startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
var addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
var sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
var isToday = (d) => sameDay(d, /* @__PURE__ */ new Date());
function startOfWeek(d) {
  const day = startOfDay(d);
  const shift = (day.getDay() + 6) % 7;
  return addDays(day, -shift);
}
function monthGrid(ref) {
  const first = new Date(ref.getFullYear(), ref.getMonth(), 1);
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}
function weekGrid(ref) {
  const start = startOfWeek(ref);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}
function rangeFor(view, ref) {
  if (view === "day")
    return { from: startOfDay(ref), to: addDays(ref, 1) };
  if (view === "week") {
    const start = startOfWeek(ref);
    return { from: start, to: addDays(start, 7) };
  }
  const grid = monthGrid(ref);
  return { from: grid[0], to: addDays(grid[41], 1) };
}
function titleFor(view, ref) {
  if (view === "day") {
    return ref.toLocaleDateString(void 0, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  if (view === "week") {
    const days = weekGrid(ref);
    const a = days[0], b = days[6];
    const sameMonth = a.getMonth() === b.getMonth();
    const left = a.toLocaleDateString(void 0, { day: "numeric", month: sameMonth ? void 0 : "short" });
    const right = b.toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" });
    return `${left} to ${right}`;
  }
  return ref.toLocaleDateString(void 0, { month: "long", year: "numeric" });
}
function step(view, ref, dir) {
  if (view === "day")
    return addDays(ref, dir);
  if (view === "week")
    return addDays(ref, 7 * dir);
  return new Date(ref.getFullYear(), ref.getMonth() + dir, 1);
}
function entriesOn(entries, day) {
  const from = startOfDay(day).getTime();
  const to = from + DAY_MS;
  return entries.filter((e) => new Date(e.start).getTime() < to && new Date(e.end).getTime() > from).sort((a, b) => a.start.localeCompare(b.start));
}
function layoutDay(entries, day) {
  const dayStart = startOfDay(day).getTime();
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const items = entriesOn(entries, day).map((entry) => {
    const s = clamp((new Date(entry.start).getTime() - dayStart) / DAY_MS);
    const e = clamp((new Date(entry.end).getTime() - dayStart) / DAY_MS);
    const height = Math.max(e - s, 0.0104);
    return { entry, start: s, end: s + height };
  });
  const out = [];
  let cluster = [];
  let clusterEnd = -1;
  const flush = () => {
    if (!cluster.length)
      return;
    const columns = [];
    const placed = cluster.map((it) => {
      let col = columns.findIndex((end) => end <= it.start + 1e-9);
      if (col === -1) {
        col = columns.length;
        columns.push(it.end);
      } else
        columns[col] = it.end;
      return { it, col };
    });
    const width = 1 / columns.length;
    placed.forEach(({ it, col }) => out.push({
      entry: it.entry,
      top: it.start * 100,
      height: (it.end - it.start) * 100,
      left: col * width * 100,
      width: width * 100
    }));
    cluster = [];
    clusterEnd = -1;
  };
  for (const it of items) {
    if (cluster.length && it.start >= clusterEnd - 1e-9)
      flush();
    cluster.push(it);
    clusterEnd = Math.max(clusterEnd, it.end);
  }
  flush();
  return out;
}
var HOURS = Array.from({ length: 24 }, (_, i) => i);
var hourLabel = (h) => new Date(2e3, 0, 1, h).toLocaleTimeString(void 0, { hour: "numeric" });
var timeLabel = (iso) => new Date(iso).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });

// src/app/booking/platform/calendar/calendar.component.ts
var _c0 = () => ({ weekday: "short" });
function _forTrack0($index, $item) {
  return this.trackDay($index, $item.day);
}
function CalendarComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function CalendarComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.shownCount(), " ", ctx_r0.shownCount() === 1 ? "entry" : "entries", "");
  }
}
function CalendarComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 12);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_15_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setMine(true));
    });
    \u0275\u0275text(2, "Mine");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 12);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_15_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setMine(false));
    });
    \u0275\u0275text(4, "Everyone");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("is-on", ctx_r0.mine());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-on", !ctx_r0.mine());
  }
}
function CalendarComponent_Conditional_23_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r3);
  }
}
function CalendarComponent_Conditional_23_For_6_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_23_For_6_For_5_Template_button_click_0_listener() {
      const e_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.open(e_r7));
    });
    \u0275\u0275element(1, "span", 27);
    \u0275\u0275elementStart(2, "span", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const e_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("--dot", ctx_r0.colorFor(e_r7));
    \u0275\u0275classProp("pill--off", ctx_r0.isOff(e_r7))("pill--work", e_r7.kind === "work")("pill--elsewhere", ctx_r0.isElsewhere(e_r7));
    \u0275\u0275property("title", (e_r7.ref ? e_r7.ref + " \xB7 " : "") + e_r7.title + (e_r7.clientName ? " \xB7 " + e_r7.clientName : "") + (e_r7.staffName ? " \xB7 " + e_r7.staffName : ""));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.timeOf(e_r7.start));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r7.clientName || e_r7.title);
  }
}
function CalendarComponent_Conditional_23_For_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_23_For_6_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const day_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDay(day_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r0.overflowIn(day_r5), " more");
  }
}
function CalendarComponent_Conditional_23_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 22);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_23_For_6_Template_button_click_1_listener() {
      const day_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDay(day_r5));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23);
    \u0275\u0275repeaterCreate(4, CalendarComponent_Conditional_23_For_6_For_5_Template, 6, 11, "button", 24, \u0275\u0275componentInstance().trackPlain, true);
    \u0275\u0275template(6, CalendarComponent_Conditional_23_For_6_Conditional_6_Template, 2, 1, "button", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("cell--muted", ctx_r0.isOtherMonth(day_r5))("cell--today", ctx_r0.isToday(day_r5));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.dayNum(day_r5));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.visibleIn(day_r5));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.overflowIn(day_r5) > 0 ? 6 : -1);
  }
}
function CalendarComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 17);
    \u0275\u0275repeaterCreate(2, CalendarComponent_Conditional_23_For_3_Template, 2, 1, "div", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 19);
    \u0275\u0275repeaterCreate(5, CalendarComponent_Conditional_23_For_6_Template, 7, 6, "div", 20, \u0275\u0275componentInstance().trackDay, true);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.dayNames());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.monthDays());
  }
}
function CalendarComponent_Conditional_24_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_24_For_4_Template_button_click_0_listener() {
      const d_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDay(d_r10));
    });
    \u0275\u0275elementStart(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("colhead--today", ctx_r0.isToday(d_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r10.toLocaleDateString(void 0, \u0275\u0275pureFunction0(4, _c0)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.dayNum(d_r10));
  }
}
function CalendarComponent_Conditional_24_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.labelForHour(h_r11));
  }
}
function CalendarComponent_Conditional_24_For_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 41);
  }
}
function CalendarComponent_Conditional_24_For_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 44);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("top", ctx_r0.nowOffset(), "%");
  }
}
function CalendarComponent_Conditional_24_For_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_24_For_10_For_5_Template_button_click_0_listener() {
      const p_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.open(p_r13.entry));
    });
    \u0275\u0275elementStart(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("top", p_r13.top, "%")("height", p_r13.height, "%")("left", p_r13.left, "%")("width", p_r13.width, "%")("--dot", ctx_r0.colorFor(p_r13.entry));
    \u0275\u0275classProp("ev--off", ctx_r0.isOff(p_r13.entry))("ev--work", p_r13.entry.kind === "work")("ev--elsewhere", ctx_r0.isElsewhere(p_r13.entry));
    \u0275\u0275property("title", (p_r13.entry.ref ? p_r13.entry.ref + " \xB7 " : "") + p_r13.entry.title + (p_r13.entry.staffName ? " \xB7 " + p_r13.entry.staffName : ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.timeOf(p_r13.entry.start));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r13.entry.clientName || p_r13.entry.title);
  }
}
function CalendarComponent_Conditional_24_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275repeaterCreate(1, CalendarComponent_Conditional_24_For_10_For_2_Template, 1, 0, "div", 41, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, CalendarComponent_Conditional_24_For_10_Conditional_3_Template, 1, 2, "div", 42);
    \u0275\u0275repeaterCreate(4, CalendarComponent_Conditional_24_For_10_For_5_Template, 5, 19, "button", 43, \u0275\u0275componentInstance().trackEntry, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r14 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col--today", ctx_r0.showsToday(col_r14.day));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.hours);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showsToday(col_r14.day) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(col_r14.items);
  }
}
function CalendarComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 31);
    \u0275\u0275element(2, "div", 32);
    \u0275\u0275repeaterCreate(3, CalendarComponent_Conditional_24_For_4_Template, 5, 5, "button", 33, \u0275\u0275componentInstance().trackDay, true);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 34)(6, "div", 32);
    \u0275\u0275repeaterCreate(7, CalendarComponent_Conditional_24_For_8_Template, 3, 1, "div", 35, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, CalendarComponent_Conditional_24_For_10_Template, 6, 3, "div", 36, _forTrack0, true);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.weekDays());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.hours);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.weekLayout());
  }
}
function CalendarComponent_Conditional_25_Conditional_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r15 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r15.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r15.items.length === 0 ? "free" : c_r15.items.length + (c_r15.items.length === 1 ? " job" : " jobs"), " ");
  }
}
function CalendarComponent_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "div", 32);
    \u0275\u0275repeaterCreate(2, CalendarComponent_Conditional_25_Conditional_1_For_3_Template, 5, 2, "div", 51, \u0275\u0275componentInstance().trackPerson, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.dayColumns());
  }
}
function CalendarComponent_Conditional_25_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r16 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.labelForHour(h_r16));
  }
}
function CalendarComponent_Conditional_25_Conditional_6_For_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 41);
  }
}
function CalendarComponent_Conditional_25_Conditional_6_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 44);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("top", ctx_r0.nowOffset(), "%");
  }
}
function CalendarComponent_Conditional_25_Conditional_6_For_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_25_Conditional_6_For_1_For_5_Template_button_click_0_listener() {
      const p_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.open(p_r18.entry));
    });
    \u0275\u0275elementStart(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r18 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("top", p_r18.top, "%")("height", p_r18.height, "%")("left", p_r18.left, "%")("width", p_r18.width, "%")("--dot", ctx_r0.colorFor(p_r18.entry));
    \u0275\u0275classProp("ev--off", ctx_r0.isOff(p_r18.entry))("ev--work", p_r18.entry.kind === "work")("ev--elsewhere", ctx_r0.isElsewhere(p_r18.entry));
    \u0275\u0275property("title", (p_r18.entry.ref ? p_r18.entry.ref + " \xB7 " : "") + p_r18.entry.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.timeOf(p_r18.entry.start), " \u2013 ", ctx_r0.timeOf(p_r18.entry.end), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r18.entry.clientName || p_r18.entry.title);
  }
}
function CalendarComponent_Conditional_25_Conditional_6_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275repeaterCreate(1, CalendarComponent_Conditional_25_Conditional_6_For_1_For_2_Template, 1, 0, "div", 41, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, CalendarComponent_Conditional_25_Conditional_6_For_1_Conditional_3_Template, 1, 2, "div", 42);
    \u0275\u0275repeaterCreate(4, CalendarComponent_Conditional_25_Conditional_6_For_1_For_5_Template, 5, 20, "button", 54, \u0275\u0275componentInstance().trackEntry, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r19 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("col--today", ctx_r0.showsToday(ctx_r0.ref()));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.hours);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showsToday(ctx_r0.ref()) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(c_r19.items);
  }
}
function CalendarComponent_Conditional_25_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CalendarComponent_Conditional_25_Conditional_6_For_1_Template, 6, 3, "div", 36, \u0275\u0275componentInstance().trackPerson, true);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r0.dayColumns());
  }
}
function CalendarComponent_Conditional_25_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 41);
  }
}
function CalendarComponent_Conditional_25_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 44);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("top", ctx_r0.nowOffset(), "%");
  }
}
function CalendarComponent_Conditional_25_Conditional_7_For_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r21.entry.staffName);
  }
}
function CalendarComponent_Conditional_25_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function CalendarComponent_Conditional_25_Conditional_7_For_5_Template_button_click_0_listener() {
      const p_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.open(p_r21.entry));
    });
    \u0275\u0275elementStart(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, CalendarComponent_Conditional_25_Conditional_7_For_5_Conditional_5_Template, 2, 1, "span", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r21 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("top", p_r21.top, "%")("height", p_r21.height, "%")("left", p_r21.left, "%")("width", p_r21.width, "%")("--dot", ctx_r0.colorFor(p_r21.entry));
    \u0275\u0275classProp("ev--off", ctx_r0.isOff(p_r21.entry))("ev--work", p_r21.entry.kind === "work")("ev--elsewhere", ctx_r0.isElsewhere(p_r21.entry));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.timeOf(p_r21.entry.start), " \u2013 ", ctx_r0.timeOf(p_r21.entry.end), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r21.entry.clientName || p_r21.entry.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(p_r21.entry.staffName ? 5 : -1);
  }
}
function CalendarComponent_Conditional_25_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275repeaterCreate(1, CalendarComponent_Conditional_25_Conditional_7_For_2_Template, 1, 0, "div", 41, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, CalendarComponent_Conditional_25_Conditional_7_Conditional_3_Template, 1, 2, "div", 42);
    \u0275\u0275repeaterCreate(4, CalendarComponent_Conditional_25_Conditional_7_For_5_Template, 6, 20, "button", 57, \u0275\u0275componentInstance().trackEntry, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col--today", ctx_r0.showsToday(ctx_r0.ref()));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.hours);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showsToday(ctx_r0.ref()) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.dayLayout());
  }
}
function CalendarComponent_Conditional_25_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, "Nothing booked on this day.");
    \u0275\u0275elementEnd();
  }
}
function CalendarComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275template(1, CalendarComponent_Conditional_25_Conditional_1_Template, 4, 0, "div", 31);
    \u0275\u0275elementStart(2, "div", 34)(3, "div", 32);
    \u0275\u0275repeaterCreate(4, CalendarComponent_Conditional_25_For_5_Template, 3, 1, "div", 35, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, CalendarComponent_Conditional_25_Conditional_6_Template, 2, 0)(7, CalendarComponent_Conditional_25_Conditional_7_Template, 6, 3, "div", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, CalendarComponent_Conditional_25_Conditional_8_Template, 2, 0, "p", 50);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--cols", ctx_r0.dayColCount());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.dayHasColumns() ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.hours);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.dayHasColumns() ? 6 : 7);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.loading() && ctx_r0.entriesFor(ctx_r0.ref()).length === 0 ? 8 : -1);
  }
}
function CalendarComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Mine");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " shows only your own jobs, ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "Everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " the whole studio's; this page remembers which, and does not change what the other pages show. ");
  }
}
var CalendarComponent = class _CalendarComponent {
  static {
    this.MINE_KEY = "jm.bookings.calendar.mine";
  }
  static readMine() {
    try {
      return localStorage.getItem(_CalendarComponent.MINE_KEY) !== "all";
    } catch {
      return true;
    }
  }
  constructor() {
    this.data = inject(BookingDataService);
    this.router = inject(Router);
    this.auth = inject(BookingsAuthService);
    this.view = signal("month");
    this.ref = signal(/* @__PURE__ */ new Date());
    this.mine = signal(_CalendarComponent.readMine());
    this.scopeStaffId = computed(() => this.mine() ? this.auth.myStaffId() : null);
    this.canSwitchScope = computed(() => !!this.auth.myStaffId() && this.auth.staff().length > 1);
    this.entries = signal([]);
    this.loading = signal(true);
    this.title = computed(() => titleFor(this.view(), this.ref()));
    this.monthDays = computed(() => monthGrid(this.ref()));
    this.weekDays = computed(() => weekGrid(this.ref()));
    this.refMonth = computed(() => this.ref().getMonth());
    this.hours = HOURS;
    this.dayNames = computed(() => weekGrid(/* @__PURE__ */ new Date()).map((d) => d.toLocaleDateString(void 0, { weekday: "short" })));
    this.weekLayout = computed(() => this.weekDays().map((day) => ({ day, items: layoutDay(this.entries(), day) })));
    this.dayLayout = computed(() => layoutDay(this.entries(), this.ref()));
    this.dayColumns = computed(() => {
      const scoped = this.scopeStaffId();
      const roster = this.auth.staff().filter((s) => !scoped || s.id === scoped);
      const known = new Set(roster.map((s) => s.id));
      const extras = /* @__PURE__ */ new Map();
      for (const e of entriesOn(this.entries(), this.ref())) {
        if (!e.staffId || known.has(e.staffId))
          continue;
        if (scoped && e.staffId !== scoped)
          continue;
        extras.set(e.staffId, e.staffName ?? "Someone");
      }
      const people = [...roster, ...[...extras].map(([id, name]) => ({ id, name }))];
      return people.map((p) => ({
        id: p.id,
        name: p.name,
        items: layoutDay(this.entries().filter((e) => e.staffId === p.id), this.ref())
      }));
    });
    this.dayHasColumns = computed(() => this.dayColumns().length > 0);
    this.dayColCount = computed(() => Math.max(1, this.dayColumns().length));
    this.shownCount = computed(() => this.entries().length);
    this.nowOffset = computed(() => {
      const now = /* @__PURE__ */ new Date();
      return (now.getHours() * 60 + now.getMinutes()) / 1440 * 100;
    });
    this.trackEntry = (_, p) => p.entry.id;
    this.trackPerson = (_, c) => c.id;
    this.trackDay = (_, d) => d.getTime();
    this.trackPlain = (_, e) => e.id;
    let lastKey = null;
    effect(() => {
      const org = this.auth.orgId();
      if (!org)
        return;
      if (this.mine() && !this.auth.staffLoaded())
        return;
      const key = `${org}:${this.scopeStaffId() ?? "all"}`;
      if (key === lastKey)
        return;
      lastKey = key;
      void this.load();
    });
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      const { from, to } = rangeFor(this.view(), this.ref());
      this.entries.set(yield this.data.getCalendarEntries(from.toISOString(), to.toISOString(), this.scopeStaffId()));
      this.loading.set(false);
    });
  }
  /** Flip between your own jobs and the whole organisation's. */
  setMine(mine) {
    if (mine === this.mine())
      return;
    this.mine.set(mine);
    try {
      localStorage.setItem(_CalendarComponent.MINE_KEY, mine ? "mine" : "all");
    } catch {
    }
  }
  setView(v) {
    if (v === this.view())
      return;
    this.view.set(v);
    void this.load();
  }
  go(dir) {
    this.ref.set(step(this.view(), this.ref(), dir));
    void this.load();
  }
  today() {
    this.ref.set(/* @__PURE__ */ new Date());
    void this.load();
  }
  /** Clicking a day in the month view drills into it, the way Google's date numbers do. */
  openDay(day) {
    this.ref.set(startOfDay(day));
    this.view.set("day");
    void this.load();
  }
  /** A job opens its booking; an editing block opens the work board. */
  open(entry) {
    if (entry.bookingId)
      void this.router.navigate(["/bookings", entry.bookingId]);
    else
      void this.router.navigate(["/bookings", "work"]);
  }
  entriesFor(day) {
    return entriesOn(this.entries(), day);
  }
  /** Month cells show three and count the rest: a cell that grows with its contents makes
   *  every other row in that week taller and the grid stops being scannable. */
  visibleIn(day) {
    return this.entriesFor(day).slice(0, 3);
  }
  overflowIn(day) {
    return Math.max(0, this.entriesFor(day).length - 3);
  }
  colorFor(e) {
    return colorHex(e.colorId);
  }
  /** A cancelled job stays visible but stops shouting: it is still useful to see that the
   *  day was meant to be busy, which is why it is not simply filtered out. */
  isOff(e) {
    return e.status === "cancelled" || e.status === "expired";
  }
  /** §44. Shown, but as somebody else's hours. Separate from isOff: a cancelled job is
   *  not happening at all, an outsourced one is happening without you. */
  isElsewhere(e) {
    return e.outsourced;
  }
  timeOf(iso) {
    return timeLabel(iso);
  }
  labelForHour(h) {
    return hourLabel(h);
  }
  isToday(d) {
    return isToday(d);
  }
  isOtherMonth(d) {
    return d.getMonth() !== this.refMonth();
  }
  dayNum(d) {
    return d.getDate();
  }
  sameDay(a, b) {
    return sameDay(a, b);
  }
  showsToday(day) {
    return isToday(day);
  }
  /** A day one week either side, for the week view's own prev/next on mobile. */
  shiftDay(d, n) {
    return addDays(d, n);
  }
  static {
    this.\u0275fac = function CalendarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CalendarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CalendarComponent, selectors: [["app-calendar"]], decls: 29, vars: 13, consts: [[1, "page"], ["data-tour", "calendar-head", 1, "head"], [1, "head__left"], [1, "btn", "btn--ghost", 3, "click"], [1, "nav"], ["aria-label", "Previous", 1, "nav__btn", 3, "click"], ["aria-label", "Next", 1, "nav__btn", 3, "click"], [1, "head__title"], [1, "head__right"], [1, "counter"], ["data-tour", "calendar-scope", 1, "views", "views--scope"], [1, "views"], [1, "views__btn", 3, "click"], [1, "card", "month"], [1, "card", "grid-view"], [1, "card", "grid-view", "grid-view--day", 3, "--cols"], [1, "legend"], [1, "month__names"], [1, "month__name"], [1, "month__grid"], [1, "cell", 3, "cell--muted", "cell--today"], [1, "cell"], [1, "cell__num", 3, "click"], [1, "cell__items"], [1, "pill", 3, "pill--off", "pill--work", "pill--elsewhere", "--dot", "title"], [1, "more"], [1, "pill", 3, "click", "title"], [1, "pill__dot"], [1, "pill__time"], [1, "pill__text"], [1, "more", 3, "click"], [1, "grid-view__head"], [1, "gutter"], [1, "colhead", 3, "colhead--today"], [1, "grid-view__body"], [1, "gutter__h"], [1, "col", 3, "col--today"], [1, "colhead", 3, "click"], [1, "colhead__name"], [1, "colhead__num"], [1, "col"], [1, "col__h"], [1, "now", 3, "top"], [1, "ev", 3, "ev--off", "ev--work", "ev--elsewhere", "top", "height", "left", "width", "--dot", "title"], [1, "now"], [1, "ev", 3, "click", "title"], [1, "ev__time"], [1, "ev__text"], [1, "card", "grid-view", "grid-view--day"], [1, "col", "col--wide", 3, "col--today"], [1, "empty"], [1, "colhead", "colhead--person"], [1, "colhead__who"], [1, "colhead__count"], [1, "ev", "ev--roomy", 3, "ev--off", "ev--work", "ev--elsewhere", "top", "height", "left", "width", "--dot", "title"], [1, "ev", "ev--roomy", 3, "click", "title"], [1, "col", "col--wide"], [1, "ev", "ev--roomy", 3, "ev--off", "ev--work", "ev--elsewhere", "top", "height", "left", "width", "--dot"], [1, "ev", "ev--roomy", 3, "click"], [1, "ev__who"]], template: function CalendarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "button", 3);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_3_listener() {
          return ctx.today();
        });
        \u0275\u0275text(4, "Today");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_6_listener() {
          return ctx.go(-1);
        });
        \u0275\u0275text(7, "\u2039");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 6);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_8_listener() {
          return ctx.go(1);
        });
        \u0275\u0275text(9, "\u203A");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "h1", 7);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 8);
        \u0275\u0275template(13, CalendarComponent_Conditional_13_Template, 2, 0, "span", 9)(14, CalendarComponent_Conditional_14_Template, 2, 2, "span", 9)(15, CalendarComponent_Conditional_15_Template, 5, 4, "div", 10);
        \u0275\u0275elementStart(16, "div", 11)(17, "button", 12);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_17_listener() {
          return ctx.setView("month");
        });
        \u0275\u0275text(18, "Month");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "button", 12);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_19_listener() {
          return ctx.setView("week");
        });
        \u0275\u0275text(20, "Week");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "button", 12);
        \u0275\u0275listener("click", function CalendarComponent_Template_button_click_21_listener() {
          return ctx.setView("day");
        });
        \u0275\u0275text(22, "Day");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(23, CalendarComponent_Conditional_23_Template, 7, 0, "div", 13)(24, CalendarComponent_Conditional_24_Template, 11, 0, "div", 14)(25, CalendarComponent_Conditional_25_Template, 9, 5, "div", 15);
        \u0275\u0275elementStart(26, "p", 16);
        \u0275\u0275text(27, " Each entry is one time block, exactly as it goes to Google Calendar. Coloured by who it belongs to; faded means cancelled; hatched means reserved editing time rather than a shoot; a dashed outline means somebody outside the team is doing it, so that time is still yours. The Day view gives each person their own column, so an empty one means they are free. ");
        \u0275\u0275template(28, CalendarComponent_Conditional_28_Template, 6, 0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.title());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 13 : 14);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canSwitchScope() ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-on", ctx.view() === "month");
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-on", ctx.view() === "week");
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-on", ctx.view() === "day");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.view() === "month" ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.view() === "week" ? 24 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.view() === "day" ? 25 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.canSwitchScope() ? 28 : -1);
      }
    }, styles: ['@charset "UTF-8";\n\n\n\n.page[_ngcontent-%COMP%] {\n  padding: 32px 40px;\n  max-width: 1200px;\n}\n@media (max-width: 760px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n.page__head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  flex-shrink: 0;\n}\n@media (max-width: 640px) {\n  .head-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .head-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    flex: 1 1 auto;\n    justify-content: center;\n  }\n}\n.page__title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #0f172a;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n}\n.page__sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #475569;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #475569;\n  font-size: 14px;\n}\n.menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 168px;\n  padding: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.14);\n}\n.menu__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 6px;\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #475569;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.menu__item[_ngcontent-%COMP%]:hover, \n.menu__item[_ngcontent-%COMP%]:focus-visible {\n  background: #f8fafc;\n  color: #0f172a;\n  outline: none;\n}\n.menu__item--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.menu__item--danger[_ngcontent-%COMP%]:hover, \n.menu__item--danger[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Inter",\n    "Segoe UI",\n    sans-serif;\n  transition: 0.15s ease;\n  text-decoration: none;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #000;\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.btn--ghost[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-color: #e2e8f0;\n  color: #475569;\n}\n.btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #94a3b8;\n}\n.btn--sm[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #F4A922;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-family: inherit;\n}\n.link-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 169, 34, 0.12);\n}\n.link-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.link-btn--danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.link-btn--danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 14px;\n  font-family: inherit;\n  color: #0f172a;\n  background: #ffffff;\n  width: 100%;\n  box-sizing: border-box;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #F4A922;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.field[_ngcontent-%COMP%]   textarea[appAutosize][_ngcontent-%COMP%] {\n  resize: none;\n}\n@media (max-width: 560px) {\n  .field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sec[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sec[_ngcontent-%COMP%]    + .sec[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e8f0;\n  padding-top: 20px;\n}\n.sec__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n}\n.field__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 20px;\n}\n.field__top[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: #475569;\n}\n.field[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  color: #94a3b8;\n  line-height: 1.45;\n}\n.field[_ngcontent-%COMP%]   .note--warn[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 640px) {\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.field-row--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n@media (max-width: 860px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .field-row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: #0f172a;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 14px 16px;\n}\n.item--off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.item__main[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.item__name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.item__meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #475569;\n  margin-top: 2px;\n  overflow-wrap: anywhere;\n}\n.item__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n.tag[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  background: #eef2f6;\n  color: #475569;\n  padding: 2px 7px;\n  border-radius: 10px;\n  vertical-align: middle;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 14px;\n}\n.head__left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.head__right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.head__title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0;\n  white-space: nowrap;\n}\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n}\n.nav__btn[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  border-radius: 6px;\n  color: #475569;\n  font-size: 17px;\n  line-height: 1;\n  cursor: pointer;\n  transition: 0.15s ease;\n}\n.nav__btn[_ngcontent-%COMP%]:hover {\n  border-color: #94a3b8;\n  color: #0f172a;\n}\n.nav__btn[_ngcontent-%COMP%]:first-child {\n  border-top-right-radius: 0;\n  border-bottom-right-radius: 0;\n}\n.nav__btn[_ngcontent-%COMP%]:last-child {\n  border-top-left-radius: 0;\n  border-bottom-left-radius: 0;\n  margin-left: -1px;\n}\n.counter[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #94a3b8;\n  white-space: nowrap;\n}\n.views[_ngcontent-%COMP%] {\n  display: flex;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.views__btn[_ngcontent-%COMP%] {\n  border: 0;\n  background: #ffffff;\n  color: #475569;\n  cursor: pointer;\n  padding: 6px 13px;\n  font-size: 13px;\n  font-weight: 600;\n  transition: 0.15s ease;\n}\n.views__btn[_ngcontent-%COMP%]    + .views__btn[_ngcontent-%COMP%] {\n  border-left: 1px solid #e2e8f0;\n}\n.views__btn[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.views__btn.is-on[_ngcontent-%COMP%] {\n  background: #0f172a;\n  color: #fff;\n}\n.views--scope[_ngcontent-%COMP%]   .views__btn.is-on[_ngcontent-%COMP%] {\n  background: #0f172a;\n}\n.views--scope[_ngcontent-%COMP%]   .views__btn[_ngcontent-%COMP%]:last-child.is-on {\n  background: #F4A922;\n  color: #0f172a;\n}\n.card[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: hidden;\n}\n.month[_ngcontent-%COMP%] {\n}\n.month__names[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  border-bottom: 1px solid #e2e8f0;\n}\n.month__name[_ngcontent-%COMP%] {\n  padding: 9px 10px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #94a3b8;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  text-align: left;\n}\n.month__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  grid-auto-rows: minmax(104px, 1fr);\n}\n.cell[_ngcontent-%COMP%] {\n  border-right: 1px solid #e2e8f0;\n  border-bottom: 1px solid #e2e8f0;\n  padding: 5px 6px 7px;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.cell[_ngcontent-%COMP%]:nth-child(7n) {\n  border-right: 0;\n}\n.cell--muted[_ngcontent-%COMP%] {\n  background: #f8fafc;\n}\n.cell--muted[_ngcontent-%COMP%]   .cell__num[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.cell--today[_ngcontent-%COMP%]   .cell__num[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #fff;\n}\n.cell__num[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  border: 0;\n  background: none;\n  cursor: pointer;\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #475569;\n  min-width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  transition: 0.15s ease;\n}\n.cell__num[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #0f172a;\n}\n.cell__items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  width: 100%;\n  border: 0;\n  background: none;\n  cursor: pointer;\n  text-align: left;\n  padding: 2px 4px;\n  border-radius: 4px;\n  min-width: 0;\n  transition: 0.15s ease;\n}\n.pill[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.pill__dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--dot, #94a3b8);\n  flex: none;\n}\n.pill__time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  flex: none;\n  font-variant-numeric: tabular-nums;\n}\n.pill__text[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #0f172a;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pill--off[_ngcontent-%COMP%] {\n  opacity: 0.45;\n}\n.pill--off[_ngcontent-%COMP%]   .pill__text[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n.pill--work[_ngcontent-%COMP%]   .pill__dot[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 2px solid var(--dot, #94a3b8);\n  width: 9px;\n  height: 9px;\n}\n.pill--elsewhere[_ngcontent-%COMP%]   .pill__dot[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px dashed var(--dot, #94a3b8);\n}\n.pill--elsewhere[_ngcontent-%COMP%]   .pill__text[_ngcontent-%COMP%] {\n  color: #475569;\n  font-style: italic;\n}\n.more[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  cursor: pointer;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 600;\n  color: #475569;\n  padding: 1px 4px;\n}\n.more[_ngcontent-%COMP%]:hover {\n  color: #0f172a;\n  text-decoration: underline;\n}\n.grid-view[_ngcontent-%COMP%] {\n}\n.grid-view__head[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 56px repeat(7, 1fr);\n  border-bottom: 1px solid #e2e8f0;\n  position: sticky;\n  top: 0;\n  background: #ffffff;\n  z-index: 2;\n}\n.grid-view__body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 56px repeat(7, 1fr);\n  max-height: 70vh;\n  overflow-y: auto;\n}\n.grid-view--day[_ngcontent-%COMP%]   .grid-view__head[_ngcontent-%COMP%], \n.grid-view--day[_ngcontent-%COMP%]   .grid-view__body[_ngcontent-%COMP%] {\n  grid-template-columns: 56px repeat(var(--cols, 1), minmax(0, 1fr));\n}\n.colhead[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  cursor: pointer;\n  padding: 8px 4px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1px;\n  border-left: 1px solid #e2e8f0;\n  transition: 0.15s ease;\n}\n.colhead[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.colhead__name[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: #94a3b8;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.colhead__num[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.colhead--person[_ngcontent-%COMP%] {\n  cursor: default;\n  gap: 2px;\n  padding: 9px 6px;\n}\n.colhead--person[_ngcontent-%COMP%]:hover {\n  background: none;\n}\n.colhead__who[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #0f172a;\n}\n.colhead__count[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  color: #94a3b8;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.colhead--today[_ngcontent-%COMP%]   .colhead__num[_ngcontent-%COMP%], \n.colhead--today[_ngcontent-%COMP%]   .colhead__num[_ngcontent-%COMP%] {\n  background: #F4A922;\n  color: #fff;\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n}\n.gutter__h[_ngcontent-%COMP%] {\n  height: 44px;\n  position: relative;\n}\n.gutter__h[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -7px;\n  right: 7px;\n  font-size: 10.5px;\n  color: #94a3b8;\n  font-variant-numeric: tabular-nums;\n}\n.gutter__h[_ngcontent-%COMP%]:first-child   span[_ngcontent-%COMP%] {\n  display: none;\n}\n.col[_ngcontent-%COMP%] {\n  position: relative;\n  border-left: 1px solid #e2e8f0;\n}\n.col--today[_ngcontent-%COMP%] {\n  background: rgba(244, 169, 34, 0.04);\n}\n.col__h[_ngcontent-%COMP%] {\n  height: 44px;\n  border-bottom: 1px solid rgba(226, 232, 240, 0.7);\n}\n.now[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: #ef4444;\n  z-index: 3;\n  pointer-events: none;\n}\n.now[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: -4px;\n  top: -3px;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #ef4444;\n}\n.ev[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  overflow: hidden;\n  cursor: pointer;\n  text-align: left;\n  padding: 2px 5px;\n  border: 0;\n  border-left: 3px solid var(--dot, #94a3b8);\n  background: color-mix(in srgb, var(--dot, #94a3b8) 15%, #fff);\n  border-radius: 4px;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  transition: 0.15s ease;\n}\n.ev[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.96);\n  z-index: 4;\n}\n.ev__time[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #475569;\n  font-variant-numeric: tabular-nums;\n}\n.ev__text[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #0f172a;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ev__who[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  color: #475569;\n}\n.ev--off[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.ev--off[_ngcontent-%COMP%]   .ev__text[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n.ev--work[_ngcontent-%COMP%] {\n  background:\n    repeating-linear-gradient(\n      135deg,\n      #fff,\n      #fff 5px,\n      #f8fafc 5px,\n      #f8fafc 10px);\n}\n.ev--elsewhere[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px dashed color-mix(in srgb, var(--dot, #94a3b8) 55%, #fff);\n  border-left: 3px dashed var(--dot, #94a3b8);\n}\n.ev--elsewhere[_ngcontent-%COMP%]   .ev__text[_ngcontent-%COMP%] {\n  font-style: italic;\n  color: #475569;\n}\n.ev--roomy[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n}\n.empty[_ngcontent-%COMP%] {\n  padding: 20px;\n  margin: 0;\n  font-size: 13.5px;\n  color: #475569;\n  text-align: center;\n}\n.legend[_ngcontent-%COMP%] {\n  margin: 12px 2px 0;\n  font-size: 12px;\n  color: #94a3b8;\n  line-height: 1.55;\n}\n@media (max-width: 820px) {\n  .head[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n  .head__title[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .month__grid[_ngcontent-%COMP%] {\n    grid-auto-rows: minmax(84px, 1fr);\n  }\n  .pill__time[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .grid-view__head[_ngcontent-%COMP%], \n   .grid-view__body[_ngcontent-%COMP%] {\n    grid-template-columns: 44px repeat(7, 1fr);\n  }\n  .grid-view--day[_ngcontent-%COMP%]   .grid-view__body[_ngcontent-%COMP%] {\n    grid-template-columns: 44px 1fr;\n  }\n}\n/*# sourceMappingURL=calendar.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CalendarComponent, { className: "CalendarComponent", filePath: "src/app/booking/platform/calendar/calendar.component.ts", lineNumber: 37 });
})();
export {
  CalendarComponent
};
//# sourceMappingURL=chunk-TNN4H7WA.js.map
