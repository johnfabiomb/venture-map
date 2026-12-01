import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BookingDataService } from '@booking/core/services/booking-data.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { colorHex } from '@booking/core/services/booking-admin.service';
import { CalendarEntry, CalendarView } from '@booking/core/interfaces/calendar.interface';
import {
  HOURS, PositionedEntry, addDays, entriesOn, hourLabel, isToday, layoutDay,
  monthGrid, rangeFor, sameDay, startOfDay, step, timeLabel, titleFor, weekGrid,
} from '@booking/core/utils/calendar-grid.util';

/**
 * CALENDAR (§39) — the diary, in the studio.
 *
 * The owner already had every job on Google Calendar, and was leaving the app to answer
 * "what does this month look like". Month / Week / Day with a Today button is the shape
 * everyone already knows, so this page needs no explaining.
 *
 * It reads the DATABASE, not Google. That is deliberate and it is the point: a job exists
 * here the moment it is booked, with its client, its reference, its payment state and a
 * click through to the booking — none of which a Google event can carry — and it is right
 * even when a worker has not connected a calendar at all, or their token has expired. The
 * two cannot drift, because `booking_slots` is exactly what `ensureBookingEvent` writes to
 * Google: one event per block.
 *
 * Coloured by WORKER, in each person's own Google colour (§32), because once there is more
 * than one person in the business "whose job is that" is the question an overview is opened
 * for, and matching the colours means this page and the shared calendar read the same.
 */
@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
})
export class CalendarComponent {
  private readonly data = inject(BookingDataService);
  private readonly router = inject(Router);
  readonly auth = inject(BookingsAuthService);

  readonly view = signal<CalendarView>('month');
  /** The day the view is anchored to. Month views anchor to the 1st. */
  readonly ref = signal<Date>(new Date());

  // ── Mine / Everyone ───────────────────────────────────────────────────────
  // The calendar's OWN scope, deliberately not the sidebar's worker switcher: that one
  // governs Bookings, Invoices and Work, and flipping the calendar must not quietly
  // change what another page is counting. Starts on MINE, because the first question on
  // opening your own diary is what YOU are doing, and an overview of everybody is the
  // deliberate second look rather than the thing you have to filter your way out of.
  //
  // Remembered per browser so the answer survives a reload. It is a view preference, not
  // a permission: an owner sees every job's full detail in either position, and a worker
  // is held to their own by RLS whatever this says.
  private static readonly MINE_KEY = 'jm.bookings.calendar.mine';
  readonly mine = signal<boolean>(CalendarComponent.readMine());
  private static readMine(): boolean {
    try { return localStorage.getItem(CalendarComponent.MINE_KEY) !== 'all'; }
    catch { return true; }   // private window / blocked storage: the default stands
  }

  /** Whose jobs this page is currently asking for: null = everyone's. */
  readonly scopeStaffId = computed(() => this.mine() ? this.auth.myStaffId() : null);

  /** Only worth showing when there IS someone else, and only when we can tell which
   *  roster row is you — otherwise "Mine" has nothing to filter to and would read as an
   *  empty calendar rather than as a setting that does not apply. */
  readonly canSwitchScope = computed(() =>
    !!this.auth.myStaffId() && this.auth.staff().length > 1);
  readonly entries = signal<CalendarEntry[]>([]);
  readonly loading = signal(true);

  readonly title = computed(() => titleFor(this.view(), this.ref()));
  readonly monthDays = computed(() => monthGrid(this.ref()));
  readonly weekDays = computed(() => weekGrid(this.ref()));
  readonly refMonth = computed(() => this.ref().getMonth());
  readonly hours = HOURS;

  /** Mon…Sun headings, from the locale rather than a hardcoded English list. */
  readonly dayNames = computed(() =>
    weekGrid(new Date()).map(d => d.toLocaleDateString(undefined, { weekday: 'short' })));

  /** Each visible day laid out, computed once per load instead of per cell. */
  readonly weekLayout = computed(() =>
    this.weekDays().map(day => ({ day, items: layoutDay(this.entries(), day) })));
  readonly dayLayout = computed(() => layoutDay(this.entries(), this.ref()));

  /**
   * THE DAY, ONE COLUMN PER PERSON — the whole reason this page exists once there is more
   * than one of you: not "is the business busy" but "what is each of us doing".
   *
   * The columns are the ROSTER, not the people who happen to have work: an empty column is
   * the answer to "who is free on Thursday", which is the question you book against. A
   * worker who has work today but is no longer bookable still gets a column, or their jobs
   * would quietly disappear from the day the moment someone unticked a checkbox.
   *
   * Overlap layout runs INSIDE each column, so two of your own jobs at the same hour sit
   * side by side within your column instead of pushing everyone else's narrower.
   */
  readonly dayColumns = computed(() => {
    // This page's own scope (Mine / Everyone), NOT auth.staffId(): that is the sidebar's
    // switcher and governs the other pages.
    const scoped = this.scopeStaffId();
    const roster = this.auth.staff().filter(s => !scoped || s.id === scoped);
    const known = new Set(roster.map(s => s.id));

    const extras = new Map<string, string>();
    for (const e of entriesOn(this.entries(), this.ref())) {
      if (!e.staffId || known.has(e.staffId)) continue;
      if (scoped && e.staffId !== scoped) continue;
      extras.set(e.staffId, e.staffName ?? 'Someone');
    }

    const people = [...roster, ...[...extras].map(([id, name]) => ({ id, name }))];
    return people.map(p => ({
      id: p.id,
      name: p.name,
      items: layoutDay(this.entries().filter(e => e.staffId === p.id), this.ref()),
    }));
  });

