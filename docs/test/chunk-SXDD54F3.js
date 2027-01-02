import {
  AuthService,
  supabase
} from "./chunk-ZXRMPE5C.js";
import {
  PLATFORM_ID,
  computed,
  effect,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/core/services/notification.service.ts
var NOTIF_ICONS = {
  info: "bell",
  level_up: "award",
  achievement: "trophy",
  new_location: "pin",
  deal: "tag",
  announcement: "sparkles"
};
var NotificationService = class _NotificationService {
  // Re-runs when sign-in state changes. user() gets a new object on every token refresh but isLoggedIn() stays true, so a refresh does not reload.
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.authService = inject(AuthService);
    this.channel = null;
    this.subscribing = false;
    this.notifications = signal([]);
    this.unreadCount = computed(() => this.notifications().filter((n) => !n.is_read).length);
    this.loaded = signal(false);
    effect(() => {
      if (this.authService.isLoggedIn()) {
        void this.load();
      } else {
        this.clear();
      }
    });
  }
  // A failed RPC (error) is silent: the list stays as it was and loaded becomes true, so a network error looks like "no notifications".
  load() {
    return __async(this, null, function* () {
      if (!isPlatformBrowser(this.platformId) || !this.authService.isLoggedIn())
        return;
      const { data, error } = yield supabase.rpc("get_my_notifications", { p_limit: 50 });
      if (!error && data)
        this.notifications.set(data);
      this.loaded.set(true);
      void this.subscribeRealtime();
    });
  }
  // Optimistic: the local list is marked read even when the RPC failed (its error is not checked).
  markRead(id) {
    return __async(this, null, function* () {
      yield supabase.rpc("mark_notification_read", { p_notification_id: id });
      this.notifications.update((list) => list.map((n) => n.id === id ? __spreadProps(__spreadValues({}, n), { is_read: true, read_at: (/* @__PURE__ */ new Date()).toISOString() }) : n));
    });
  }
  markAllRead() {
    return __async(this, null, function* () {
      yield supabase.rpc("mark_all_notifications_read");
      const now = (/* @__PURE__ */ new Date()).toISOString();
      this.notifications.update((list) => list.map((n) => __spreadProps(__spreadValues({}, n), { is_read: true, read_at: n.read_at ?? now })));
    });
  }
  // Called by UserDataService when the level rises. The body is HTML (the notifications page renders it with [innerHTML], through Angular's sanitizer).
  // The RPC only lets a person write to their own inbox.
  createLevelUpNotification(level) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      if (!user)
        return;
      yield supabase.rpc("create_system_notification", {
        p_user_id: user.id,
        p_type: "level_up",
        p_title: `You reached ${level.name}!`,
        p_body: `<p><strong>${level.description}</strong></p><p>New perk: ${level.perk}</p>`,
        p_action_url: "/malta"
      });
    });
  }
  clear() {
    this.dropChannel();
    this.notifications.set([]);
    this.loaded.set(false);
  }
  // `subscribing` and the userId re-check after the await stop two overlapping calls, and a sign-out in between, from leaving a channel behind.
  subscribeRealtime() {
    return __async(this, null, function* () {
      if (this.channel || this.subscribing)
        return;
      const userId = this.authService.user()?.id;
      if (!userId)
        return;
      this.subscribing = true;
      try {
        const { data: { session } } = yield supabase.auth.getSession();
        if (session)
          supabase.realtime.setAuth(session.access_token);
        if (this.authService.user()?.id !== userId)
          return;
        this.listen(userId);
      } finally {
        this.subscribing = false;
      }
    });
  }
  listen(userId) {
    const channel = supabase.channel(`notif:${userId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "notifications"
    }, (payload) => {
      const n = payload.new;
      if (n.target_user !== null && n.target_user !== userId)
        return;
      if (this.notifications().some((x) => x.id === n.id))
        return;
      this.notifications.update((list) => [__spreadProps(__spreadValues({}, n), { is_read: false, read_at: null }), ...list]);
    });
    this.channel = channel;
    channel.subscribe((status) => {
      if (channel !== this.channel)
        return;
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED")
        this.dropChannel();
    });
  }
  /**
   * Forgotten first, then removed: removing a channel reports CLOSED to its own status
   * callback straight away, and while this.channel still pointed at it that callback
   * removed it again, and again, until "Maximum call stack size exceeded" (seen on a weak
   * signal, when the socket could not connect).
   */
  dropChannel() {
    const channel = this.channel;
    this.channel = null;
    if (channel)
      void supabase.removeChannel(channel);
  }
  static {
    this.\u0275fac = function NotificationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NotificationService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
  }
};

export {
  NOTIF_ICONS,
  NotificationService
};
//# sourceMappingURL=chunk-SXDD54F3.js.map
