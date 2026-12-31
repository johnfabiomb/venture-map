// Weekly quest card on the explorers and passport pages. Reads only CommunityService.quest()
// (RPC current_quest: the quest of the current Monday to Sunday in Malta time, plus done / xp for
// the signed-in user). The XP shown is the server's number; this card never computes rewards.
// Place slugs that are not in locations.json are dropped silently.
import { ChangeDetectionStrategy, Component, HostListener, PLATFORM_ID, computed, effect, inject, untracked } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { locations } from '@assets/locations.json';
import { Location } from '@map/core/models';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { IconComponent } from '@map/ui/icon/icon.component';

const BY_SLUG = new Map((locations as Location[]).map(l => [l.slug, l]));

/**
 * This week in Malta: the week's quest, its places (each opens its page, where "Been here?"
 * takes the photo) and the reward, or that it is done. A together week asks for a mate tagged in
 * the photo, and pays you both. Shows nothing in a week without a quest.
 */
@Component({
  selector: 'app-quest-card',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (community.quest(); as q) {
      <section class="qc" aria-label="This week in Malta">
        <p class="qc__kicker">
          <app-icon name="flag" [size]="13" [stroke]="2.4" /> This week in Malta
          @if (q.together) { <span class="qc__together"><app-icon name="users" [size]="12" [stroke]="2.4" /> Together</span> }
        </p>
        <h2 class="qc__title">{{ q.title }}</h2>
        <p class="qc__blurb">{{ q.blurb }}</p>
        <div class="qc__places">
          @for (l of places(); track l.slug) {
            <a class="qc__place" [routerLink]="['/malta/locations', l.slug]">
              <img [src]="l.thumb ?? l.img" [alt]="l.title" width="76" height="76" loading="lazy" />
              <span>{{ l.title }}</span>
            </a>
          }
        </div>
        <p class="qc__reward" [class.is-done]="q.done">
          @if (q.done) {
            <app-icon name="check" [size]="15" [stroke]="2.6" /> Done{{ q.together ? ' together' : '' }}: +{{ q.xp }} XP. A new quest starts on Monday.
          } @else if (q.together) {
            <app-icon name="users" [size]="15" [stroke]="2.2" /> Go with a mate, tag them in your photo by Sunday: +{{ q.xp }} XP each once it is approved and they say yes
          } @else {
            <app-icon name="camera" [size]="15" [stroke]="2.2" /> Your photo from one of them by Sunday: +{{ q.xp }} XP once it is approved
          }
        </p>
      </section>
    }
  `,
  styles: [`
    :host { display: block; }
    .qc {
      display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 20px;
      background: var(--color-charcoal); color: #fff; box-shadow: 0 8px 24px rgba(21, 23, 28, 0.16);
    }
    .qc__kicker {
      display: inline-flex; align-items: center; gap: 6px; margin: 0;
      font-size: 11.5px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-primary);
    }
    .qc__together {
      display: inline-flex; align-items: center; gap: 4px; margin-left: 4px; padding: 2px 8px; border-radius: 999px;
      background: rgba(244, 169, 34, 0.16); letter-spacing: 0.08em;
    }
    .qc__title { margin: 0; font-size: 20px; font-weight: 800; line-height: 1.2; letter-spacing: -0.01em; }
    .qc__blurb { margin: 0; font-size: 13.5px; line-height: 1.45; color: rgba(255, 255, 255, 0.78); }
    .qc__places {
      display: flex; gap: 10px; margin: 4px -16px 0; padding: 0 16px 2px; overflow-x: auto; scrollbar-width: none;
      &::-webkit-scrollbar { display: none; }
    }
    .qc__place {
      flex: 0 0 76px; display: flex; flex-direction: column; gap: 5px; color: #fff; text-decoration: none;
      img { width: 76px; height: 76px; border-radius: 14px; object-fit: cover; background: rgba(255, 255, 255, 0.08); }
      span { font-size: 11.5px; font-weight: 600; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    }
    .qc__reward {
      display: inline-flex; align-items: center; gap: 7px; align-self: flex-start; margin: 4px 0 0; padding: 8px 12px; border-radius: 999px;
      background: var(--color-primary); color: var(--color-charcoal); font-size: 12.5px; font-weight: 700; line-height: 1.3;
      &.is-done { background: rgba(255, 255, 255, 0.1); color: #fff; app-icon { color: var(--color-primary); } }
    }
  `],
})
export class QuestCardComponent {
  readonly community = inject(CommunityService);
  private readonly auth = inject(AuthService);

  readonly places = computed(() =>
    (this.community.quest()?.slugs ?? []).map(s => BY_SLUG.get(s)).filter((l): l is Location => !!l));

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    // Per account: "done" is the signed-in explorer's.
    effect(() => { this.auth.userId(); untracked(() => void this.community.loadQuest()); });
  }

  // Coming back to a tab left open over Sunday night: loadQuest reloads only when the loaded week has ended.
  @HostListener('document:visibilitychange')
  onVisible(): void {
    if (document.visibilityState === 'visible') void this.community.loadQuest();
  }
}
