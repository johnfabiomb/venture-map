import { ChangeDetectionStrategy, Component, OnInit, computed, inject, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { locations } from '@assets/locations.json';
import { FeedItem, Location } from '@map/core/models';
import { CommunityService } from '@map/core/services/community.service';
import { IconComponent } from '@map/ui/icon/icon.component';
import { StarRatingComponent } from '@map/ui/star-rating/star-rating.component';

type QueueItem = FeedItem & { hidden: boolean; reports: number };

/** What the explorer reads when a photo is not approved and no note is written (the server's default). */
const DEFAULT_NOTE = 'Photos need to show the place itself, taken by you. You are welcome to post another one.';

const TITLES = new Map((locations as Location[]).map(l => [l.slug, l.title]));

/**
 * The admin's view of what explorers post. Photos waiting for approval come first (oldest
 * first): approving one makes it public and counts as the explorer's verified visit, with
 * its XP; not approving removes it and tells them why. Then reported and hidden posts,
 * because three reports hide a post on their own and only a person can decide to bring it
 * back. Deleting takes back the XP the post earned (done server-side in delete_post).
 */
@Component({
  selector: 'app-community-moderation',
  standalone: true,
  imports: [DatePipe, RouterLink, IconComponent, StarRatingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cm">
      <div class="cm__seg" role="group" aria-label="Which posts">
        <button type="button" [class.on]="!showAll()" (click)="showAll.set(false)">Needs a look ({{ flagged().length }})</button>
        <button type="button" [class.on]="showAll()" (click)="showAll.set(true)">All posts ({{ items().length }})</button>
      </div>

      @if (loading()) {
        <p class="cm__note">Loading...</p>
      } @else if (failed()) {
        <p class="cm__note">Could not load the posts. <button type="button" class="cm__link" (click)="load()">Try again</button></p>
      } @else if (!visible().length) {
        <p class="cm__note">{{ showAll() ? 'Nobody has posted yet.' : 'No photos waiting, nothing reported. All clear.' }}</p>
      } @else {
        <ul class="cm__list">
          @for (p of visible(); track p.type + p.id) {
            @if (p.type === 'photo' && p.pending) {
              <li class="cm__item cm__item--waiting">
                <a class="cm__big" [href]="p.url" target="_blank" rel="noopener" title="Open full size">
                  <img [src]="p.url" alt="" loading="lazy" [style.aspect-ratio]="p.width && p.height ? p.width + ' / ' + p.height : null">
                </a>
                <div class="cm__body">
                  <div class="cm__meta">
                    <a [routerLink]="['/malta/locations', p.slug]">{{ title(p.slug) }}</a>
                    <span>{{ p.author.name }} · {{ p.createdAt | date:'d MMM, HH:mm' }}</span>
                  </div>
                  @if (p.caption) { <p class="cm__text">{{ p.caption }}</p> }
                  <div class="cm__flags">
                    <span class="cm__flag cm__flag--wait"><app-icon name="clock" [size]="11" /> Waiting for approval</span>
                    @if (p.reports) { <span class="cm__flag cm__flag--warn"><app-icon name="flag" [size]="11" /> {{ p.reports }} report{{ p.reports === 1 ? '' : 's' }}</span> }
                  </div>
                  @if (rejecting() === p.id) {
                    <label class="cm__why">
                      <span>Tell them why (optional)</span>
                      <textarea rows="3" maxlength="300" [placeholder]="defaultNote" [value]="note()" (input)="note.set($any($event.target).value)"></textarea>
                    </label>
                    <div class="cm__actions">
                      <button type="button" class="cm__btn" [disabled]="busy() === p.id" (click)="rejecting.set(null)">Back</button>
                      <button type="button" class="cm__btn cm__btn--danger" [disabled]="busy() === p.id" (click)="review(p, false)">
                        {{ busy() === p.id ? 'Sending...' : 'Not approved, tell them' }}
                      </button>
                    </div>
                  } @else {
                    <p class="cm__hint">Approving makes it public and counts as their verified visit. A great one can also go in the place's gallery, with their name (+50 XP for them).</p>
                    <div class="cm__actions">
                      <button type="button" class="cm__btn cm__btn--approve" [disabled]="busy() === p.id" (click)="review(p, true)">
                        <app-icon name="check" [size]="14" [stroke]="2.6" /> {{ busy() === p.id ? 'Approving...' : 'Approve' }}
                      </button>
                      <button type="button" class="cm__btn cm__btn--gallery" [disabled]="busy() === p.id" (click)="review(p, true, true)">
                        <app-icon name="sparkles" [size]="14" /> Approve + gallery
                      </button>
                      <button type="button" class="cm__btn" [disabled]="busy() === p.id" (click)="startReject(p)">Not approved</button>
                    </div>
                  }
                </div>
              </li>
            } @else {
            <li class="cm__item" [class.is-hidden]="p.hidden">
              @if (p.type === 'photo') {
                <a class="cm__photo" [href]="p.url" target="_blank" rel="noopener"><img [src]="p.thumbUrl" alt="" loading="lazy"></a>
              }
              <div class="cm__body">
                <div class="cm__meta">
                  <a [routerLink]="['/malta/locations', p.slug]">{{ title(p.slug) }}</a>
                  <span>{{ p.author.name }} · {{ p.createdAt | date:'d MMM, HH:mm' }}</span>
                </div>
                @if (p.type === 'review') {
                  <app-star-rating [value]="p.rating" [size]="13" />
                  @if (p.body) { <p class="cm__text">{{ p.body }}</p> }
                } @else if (p.caption) {
                  <p class="cm__text">{{ p.caption }}</p>
                }
                <div class="cm__flags">
                  @if (p.reports) { <span class="cm__flag cm__flag--warn"><app-icon name="flag" [size]="11" /> {{ p.reports }} report{{ p.reports === 1 ? '' : 's' }}</span> }
                  @if (p.hidden) { <span class="cm__flag">Hidden</span> }
                  @if (p.type === 'photo' && p.featured) { <span class="cm__flag cm__flag--wait"><app-icon name="sparkles" [size]="11" /> In the gallery</span> }
                </div>
                <div class="cm__actions">
                  @if (p.type === 'photo' && !p.hidden) {
                    <button type="button" class="cm__btn" [disabled]="busy() === p.id" (click)="feature(p, !p.featured)">
                      {{ p.featured ? 'Remove from gallery' : 'Add to gallery' }}
                    </button>
                  }
                  <button type="button" class="cm__btn" [disabled]="busy() === p.id" (click)="setHidden(p, !p.hidden)">
                    {{ p.hidden ? 'Show again' : 'Hide' }}
                  </button>
                  <button type="button" class="cm__btn cm__btn--danger" [disabled]="busy() === p.id" (click)="remove(p)">
                    {{ confirming() === p.id ? 'Tap again to delete' : 'Delete' }}
                  </button>
                </div>
              </div>
            </li>
            }
          }
        </ul>
      }
    </div>
  `,
  styles: [`
    .cm { display: flex; flex-direction: column; gap: 12px; padding: 16px; }
    .cm__seg { display: flex; gap: 4px; padding: 3px; border-radius: 999px; background: var(--color-bg-muted); }
    .cm__seg button {
      flex: 1; min-height: 34px; border: none; border-radius: 999px; background: none; cursor: pointer;
      font: inherit; font-size: 12.5px; font-weight: 600; color: var(--color-text-muted);
    }
    .cm__seg button.on { background: var(--color-bg); color: var(--color-text-base); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1); }
    .cm__note { margin: 8px 0; font-size: 13px; color: var(--color-text-muted); }
    .cm__link { border: none; background: none; padding: 0; font: inherit; color: var(--color-primary-deep); font-weight: 600; cursor: pointer; }
    .cm__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
    .cm__item { display: flex; gap: 12px; padding: 12px; border: 1px solid var(--color-border); border-radius: 14px; background: var(--color-bg); }
    .cm__item.is-hidden { background: var(--color-bg-light); }
    .cm__photo img { display: block; width: 72px; height: 72px; border-radius: 10px; object-fit: cover; }
    .cm__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
    .cm__meta { display: flex; flex-direction: column; gap: 1px; font-size: 12px; color: var(--color-text-muted); }
    .cm__meta a { font-size: 13.5px; font-weight: 700; color: var(--color-text-base); text-decoration: none; }
    .cm__text { margin: 0; font-size: 13.5px; line-height: 1.45; color: var(--color-text-secondary); overflow-wrap: anywhere; }
    .cm__flags { display: flex; gap: 6px; }
    .cm__flag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; background: var(--color-bg-muted); font-size: 11px; font-weight: 700; color: var(--color-text-muted); }
    .cm__flag--warn { background: #fdecec; color: #b42318; }
    .cm__actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .cm__btn {
      min-height: 34px; padding: 0 14px; border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-bg);
      font: inherit; font-size: 12.5px; font-weight: 600; color: var(--color-text-base); cursor: pointer;
    }
    .cm__btn--danger { border-color: #f3c4c0; color: #b42318; }
    .cm__btn--approve { display: inline-flex; align-items: center; gap: 6px; border-color: var(--color-primary); background: var(--color-primary); color: var(--color-charcoal); }
    .cm__btn--gallery { display: inline-flex; align-items: center; gap: 6px; border-color: var(--color-primary); color: var(--color-primary-deep); }
    .cm__item--waiting { flex-direction: column; border-color: var(--color-primary); }
    .cm__big { display: block; }
    .cm__big img { display: block; width: 100%; max-height: 340px; object-fit: contain; border-radius: 10px; background: var(--color-bg-muted); }
    .cm__flag--wait { background: #fdf6e7; color: var(--color-primary-deep); }
    .cm__hint { margin: 0; font-size: 12px; color: var(--color-text-muted); }
    .cm__why { display: flex; flex-direction: column; gap: 5px; font-size: 12px; font-weight: 600; color: var(--color-text-secondary); }
    .cm__why textarea {
      box-sizing: border-box; width: 100%; padding: 8px 10px; border: 1px solid var(--color-border); border-radius: 10px;
      font: inherit; font-size: 16px; font-weight: 400; line-height: 1.4; resize: vertical; color: var(--color-text-base);
    }
    .cm__btn:disabled { opacity: 0.55; cursor: progress; }
  `],
})
export class CommunityModerationComponent implements OnInit {
  private readonly community = inject(CommunityService);

  /** How many posts need a look, for the tab badge. */
  readonly flaggedCount = output<number>();

  readonly items      = signal<QueueItem[]>([]);
  readonly loading    = signal(true);
  readonly failed     = signal(false);
  readonly showAll    = signal(false);
  readonly busy       = signal<string | null>(null);
  readonly confirming = signal<string | null>(null);
  /** The waiting photo whose "why not" note is open, and that note. */
  readonly rejecting  = signal<string | null>(null);
  readonly note       = signal('');
  readonly defaultNote = DEFAULT_NOTE;

  readonly flagged = computed(() => this.items().filter(p => this.isWaiting(p) || p.reports > 0 || p.hidden));
  readonly visible = computed(() => (this.showAll() ? this.items() : this.flagged()));

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    this.loading.set(true);
    this.failed.set(false);
    try {
      this.items.set(await this.community.adminQueue());
      this.flaggedCount.emit(this.flagged().length);
    } catch {
      this.failed.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  title(slug: string): string { return TITLES.get(slug) ?? slug; }

  startReject(p: QueueItem): void {
    this.note.set('');
    this.rejecting.set(p.id);
  }

  /**
   * Approve: public, verified visit, XP, and the explorer is told (`feature`: in the place's
   * gallery too). Not approved: removed, and told why.
   */
  async review(p: QueueItem, approve: boolean, feature = false): Promise<void> {
    this.busy.set(p.id);
    try {
      await this.community.adminReviewPhoto(p.id, approve, approve ? '' : this.note().trim(), feature);
      this.rejecting.set(null);
      if (approve) this.items.update(list => list.map(x => (x.id === p.id && x.type === 'photo' ? { ...x, pending: false, featured: feature } as QueueItem : x)));
      else this.items.update(list => list.filter(x => !(x.id === p.id && x.type === 'photo')));
      this.flaggedCount.emit(this.flagged().length);
    } catch { /* still waiting; the buttons stay */ }
    finally { this.busy.set(null); }
  }

  /** In or out of the place's gallery, where it shows with the author's name. */
  async feature(p: QueueItem, featured: boolean): Promise<void> {
    this.busy.set(p.id);
    try {
      await this.community.adminFeaturePhoto(p.id, featured);
      this.items.update(list => list.map(x => (x.id === p.id && x.type === 'photo' ? { ...x, featured } as QueueItem : x)));
    } catch { /* stays as it was */ }
    finally { this.busy.set(null); }
  }

  private isWaiting(p: QueueItem): boolean {
    return p.type === 'photo' && p.pending;
  }

  async setHidden(p: QueueItem, hidden: boolean): Promise<void> {
    this.busy.set(p.id);
    try {
      await this.community.adminSetHidden(p.type, p.id, hidden);
      // Showing a post again also clears its reports on the server.
      this.patch(p, { hidden, reports: hidden ? p.reports : 0 });
    } catch { /* the buttons stay as they were; the list reloads on the next visit */ }
    finally { this.busy.set(null); }
  }

  async remove(p: QueueItem): Promise<void> {
    if (this.confirming() !== p.id) { this.confirming.set(p.id); return; }
    this.confirming.set(null);
    this.busy.set(p.id);
    try {
      await this.community.deletePost(p.type, p.id);
      this.items.update(list => list.filter(x => !(x.id === p.id && x.type === p.type)));
      this.flaggedCount.emit(this.flagged().length);
    } catch { /* nothing removed */ }
    finally { this.busy.set(null); }
  }

  private patch(p: QueueItem, change: Partial<Pick<QueueItem, 'hidden' | 'reports'>>): void {
    this.items.update(list => list.map(x => (x.id === p.id && x.type === p.type ? { ...x, ...change } as QueueItem : x)));
    this.flaggedCount.emit(this.flagged().length);
  }
}
