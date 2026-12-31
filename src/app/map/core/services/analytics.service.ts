// Google Analytics (gtag) wrapper. gtag itself is loaded and configured in index.html (send_page_view: false).
// trackPageViews() is started once by AppComponent; event() is called from about 50 places in the map app.
// Writes nothing locally. Every call is a silent no-op when gtag is missing (blocked by an ad blocker, or not loaded yet).
import { DestroyRef, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

declare let gtag: Function;

/**
 * Paths never reported: the booking platform and the client pages, whose URLs carry
 * private tokens (/book/<token>) that must not reach a third party.
 */
const UNTRACKED = /^\/(bookings|book|pay)(\/|$)/;

/**
 * Query keys that may reach Google with a page address: campaign tags (GA reads the source from them) and harmless
 * page keys. Everything else is dropped, above all the tag token (?t=), invite and passport codes (?ref=, ?u=, ?by=),
 * the sign-in code (?code=) and the email stop link. index.html applies the same rule to the very first hit.
 */
const KEPT_PARAMS = /^(utm_[a-z]+|gclid|id|p|been)$/;

/** origin + path + only the KEPT_PARAMS, never a hash (a magic-link session arrives in the hash). */
export function cleanPageLocation(loc: Location): string {
  const kept = new URLSearchParams();
  new URLSearchParams(loc.search).forEach((value, key) => { if (KEPT_PARAMS.test(key)) kept.append(key, value); });
  const query = kept.toString();
  return loc.origin + loc.pathname + (query ? '?' + query : '');
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly router     = inject(Router);
  private readonly document   = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private lastPath: string | null = null;

  /**
   * One page_view per page the visitor reaches, sent from here and nowhere else (gtag is
   * configured with send_page_view: false, so a page that is not reported does not exist).
   * Deferred a tick so the title the page's SeoService call sets is the one recorded, and
   * keyed on the path so a query-only change (a tab, a filter) is not a second visit.
   */
  trackPageViews(destroyRef: DestroyRef): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      takeUntilDestroyed(destroyRef),
    ).subscribe(() => setTimeout(() => {
      const loc = this.document.location;
      if (loc.pathname === this.lastPath || UNTRACKED.test(loc.pathname)) return;
      this.lastPath = loc.pathname;
      this.pageView(cleanPageLocation(loc), this.document.title);
    }));
  }

  // Public, but only trackPageViews calls it. `url` is already cleaned (cleanPageLocation). The 'set' makes every later
  // event (scroll, engagement, custom events) carry the same clean address instead of the full one gtag would read.
  pageView(url: string, title: string): void {
    if (typeof gtag === 'undefined') return;
    gtag('set', { page_location: url });
    gtag('event', 'page_view', { page_title: title, page_location: url });
  }

  // Free-form event name: the names in use are not checked against the list in CLAUDE.md.
  event(name: string, params: Record<string, any> = {}): void {
    if (typeof gtag === 'undefined') return;
    gtag('event', name, params);
  }
}
