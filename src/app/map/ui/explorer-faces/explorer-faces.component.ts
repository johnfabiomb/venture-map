// Social proof on the sign-in prompts (auth-modal) and the signed-out me-page. Reads the top
// explorers who have a photo through CommunityService.loadFaces (RPC get_leaderboard, 'all', the
// first 5 with a photo, loaded once per visit and never awaited by the prompt).
import { Component, OnInit, inject } from '@angular/core';
import { CommunityService } from '@map/core/services/community.service';
import { MemberAvatarsComponent } from '@map/ui/member-avatars/member-avatars.component';
import { IconComponent } from '@map/ui/icon/icon.component';

/**
 * The community's face on a sign-in prompt: a few real explorers and the line under them. Until
 * they load (or while nobody has a photo yet) the map's own compass mark holds the space, so the
 * prompt never jumps.
 */
@Component({
  selector: 'app-explorer-faces',
  standalone: true,
  imports: [MemberAvatarsComponent, IconComponent],
  template: `
    @if (community.faces().length) {
      <app-member-avatars [previews]="community.faces()" [total]="0" size="md" />
    } @else {
      <span class="ef-mark"><app-icon name="compass" [size]="24" /></span>
    }
    <p class="ef-line">Malta Map explorers</p>
  `,
  styles: [`
    :host { display: flex; flex-direction: column; align-items: center; gap: 8px; margin-bottom: 4px; }
    .ef-mark {
      width: 44px; height: 44px; border-radius: 50%;
      display: inline-flex; align-items: center; justify-content: center;
      background: var(--color-primary); color: #fff;
    }
    .ef-line {
      margin: 0;
      font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
      color: var(--color-primary-deep);
    }
  `],
})
export class ExplorerFacesComponent implements OnInit {
  readonly community = inject(CommunityService);

  ngOnInit(): void {
    void this.community.loadFaces();
  }
}
