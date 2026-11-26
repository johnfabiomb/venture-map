import {
  BookingsAuthService
} from "./chunk-HO5QTVB3.js";
import {
  Router
} from "./chunk-CPWNAP4Z.js";
import {
  inject
} from "./chunk-VEX6DIAJ.js";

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
//# sourceMappingURL=chunk-XDJGPKWN.js.map
