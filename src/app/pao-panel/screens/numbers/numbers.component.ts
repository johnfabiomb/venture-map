import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { dayTime, localDay, num, relativeTime, safeUrl, shortDate, toMs } from '../../pao-panel.format';
import { PaoPlatform, PaoPost } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { PaoEmptyComponent } from '../../ui/pao-empty.component';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoScreenHeadComponent } from '../../ui/pao-screen-head.component';
import { PaoSparklineComponent } from '../../ui/pao-sparkline.component';

const PLATFORMS: { id: PaoPlatform; label: string }[] = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
];

const BAR_DAYS = 14;
const POSTS_SHOWN = 10;

interface FollowerCard {
  id: PaoPlatform;
  label: string;
  count: number;
  series: number[];
  change: string;
  up: boolean;
}

interface Bar { key: string; n: number; pct: number; day: string; title: string; }

/**
 * Números: followers per platform with a small trend line, today's invitations against the
 * goal, and the posts that did best. Everything is read from the snapshot; nothing here is
 * computed from anything the Mac did not send.
 */
@Component({
  selector: 'app-pao-numbers',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoEmptyComponent, PaoIconComponent, PaoScreenHeadComponent, PaoSparklineComponent],
  templateUrl: './numbers.component.html',
  styleUrl: './numbers.component.scss',
})
export class NumbersComponent {
  protected readonly panel = inject(PaoPanelService);

  protected readonly num = num;
  protected readonly safeUrl = safeUrl;
  protected readonly showAllPosts = signal(false);

  private readonly stats = computed(() => this.panel.state()?.stats);
  protected readonly invites = computed(() => this.panel.state()?.invites);

  protected readonly updated = computed(() => {
    const at = toMs(this.stats()?.updated_at);
    return at === null ? '' : `Actualizado ${relativeTime(at, this.panel.now())}`;
  });

  protected readonly followers = computed<FollowerCard[]>(() => {
    const stats = this.stats();
    if (!stats) return [];
    const days = [...(stats.followers_by_day ?? [])].sort((a, b) => (localDay(a.day) ?? 0) - (localDay(b.day) ?? 0));

    return PLATFORMS.flatMap(({ id, label }) => {
      const series = days.map(d => d[id]).filter((n): n is number => typeof n === 'number');
      const now = stats.followers?.[id] ?? series[series.length - 1];
      if (now === undefined) return [];

      const delta = series.length >= 2 ? series[series.length - 1] - series[0] : 0;
      const change = series.length < 2 ? ''
        : delta === 0 ? `Sin cambios en ${series.length} días`
        : `${delta > 0 ? '+' : '-'}${num(Math.abs(delta))} en ${series.length} días`;
      return [{ id, label, count: now, series, change, up: delta >= 0 }];
    });
  });

  // ── Invitations ──────────────────────────────────────────────────────────────

  protected readonly progress = computed(() => {
    const i = this.invites();
    const today = i?.today ?? 0;
    const goal = i?.goal ?? 0;
    return { today, goal, pct: goal > 0 ? Math.min(100, Math.round((today / goal) * 100)) : 0 };
  });

  protected readonly sitting = computed(() => {
    const s = this.invites()?.last_sitting;
    if (!s) return null;
    const at = toMs(s.at);
    const invited = typeof s.invited === 'number' ? `${num(s.invited)} invitaciones` : 'Sin dato de invitaciones';
    const ended = typeof s.stopped === 'string' && s.stopped.trim() !== '' ? `Se detuvo: ${s.stopped.trim()}`
      : s.stopped === true ? 'Se detuvo antes de terminar' : 'Terminó completa';
    return { when: at === null ? '' : dayTime(at, this.panel.now()), invited, ended };
  });

  protected readonly bars = computed<Bar[]>(() => {
    const days = [...(this.invites()?.by_day ?? [])]
      .sort((a, b) => (localDay(a.day) ?? 0) - (localDay(b.day) ?? 0))
      .slice(-BAR_DAYS);
    const max = Math.max(1, ...days.map(d => d.n));
    return days.map(d => {
      const ms = localDay(d.day);
      return {
        key: d.day,
        n: d.n,
        pct: d.n > 0 ? Math.max(4, Math.round((d.n / max) * 100)) : 0,
        day: ms === null ? '' : String(new Date(ms).getDate()),
        title: `${shortDate(ms)}: ${num(d.n)}`,
      };
    });
  });

  // ── Posts ────────────────────────────────────────────────────────────────────

  private readonly sortedPosts = computed<PaoPost[]>(() =>
    [...(this.stats()?.posts ?? [])].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)));

  protected readonly posts = computed(() =>
    this.showAllPosts() ? this.sortedPosts() : this.sortedPosts().slice(0, POSTS_SHOWN));

  protected readonly hiddenPosts = computed(() => Math.max(0, this.sortedPosts().length - POSTS_SHOWN));

  protected published(p: PaoPost): string {
    return shortDate(localDay(p.published));
  }

  protected caption(p: PaoPost): string {
    return p.caption?.trim() || 'Sin texto';
  }
}
