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
 * This one WAITS when the role is not yet known, unlike the other two guards here. It used
 * to allow through while loading and leave the shell's effect to bounce a worker
 * afterwards, which is a real difference and not a cosmetic one: an admin page that
 * renders has already started fetching, so a worker's first-ever sign-in briefly put them
 * on a page built for someone else. RLS and the SECURITY DEFINER functions mean they could
 * not actually read anything privileged — but "the tables said no" is not the same as "the
 * page was never theirs to open", and it is the second one that should be true.
 *
 * Waiting is bounded: initialize() always settles, on its own 8s timeout at worst, and for
 * anyone who has signed in before the role is restored synchronously from cache, so the
 * common case does not await at all. memberGuard deliberately still lets people through
 * while loading — the shell renders its spinner, which beats a blank screen for a visitor
 * whose session is simply slow to confirm.
 */
export const adminGuard: CanActivateFn = async () => {
  const auth = inject(BookingsAuthService);
  const router = inject(Router);
  const ready = auth.initialize();
  if (auth.state() === 'loading') await ready;
  const s = auth.state();
  // Still loading after initialize() settled means it timed out without an answer. Treat
  // an unknown role as not-an-admin: the cost is a worker-shaped landing for an admin on a
  // broken connection, against showing an admin page to someone whose role never resolved.
  if (s === 'loading') return router.createUrlTree(WORKER_HOME);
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