  /** Before the roster has loaded there is nobody to put at the top of a column, so the
   *  day falls back to one combined column rather than rendering nothing at all. */
  readonly dayHasColumns = computed(() => this.dayColumns().length > 0);
  readonly dayColCount = computed(() => Math.max(1, this.dayColumns().length));

  /** How many jobs are in view — the one number that makes a quiet month obvious. */
  readonly shownCount = computed(() => this.entries().length);

  constructor() {
    // ⚠ MUST be the constructor, not ngOnInit: this registers an effect(), and effect()
    // needs an injection context. ngOnInit is not one, so the previous version threw
    // NG0203 before the effect existed and the page had no initial load at all — it sat
    // on "Loading…" over an empty grid until you pressed next month, because
    // go()/today()/setView() call load() directly and so appeared to work.
    //
    // Keyed on the org AND this page's own scope, rather than the shared onScopeChange
    // helper, because the calendar does not follow the sidebar's worker switcher (see
    // getCalendarEntries). The scope part is not decoration: `myStaffId` resolves from the
    // roster, which arrives a moment AFTER sign-in, so the first paint can legitimately
    // not know yet which roster row is you. Without the key, "Mine" would load everyone
    // once and never correct itself.
    let lastKey: string | null = null;
    effect(() => {
      const org = this.auth.orgId();
      if (!org) return;                                   // still booting
      // On "Mine", wait for the roster: until it lands we cannot know which row is you, so
      // firing now would fetch EVERYONE's jobs, paint them, and then narrow — other
      // people's work appearing on your calendar for a moment and vanishing again.
      if (this.mine() && !this.auth.staffLoaded()) return;
      const key = `${org}:${this.scopeStaffId() ?? 'all'}`;
      if (key === lastKey) return;                        // a token refresh is not a change
      lastKey = key;
      void this.load();
    });
  }

  private async load(): Promise<void> {
    this.loading.set(true);
    const { from, to } = rangeFor(this.view(), this.ref());
    this.entries.set(await this.data.getCalendarEntries(
      from.toISOString(), to.toISOString(), this.scopeStaffId()));
    this.loading.set(false);
  }

  /** Flip between your own jobs and the whole organisation's. */
  setMine(mine: boolean): void {
    if (mine === this.mine()) return;
    this.mine.set(mine);
    try { localStorage.setItem(CalendarComponent.MINE_KEY, mine ? 'mine' : 'all'); } catch { /* not essential */ }
    // No load() here on purpose: flipping this changes scopeStaffId, and the keyed effect
    // in the constructor is what reloads. Calling it here too would fetch twice.
  }

  setView(v: CalendarView): void {
    if (v === this.view()) return;
    this.view.set(v);
    void this.load();
  }

  go(dir: 1 | -1): void {
    this.ref.set(step(this.view(), this.ref(), dir));
    void this.load();
  }

  today(): void {
    this.ref.set(new Date());
    void this.load();
  }

  /** Clicking a day in the month view drills into it, the way Google's date numbers do. */
  openDay(day: Date): void {
    this.ref.set(startOfDay(day));
    this.view.set('day');
    void this.load();
  }

  /** A job opens its booking; an editing block opens the work board. */
  open(entry: CalendarEntry): void {
    if (entry.bookingId) void this.router.navigate(['/bookings', entry.bookingId]);
    else void this.router.navigate(['/bookings', 'work']);
  }

  entriesFor(day: Date): CalendarEntry[] { return entriesOn(this.entries(), day); }

  /** Month cells show three and count the rest: a cell that grows with its contents makes
   *  every other row in that week taller and the grid stops being scannable. */
  visibleIn(day: Date): CalendarEntry[] { return this.entriesFor(day).slice(0, 3); }
  overflowIn(day: Date): number { return Math.max(0, this.entriesFor(day).length - 3); }

  colorFor(e: CalendarEntry): string { return colorHex(e.colorId); }

  /** A cancelled job stays visible but stops shouting: it is still useful to see that the
   *  day was meant to be busy, which is why it is not simply filtered out. */
  isOff(e: CalendarEntry): boolean {
    return e.status === 'cancelled' || e.status === 'expired';
  }

  /** §44. Shown, but as somebody else's hours. Separate from isOff: a cancelled job is
   *  not happening at all, an outsourced one is happening without you. */
  isElsewhere(e: CalendarEntry): boolean { return e.outsourced; }

  timeOf(iso: string): string { return timeLabel(iso); }
  labelForHour(h: number): string { return hourLabel(h); }
  isToday(d: Date): boolean { return isToday(d); }
  isOtherMonth(d: Date): boolean { return d.getMonth() !== this.refMonth(); }
  dayNum(d: Date): number { return d.getDate(); }
  sameDay(a: Date, b: Date): boolean { return sameDay(a, b); }

  /** Where "now" sits as a % of the day, for the red current-time line. */
  readonly nowOffset = computed(() => {
    const now = new Date();
    return ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
  });
  showsToday(day: Date): boolean { return isToday(day); }

  trackEntry = (_: number, p: PositionedEntry) => p.entry.id;
  trackPerson = (_: number, c: { id: string }) => c.id;
  trackDay = (_: number, d: Date) => d.getTime();
  trackPlain = (_: number, e: CalendarEntry) => e.id;

  /** A day one week either side, for the week view's own prev/next on mobile. */
  shiftDay(d: Date, n: number): Date { return addDays(d, n); }
}
