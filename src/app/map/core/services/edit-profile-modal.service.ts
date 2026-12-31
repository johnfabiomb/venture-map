// Open/close state of the edit-profile dialog ("edit" from the Me page and notifications, "first-login" when a new account has
// no display name; MapRootComponent opens it). The dialog itself is ui/edit-profile-modal. No data of its own.
import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EditProfileModalService {
  readonly mode   = signal<'edit' | 'first-login' | null>(null);
  readonly isOpen = computed(() => this.mode() !== null);

  open(mode: 'edit' | 'first-login' = 'edit'): void { this.mode.set(mode); }
  close(): void { this.mode.set(null); }
}
