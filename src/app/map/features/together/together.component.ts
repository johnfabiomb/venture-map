// Route /malta/together?t=<token> (public, prerendered shell): the page a tag link opens, from a
// WhatsApp message or a tag email. The token is a bearer secret in the address: whoever holds it can
// read the tag and, if it is theirs, answer it. Reads RPC together_tag (callable by anyone: tagger,
// tagged mate, place, the photo only once approved); writes answer_tag (yes / not me, signed in only),
// and stop_tag_emails when the address also has &emails=off (no sign-in: the token names whom). A
// guest's yes is parked in localStorage (vm_together_yes, 1 h) across the sign-in; an open invite's
// code is kept as the referral (vm_ref) so the author is paid when the friend joins.
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, effect, inject, signal, untracked } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, Location, TogetherTag } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { togetherLink } from '@map/core/utils/passport.util';
import { rememberReferral } from '@map/core/utils/referral.util';
import { shareLink } from '@map/core/utils/share.util';
import { IconComponent } from '@map/ui/icon/icon.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { WithLineComponent } from '@map/features/community/with-line/with-line.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';

const BY_SLUG = new Map((locations as Location[]).map(l => [l.slug, l]));

/** A yes tapped before signing in, answered once they are back (the magic link opens a new tab). */
const PENDING_KEY = 'vm_together_yes';
const PENDING_MS = 60 * 60 * 1000;

/**
 * What the visitor can do with the tag, worked out from who they are:
 * `answer` it asks them; `claim` an open invite anyone who was there can take; `join` either of
 * those for a guest (sign in first); `own` they made it; `view` anyone else, who sees two
 * explorers who went together and is asked to start their own passport.
 */
type Role = 'answer' | 'claim' | 'join' | 'own' | 'view';

/**
 * `/malta/together?t=`: the link a tag sends. "Were you at Blue Grotto with Maria?" Yes pays both
 * of them (once the photo is approved) and, for a place, gives the stamp; a friend not on the map
 * joins from it, which also pays the referral. The link is how exploring together spreads the map.
 */
