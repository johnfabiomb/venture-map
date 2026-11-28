import { Component, OnInit, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { BookingAdminService, InvitePreview } from '@booking/core/services/booking-admin.service';

@Component({
  selector: 'app-booking-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly admin = inject(BookingAdminService);
  readonly auth = inject(BookingsAuthService);

  readonly email = signal('');
  readonly sent  = signal(false);
  /** What the link in the URL is an invitation to (§40). Null = an ordinary sign-in. */
  readonly invite = signal<InvitePreview | null>(null);

  constructor() {
    // If auth resolves to admin while on this page (e.g. after OAuth redirect), navigate away.
    effect(() => {
      if (this.auth.state() === 'member') {
        this.router.navigate(['/bookings'], { replaceUrl: true });
      }
    });
  }

  ngOnInit(): void {
    this.auth.initialize();

    // An invitation link (§40). The token is stashed IMMEDIATELY, before anything is
    // shown or any sign-in begins: Google's round trip drops the query string, so a token
    // still sitting in the URL at that moment is lost and the person lands on "no access"
    // with no idea why. Storing it first costs nothing when they never sign in.
    const token = this.route.snapshot.queryParamMap.get('invite');
    if (!token) return;
    this.auth.stashInvite(token);
    void this.admin.invitePreview(token).then(p => this.invite.set(p));
  }

  async signInWithGoogle(): Promise<void> {
    await this.auth.signInWithGoogle();
  }

  async sendMagicLink(): Promise<void> {
    const e = this.email();
    if (!e) return;
    await this.auth.signIn(e);
    this.sent.set(true);
  }

  async signOut(): Promise<void> {
    await this.auth.signOut();
  }
}
