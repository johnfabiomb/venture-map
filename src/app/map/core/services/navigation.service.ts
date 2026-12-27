import { Injectable, inject } from '@angular/core';
import { ParamMap, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly router = inject(Router);

  back(params: ParamMap): void {
    const backTo = params.get('backTo');
    if (backTo === '30-places-2026') {
      this.router.navigate(['/malta/30-places-2026']);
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
