import {
  AuthService,
  supabase
} from "./chunk-DLZ26VIF.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-QTIQZLCA.js";

// src/app/map/core/services/interaction-tracking.service.ts
var InteractionTrackingService = class _InteractionTrackingService {
  constructor() {
    this.platformId = inject(PLATFORM_ID);
    this.auth = inject(AuthService);
    this.stats = signal(/* @__PURE__ */ new Map());
    this.aggregateStats = signal(/* @__PURE__ */ new Map());
  }
  trackLocation(slug, event) {
    this.track("location", slug, event);
  }
  trackProvider(id, event) {
    this.track("provider", id, event);
  }
  statsFor(entityType, entityId) {
    return this.stats().get(`${entityType}:${entityId}`);
  }
  aggregateStatsFor(slug) {
    return this.aggregateStats().get(`location:${slug}`);
  }
  track(entityType, entityId, event) {
    if (!isPlatformBrowser(this.platformId))
      return;
    if (event === "saved" && !this.auth.isLoggedIn())
      return;
    if (entityType === "provider" && !this.auth.isLoggedIn())
      return;
    void supabase.rpc("track_interaction", {
      p_entity_type: entityType,
      p_entity_id: entityId,
      p_event: event
    }).then(({ data, error }) => {
      if (error || !data)
        return;
      const response = data;
      const key = `${entityType}:${entityId}`;
      if (response.stats) {
        const row = response.stats;
        this.stats.update((m) => {
          const next = new Map(m);
          next.set(key, {
            viewCount: row["view_count"] ?? 0,
            saveCount: row["save_count"] ?? 0,
            shareCount: row["share_count"] ?? 0,
            bookNowCount: row["book_now_count"] ?? 0,
            couponCopyCount: row["coupon_copy_count"] ?? 0,
            firstViewedAt: row["first_viewed_at"] ?? null,
            lastViewedAt: row["last_viewed_at"] ?? null
          });
          return next;
        });
      }
      if (response.aggregate) {
        const agg = response.aggregate;
        this.aggregateStats.update((m) => {
          const next = new Map(m);
          next.set(key, {
            totalViews: agg["total_views"] ?? 0,
            totalSaves: agg["total_saves"] ?? 0,
            totalShares: agg["total_shares"] ?? 0
          });
          return next;
        });
      }
    });
  }
  static {
    this.\u0275fac = function InteractionTrackingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InteractionTrackingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InteractionTrackingService, factory: _InteractionTrackingService.\u0275fac, providedIn: "root" });
  }
};

export {
  InteractionTrackingService
};
//# sourceMappingURL=chunk-HLRZDVZC.js.map
