// Round provider logo: cover photo with a small emoji badge, or just the emoji when there is no photo.
// Used by provider-detail (68 px) and experience-detail (44 px). Pure presentation, no data written.
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Provider } from '@map/core/models';
import { resolveProviderColor } from '@map/core/utils/provider.utils';

@Component({
  selector: 'app-provider-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="avatar" [style.width.px]="size" [style.height.px]="size">
      <ng-container *ngIf="provider.coverImage; else emojiOnly">
        <img class="avatar__img" [src]="provider.coverImage" [alt]="provider.name"
             [style.borderColor]="provider.pinBorderColor ?? '#fff'">
        <span class="avatar__badge"
              [style.width.px]="badgeSize" [style.height.px]="badgeSize"
              [style.fontSize.px]="badgeFont">
          {{ provider.emoji }}
        </span>
      </ng-container>
      <ng-template #emojiOnly>
        <span class="avatar__emoji" [style.fontSize.px]="emojiFont">{{ provider.emoji }}</span>
      </ng-template>
    </div>
  `,
  styles: [`
    :host { display: contents; }

    .avatar {
      position: relative;
      flex-shrink: 0;
    }

    .avatar__img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      border: 2.5px solid;
      display: block;
      box-shadow: 0 2px 10px rgba(0,0,0,0.15);
    }

    .avatar__badge {
      position: absolute;
      bottom: -3px;
      right: -3px;
      background: var(--color-bg);
      border-radius: 50%;
      box-shadow: 0 1px 4px rgba(0,0,0,0.18);
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }

    .avatar__emoji {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      line-height: 1;
    }
  `],
})
export class ProviderAvatarComponent {
  @Input() provider!: Provider;
  @Input() size = 68;

  // accentColor is not used by this template (unused getter).
  get accentColor(): string { return resolveProviderColor(this.provider); }
  // Badge, badge font and emoji sizes are fixed fractions of the avatar size.
  get badgeSize(): number   { return Math.round(this.size * 0.38); }
  get badgeFont(): number   { return Math.round(this.size * 0.22); }
  get emojiFont(): number   { return Math.round(this.size * 0.60); }
}
