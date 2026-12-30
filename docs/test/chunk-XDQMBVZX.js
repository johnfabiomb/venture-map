import {
  DOCUMENT,
  ElementRef,
  PLATFORM_ID,
  inject,
  isPlatformBrowser,
  ɵɵdefineDirective
} from "./chunk-QTIQZLCA.js";

// src/app/map/ui/on-top/on-top.directive.ts
var OnTopDirective = class _OnTopDirective {
  constructor() {
    this.el = inject(ElementRef).nativeElement;
    if (isPlatformBrowser(inject(PLATFORM_ID)))
      inject(DOCUMENT).body.appendChild(this.el);
  }
  ngOnDestroy() {
    this.el.remove();
  }
  static {
    this.\u0275fac = function OnTopDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OnTopDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _OnTopDirective, selectors: [["", "appOnTop", ""]] });
  }
};

export {
  OnTopDirective
};
//# sourceMappingURL=chunk-XDQMBVZX.js.map
