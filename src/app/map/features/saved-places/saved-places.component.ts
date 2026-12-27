import { Component, DestroyRef, OnInit, PLATFORM_ID, computed, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { Difficulty, Location } from '@map/core/models';
import { difficultyColor as getDifficultyColor, getIslandLabel } from '@map/core/utils/location-filter.util';
import { IconComponent } from '@map/ui/icon/icon.component';
import { SeoService } from '@map/core/services/seo.service';

@Component({
  selector: 'app-saved-places',
  standalone: true,
  imports: [RouterLink, PanelShellComponent, IconComponent],
  templateUrl: './saved-places.component.html',
  styleUrl: './saved-places.component.scss',
})
export class SavedPlacesComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  readonly bridge = inject(MapBridgeService);
  readonly authService = inject(AuthService);
  readonly userDataService = inject(UserDataService);

  readonly savedLocations = computed(() => {
    const slugs = this.userDataService.savedLocations();
    return (locations as Location[]).filter(loc => loc.slug && slugs.has(loc.slug));
  });

  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage('saved');
    if (!isPlatformBrowser(this.platformId)) return;
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => {
        if (loc) this.router.navigate(['/malta/locations', loc.slug], { queryParams: { backTo: 'saved' } });
      });
  }

  difficultyColor(d: Difficulty): string { return getDifficultyColor(d); }
  islandLabel(loc: Location): string | null { return getIslandLabel(loc); }
  goToMap(): void { this.router.navigate(['/malta/me']); }
  browseAll(): void { this.router.navigate(['/malta/list']); }
}
