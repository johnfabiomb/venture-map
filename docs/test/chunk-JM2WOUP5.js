import {
  MemberAvatarsComponent
} from "./chunk-QWBC2233.js";
import {
  CommunityService
} from "./chunk-PQYL2CIA.js";
import {
  IconComponent
} from "./chunk-3C2MIB26.js";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-QTIQZLCA.js";

// src/app/map/ui/benefits-list/benefits-list.component.ts
var _forTrack0 = ($index, $item) => $item.icon;
function BenefitsListComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 1);
    \u0275\u0275element(2, "app-icon", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("name", b_r1.icon)("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r1.text);
  }
}
var BENEFITS = [
  { icon: "camera", text: "Post your photos and reviews of the places you explore" },
  { icon: "award", text: "Earn XP for every visit, photo and review, and level up" },
  { icon: "trophy", text: "Climb the Malta Explorers rankings, all time and this month" },
  { icon: "bookmark", text: "Keep your saved places on every device" },
  { icon: "users", text: "Join or start a group to explore together" },
  { icon: "bell", text: "Hear first when I add new spots to the map" }
];
var BenefitsListComponent = class _BenefitsListComponent {
  constructor() {
    this.benefits = BENEFITS;
  }
  static {
    this.\u0275fac = function BenefitsListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BenefitsListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BenefitsListComponent, selectors: [["app-benefits-list"]], decls: 3, vars: 0, consts: [[1, "benefits-list"], [1, "benefits-list__icon"], [3, "name", "size"]], template: function BenefitsListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "ul", 0);
        \u0275\u0275repeaterCreate(1, BenefitsListComponent_For_2_Template, 5, 3, "li", null, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.benefits);
      }
    }, dependencies: [IconComponent], styles: ["\n\n.benefits-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 20px;\n  padding: 0;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.benefits-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-text-secondary);\n  background: var(--color-bg-muted);\n  border-radius: var(--radius-lg);\n  padding: 10px 14px;\n}\n.benefits-list__icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  color: var(--color-primary-deep);\n}\n/*# sourceMappingURL=benefits-list.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BenefitsListComponent, { className: "BenefitsListComponent", filePath: "src/app/map/ui/benefits-list/benefits-list.component.ts", lineNumber: 58 });
})();

// src/app/map/ui/explorer-faces/explorer-faces.component.ts
function ExplorerFacesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-member-avatars", 0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("previews", ctx_r0.community.faces())("total", 0);
  }
}
function ExplorerFacesComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275element(1, "app-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 24);
  }
}
var ExplorerFacesComponent = class _ExplorerFacesComponent {
  constructor() {
    this.community = inject(CommunityService);
  }
  ngOnInit() {
    void this.community.loadFaces();
  }
  static {
    this.\u0275fac = function ExplorerFacesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExplorerFacesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExplorerFacesComponent, selectors: [["app-explorer-faces"]], decls: 4, vars: 1, consts: [["size", "md", 3, "previews", "total"], [1, "ef-mark"], [1, "ef-line"], ["name", "compass", 3, "size"]], template: function ExplorerFacesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ExplorerFacesComponent_Conditional_0_Template, 1, 2, "app-member-avatars", 0)(1, ExplorerFacesComponent_Conditional_1_Template, 2, 1, "span", 1);
        \u0275\u0275elementStart(2, "p", 2);
        \u0275\u0275text(3, "Malta Map explorers");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.community.faces().length ? 0 : 1);
      }
    }, dependencies: [MemberAvatarsComponent, IconComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.ef-mark[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-primary);\n  color: #fff;\n}\n.ef-line[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--color-primary-deep);\n}\n/*# sourceMappingURL=explorer-faces.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExplorerFacesComponent, { className: "ExplorerFacesComponent", filePath: "src/app/map/ui/explorer-faces/explorer-faces.component.ts", lineNumber: 37 });
})();

export {
  BenefitsListComponent,
  ExplorerFacesComponent
};
//# sourceMappingURL=chunk-JM2WOUP5.js.map
