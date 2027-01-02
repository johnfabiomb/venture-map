import {
  signal,
  ɵɵdefineInjectable
} from "./chunk-V6RNGEAB.js";

// src/app/map/core/services/levels-modal.service.ts
var LevelsModalService = class _LevelsModalService {
  constructor() {
    this.isOpen = signal(false);
  }
  open() {
    this.isOpen.set(true);
  }
  close() {
    this.isOpen.set(false);
  }
  static {
    this.\u0275fac = function LevelsModalService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LevelsModalService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LevelsModalService, factory: _LevelsModalService.\u0275fac, providedIn: "root" });
  }
};

export {
  LevelsModalService
};
//# sourceMappingURL=chunk-RD4TPNCB.js.map