@Component({
  selector: 'app-together',
  standalone: true,
  imports: [RouterLink, IconComponent, UserAvatarComponent, WithLineComponent, TabBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './together.component.html',
  styleUrl: './together.component.scss',
})
export class TogetherComponent implements OnInit {
  private readonly seo        = inject(SeoService);
  private readonly route      = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  private readonly isBrowser  = isPlatformBrowser(inject(PLATFORM_ID));
  readonly auth               = inject(AuthService);

  private readonly token = signal<string | null>(null);
  private readonly paramsRead = signal(false);
  readonly tag     = signal<TogetherTag | null>(null);
  readonly state   = signal<'loading' | 'ready' | 'missing' | 'error'>('loading');
  readonly busy    = signal(false);
  readonly notice  = signal<string | null>(null);
  /** The answer just given here, for the line that thanks them. */
  readonly answered = signal<{ yes: boolean; newMate: boolean } | null>(null);
  /** `&emails=off`, the stop link in a tag email: done at once, no sign-in needed. */
  readonly emailsOff = signal<'idle' | 'done' | 'failed'>('idle');
  private stopFor: string | null = null;

  // Who the visitor is for this tag: its author, the person it names, anyone with an open invite
  // (an invite expires after 30 days), or just a viewer.
  readonly role = computed<Role>(() => {
    const t = this.tag();
    if (!t) return 'view';
    if (t.own) return 'own';
    if (t.mine) return 'answer';
    const signedIn = this.auth.isLoggedIn();
    if (t.state === 'open' && !t.expired) return signedIn ? 'claim' : 'join';
    if (t.state === 'asked' && !signedIn) return 'join';
    return 'view';
  });

  readonly taggerFirst = computed(() => this.first(this.tag()?.tagger.name ?? 'An explorer'));
  readonly taggedFirst = computed(() => this.first(this.tag()?.tagged?.name ?? 'your friend'));
  /** The photo, or the place's own picture while the photo waits for approval. */
  readonly picture = computed(() => {
    const t = this.tag();
    if (!t) return null;
    if (t.url) return { src: t.url, ratio: t.width && t.height ? `${t.width} / ${t.height}` : '4 / 5', own: true };
    const loc = t.slug ? BY_SLUG.get(t.slug) : undefined;
    const src = loc?.card ?? loc?.img;
    return src ? { src, ratio: '4 / 5', own: false } : null;
  });
  /** What the card says to this visitor, for this tag's state. */
  readonly copy = computed<{ heading: string; lead: string; fine?: string }>(() => {
    const t = this.tag();
    if (!t) return { heading: '', lead: '' };
    const by = this.taggerFirst(), them = this.taggedFirst(), xp = t.xp ? `+${t.xp} XP` : 'XP';
    const stamp = t.kind === 'place' ? `, and ${t.title} goes in your Malta Passport` : '';
    const waits = t.approved ? undefined : `It counts once ${t.own ? 'your' : by + "'s"} photo is approved.`;
    const pitch = 'Going with friends? Tag each other in your photos and you both earn XP.';
    switch (this.role()) {
      case 'answer':
        if (t.state === 'settled') return { heading: `You explored ${t.title} together`, lead: `${xp} each${t.kind === 'place' ? ', and the stamp is in your Malta Passport' : ''}.` };
        if (t.state === 'confirmed') return { heading: 'You said yes', lead: `It counts once ${by}'s photo is approved: ${xp} for you both${stamp}.` };
        if (t.state === 'declined') return { heading: `${by}'s photo of ${t.title}`, lead: 'You said it was not you. If it was, say yes now.' };
        return { heading: `Were you at ${t.title} with ${by}?`, lead: `${by} tagged you in their photo. Say yes and you both get ${xp}${stamp}.`, fine: waits };
      case 'claim':
        return { heading: `${by} tagged you at ${t.title}`, lead: `Were you there together? Say yes and you both get ${xp}${stamp}. You become Malta Mates too.`, fine: 'Not you? Then this link is for someone else.' };
      case 'join':
        return t.state === 'open'
          ? { heading: `${by} tagged you at ${t.title}`, lead: `Join the Malta Map to claim it: you both get ${xp}${stamp}, and you become Malta Mates.`, fine: 'Free, and it takes ten seconds.' }
          : { heading: `${by} tagged ${them} at ${t.title}`, lead: `Is this you, ${them}? Sign in and say yes: you both get ${xp}.` };
      case 'own':
        if (t.state === 'settled') return { heading: `You explored ${t.title} with ${them}`, lead: `${xp} each.` };
        if (t.state === 'confirmed') return { heading: `${them} said yes`, lead: `It counts once your photo is approved: ${xp} each.` };
        if (t.state === 'declined') return { heading: `${them} said it was not them`, lead: 'No XP for this one. Tag the right mate on your next photo.' };
        if (t.state === 'open' && t.expired) return { heading: 'This invite has run out', lead: 'Invites last 30 days. Tag your friend again on your next photo.' };
        if (t.state === 'open') return { heading: 'Waiting for your friend', lead: `Send them this link: they join the Malta Map, say yes and you both get ${xp}.`, fine: waits };
        return { heading: `Waiting for ${them}`, lead: `${them} has a note on the map. Send the link too, so they see it now.`, fine: waits };
      default:
        if (t.state === 'open' && t.expired) return { heading: 'This invite has run out', lead: `Ask ${by} to tag you again on their next photo.` };
        if (t.state === 'asked') return { heading: `This tag is for ${them}`, lead: `${by} tagged ${them} at ${t.title}. ${pitch}` };
        if (t.tagged && t.state !== 'declined') return { heading: `${by} and ${them} explored ${t.title} together`, lead: pitch };
        return { heading: `${by}'s photo of ${t.title}`, lead: pitch };
    }
  });

  /** The buttons under it. */
  readonly actions = computed(() => {
    const t = this.tag(), role = this.role();
    if (!t) return {};
    const open = t.state === 'asked' || t.state === 'declined';
    return {
      yes: (role === 'answer' && open) || role === 'claim' || role === 'join',
      no: role === 'answer' && t.state === 'asked',
      resend: role === 'own' && (t.state === 'asked' || (t.state === 'open' && !t.expired)),
      passport: (role === 'answer' || role === 'own') && t.state === 'settled',
      start: role === 'view' && !this.auth.isLoggedIn(),
    };
  });
  readonly yesLabel = computed(() => {
    const t = this.tag(), role = this.role();
    const reward = t?.reward ? ` · +${t.reward} XP` : '';
    if (role === 'join') return t?.state === 'open' ? `Join and claim it${reward}` : "It's me: sign in";
    return `Yes, I was there${reward}`;
  });

  readonly where = computed(() => {
    const t = this.tag();
    if (!t) return null;
    return t.kind === 'place' && t.slug ? { link: ['/malta/locations', t.slug], query: {} } : { link: ['/malta/spot'], query: { id: t.spotId } };
  });

  constructor() {
    // The tag says different things to different visitors, so it is read again when the account changes.
    effect(() => {
      const token = this.token();
      this.auth.userId();
      if (!this.paramsRead()) return;
      untracked(() => void this.load(token));
    });
  }

  ngOnInit(): void {
    this.seo.setPage('together');
    if (!this.isBrowser) return;
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q => {
      this.token.set(q.get('t')?.trim() || null);
      this.paramsRead.set(true);
      const token = this.token();
      // The stop link in a tag email: acts at once, once per token for this page visit.
      if (token && q.get('emails') === 'off' && this.stopFor !== token) {
        this.stopFor = token;
        void this.stopEmails(token);
      }
    });
  }

  async load(token: string | null): Promise<void> {
    if (!token) { this.state.set('missing'); return; }
    if (!this.tag()) this.state.set('loading');
    try {
      const t = await this.community.togetherTag(token);
      this.tag.set(t);
      this.state.set(t ? 'ready' : 'missing');
      if (!t) return;
      // A friend who joins from an invite pays its author the referral too.
      if (t.state === 'open' && !t.expired && t.code && !this.auth.isLoggedIn()) rememberReferral(t.code);
      if (this.auth.isLoggedIn() && this.takePending(token)) {
        const r = this.role();
        if (r === 'claim' || (r === 'answer' && t.state !== 'settled' && t.state !== 'confirmed')) void this.answer(true);
      }
    } catch {
      this.state.set('error');
    }
  }

  retry(): void {
    void this.load(this.token());
  }

  /** Yes or Not me. A guest signs in first; their yes is kept and given when they are back. */
  async answer(yes: boolean): Promise<void> {
    const t = this.tag(), token = this.token();
    if (!t || !token || this.busy()) return;
    if (!this.auth.isLoggedIn()) {
      if (yes) this.keepPending(token);
      this.auth.openLoginModal(t.state === 'open' ? `Join the Malta Map to claim your photo with ${this.taggerFirst()}` : `Sign in to say yes to ${this.taggerFirst()}`);
      return;
    }
    this.busy.set(true);
    try {
      const r = await this.community.answerTag(token, yes);
      this.answered.set({ yes, newMate: r.newMate });
      await this.load(token);
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong. Try again.');
      await this.load(token);
    } finally {
      this.busy.set(false);
    }
  }

  /** The author sends the link again (the friend lost it, or never opened it). */
  async resend(): Promise<void> {
    const t = this.tag(), token = this.token();
    if (!t || !token) return;
    const text = t.tagged
      ? `I tagged you in my photo of ${t.title} on the Malta Map. Say yes and we both get XP:`
      : `I tagged you in my photo of ${t.title} on the Malta Map. Join and claim it, we both get XP:`;
    const r = await shareLink({ title: 'Malta Map', text, url: togetherLink(token) });
    if (r === 'copied') this.say('Link copied. Paste it in a chat.');
  }

  private async stopEmails(token: string): Promise<void> {
    try {
      await this.community.stopTagEmails(token);
      this.emailsOff.set('done');
    } catch {
      this.emailsOff.set('failed');
    }
  }

  startOwn(): void {
    this.auth.openLoginModal('Start your Malta Passport');
  }

  first(name: string): string {
    return name.split(/\s+/)[0];
  }

  private say(text: string): void {
    this.notice.set(text);
    setTimeout(() => this.notice() === text && this.notice.set(null), 4000);
  }

  private keepPending(token: string): void {
    try { localStorage.setItem(PENDING_KEY, JSON.stringify({ token, at: Date.now() })); } catch { /* private mode */ }
  }

  /** True when a yes for this link is waiting (and drops it, so it is given once). */
  private takePending(token: string): boolean {
    try {
      const raw = localStorage.getItem(PENDING_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw) as { token?: string; at?: number };
      if (p.token !== token) return false;
      localStorage.removeItem(PENDING_KEY);
      return Date.now() - (p.at ?? 0) < PENDING_MS;
    } catch {
      return false;
    }
  }
}
