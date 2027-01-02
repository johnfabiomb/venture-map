import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ReloadTarget } from '../pao-panel.service';
import { PaoReloadButtonComponent } from './pao-reload-button.component';

/**
 * The top of every screen: its title, one line saying what it is for, and on the right the reload
 * button (plus any extra button the screen projects in, like "Nuevo chat").
 */
@Component({
  selector: 'app-pao-screen-head',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoReloadButtonComponent],
  template: `
    <header class="head">
      <div class="head__text">
        <h1 class="head__title">{{ title() }}</h1>
        @if (sub()) { <p class="head__sub">{{ sub() }}</p> }
      </div>
      <div class="head__actions">
        <ng-content />
        <app-pao-reload [target]="reload()" />
      </div>
    </header>
  `,
  styles: [`
    :host { display: block; }
    .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    .head__text { flex: 1; min-width: 0; }
    .head__title { margin: 0; font-size: 18px; font-weight: 700; color: var(--color-text-base); }
    .head__sub { margin: 2px 0 0; font-size: 13.5px; line-height: 1.4; color: var(--color-text-muted); }
    .head__actions { display: flex; align-items: center; gap: 8px; flex: none; }
  `],
})
export class PaoScreenHeadComponent {
  readonly title = input.required<string>();
  readonly sub = input('');
  /** What the reload button asks the Mac for on this screen. */
  readonly reload = input.required<ReloadTarget>();
}
