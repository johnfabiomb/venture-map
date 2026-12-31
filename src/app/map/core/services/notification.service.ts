// In-app notifications (unread badge in the tab bar, /malta/notifications). Loads the last 50 through the RPC get_my_notifications
// when a person is signed in, marks them read through mark_notification_read / mark_all_notifications_read, and listens to
// inserts on the notifications table over Supabase realtime. Level-ups are written by createLevelUpNotification
// (RPC create_system_notification). Nothing is cached locally: the list is cleared on sign-out.
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { supabase } from '@map/core/config/supabase.config';
import { AuthService } from '@map/core/services/auth.service';
import { LevelDefinition } from '@map/core/utils/level.utils';
import type { IconName } from '@map/ui/icon/icon.component';

export interface AppNotification {
  id: string;
  target_user: string | null;
  type: 'info' | 'level_up' | 'achievement' | 'new_location' | 'deal' | 'announcement';
  title: string;
  body: string | null;
  action_url: string | null;
  action_label: string | null;
  image_url: string | null;
  created_by: string | null;
  created_at: string;
  expires_at: string | null;
  is_read: boolean;
  read_at: string | null;
}

// Icon per notification type, used by the notifications page.
export const NOTIF_ICONS: Record<AppNotification['type'], IconName> = {
  info:         'bell',
  level_up:     'award',
  achievement:  'trophy',
  new_location: 'pin',
  deal:         'tag',
  announcement: 'sparkles',
};

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly platformId  = inject(PLATFORM_ID);
  private readonly authService = inject(AuthService);

  private channel: ReturnType<typeof supabase.channel> | null = null;
  /** A subscription is being set up (it awaits the session first), so a second call waits its turn. */
  private subscribing = false;

  readonly notifications = signal<AppNotification[]>([]);
  readonly unreadCount   = computed(() => this.notifications().filter(n => !n.is_read).length);
  readonly loaded        = signal(false);

  // Re-runs when sign-in state changes. user() gets a new object on every token refresh but isLoggedIn() stays true, so a refresh does not reload.
  constructor() {
    // Auto-load when user logs in, clear when they log out
    effect(() => {
      if (this.authService.isLoggedIn()) {
        void this.load();
      } else {
        this.clear();
      }
    });
  }

  // A failed RPC (error) is silent: the list stays as it was and loaded becomes true, so a network error looks like "no notifications".
  async load(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || !this.authService.isLoggedIn()) return;
    const { data, error } = await supabase.rpc('get_my_notifications', { p_limit: 50 });
    if (!error && data) this.notifications.set(data as AppNotification[]);
    this.loaded.set(true);
    void this.subscribeRealtime();
  }

  // Optimistic: the local list is marked read even when the RPC failed (its error is not checked).
  async markRead(id: string): Promise<void> {
    await supabase.rpc('mark_notification_read', { p_notification_id: id });
    this.notifications.update(list =>
      list.map(n => n.id === id ? { ...n, is_read: true, read_at: new Date().toISOString() } : n)
    );
  }

  async markAllRead(): Promise<void> {
    await supabase.rpc('mark_all_notifications_read');
    const now = new Date().toISOString();
    this.notifications.update(list =>
      list.map(n => ({ ...n, is_read: true, read_at: n.read_at ?? now }))
    );
  }

  // Called by UserDataService when the level rises. The body is HTML (the notifications page renders it with [innerHTML], through Angular's sanitizer).
  // The RPC only lets a person write to their own inbox.
  async createLevelUpNotification(level: LevelDefinition): Promise<void> {
    const user = this.authService.user();
    if (!user) return;
    await supabase.rpc('create_system_notification', {
      p_user_id:    user.id,
      p_type:       'level_up',
      p_title:      `You reached ${level.name}!`,
      p_body:       `<p><strong>${level.description}</strong></p><p>New perk: ${level.perk}</p>`,
      p_action_url: '/malta',
    });
  }

  clear(): void {
    this.dropChannel();
    this.notifications.set([]);
    this.loaded.set(false);
  }

  // `subscribing` and the userId re-check after the await stop two overlapping calls, and a sign-out in between, from leaving a channel behind.
  private async subscribeRealtime(): Promise<void> {
    if (this.channel || this.subscribing) return;
    const userId = this.authService.user()?.id;
    if (!userId) return;
    this.subscribing = true;

    try {
      // Ensure the realtime socket carries the user's JWT — the notifications
      // SELECT policy requires auth.uid(), so an anon socket gets zero events.
      const { data: { session } } = await supabase.auth.getSession();
      if (session) supabase.realtime.setAuth(session.access_token);
      // Signed out (clear()) while the session was read: nothing to listen for.
      if (this.authService.user()?.id !== userId) return;
      this.listen(userId);
    } finally {
      this.subscribing = false;
    }
  }

  private listen(userId: string): void {
    // No server-side filter: postgres_changes can't express "mine OR broadcast"
    // (it has no `is.null` operator), so we subscribe to all inserts and filter here.
    const channel = supabase
      .channel(`notif:${userId}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'notifications',
      }, payload => {
        const n = payload.new as AppNotification;
        // Only show personal-to-me or broadcasts (target_user null)
        if (n.target_user !== null && n.target_user !== userId) return;
        // Guard against duplicates (e.g. own level-up already inserted optimistically)
        if (this.notifications().some(x => x.id === n.id)) return;
        this.notifications.update(list => [{ ...n, is_read: false, read_at: null }, ...list]);
      });
    this.channel = channel;
    channel.subscribe(status => {
      // A channel already dropped (signed out, or removed below) has nothing left to do.
      if (channel !== this.channel) return;
      // On a dead channel, drop it so the next load() (panel open) retries cleanly.
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') this.dropChannel();
    });
  }

  /**
   * Forgotten first, then removed: removing a channel reports CLOSED to its own status
   * callback straight away, and while this.channel still pointed at it that callback
   * removed it again, and again, until "Maximum call stack size exceeded" (seen on a weak
   * signal, when the socket could not connect).
   */
  private dropChannel(): void {
    const channel = this.channel;
    this.channel = null;
    if (channel) void supabase.removeChannel(channel);
  }
}
