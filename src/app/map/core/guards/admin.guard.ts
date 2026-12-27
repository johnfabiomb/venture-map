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
  const auth = inject(AuthService);
  const userData = inject(UserDataService);
  await auth.ready;
  if (!auth.isLoggedIn()) return false;
  await userData.whenLoaded();
  return userData.isAdmin();
};
