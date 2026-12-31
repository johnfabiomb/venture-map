// Bottom sheet behind the "..." button of a post, used by explorers, passport, place-community and
// spot-page. Which choices show (delete, report) is decided by the parent from who owns the post;
// the fixed list of report reasons below is sent as free text to CommunityService.report by the
// parent. This component only emits deleted / reported(reason) / closed and holds no data.
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from '@map/ui/icon/icon.component';
import { OnTopDirective } from '@map/ui/on-top/on-top.directive';
import { PostType } from '@map/core/models';

/** The "..." sheet on a post: delete your own (or any, as admin), report someone else's. */
@Component({
  selector: 'app-post-menu',
  standalone: true,
  imports: [IconComponent, OnTopDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pm" appOnTop (click)="closed.emit()">
      <div class="pm__sheet" (click)="$event.stopPropagation()" role="menu">
        @switch (step()) {
          @case ('menu') {
            @if (canDelete()) {
              <button class="pm__item pm__item--danger" (click)="step.set('delete')"><app-icon name="trash" [size]="17" /> Delete {{ word() }}</button>
            }
            @if (canReport()) {
              <button class="pm__item" (click)="step.set('report')"><app-icon name="flag" [size]="17" /> Report {{ word() }}</button>
            }
          }
          @case ('delete') {
            <p class="pm__q">Delete this {{ word() }} for good?</p>
            <button class="pm__item pm__item--danger" (click)="deleted.emit()">Delete</button>
          }
          @case ('report') {
            <p class="pm__q">What's wrong with it?</p>
            @for (r of reasons; track r) {
              <button class="pm__item" (click)="reported.emit(r)">{{ r }}</button>
            }
          }
        }
        <button class="pm__item pm__item--cancel" (click)="closed.emit()">Cancel</button>
      </div>
    </div>
  `,
  styles: [`
    .pm { position: fixed; inset: 0; z-index: 9600; background: rgba(0,0,0,0.4); display: flex; align-items: flex-end; justify-content: center; }
    .pm__sheet {
      width: 100%; max-width: 420px; background: #fff; border-radius: 16px 16px 0 0;
      padding: 10px 12px calc(12px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 4px;
      animation: pmUp 0.18s ease;
    }
    @keyframes pmUp { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
    .pm__q { margin: 6px 6px 4px; font-size: 14px; font-weight: 600; color: var(--color-text-base); }
    .pm__item {
      display: flex; align-items: center; gap: 10px; width: 100%; min-height: 46px; padding: 0 14px;
      border: none; border-radius: 12px; background: var(--color-bg-light); color: var(--color-text-base);
      font-size: 14px; font-weight: 500; cursor: pointer; text-align: left;
    }
    .pm__item--danger { color: var(--color-danger); }
    .pm__item--cancel { justify-content: center; background: none; color: var(--color-text-muted); margin-top: 2px; }
  `],
})
export class PostMenuComponent {
  readonly noun = input<PostType>('photo');
  /** What the post is called on the menu: a photo of a spot is just a photo there. */
  readonly word = computed(() => (this.noun() === 'spot_photo' ? 'photo' : this.noun()));
  readonly canDelete = input(false);
  readonly canReport = input(false);

  readonly deleted = output<void>();
  readonly reported = output<string>();
  readonly closed = output<void>();

  readonly step = signal<'menu' | 'delete' | 'report'>('menu');
  readonly reasons = ['Spam or advertising', 'Not about this place', 'Offensive or unsafe', 'Someone else\'s photo'];
}
