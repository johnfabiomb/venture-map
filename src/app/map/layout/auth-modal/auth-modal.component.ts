// The sign-in modal. Opened by AuthService.showLoginModal (any page calls auth.openLoginModal with an
// optional reason, shown as the title). Rendered once by map-root.component. Holds no data of its own:
// the form (SignInFormComponent) does the Google/email sign-in through AuthService. No storage.
import { Component, HostListener, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '@map/core/services/auth.service';
import { SignInFormComponent, FormState } from '@map/ui/sign-in-form/sign-in-form.component';
import { InAppBrowserService } from '@map/core/services/in-app-browser.service';
import { BenefitsListComponent } from '@map/ui/benefits-list/benefits-list.component';
import { ExplorerFacesComponent } from '@map/ui/explorer-faces/explorer-faces.component';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule, SignInFormComponent, BenefitsListComponent, ExplorerFacesComponent],
  template: `
    <div class="modal-backdrop" (click)="auth.closeLoginModal()">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" (click)="$event.stopPropagation()">

        <button class="modal-close" (click)="auth.closeLoginModal()" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <!-- Header + title hidden when form shows its own full-screen state -->
        <ng-container *ngIf="formState() === 'default' || formState() === 'email-input'">
          <app-explorer-faces class="modal-faces" />
          <h2 class="modal-title" id="auth-modal-title">{{ auth.loginReason() ?? "It's way better signed in" }}</h2>
        </ng-container>

        <app-benefits-list *ngIf="formState() === 'default' || formState() === 'email-input'"></app-benefits-list>

        <app-sign-in-form (stateChange)="formState.set($event)"></app-sign-in-form>

        <p class="modal-legal" *ngIf="formState() !== 'email-sent'">
          By signing in you agree to our <a href="/privacy" target="_blank">Privacy Policy</a>.
        </p>

        <button class="modal-guest"
          *ngIf="formState() === 'default' || formState() === 'email-input'"
          (click)="auth.closeLoginModal()">
          Maybe later, continue as guest
        </button>

      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      z-index: 9999;
      padding: 20px;
      overflow-y: auto;
      animation: amFadeIn 0.25s ease;
    }

    .modal-card {
      background: var(--color-bg);
      border-radius: 22px;
      padding: 36px 24px 26px;
      width: 100%;
      max-width: 340px;
      margin: auto;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 4px 16px rgba(0, 0, 0, 0.1);
      animation: amSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .modal-close {
      position: absolute;
      top: 14px;
      right: 14px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      color: var(--color-text-muted);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background var(--transition);
      &:hover { background: var(--color-bg-muted); }
    }

    .modal-faces { margin-bottom: 10px; }

    .modal-title {
      margin: 0 0 18px;
      font-size: 21px;
      font-weight: 800;
      color: var(--color-text-base);
      letter-spacing: -0.4px;
      line-height: 1.2;
    }

    .modal-legal {
      font-size: 11px;
      color: var(--color-text-light);
      margin: 0 0 4px;
      a { color: var(--color-text-muted); text-decoration: underline; }
    }

    .modal-guest {
      background: none;
      border: none;
      padding: 6px 0 2px;
      font-size: 12px;
      color: var(--color-text-light);
      cursor: pointer;
      transition: color var(--transition);
      &:hover { color: var(--color-text-muted); }
    }

    @keyframes amFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    @keyframes amSlideUp {
      from { opacity: 0; transform: translateY(24px) scale(0.96); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

  `],
})
export class AuthModalComponent {
  readonly auth       = inject(AuthService);
  private readonly iab        = inject(InAppBrowserService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly formState = signal<FormState>('default');

  // Starts in an in-app browser state before the first render (Google sign-in is blocked there): Android is sent to Chrome, iOS goes straight to the email-link form. The effect closes the modal as soon as a user is signed in.
  constructor() {
    // Set the correct initial state before first render so header/benefits show correctly
    if (isPlatformBrowser(this.platformId) && this.iab.isInAppBrowser()) {
      this.formState.set(this.iab.isAndroid() ? 'android-redirect' : 'email-input');
    }

    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.auth.showLoginModal.set(false);
      }
    });
  }

  // Escape closes it, like the backdrop and the close button.
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.auth.closeLoginModal();
  }
}
