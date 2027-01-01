import {
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceSVG,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex
} from "./chunk-RMIAQS63.js";

// src/app/map/ui/icon/icon.component.ts
function IconComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path");
  }
  if (rf & 2) {
    const d_r1 = ctx.$implicit;
    \u0275\u0275attribute("d", d_r1);
  }
}
var circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
var line = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;
var poly = (points, close = false) => {
  const p = points.trim().split(/\s+/);
  let d = `M${p[0]} ${p[1]}`;
  for (let i = 2; i < p.length; i += 2)
    d += `L${p[i]} ${p[i + 1]}`;
  return close ? d + "Z" : d;
};
var rect = (x, y, w, h, r = 0) => r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`;
var dot = (x, y) => line(x, y, x + 0.01, y);
var ICONS = {
  map: [poly("1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2", true), line(8, 2, 8, 18), line(16, 6, 16, 22)],
  list: [line(8, 6, 21, 6), line(8, 12, 21, 12), line(8, 18, 21, 18), dot(3, 6), dot(3, 12), dot(3, 18)],
  star: [poly("12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26", true)],
  user: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", circle(12, 7, 4)],
  users: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", circle(9, 7, 4), "M23 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  userPlus: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", circle(9, 7, 4), "M19 8v6", "M22 11h-6"],
  userCheck: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", circle(9, 7, 4), poly("16 11 18 13 22 9")],
  search: [circle(11, 11, 8), line(21, 21, 16.65, 16.65)],
  close: [line(18, 6, 6, 18), line(6, 6, 18, 18)],
  back: [poly("15 18 9 12 15 6")],
  forward: [poly("9 18 15 12 9 6")],
  down: [poly("6 9 12 15 18 9")],
  arrowRight: [line(5, 12, 19, 12), poly("12 5 19 12 12 19")],
  bookmark: ["M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"],
  share: [circle(18, 5, 3), circle(6, 12, 3), circle(18, 19, 3), line(8.59, 13.51, 15.42, 17.49), line(15.41, 6.51, 8.59, 10.49)],
  pin: ["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", circle(12, 10, 3)],
  navigation: [poly("3 11 22 2 13 21 11 13", true)],
  locate: [circle(12, 12, 8), line(22, 12, 20, 12), line(4, 12, 2, 12), line(12, 4, 12, 2), line(12, 22, 12, 20), circle(12, 12, 2.5)],
  camera: ["M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z", circle(12, 13, 4)],
  image: [rect(3, 3, 18, 18, 2), circle(8.5, 8.5, 1.5), poly("21 15 16 10 5 21")],
  heart: ["M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"],
  thumbsUp: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  flag: ["M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", line(4, 22, 4, 15)],
  check: [poly("20 6 9 17 4 12")],
  checkCircle: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", poly("22 4 12 14.01 9 11.01")],
  message: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  compass: [circle(12, 12, 10), poly("16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88", true)],
  tag: ["M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z", dot(7, 7)],
  gift: [poly("20 12 20 22 4 22 4 12"), rect(2, 7, 20, 5), line(12, 22, 12, 7), "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z", "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"],
  bell: ["M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9", "M13.73 21a2 2 0 0 1-3.46 0"],
  logout: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", poly("16 17 21 12 16 7"), line(21, 12, 9, 12)],
  edit: ["M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"],
  trash: [poly("3 6 5 6 21 6"), "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"],
  more: [circle(12, 12, 1), circle(19, 12, 1), circle(5, 12, 1)],
  clock: [circle(12, 12, 10), poly("12 6 12 12 16 14")],
  lock: [rect(4, 11, 16, 11, 2), "M8 11V7a4 4 0 0 1 8 0v4", dot(12, 16.5)],
  external: ["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", poly("15 3 21 3 21 9"), line(10, 14, 21, 3)],
  plus: [line(12, 5, 12, 19), line(5, 12, 19, 12)],
  info: [circle(12, 12, 10), line(12, 16, 12, 12), dot(12, 8)],
  copy: [rect(9, 9, 13, 13, 2), "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
  upload: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", poly("17 8 12 3 7 8"), line(12, 3, 12, 15)],
  eye: ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", circle(12, 12, 3)],
  mail: ["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", poly("22 6 12 13 2 6")],
  layers: [poly("12 2 2 7 12 12 22 7", true), poly("2 17 12 22 22 17"), poly("2 12 12 17 22 12")],
  sun: [circle(12, 12, 5), line(12, 1, 12, 3), line(12, 21, 12, 23), line(4.22, 4.22, 5.64, 5.64), line(18.36, 18.36, 19.78, 19.78), line(1, 12, 3, 12), line(21, 12, 23, 12), line(4.22, 19.78, 5.64, 18.36), line(18.36, 5.64, 19.78, 4.22)],
  route: [circle(6, 19, 3), "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", circle(18, 5, 3)],
  award: [circle(12, 8, 7), poly("8.21 13.89 7 23 12 20 17 23 15.79 13.88")],
  trophy: ["M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", "M4 22h16", "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", "M18 2H6v7a6 6 0 0 0 12 0V2z"],
  sparkles: ["M12 3l-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"],
  footprints: ["M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0z", "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0z", line(16, 17, 20, 17), line(4, 13, 8, 13)],
  binoculars: [line(10, 10, 14, 10), "M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3", "M20 21a2 2 0 0 0 2-2v-3.85c0-1.39-2-2.96-2-4.83V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z", line(22, 16, 2, 16), "M4 21a2 2 0 0 1-2-2v-3.85c0-1.39 2-2.96 2-4.83V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z", "M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"],
  anchor: [circle(12, 5, 3), line(12, 22, 12, 8), "M5 12H2a10 10 0 0 0 20 0h-3"],
  flame: ["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"],
  crown: ["M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z", line(5, 20, 19, 20)],
  gem: ["M6 3h12l4 6-10 13L2 9z", "M11 3L8 9l4 13 4-13-3-6", line(2, 9, 22, 9)],
  waves: ["M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"],
  mountain: ["M8 3l4 8 5-5 5 15H2L8 3z"],
  landmark: [line(3, 22, 21, 22), line(6, 18, 6, 11), line(10, 18, 10, 11), line(14, 18, 14, 11), line(18, 18, 18, 11), poly("12 2 20 7 4 7", true)],
  sailboat: ["M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4z", "M21 14L10 2 3 14h18z", line(10, 2, 10, 18)],
  ticket: ["M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z", line(13, 5, 13, 7), line(13, 17, 13, 19), line(13, 11, 13, 13)],
  zap: [poly("13 2 3 14 12 14 11 22 21 10 12 10", true)]
};
var IconComponent = class _IconComponent {
  constructor() {
    this.name = input.required();
    this.size = input(18);
    this.stroke = input(2);
    this.filled = input(false);
    this.paths = computed(() => ICONS[this.name()] ?? []);
  }
  static {
    this.\u0275fac = function IconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _IconComponent, selectors: [["app-icon"]], inputs: { name: [1, "name"], size: [1, "size"], stroke: [1, "stroke"], filled: [1, "filled"] }, decls: 3, vars: 4, consts: [["viewBox", "0 0 24 24", "stroke", "currentColor", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"]], template: function IconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 0);
        \u0275\u0275repeaterCreate(1, IconComponent_For_2_Template, 1, 1, ":svg:path", null, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("width", ctx.size())("height", ctx.size())("fill", ctx.filled() ? "currentColor" : "none")("stroke-width", ctx.stroke());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.paths());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n  flex-shrink: 0;\n  line-height: 0;\n}\nsvg[_ngcontent-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=icon.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(IconComponent, { className: "IconComponent", filePath: "src/app/map/ui/icon/icon.component.ts", lineNumber: 104 });
})();

export {
  IconComponent
};
//# sourceMappingURL=chunk-PCIPJCW6.js.map
