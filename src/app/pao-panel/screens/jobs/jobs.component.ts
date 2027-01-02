import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { dayTime, relativeTime, toMs } from '../../pao-panel.format';
import { PaoHealthLevel, PaoJob, PaoJobState } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { PaoCommandStatusComponent } from '../../ui/pao-command-status.component';
import { PaoEmptyComponent } from '../../ui/pao-empty.component';
import { PaoHealthCardComponent } from '../../ui/pao-health-card.component';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoScreenHeadComponent } from '../../ui/pao-screen-head.component';

const STATE_LABELS: Record<PaoJobState, string> = {
  idle: 'Inactivo',
  running: 'Corriendo',
  waiting: 'Esperando',
  failed: 'Falló',
};

/** Which traffic-light colour each state gets (idle has no colour: nothing to see). */
const STATE_LEVEL: Record<PaoJobState, PaoHealthLevel> = {
  idle: 'unknown',
  running: 'ok',
  waiting: 'warn',
  failed: 'bad',
};

/**
 * Trabajos: the scheduled jobs Claude runs on the Mac (answering comments, inviting people,
 * collecting numbers...). Each can be paused, resumed, or run right now. Like every button in
 * the panel these are commands: the Mac does them and reports back on the row.
 */
@Component({
  selector: 'app-pao-jobs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoCommandStatusComponent, PaoEmptyComponent, PaoHealthCardComponent, PaoIconComponent, PaoScreenHeadComponent],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss',
})
export class JobsComponent {
  protected readonly panel = inject(PaoPanelService);

  protected readonly jobs = computed<PaoJob[]>(() => this.panel.state()?.jobs ?? []);

  protected stateOf(job: PaoJob): PaoJobState {
    return job.state ?? 'idle';
  }

  protected stateLabel(job: PaoJob): string {
    return STATE_LABELS[this.stateOf(job)];
  }

  protected level(job: PaoJob): PaoHealthLevel {
    return job.paused ? 'unknown' : STATE_LEVEL[this.stateOf(job)];
  }

  protected lastRun(job: PaoJob): string {
    const at = toMs(job.last_run);
    return at === null ? 'Todavía no ha corrido' : relativeTime(at, this.panel.now());
  }

  protected nextRun(job: PaoJob): string {
    return dayTime(toMs(job.next_run), this.panel.now());
  }

  /** A job waiting on the Mac to take a command cannot be pushed again meanwhile. */
  protected busy(job: PaoJob): boolean {
    return this.panel.latestCommand('job', job.id)?.status === 'new';
  }

  protected togglePause(job: PaoJob): Promise<boolean> {
    return this.panel.jobCommand(job.paused ? 'job_resume' : 'job_pause', job.id);
  }

  protected runNow(job: PaoJob): Promise<boolean> {
    return this.panel.jobCommand('job_run', job.id);
  }
}
