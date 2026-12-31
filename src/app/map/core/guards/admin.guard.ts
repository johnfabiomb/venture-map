// Route guard for /malta/admin (map.routes.ts). A convenience gate only: it reads the role the browser loaded, and the real protection is
// RLS and the is_admin() checks inside the admin RPCs. A guest or a non-admin ends on the not-found page (no sign-in prompt).
import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanMatchFn } from '@angular/router';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';

/**
 * The admin pages match only for an admin. It waits for the session and the user's record
 * first: read synchronously on a cold open, `isAdmin()` is still its default (false), so
 * the admin's own bookmark used to fall through to "page not found".
 */
export const adminMatch: CanMatchFn = async () => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return false;
  // Both inject() calls come before the first await, which is required: injection context is lost after it.
  const auth = inject(AuthService);
  const userData = inject(UserDataService);
  await auth.ready;
  if (!auth.isLoggedIn()) return false;
  // whenLoaded gives up after 8 s: on a very slow connection an admin could be treated as a non-admin and land on not-found.
  await userData.whenLoaded();
  return userData.isAdmin();
};
