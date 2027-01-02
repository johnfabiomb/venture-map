import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Line icons for the Pao panel, as inline SVG paths (24 x 24 grid, 1.8 stroke). One component
 * instead of a font or an emoji: they inherit `currentColor`, stay crisp at any size, and need
 * no extra request. Add a name to the map to add an icon.
 */
/** Two arrows chasing each other: "run now" and "reload" are the same picture. */
const CYCLE = ['M4 12a8 8 0 0 1 13.7-5.7L20 8.5', 'M20 4v4.5h-4.5', 'M20 12a8 8 0 0 1-13.7 5.7L4 15.5', 'M4 20v-4.5h4.5'] as const;

const ICONS = {
  instagram: [
    'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z',
    'M16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2z',
    'M17.5 6.5h.01',
  ],
  facebook: ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'],
  comment: [
    'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z',
    'M8 10h8', 'M8 14h5',
  ],
  sparkle: [
    'M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z',
    'M19 16v4', 'M17 18h4',
  ],
  bulb: [
    'M9 18h6', 'M10 21h4',
    'M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  ],
  clock: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'M12 7v5l3 2'],
  chart: ['M5 21V11', 'M12 21V4', 'M19 21v-7'],
  stop: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'M9 9h6v6H9z'],
  pause: ['M8 5v14', 'M16 5v14'],
  play: ['M7 4l13 8-13 8z'],
  run: CYCLE,
  refresh: CYCLE,
  'thumb-up': [
    'M7 10v12',
    'M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z',
  ],
  'thumb-down': [
    'M17 14V2',
    'M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z',
  ],
  external: ['M14 4h6v6', 'M20 4l-9 9', 'M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  x: ['M6 6l12 12', 'M18 6L6 18'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  image: ['M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', 'M4 16l5-5 4 4 2.5-2.5L20 17', 'M9 8.5h.01'],
  'chevron-down': ['M6 9l6 6 6-6'],
  'chevron-right': ['M9 6l6 6-6 6'],
  'arrow-left': ['M19 12H5', 'M11 6l-6 6 6 6'],
  send: ['M22 2 11 13', 'M22 2l-7 20-4-9-9-4z'],
  user: ['M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1', 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'],
  logout: ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'M16 17l5-5-5-5', 'M21 12H9'],
  alert: ['M12 3l10 18H2z', 'M12 10v4.5', 'M12 18h.01'],
  info: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'M12 11v5', 'M12 8h.01'],
  pulse: ['M3 12h4l3-8 4 16 3-8h4'],
  users: [
    'M17 21v-1a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v1', 'M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'M21 21v-1a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8',
  ],
  eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
} as const;

export type PaoIconName = keyof typeof ICONS;

@Component({
  selector: 'app-pao-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"
         [attr.width]="size()" [attr.height]="size()">
      @for (d of paths(); track $index) { <path [attr.d]="d" /> }
    </svg>
  `,
  styles: [`
    :host { display: inline-flex; flex: none; line-height: 0; }
    svg { display: block; }
  `],
})
export class PaoIconComponent {
  readonly name = input.required<PaoIconName>();
  readonly size = input(20);
  protected readonly paths = computed(() => ICONS[this.name()]);
}
