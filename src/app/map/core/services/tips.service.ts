// Tip bubbles ("hints"). State lives in the browser, not the account: localStorage vm_tips_seen (each tip once ever) and
// sessionStorage vm_tip_this_visit (one tip per visit). Sends tip_shown, tip_action and tip_dismissed events.
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { AuthService } from '@map/core/services/auth.service';

/**
 * The hints that invite someone to take part, each at the one moment it makes sense:
 * - `save-place`: reading a place for a while without saving it
 * - `onsite-photo`: standing at the place (GPS), a photo there earns XP
 * - `rate-after-visit`: just marked the place visited, a rating helps the next explorer
 * - `map-add-spot`: exploring the map, any point can be tapped to add a spot
 * - `spot-comment`: looking at a spot someone found, say something
 */
export type TipId = 'save-place' | 'onsite-photo' | 'rate-after-visit' | 'map-add-spot' | 'spot-comment';

const STORE = 'vm_tips_seen';
const SESSION = 'vm_tip_this_visit';

/**
 * Hints, from time to time and never pushy: at most one per visit, each one once ever (shown is
 * enough, whether it was used or closed), and never over a sign-in prompt. A page asks with
 * `offer(id)` when its moment comes and shows its bubble while `current()` is that id.
 */
@Injectable({ providedIn: 'root' })
export class TipsService {
  private readonly analytics = inject(AnalyticsService);
  private readonly auth = inject(AuthService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly current = signal<TipId | null>(null);

  /** True when the tip is now showing; false when one already showed this visit, or this one ever did. */
  offer(id: TipId): boolean {
    if (!this.isBrowser || this.current() || this.auth.showLoginModal()) return false;
    try {
      if (sessionStorage.getItem(SESSION)) return false;
      const seen = this.seen();
      if (seen[id]) return false;
      seen[id] = Date.now();
      localStorage.setItem(STORE, JSON.stringify(seen));
      sessionStorage.setItem(SESSION, id);
    } catch {
      return false;  // private mode without storage: no hints rather than the same one on every page
    }
    this.current.set(id);
    this.analytics.event('tip_shown', { tip: id });
    return true;
  }

  /** The tip's own button was used. */
  acted(id: TipId): void {
    if (this.current() !== id) return;
    this.current.set(null);
    this.analytics.event('tip_action', { tip: id });
  }

  dismiss(id: TipId): void {
    if (this.current() !== id) return;
    this.current.set(null);
    this.analytics.event('tip_dismissed', { tip: id });
  }

  /** The page holding the tip went away: hide it without counting a dismissal. */
  leave(id: TipId): void {
    if (this.current() === id) this.current.set(null);
  }

  private seen(): Partial<Record<TipId, number>> {
    try {
      return JSON.parse(localStorage.getItem(STORE) ?? '{}') as Partial<Record<TipId, number>>;
    } catch {
      return {};
    }
  }
}
