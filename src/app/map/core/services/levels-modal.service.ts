// Open/close state of the levels explainer dialog; opened from the XP toast, the Me page and Explorers, mounted by MapRootComponent.
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LevelsModalService {
  readonly isOpen = signal(false);
  open()  { this.isOpen.set(true);  }
  close() { this.isOpen.set(false); }
}
