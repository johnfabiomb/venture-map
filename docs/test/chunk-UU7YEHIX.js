import {
  bookingsDb
} from "./chunk-756Q34RN.js";
import {
  ɵɵdefineInjectable
} from "./chunk-V6RNGEAB.js";
import {
  __async
} from "./chunk-2SLMQRIO.js";

// src/app/booking/core/services/availability.service.ts
var AvailabilityService = class _AvailabilityService {
  getAvailability(staffId, serviceId, from, to) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.functions.invoke("get-availability", {
        body: { staffId, serviceId, from, to }
      });
      if (error)
        throw error;
      if (!data)
        throw new Error("No availability returned");
      return data;
    });
  }
  static {
    this.\u0275fac = function AvailabilityService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AvailabilityService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AvailabilityService, factory: _AvailabilityService.\u0275fac, providedIn: "root" });
  }
};

export {
  AvailabilityService
};
//# sourceMappingURL=chunk-UU7YEHIX.js.map
