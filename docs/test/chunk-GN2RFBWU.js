import {
  takeUntilDestroyed
} from "./chunk-VBEFZ6GR.js";
import {
  NavigationEnd,
  Router
} from "./chunk-4VTL5EBL.js";
import {
  DOCUMENT,
  PLATFORM_ID,
  filter,
  inject,
  isPlatformBrowser,
  ɵɵdefineInjectable
} from "./chunk-RMIAQS63.js";

// src/app/map/core/services/analytics.service.ts
var UNTRACKED = /^\/(bookings|book|pay)(\/|$)/;
var KEPT_PARAMS = /^(utm_[a-z]+|gclid|id|p|been)$/;
function cleanPageLocation(loc) {
  const kept = new URLSearchParams();
  new URLSearchParams(loc.search).forEach((value, key) => {
    if (KEPT_PARAMS.test(key))
      kept.append(key, value);
  });
  const query = kept.toString();
  return loc.origin + loc.pathname + (query ? "?" + query : "");
}
var AnalyticsService = class _AnalyticsService {
  constructor() {
    this.router = inject(Router);
    this.document = inject(DOCUMENT);
    this.platformId = inject(PLATFORM_ID);
    this.lastPath = null;
  }
  /**
   * One page_view per page the visitor reaches, sent from here and nowhere else (gtag is
   * configured with send_page_view: false, so a page that is not reported does not exist).
   * Deferred a tick so the title the page's SeoService call sets is the one recorded, and
   * keyed on the path so a query-only change (a tab, a filter) is not a second visit.
   */
  trackPageViews(destroyRef) {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(destroyRef)).subscribe(() => setTimeout(() => {
      const loc = this.document.location;
      if (loc.pathname === this.lastPath || UNTRACKED.test(loc.pathname))
        return;
      this.lastPath = loc.pathname;
      this.pageView(cleanPageLocation(loc), this.document.title);
    }));
  }
  // Public, but only trackPageViews calls it. `url` is already cleaned (cleanPageLocation). The 'set' makes every later
  // event (scroll, engagement, custom events) carry the same clean address instead of the full one gtag would read.
  pageView(url, title) {
    if (typeof gtag === "undefined")
      return;
    gtag("set", { page_location: url });
    gtag("event", "page_view", { page_title: title, page_location: url });
  }
  // Free-form event name: the names in use are not checked against the list in CLAUDE.md.
  event(name, params = {}) {
    if (typeof gtag === "undefined")
      return;
    gtag("event", name, params);
  }
  static {
    this.\u0275fac = function AnalyticsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnalyticsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AnalyticsService, factory: _AnalyticsService.\u0275fac, providedIn: "root" });
  }
};

export {
  AnalyticsService
};
//# sourceMappingURL=chunk-GN2RFBWU.js.map
