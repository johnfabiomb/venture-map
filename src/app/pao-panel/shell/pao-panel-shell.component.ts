import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, afterNextRender, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { ConfirmHostComponent } from '@booking/ui/confirm/confirm-host.component';
import { ConfirmService } from '@booking/ui/confirm/confirm.service';
import { ToastHostComponent } from '@booking/ui/toast/toast-host.component';
import { SeoService } from '@map/core/services/seo.service';
import { PAO_ACCOUNT, PAO_PANEL_PATH } from '../pao-panel.config';
import { clock, relativeTime } from '../pao-panel.format';
import { PaoAlert, PaoHealthLevel } from '../pao-panel.models';
import { PaoPanelService } from '../pao-panel.service';
import { PaoReplyDrafts } from '../pao-reply-drafts';
import { PaoHealthCardComponent } from '../ui/pao-health-card.component';
import { PaoIconComponent, PaoIconName } from '../ui/pao-icon.component';
import { PaoSheetComponent } from '../ui/pao-sheet.component';

interface PanelTab { path: string; label: string; icon: PaoIconName; }

/** Above this many pixels of covered screen we treat it as the on-screen keyboard being open. */
const KEYBOARD_MIN_PX = 120;

/**
 * The Pao panel's frame: the sign-in gate, the header on every tab, and the bottom tab bar
 * (phone) or side nav (desktop) around the routed screen.
 *
 * It owns PaoPanelService, so everything live (channels, polling) exists only while the panel
 * is open. Access is the existing booking login plus a row in pao_panel_users; anyone else
 * signed in sees "Sin acceso".
 */
@Component({
  selector: 'app-pao-panel-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule, RouterLink, RouterLinkActive, RouterOutlet, PaoHealthCardComponent, PaoIconComponent, PaoSheetComponent,
    ToastHostComponent, ConfirmHostComponent,
  ],
  providers: [PaoPanelService, PaoReplyDrafts],
  templateUrl: './pao-panel-shell.component.html',
  styleUrl: './pao-panel-shell.component.scss',
})
export class PaoPanelShellComponent implements OnInit {
  private readonly auth = inject(BookingsAuthService);
  private readonly confirm = inject(ConfirmService);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly panel = inject(PaoPanelService);

  protected readonly account = PAO_ACCOUNT;
  protected readonly tabs: PanelTab[] = [
    { path: 'comentarios', label: 'Comentarios', icon: 'comment' },
    { path: 'ideas', label: 'Ideas', icon: 'bulb' },
    { path: 'trabajos', label: 'Trabajos', icon: 'clock' },
    { path: 'numeros', label: 'Números', icon: 'chart' },
    { path: 'chat', label: 'Chat', icon: 'sparkle' },
  ];

  // ── Sign-in form ─────────────────────────────────────────────────────────────
  protected readonly email = signal('');
  protected readonly linkSent = signal(false);
  /** Where Google / the email link bring the person back to: this page, whatever the base href. */
  private readonly returnPath = new URL(PAO_PANEL_PATH, document.baseURI).pathname;

  // ── On-screen keyboard ──────────────────────────────────────────────────────
  /** Pixels at the bottom of the screen covered by the keyboard (0 when closed). */
  protected readonly keyboard = signal(0);
  protected readonly keyboardOpen = computed(() => this.keyboard() > KEYBOARD_MIN_PX);

  /** The bottom sheet with the full health list. */
  protected readonly healthOpen = signal(false);

  /**
   * The one place health shows in the header: whether the Mac is there, coloured by the worst light
   * in the list. Tapping it opens the details. An online Mac with a problem says so right here.
   */
  protected readonly chip = computed<{ level: PaoHealthLevel; text: string }>(() => {
    const seen = this.panel.lastSeen();
    if (!this.panel.macOnline()) {
      return { level: 'bad', text: seen === null ? 'Mac sin conexión' : `Mac sin conexión desde ${clock(seen)}` };
    }
    switch (this.panel.healthLevel()) {
      case 'bad': return { level: 'bad', text: 'Mac en línea · hay problemas' };
      case 'warn': return { level: 'warn', text: 'Mac en línea · hay avisos' };
      default: return { level: 'ok', text: 'Mac en línea' };
    }
  });

  constructor() {
    // The phone keyboard does not shrink the page, it covers the bottom of it. The visual
    // viewport tells us how much, so the chat box can sit above it and the tab bar can get
    // out of the way.
    afterNextRender(() => {
      const vv = window.visualViewport;
      if (!vv) return;
      const update = (): void => this.keyboard.set(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
      vv.addEventListener('resize', update);
      vv.addEventListener('scroll', update);
      this.destroyRef.onDestroy(() => {
        vv.removeEventListener('resize', update);
        vv.removeEventListener('scroll', update);
      });
    });
  }

  ngOnInit(): void {
    this.seo.setPage('pao-panel');
  }

  protected badge(path: string): number {
    if (path === 'comentarios') return this.panel.commentsToApprove();
    if (path === 'chat') return this.panel.chatUnreadCount();
    return 0;
  }

  protected since(alert: PaoAlert): string {
    const at = alert.at ? Date.parse(alert.at) : NaN;
    return Number.isNaN(at) ? '' : relativeTime(at, this.panel.now());
  }

  // ── Actions ───────────────────────────────────────────────────────────────────

  protected signInWithGoogle(): void {
    void this.auth.signInWithGoogle(this.returnPath);
  }

  protected async sendLink(): Promise<void> {
    const address = this.email().trim();
    if (!address) return;
    await this.auth.signIn(address, this.returnPath);
    this.linkSent.set(true);
  }

  protected async stopAll(): Promise<void> {
    const ok = await this.confirm.ask({
      title: '¿Parar todo?',
      message: `Claude dejará de publicar, invitar y correr trabajos en ${this.account.handle} hasta que le digas que reanude. Lo que ya está publicado no se borra.`,
      confirmLabel: 'Sí, parar todo',
      cancelLabel: 'Cancelar',
      danger: true,
    });
    if (ok) await this.panel.stopEverything();
  }

  protected resumeAll(): Promise<boolean> {
    return this.panel.resumeEverything();
  }
}
