import {
  takeUntilDestroyed
} from "./chunk-CNHGRCFN.js";
import {
  NavigationEnd,
  Router
} from "./chunk-EE2DV5RU.js";
import {
  DOCUMENT,
  PLATFORM_ID,
  filter,
  inject,
  isPlatformBrowser,
  ɵɵdefineInjectable
} from "./chunk-OPOWX75C.js";

// src/app/map/core/services/analytics.service.ts
var UNTRACKED = /^\/(bookings|book|pay)(\/|$)/;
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
      const { pathname, href } = this.document.location;
      if (pathname === this.lastPath || UNTRACKED.test(pathname))
        return;
      this.lastPath = pathname;
      this.pageView(href, this.document.title);
    }));
  }
  pageView(url, title) {
    if (typeof gtag === "undefined")
      return;
    gtag("event", "page_view", { page_title: title, page_location: url });
  }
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
//# sourceMappingURL=chunk-PEVLAN4G.js.map
