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
      const { pathname, href } = this.document.location;
      if (pathname === this.lastPath || UNTRACKED.test(pathname)) return;
      this.lastPath = pathname;
      this.pageView(href, this.document.title);
    }));
  }

  pageView(url: string, title: string): void {
    if (typeof gtag === 'undefined') return;
    gtag('event', 'page_view', { page_title: title, page_location: url });
  }

  event(name: string, params: Record<string, any> = {}): void {
    if (typeof gtag === 'undefined') return;
    gtag('event', name, params);
  }
}
