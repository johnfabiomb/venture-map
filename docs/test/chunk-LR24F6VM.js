import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  Router
} from "./chunk-JB5VZMLM.js";
import {
  inject
} from "./chunk-NRF74OSI.js";
import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/booking/core/guards/booking-auth.guards.ts
var WORKER_HOME = ["/bookings", "my-jobs"];
var memberGuard = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  const s = auth.state();
  if (s === "loading")
    return true;
  return s === "member" ? true : router.createUrlTree(["/bookings", "login"]);
};
var adminGuard = () => __async(void 0, null, function* () {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  const ready = auth.initialize();
  if (auth.state() === "loading")
    yield ready;
  const s = auth.state();
  if (s === "loading")
    return router.createUrlTree(WORKER_HOME);
  if (s !== "member")
    return router.createUrlTree(["/bookings", "login"]);
  return auth.isAdmin() ? true : router.createUrlTree(WORKER_HOME);
});
var loginGuard = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  if (auth.state() === "member") {
    return router.createUrlTree(auth.isAdmin() ? ["/bookings", "list"] : WORKER_HOME);
  }
  return true;
};

export {
  WORKER_HOME,
  memberGuard,
  adminGuard,
  loginGuard
};
//# sourceMappingURL=chunk-LR24F6VM.js.map
