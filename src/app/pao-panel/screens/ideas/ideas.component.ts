import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutosizeDirective } from '@booking/ui/textarea/autosize.directive';
import { localDay, safeUrl, shortDate } from '../../pao-panel.format';
import { PaoIdea, PaoIdeaStatus } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { PaoCommandStatusComponent } from '../../ui/pao-command-status.component';
import { PaoEmptyComponent } from '../../ui/pao-empty.component';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoScreenHeadComponent } from '../../ui/pao-screen-head.component';

type Filter = 'all' | PaoIdeaStatus;
type Vote = 'up' | 'down';

const STATUS_LABELS: Record<PaoIdeaStatus, string> = {
  new: 'Nueva',
  liked: 'Te gustó',
  disliked: 'No te gustó',
  made: 'Hecha',
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'new', label: 'Nuevas' },
  { value: 'liked', label: 'Te gustaron' },
  { value: 'disliked', label: 'No te gustaron' },
  { value: 'made', label: 'Hechas' },
];

/**
 * Ideas: what Claude proposes to film or post, with the reasoning and how to do it. A thumb up
 * or down (plus an optional reason) is sent back as idea_feedback, which is how the next ideas
 * get better.
 */
@Component({
  selector: 'app-pao-ideas',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, AutosizeDirective, PaoCommandStatusComponent, PaoEmptyComponent, PaoIconComponent, PaoScreenHeadComponent],
  templateUrl: './ideas.component.html',
  styleUrl: './ideas.component.scss',
})
export class IdeasComponent {
  protected readonly panel = inject(PaoPanelService);

  protected readonly filters = FILTERS;
  protected readonly filter = signal<Filter>('all');
  protected readonly safeUrl = safeUrl;

  /** The card whose reason box is open, and which thumb opened it. */
  protected readonly voting = signal<{ id: string; vote: Vote } | null>(null);
  protected readonly reason = signal('');

  private readonly all = computed<PaoIdea[]>(() => {
    const list = [...(this.panel.state()?.ideas ?? [])];
    return list.sort((a, b) => (localDay(b.date) ?? 0) - (localDay(a.date) ?? 0));
  });

  protected readonly ideas = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.all() : this.all().filter(i => (i.status ?? 'new') === f);
  });

  protected readonly counts = computed(() => {
    const counts: Record<Filter, number> = { all: this.all().length, new: 0, liked: 0, disliked: 0, made: 0 };
    for (const i of this.all()) counts[i.status ?? 'new']++;
    return counts;
  });

  protected statusOf(i: PaoIdea): PaoIdeaStatus {
    return i.status ?? 'new';
  }

  protected statusLabel(i: PaoIdea): string {
    return STATUS_LABELS[this.statusOf(i)];
  }

  protected date(i: PaoIdea): string {
    return shortDate(localDay(i.date));
  }

  protected refLabel(url: string, label: string | undefined): string {
    return label?.trim() || url.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0];
  }

  // ── Voting ───────────────────────────────────────────────────────────────────

  protected openVote(i: PaoIdea, vote: Vote): void {
    this.voting.set({ id: i.id, vote });
    this.reason.set('');
  }

  protected cancelVote(): void {
    this.voting.set(null);
    this.reason.set('');
  }

  protected async sendVote(i: PaoIdea): Promise<void> {
    const v = this.voting();
    if (!v || v.id !== i.id) return;
    const ok = await this.panel.ideaFeedback(i.id, v.vote, this.reason().trim());
    if (ok) this.cancelVote();
  }
}
