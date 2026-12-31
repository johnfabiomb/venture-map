// State of the small profile card shown when an avatar is tapped (mounted by MapRootComponent, opened from user-avatar).
// The card data is passed in by the caller; nothing is loaded or stored here.
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface ProfileModalData {
  photoURL:     string;
  displayName:  string;
  levelId:      number;
  levelLabel:   string;
  isAdmin:      boolean;
  roleLabel?:   string;
  activeLabel?: string;
}

@Injectable({ providedIn: 'root' })
export class ProfileModalService {
  readonly current = signal<ProfileModalData | null>(null);

  private readonly router = inject(Router);

  show(data: ProfileModalData): void {
    this.current.set(data);
  }

  hide(): void {
    this.current.set(null);
  }

  /** Your own avatar opens your page, which holds everything about your account. */
  openSelf(): void {
    this.current.set(null);
    void this.router.navigate(['/malta/me']);
  }
}
