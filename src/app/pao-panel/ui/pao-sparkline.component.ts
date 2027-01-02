import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const W = 100;
const H = 32;
const PAD = 3;

/**
 * A small line chart (with a soft area under it) drawn as one inline SVG path. It scales to
 * the width of its container; `vector-effect: non-scaling-stroke` keeps the line thickness
 * constant while the drawing is stretched.
 */
@Component({
  selector: 'app-pao-sparkline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shape(); as s) {
      <svg [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="none" role="img" [attr.aria-label]="label()">
        <path class="area" [attr.d]="s.area" />
        <path class="line" [attr.d]="s.line" />
      </svg>
    }
  `,
  styles: [`
    :host { display: block; }
    svg { display: block; width: 100%; height: 56px; overflow: visible; }
    .line { fill: none; stroke: currentColor; stroke-width: 2; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; }
    .area { fill: currentColor; opacity: 0.1; stroke: none; }
  `],
})
export class PaoSparklineComponent {
  readonly values = input.required<number[]>();
  readonly label = input('Evolución');
  protected readonly w = W;
  protected readonly h = H;

  protected readonly shape = computed(() => {
    const v = this.values();
    if (v.length < 2) return null;
    const min = Math.min(...v);
    const max = Math.max(...v);
    const span = max - min || 1;
    const x = (i: number): number => (i / (v.length - 1)) * W;
    // A flat series draws a flat line in the middle, not along the floor.
    const y = (n: number): number => max === min ? H / 2 : H - PAD - ((n - min) / span) * (H - PAD * 2);
    const points = v.map((n, i) => `${x(i).toFixed(2)} ${y(n).toFixed(2)}`);
    const line = `M${points.join(' L')}`;
    return { line, area: `${line} L${W} ${H} L0 ${H} Z` };
  });
}
