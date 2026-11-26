import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';

/** Where a worker-role member belongs: their own jobs. */
export const WORKER_HOME = ['/bookings', 'my-jobs'];

// Non-blocking: if state is already resolved, redirect immediately.
// If still loading, allow through — PlatformShellComponent shows a spinner
// and redirects via effect() once auth resolves.

/**
 * Any member of an organization may be in the studio (§38) — owner, admin or worker. What
 * they can see once inside is `adminGuard`'s question, not this one.
 */
export const memberGuard: CanActivateFn = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  const s = auth.state();
  if (s === 'loading') return true;
  return s === 'member' ? true : router.createUrlTree(['/bookings', 'login']);
};

/**
 * Owner/admin only. A signed-in WORKER is sent to their own jobs rather than the login
 * page: they are not denied access to the studio, they are simply not an administrator of
 * it, and bouncing them to a sign-in form they have already passed reads as "your account
 * is broken".
 *
 * While auth is still loading this allows through, as it always has — the role is restored
 * synchronously from the cache for anyone who has been here before, and the shell's own
 * effect is the backstop for a first-ever load.
 */
export const adminGuard: CanActivateFn = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  const s = auth.state();
  if (s === 'loading') return true;
  if (s !== 'member') return router.createUrlTree(['/bookings', 'login']);
  return auth.isAdmin() ? true : router.createUrlTree(WORKER_HOME);
};

// Non-blocking: only redirect if already confirmed signed in.
// LoginComponent calls initialize() and redirects via effect() if needed.
export const loginGuard: CanActivateFn = () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  auth.initialize();
  if (auth.state() === 'member') {
    return router.createUrlTree(auth.isAdmin() ? ['/bookings', 'list'] : WORKER_HOME);
  }
  return true;
};
