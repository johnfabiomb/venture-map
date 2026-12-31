// Back button logic shared by pages: reads the ?backTo= query param (a whitelist of page names, never a free URL, so it
// cannot be used as an open redirect) and navigates there; anything unknown goes to /malta.
import { Injectable, inject } from '@angular/core';
import { ParamMap, Router } from '@angular/router';
import { isTopPlacesKey } from '@map/pages/top-places/top-places.year';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly router = inject(Router);

  back(params: ParamMap): void {
    const backTo = params.get('backTo');
    if (isTopPlacesKey(backTo)) {
      this.router.navigate(['/malta', backTo]);  // back to the year's list the visitor came from
    } else if (backTo === 'list') {
      this.router.navigate(['/malta/list']);
    } else if (backTo === 'groups') {
      this.router.navigate(['/malta/groups']);
    } else if (backTo === 'saved') {
      this.router.navigate(['/malta/saved']);
    } else if (backTo === 'me') {
      this.router.navigate(['/malta/me']);
    } else if (backTo === 'explorers') {
      this.router.navigate(['/malta/explorers']);
    } else if (backTo === 'location') {
      const fromLocation = params.get('fromLocation');
      const locationBackTo = params.get('locationBackTo');
      this.router.navigate(
        fromLocation ? ['/malta/locations', fromLocation] : ['/malta'],
        locationBackTo ? { queryParams: { backTo: locationBackTo } } : {},
      );
    } else {
      this.router.navigate(['/malta']);
    }
  }
}
