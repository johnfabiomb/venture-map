// A tappable place row (thumbnail, name, difficulty / island / hidden-gem badges). Used by
// saved-places and the shared trip page. Input is a Location from assets/locations.json; a tap goes
// to /malta/locations/<slug>, carrying backTo so the place page's back button returns here.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location } from '@map/core/models';
import { difficultyColor, getIslandLabel } from '@map/core/utils/location-filter.util';

/** One place in a list of places (saved, a shared trip): thumbnail, name and its badges, linking to the place. */
@Component({
  selector: 'app-place-row',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="pr" [routerLink]="['/malta/locations', location().slug]" [queryParams]="backTo() ? { backTo: backTo() } : null">
      <img class="pr__thumb" [src]="location().thumb ?? location().img" [alt]="location().title" loading="lazy">
      <span class="pr__info">
        <span class="pr__title">{{ location().title }}</span>
        <span class="pr__badges">
          <span class="badge" [style.background]="color()">{{ location().difficulty }}</span>
          @if (island()) { <span class="badge badge--island">{{ island() }}</span> }
          @if (location().hidden) { <span class="badge badge--hidden">hidden gem</span> }
        </span>
      </span>
      <ng-content />
    </a>
  `,
  styles: [`
    :host { display: block; }
    .pr {
      display: flex; gap: 12px; align-items: center; padding: 10px;
      background: var(--color-bg); border-radius: var(--radius-lg); border: 1px solid rgba(0, 0, 0, 0.06);
      color: inherit; text-decoration: none; cursor: pointer;
      transition: box-shadow var(--transition), transform var(--transition);
      &:active { transform: scale(0.99); }
      @media (hover: hover) { &:hover { box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1); transform: translateY(-1px); } }
    }
    .pr__thumb { width: 72px; height: 72px; border-radius: var(--radius-md); object-fit: cover; flex-shrink: 0; background: var(--color-border); }
    .pr__info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
    .pr__title { font-size: 14px; font-weight: 600; color: var(--color-text-base); line-height: 1.3; }
    .pr__badges { display: flex; flex-wrap: wrap; gap: 5px; }
  `],
})
export class PlaceRowComponent {
  readonly location = input.required<Location>();
  /** Where the place page's back button returns to. */
  readonly backTo = input<string | null>(null);

  readonly color = computed(() => difficultyColor(this.location().difficulty));
  readonly island = computed(() => getIslandLabel(this.location()));
}
