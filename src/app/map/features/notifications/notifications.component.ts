// Route /malta/notifications (a side panel, no sign-in guard): the signed-in person's inbox. All data
// lives in NotificationService (table notifications through RPC get_my_notifications, kept fresh by a
// realtime subscription); this page only lists it, marks items read (one or all) and follows an
// item's action_url. Titles and bodies are written by the server (level-ups, mate and tag notes,
// admin announcements); the body is HTML escaped by the server and sanitised again by Angular's
// [innerHTML]. A signed-out visitor gets no data (see the skeleton note in the template).
import { Component, DestroyRef, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { NotificationService, AppNotification, NOTIF_ICONS } from '@map/core/services/notification.service';
import { EditProfileModalService } from '@map/core/services/edit-profile-modal.service';
import { SeoService } from '@map/core/services/seo.service';
import { AuthService } from '@map/core/services/auth.service';
import { Location } from '@map/core/models';
import { IconComponent } from '@map/ui/icon/icon.component';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, PanelShellComponent, IconComponent],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss',
})
export class NotificationsComponent implements OnInit {
  private readonly platformId       = inject(PLATFORM_ID);
  private readonly destroyRef       = inject(DestroyRef);
  private readonly seo              = inject(SeoService);
  private readonly editProfileModal = inject(EditProfileModalService);
  readonly bridge                   = inject(MapBridgeService);
  readonly router                   = inject(Router);
  readonly notifService             = inject(NotificationService);
  readonly auth                     = inject(AuthService);

  readonly icons = NOTIF_ICONS;

  ngOnInit(): void {
    this.seo.setPage('notifications');
    if (!isPlatformBrowser(this.platformId)) return;

    // Always refetch on open so the panel reflects current server state,
    // even if a realtime event was missed.
    void this.notifService.load();

    this.bridge.enterPanelMode([]);

    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((loc: Location | null) => {
        if (loc) this.router.navigate(['/malta/locations', loc.slug]);
      });
  }

  async onNotifClick(notif: AppNotification): Promise<void> {
    if (!notif.is_read) await this.notifService.markRead(notif.id);
    if (!notif.action_url) return;

    // '#edit-profile' is a marker, not a route: go to the map, then open the profile dialog 150 ms
    // later (time for the route change to settle). Any other action_url is an in-app path.
    if (notif.action_url === '#edit-profile') {
      this.router.navigate(['/malta']);
      setTimeout(() => this.editProfileModal.open('edit'), 150);
    } else {
      this.router.navigateByUrl(notif.action_url);
    }
  }

  // Its own short format ("5m ago"); the rest of the map uses core/utils/time.utils timeAgo ("5 min ago").
  timeAgo(dateStr: string): string {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diff < 60)     return 'just now';
    if (diff < 3600)   return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400)  return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }
}
