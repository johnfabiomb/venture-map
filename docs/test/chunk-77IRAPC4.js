import {
  BookingsAuthService
} from "./chunk-KKIJ4FBK.js";
import {
  Router
} from "./chunk-M4TBPXRT.js";
import {
  inject
} from "./chunk-ZS4B66CY.js";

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
var adminGuard = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  const s = auth.state();
  if (s === "loading")
    return true;
  if (s !== "member")
    return router.createUrlTree(["/bookings", "login"]);
  return auth.isAdmin() ? true : router.createUrlTree(WORKER_HOME);
};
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
//# sourceMappingURL=chunk-77IRAPC4.js.map
