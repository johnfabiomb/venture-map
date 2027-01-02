import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MdInline, parseMarkdown } from '../pao-markdown';

/** One run of inline markdown (text, bold, italic, code, link). Renders nothing but its children. */
@Component({
  selector: 'app-pao-inline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // No whitespace around the interpolations: this renders inside running text, and a stray
  // space would show up between "(" and a bold word.
  template: `@for (p of parts(); track $index) {
    @switch (p.kind) {
      @case ('bold') { <strong>{{ p.text }}</strong> }
      @case ('italic') { <em>{{ p.text }}</em> }
      @case ('code') { <code>{{ p.text }}</code> }
      @case ('link') { <a [href]="p.href" target="_blank" rel="noopener noreferrer">{{ p.text }}</a> }
      @default { <ng-container>{{ p.text }}</ng-container> }
    }
  }`,
  styles: [`
    :host { display: contents; }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.92em; padding: 1px 5px; border-radius: 4px; background: var(--color-bg-muted); }
    a { color: var(--color-info); text-decoration: underline; text-underline-offset: 2px; overflow-wrap: anywhere; }
  `],
})
export class PaoInlineComponent {
  readonly parts = input.required<MdInline[]>();
}

/** A message body: basic markdown, long ones folded behind "Ver más". */
@Component({
  selector: 'app-pao-md',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoInlineComponent],
  template: `
    <div class="md" [class.md--clamped]="folded()">
      @for (b of blocks(); track $index) {
        @switch (b.kind) {
          @case ('p') { <p><app-pao-inline [parts]="b.inline" /></p> }
          @case ('h') { <p class="md__h"><app-pao-inline [parts]="b.inline" /></p> }
          @case ('ul') { <ul>@for (item of b.items; track $index) { <li><app-pao-inline [parts]="item" /></li> }</ul> }
          @case ('ol') { <ol>@for (item of b.items; track $index) { <li><app-pao-inline [parts]="item" /></li> }</ol> }
          @case ('pre') { <pre>{{ b.text }}</pre> }
        }
      }
    </div>
    @if (long()) {
      <button type="button" class="more" [attr.aria-expanded]="expanded()" (click)="expanded.set(!expanded())">
        {{ expanded() ? 'Ver menos' : 'Ver más' }}
      </button>
    }
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .md { font-size: 14px; line-height: 1.5; overflow-wrap: anywhere; }
    .md > :first-child { margin-top: 0; }
    .md > :last-child { margin-bottom: 0; }
    p { margin: 0 0 8px; white-space: pre-line; }
    .md__h { font-weight: 700; }
    ul, ol { margin: 0 0 8px; padding-left: 20px; }
    li { margin-bottom: 2px; }
    pre { margin: 0 0 8px; padding: 8px 10px; border-radius: var(--radius-md); background: var(--color-bg-muted); overflow-x: auto; font-size: 12.5px; }
    .md--clamped { max-height: 10.5em; overflow: hidden; -webkit-mask-image: linear-gradient(#000 65%, transparent); mask-image: linear-gradient(#000 65%, transparent); }
    .more { margin-top: 4px; padding: 6px 0; min-height: 32px; border: 0; background: none; color: var(--color-info); font-size: 13px; font-weight: 600; cursor: pointer; }
  `],
})
export class PaoMarkdownComponent {
  readonly text = input.required<string>();
  protected readonly expanded = signal(false);
  protected readonly blocks = computed(() => parseMarkdown(this.text()));
  /** Folded behind "Ver más" past about 520 characters or 9 lines. */
  protected readonly long = computed(() => this.text().length > 520 || this.text().split('\n').length > 9);
  protected readonly folded = computed(() => this.long() && !this.expanded());
}
