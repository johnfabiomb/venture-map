// Full-screen viewer for explorers' photos, used by the explorers feed, passport pages and
// place-community. The parent passes the photo list and the index and owns every action: like,
// the "..." menu and delete are outputs, so this component reads and writes no data itself. The
// caption is user text, shown as an interpolation (never innerHTML) with its line breaks kept.
import { ChangeDetectionStrategy, Component, HostListener, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlacePhoto } from '@map/core/models';
import { IconComponent } from '@map/ui/icon/icon.component';
import { PostAuthorComponent } from '@map/features/community/post-author/post-author.component';
import { OnTopDirective } from '@map/ui/on-top/on-top.directive';
import { WithLineComponent } from '@map/features/community/with-line/with-line.component';

/**
 * One explorer photo, full screen, with its author, who they were with, caption and like. Swipe-free on
 * purpose: arrows and keys move through the set, Escape or the backdrop closes it.
 */
@Component({
  selector: 'app-photo-viewer',
  standalone: true,
  imports: [IconComponent, PostAuthorComponent, RouterLink, OnTopDirective, WithLineComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pv" appOnTop (click)="closed.emit()" role="dialog" aria-modal="true" aria-label="Explorer photo">
      <button class="pv__close" (click)="closed.emit()" aria-label="Close"><app-icon name="close" [size]="20" /></button>
      @if (photos().length > 1) {
        <button class="pv__nav pv__nav--prev" (click)="step(-1, $event)" aria-label="Previous photo"><app-icon name="back" [size]="22" /></button>
        <button class="pv__nav pv__nav--next" (click)="step(1, $event)" aria-label="Next photo"><app-icon name="forward" [size]="22" /></button>
      }
      @if (photo(); as p) {
        <img class="pv__img" [src]="p.url" [alt]="p.caption || 'Photo by ' + p.author.name" (click)="$event.stopPropagation()">
        <div class="pv__bar" (click)="$event.stopPropagation()">
          <app-post-author [author]="p.author" [at]="p.createdAt" />
          @if (p.with.length) { <app-with-line [people]="p.with" (opened)="closed.emit()" /> }
          @if (placeTitle()) {
            <a class="pv__place" [routerLink]="['/malta/locations', p.slug]" (click)="closed.emit()">
              <app-icon name="pin" [size]="12" /> {{ placeTitle() }}
            </a>
          }
          @if (p.caption) { <p class="pv__caption">{{ p.caption }}</p> }
          <div class="pv__actions">
            @if (p.author.id !== myId()) {
              <button class="pv__like" [class.on]="p.liked" (click)="liked.emit(p)" [attr.aria-pressed]="p.liked" [attr.aria-label]="p.liked ? 'Unlike' : 'Like'">
                <app-icon name="heart" [size]="17" [filled]="p.liked" /> {{ p.likeCount || '' }}
              </button>
            } @else if (p.likeCount) {
              <span class="pv__like on" [attr.aria-label]="p.likeCount + ' likes'"><app-icon name="heart" [size]="17" [filled]="true" /> {{ p.likeCount }}</span>
            }
            <span class="pv__count">{{ index() + 1 }} / {{ photos().length }}</span>
            <button class="pv__more" (click)="menu.emit(p)" aria-label="More"><app-icon name="more" [size]="18" /></button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .pv {
      position: fixed; inset: 0; z-index: 9500;
      background: rgba(10, 11, 14, 0.94);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 56px 12px 12px; animation: pvIn 0.16s ease;
    }
    @keyframes pvIn { from { opacity: 0; } to { opacity: 1; } }
    .pv__img { max-width: 100%; max-height: calc(100dvh - 210px); object-fit: contain; border-radius: 6px; }
    .pv__close, .pv__nav {
      position: absolute; border: none; color: #fff; background: rgba(255,255,255,0.12);
      width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
    }
    .pv__close { top: 12px; right: 12px; }
    .pv__nav { top: 50%; transform: translateY(-50%); }
    .pv__nav--prev { left: 10px; } .pv__nav--next { right: 10px; }
    .pv__bar {
      width: 100%; max-width: 520px; margin-top: 12px; padding: 12px 14px;
      background: #fff; border-radius: 14px; display: flex; flex-direction: column; gap: 8px;
    }
    .pv__place { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; color: var(--color-primary-deep); text-decoration: none; }
    .pv__caption { margin: 0; font-size: 13.5px; line-height: 1.45; color: var(--color-text-secondary); white-space: pre-line; }
    .pv__actions { display: flex; align-items: center; justify-content: space-between; }
    .pv__like, .pv__more {
      border: none; background: var(--color-bg-muted); color: var(--color-text-secondary);
      height: 34px; min-width: 34px; padding: 0 12px; border-radius: 999px;
      display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .pv__more { padding: 0; justify-content: center; }
    .pv__like.on { color: #d6336c; background: #fdeef3; }
    .pv__count { font-size: 12px; color: var(--color-text-muted); }
  `],
})
export class PhotoViewerComponent {
  readonly photos = input.required<PlacePhoto[]>();
  readonly index = input(0);
  /** Shown as a link back to the place (the feed shows photos of many places). */
  readonly placeTitle = input<string | null>(null);
  /** The viewer's own photos show their likes but cannot be liked. */
  readonly myId = input<string | null>(null);

  readonly indexChange = output<number>();
  readonly closed = output<void>();
  readonly liked = output<PlacePhoto>();
  readonly menu = output<PlacePhoto>();

  readonly photo = computed(() => this.photos()[this.index()] ?? null);

  step(by: number, e?: Event): void {
    e?.stopPropagation();
    const n = this.photos().length;
    if (n) this.indexChange.emit((this.index() + by + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.closed.emit();
    else if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }
}
