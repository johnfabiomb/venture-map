// Used by place-community (read and give a review), the explorers feed and the admin moderation
// list. Pure input/output: the value comes from the parent and a tap only emits `picked`; the
// rating itself is saved by CommunityService (RPC) in the parent, never here.
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IconComponent } from '@map/ui/icon/icon.component';

/**
 * Five stars, either showing a rating (`[value]`, rounded to the nearest whole star)
 * or offering one (`[editable]="true"`, `(picked)`). The parent owns the value, so a
 * tap the parent refuses (a guest asked to sign in first) never lights the stars.
 */
@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (editable()) {
      <span class="stars stars--edit" role="radiogroup" aria-label="Your rating">
        @for (n of five; track n) {
          <button type="button" class="star" [class.on]="n <= shown()" (click)="picked.emit(n)"
                  role="radio" [attr.aria-checked]="n === shown()" [attr.aria-label]="n + (n === 1 ? ' star' : ' stars')">
            <app-icon name="star" [size]="size()" [filled]="n <= shown()" [stroke]="1.6" />
          </button>
        }
      </span>
    } @else {
      <span class="stars" role="img" [attr.aria-label]="label()">
        @for (n of five; track n) {
          <span class="star" [class.on]="n <= shown()"><app-icon name="star" [size]="size()" [filled]="n <= shown()" [stroke]="1.6" /></span>
        }
      </span>
    }
  `,
  styles: [`
    :host { display: inline-flex; }
    .stars { display: inline-flex; gap: 2px; }
    .star { display: inline-flex; color: var(--color-border); }
    .star.on { color: var(--color-primary); }
    button.star {
      border: none; background: none; padding: 4px; margin: -2px; cursor: pointer;
      -webkit-tap-highlight-color: transparent; transition: transform var(--transition);
    }
    button.star:active { transform: scale(0.88); }
    .stars--edit { gap: 6px; }
  `],
})
export class StarRatingComponent {
  readonly value    = input<number>(0);
  readonly editable = input(false);
  readonly size     = input(14);
  readonly picked   = output<number>();

  readonly five = [1, 2, 3, 4, 5];
  readonly shown = computed(() => Math.round(this.value() ?? 0));
  readonly label = computed(() => `${this.value() ?? 0} out of 5 stars`);
}
