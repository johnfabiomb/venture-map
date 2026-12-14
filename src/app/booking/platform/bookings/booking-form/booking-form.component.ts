import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { BookingDataService } from '@booking/core/services/booking-data.service';
import { BookingAdminService, AdminService, AdminStaff, WorkType, GCAL_COLORS, PICKABLE_COLORS } from '@booking/core/services/booking-admin.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { ToastService } from '@booking/ui/toast/toast.service';
import { LineItem } from '@booking/core/interfaces/invoice.interface';
import { Client, BookingSlot, EditableBooking } from '@booking/core/interfaces/booking.interface';
import { ShareDetail, SplitInput, SplitPreview } from '@booking/core/interfaces/split.interface';
import { AvailabilityPickerComponent, PickedSlot } from './availability-picker.component';
import { suggestBookingTitle } from '@booking/core/utils/booking-title.util';
import { LineItemsEditorComponent } from '@booking/ui/line-items-editor/line-items-editor.component';
import { ClientEditorComponent } from '@booking/ui/client-editor/client-editor.component';
import { InfoHintComponent } from '@booking/ui/info-hint/info-hint.component';
import { SelectComponent, SelectOption } from '@booking/ui/select/select.component';
import { AutosizeDirective } from '@booking/ui/textarea/autosize.directive';

/** One person on a shared job, as the FORM holds it (§45). `blocks` is the difference
 *  between somebody who turns up and somebody who only takes a cut: it decides whether
 *  the job reserves their evening and reaches their calendar at all. */
interface SplitMemberRow { staffId: string; pct: number; blocks: boolean; }

/** A deduction while it is being typed. `staffId` null = off the top, before the split. */
interface SplitDeductionRow { label: string; mode: 'amount' | 'pct'; value: number; staffId: string | null; }

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe, AvailabilityPickerComponent, LineItemsEditorComponent, ClientEditorComponent, InfoHintComponent, SelectComponent, AutosizeDirective],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
})
export class BookingFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly admin = inject(BookingAdminService);
  private readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);
  readonly data = inject(BookingDataService);

  private editingRef = '';

  readonly services = signal<AdminService[]>([]);
  readonly staff = signal<AdminStaff[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly errorMsg = signal('');
  readonly editingId = signal<string | null>(null);
  readonly created = signal<{ id: string; ref: string; link: string | null } | null>(null);
  /** Ref of the booking this one was cloned from — drives the "copied from" banner.
   *  Empty for an ordinary new booking. */
  readonly copiedFrom = signal('');

  // ── Form state ──────────────────────────────────────────────────────
  // A booking's customer is EITHER an existing client (reusable CRM record with
  // company/VAT) OR a one-off typed name (a "quick" booking, never saved to Clients).
  clientMode: 'existing' | 'quick' = 'existing';
  clientId = '';
  contactName = '';
  readonly clientEditorOpen = signal(false);
  staffId = '';

  // Availability picker: one or more time blocks on the worker's calendar (across days).
  selectedSlots: PickedSlot[] = [];
  prefillSlots: BookingSlot[] = [];   // edit prefill for the picker (set once, never echoed)
  readonly orgTimezone = signal('Europe/Malta');
  readonly currency = signal('EUR');

  // Invoice line items — the source of truth for what's charged + the total.
  // Per-line hours feed the description/price only; the calendar span sets the duration.
  // Starts empty: the admin must add at least one charge (enforced by canSubmit).
  lineItems: LineItem[] = [];

  title = '';
  location = '';
  notes = '';
  paymentMode: 'both' | 'card' | 'later' = 'both';
  depositMode: 'deposit' | 'full' = 'deposit';
  depositPercent = 30;
  // ── The post-production ticket, filled in here when a block is marked for it ──
  // There is deliberately no Status field: a booking-linked card starts in the Backlog and
  // `work_board.is_active` promotes it the moment the shoot ends, so editing booked for
  // next month does not clutter this week's board.
  workTitle = '';
  workType = '';
  workDue = '';
  workAssignee = '';        // '' = whoever is doing the shoot
  workDescription = '';
  /** This booking's colour on the calendar. '' = the organisation's default (§32). */
  calendarColorId = '';
  readonly colorOptions = computed<SelectOption[]>(() => [
    { value: '', label: this.defaultColorLabel(), hint: 'your usual colour for shoots' },
    ...PICKABLE_COLORS.map(c => ({ value: c.id, label: c.name, color: c.hex })),
  ]);
  /** The org default, named — "Default" alone tells you nothing about what you will see. */
  private orgColorId = '9';
  private defaultColorLabel(): string {
    const c = GCAL_COLORS.find(x => x.id === this.orgColorId);
    return c ? `Default (${c.name})` : 'Default';
  }
  /** The job's existing ticket, when editing. Null = none yet; marking a block creates one. */
  readonly existingWorkItemId = signal<string | null>(null);

  // ── Title ────────────────────────────────────────────────────────────────
  /** True once the owner has typed their own title. From then on nothing overwrites it —
   *  a field that keeps changing under you while you fill in the rest of the form is
   *  worse than no help at all. */
  private titleTouched = false;

  /** What the form would call this job, from what has been entered so far. '' when there
   *  is not enough to say anything useful. */
  get suggestedTitle(): string {
    return suggestBookingTitle({
      // The CHARGE carries the real work. This form always saves the booking with
      // service_id null — the service is picked per line item — so the booking's own
      // service field could never have supplied it. A line that names a service gives the
      // clean name outright; otherwise the description is used and its " — 2 hours" tail
      // is stripped by the util.
      work: (() => {
        const withService = this.lineItems.find(i => i.serviceId && i.description.trim());
        if (withService) {
          return this.services().find(sv => sv.id === withService.serviceId)?.name
                 ?? withService.description;
        }
        return this.lineItems.find(i => i.description.trim())?.description;
      })(),
      location: this.location,
      client: this.clientMode === 'existing'
        ? this.data.clients().find(c => c.id === this.clientId)?.name
        : this.contactName,
    });
  }

  /** Called whenever something the title is built from changes. */
  syncTitle(): void {
    if (this.titleTouched) return;
    this.title = this.suggestedTitle;
  }

  onTitleInput(value: string): void {
    this.title = value;
    // Emptying the box hands control back, and the suggestion returns immediately — so
    // "clear it" doubles as "give me the suggested one again". Without this, deleting a
    // title you no longer wanted would leave the field permanently blank.
    this.titleTouched = value.trim().length > 0;
    if (!this.titleTouched) this.syncTitle();
  }
  /** 'minimal' strips money/progress/notes from the Google Calendar event so the job can
   *  safely have other attendees on it. Defaults to the org setting via the RPC. */
  calendarDetail: 'full' | 'minimal' = 'full';
  confirmed = false;         // OFF (default) → tentative booking (held, awaits confirmation); ON → booked + calendar now
  /** §44. Somebody outside the team carries this one out, so it reserves nobody's time.
   *  Offered when EDITING as well as creating, unlike `confirmed`: a job is handed on
   *  after it is agreed at least as often as before, and the diary has to be able to
   *  give the evening back. */
  outsourced = false;

  // ── §45. A job two people share ────────────────────────────────────
  // The booking keeps ONE worker (the lead, who invoices it). These rows say who else is
  // on it, what each person takes, and what comes off first. Empty = an ordinary job, and
  // every line below then behaves exactly as it did before shared jobs existed.
  splitOn = false;
  splitMembers: SplitMemberRow[] = [];
  splitDeductions: SplitDeductionRow[] = [];
  shareDetail: ShareDetail = 'own';
  /** Computed by the SERVER from the unsaved numbers — never on screen (§45). */
  readonly splitPreview = signal<SplitPreview | null>(null);

  private orgDefaults = { depositPercent: 30, depositAllowed: true };

  /** The worker the sidebar scope already chose, if any — the field is hidden then. */
  readonly scopedWorkerName = computed(() => this.auth.activeStaff()?.name ?? '');

  /**
   * Show the Worker field even though the sidebar is scoped.
   *
   * The field is normally hidden when the scope already says who, because asking twice is
   * asking twice. That is only safe while the scope has ACTUALLY filled `staffId` in: if
   * it has not, the form is unsaveable with "Pick a worker" and no control on screen to
   * pick one. It is a sticky signal, not a plain `!staffId` check in the template, so the
   * field does not vanish from under the pointer the instant a worker is chosen.
   */
  readonly needsWorkerField = signal(false);

  /** Take the worker from the sidebar scope, and reveal the field if it gave us nothing.
   *  Called from first load AND from reset(), which is where this went wrong: reset blanked
   *  `staffId` without re-applying the scope, so "Create another" left the form stuck. */
  private applyWorkerScope(): void {
    this.staffId = this.auth.staffId() ?? '';
    this.needsWorkerField.set(!this.staffId);
  }

  readonly workerOptions = computed<SelectOption[]>(() =>
    this.workers.map(w => ({ value: w.id, label: w.name })));
  /** The kinds of work this org does (§25) — the same list the Work board offers. */
  readonly workTypes = signal<WorkType[]>([]);
  readonly workTypeOptions = computed<SelectOption[]>(() =>
    this.workTypes().map(t => ({ value: t.key, label: t.label })));
  /** Who is shooting, so the "Who edits" field can say that is the default rather than
   *  showing an empty box that silently means something. */
  readonly shooterName = computed(() =>
    this.workers.find(w => w.id === this.staffId)?.name ?? '');
  /** Org-wide, searchable: a client belongs to the business, and a worker must be able to
   *  take on one they have never shot for. */
  readonly clientOptions = computed<SelectOption[]>(() =>
    this.data.clients().map(c => ({ value: c.id, label: c.name, hint: c.company ?? undefined })));
  readonly paymentModeOptions: SelectOption[] = [
    { value: 'both',  label: 'Card or pay later', hint: 'cash / Revolut / bank' },
    { value: 'card',  label: 'Card only' },
    { value: 'later', label: 'Pay later only', hint: 'client just confirms' },
  ];
  readonly depositModeOptions: SelectOption[] = [
    { value: 'deposit', label: 'Allow a deposit' },
    { value: 'full',    label: 'Require full payment' },
  ];

  /** What the OTHER people on a shared job may read. Mirrors `calendar_detail`: how much
   *  a second person may see is a property of the job, not a global preference. */
  readonly shareDetailOptions: SelectOption[] = [
    { value: 'own',  label: 'Only their own share' },
    { value: 'full', label: 'The whole breakdown' },
    { value: 'none', label: 'Nothing about the money' },
  ];

  async ngOnInit(): Promise<void> {
    await this.auth.initialize();
    const org = this.auth.orgId();
    if (org) {
      const [services, staff, settings, workTypes] = await Promise.all([
        this.admin.listServices(org),
        this.admin.listStaff(org),
        this.admin.getOrgSettings(org),
        this.admin.listWorkTypes(org),
      ]);
      this.services.set(services.filter(s => s.is_active));
      this.staff.set(staff.filter(s => s.is_bookable));
      this.workTypes.set(workTypes);

      this.orgDefaults = {
        depositPercent: settings?.booking_params?.deposit_percent ?? 30,
        depositAllowed: settings?.booking_params?.deposit_allowed ?? true,
      };
      if (settings?.timezone) this.orgTimezone.set(settings.timezone);
      if (settings?.currency) this.currency.set(settings.currency);
      this.orgColorId = (settings?.booking_params as Record<string, string> | undefined)?.['booking_color_id'] ?? '9';
      this.depositPercent = this.orgDefaults.depositPercent;
      this.depositMode = this.orgDefaults.depositAllowed ? 'deposit' : 'full';

      // Scoped to one worker → that IS the worker, so the field is pre-filled rather
      // than asked for again. An edit or a clone still wins, since both set it from
      // the source booking below.
      this.applyWorkerScope();

      const id = this.route.snapshot.paramMap.get('id');
      // `?from=` is a CLONE, not an edit: it reuses this same form because the result is
      // a genuinely new booking, so it belongs on /bookings/new rather than its own route.
      const cloneOf = this.route.snapshot.queryParamMap.get('from');
      if (id) await this.loadForEdit(id);
      else if (cloneOf) await this.loadForDuplicate(cloneOf);
    }
    this.loading.set(false);
  }

  /** Everything that describes the WORK — not the booking's identity, and not its times.
   *  Shared by edit and duplicate so the two can never drift apart. */
  private applyBookingFields(b: EditableBooking): void {
    if (b.client_id) {
      this.clientMode = 'existing'; this.clientId = b.client_id; this.contactName = '';
    } else if (b.contact_name) {
      this.clientMode = 'quick'; this.contactName = b.contact_name; this.clientId = '';
    }
    this.staffId = b.staff_id;
    // The booking's own worker beats the sidebar scope. When the two differ the field must
    // be visible: hiding it would leave the note above claiming this job belongs to whoever
    // the sidebar happens to be showing, which is not who is actually doing it.
    this.needsWorkerField.set(!this.staffId || this.staffId !== this.auth.staffId());
    this.title = b.title;
    // An existing title is the owner's, whether they typed it or accepted a suggestion.
    // Without this, editing the location on a saved booking would silently rewrite it.
    this.titleTouched = !!b.title?.trim();
    this.calendarColorId = b.calendar_color_id ?? '';
    this.location = b.location ?? '';
    this.notes = b.notes ?? '';
    this.paymentMode = b.allow_card && b.allow_inperson ? 'both' : b.allow_card ? 'card' : 'later';
    this.depositMode = (b.deposit_allowed ?? this.orgDefaults.depositAllowed) ? 'deposit' : 'full';
    this.depositPercent = b.deposit_percent ?? this.orgDefaults.depositPercent;

    this.calendarDetail = b.calendar_detail ?? 'full';
    // Carried by a COPY as well as an edit, unlike `confirmed`: who does the work is a
    // fact about the job, not about whether this instance of it has been agreed, and a
    // repeat of a job that was handed on is handed on again.
    this.outsourced = b.outsourced ?? false;
    this.shareDetail = b.share_detail ?? 'own';
  }

  /** The job's division, for an edit or a copy (§45).
   *
   * Carried by a COPY as well, like `outsourced`: a repeat of a job two people shared is
   * shared again, and re-entering the percentages by hand is how they quietly drift.
   * `blocks` is read back from the slots rather than stored — somebody with a time block
   * on the job is somebody whose evening it takes, and that IS the fact.
   */
  private async loadSplit(bookingId: string): Promise<void> {
    const split = await this.data.getBookingSplit(bookingId);
    if (!split?.shared) return;
    const withBlocks = new Set(await this.data.slotWorkers(bookingId));
    this.splitOn = true;
    this.splitMembers = split.workers.map(w => ({
      staffId: w.staff_id, pct: w.share_pct,
      // A job saved before anyone had blocks (or one whose blocks are all the lead's)
      // still reserves the lead: an empty set must not silently free everybody's time.
      blocks: withBlocks.size ? withBlocks.has(w.staff_id) : w.is_lead,
    }));
    this.splitDeductions = split.deductions.map(d => ({
      label: d.label,
      mode: d.pct === null ? 'amount' as const : 'pct' as const,
      value: d.pct === null ? Number(d.amount ?? 0) : Number(d.pct),
      staffId: d.staff_id,
    }));
    this.shareDetail = split.detail;
    await this.refreshSplitPreview();
  }

  /** The saved invoice breakdown, or a single line derived from the booking itself. */
  private async loadItems(id: string, b: EditableBooking): Promise<LineItem[]> {
    const items = await this.data.getInvoiceItems(id);
    return items.length ? items : [{ description: b.description ?? b.title, amount: b.price_total }];
  }

  private async loadForEdit(id: string): Promise<void> {
    const b = await this.data.getBooking(id);
    if (!b) { this.errorMsg.set('Booking not found.'); return; }
    this.editingId.set(id);
    this.editingRef = b.booking_ref;
    this.applyBookingFields(b);

    // Seed the picker from the booking's real time blocks (one or more).
    // Both kinds of block, so the full set round-trips. setWorkSlots REPLACES a ticket's
    // blocks, so loading only the booking's would silently wipe the reserved editing time
    // the moment anything else on this form was saved.
    const shoot = (await this.data.getBookingSlots(id))
      .map(sl => ({ ...sl, kind: 'shoot' as const }));
    const card = await this.admin.workItemForBooking(id);
    this.existingWorkItemId.set(card?.id ?? null);
    let work: BookingSlot[] = [];
    if (card) {
      work = (await this.admin.getWorkSlots(card.id)).map(sl => ({ ...sl, kind: 'work' as const }));
      // Prefill the ticket's own fields so editing the booking edits the ticket too,
      // rather than quietly creating a second description of the same work.
      this.workTitle = card.title ?? '';
      this.workType = card.workType ?? '';
      this.workDue = card.dueAt ? card.dueAt.slice(0, 10) : '';
      this.workAssignee = card.assigneeId ?? '';
      this.workDescription = card.description ?? '';
    }
    this.prefillSlots = [...shoot, ...work];
    this.lineItems = await this.loadItems(id, b);
    await this.loadSplit(id);
  }

  /**
   * Clone a job: same work, blank diary. Repeat bookings here are the same shoot for the
   * same client on a different day, so everything about WHAT the job is carries over and
   * nothing about WHEN it happens does.
   *
   * Deliberately NOT copied:
   *  - editingId / booking_ref — this is a new booking and earns its own number
   *  - time blocks — the whole point; the owner picks fresh ones
   *  - confirmed — stays off, so cloning can never silently push a calendar event
   *  - status, payments, invoice — a copy has been neither agreed nor paid for
   */
  private async loadForDuplicate(id: string): Promise<void> {
    const b = await this.data.getBooking(id);
    if (!b) { this.errorMsg.set('Could not find the booking to copy from.'); return; }
    this.applyBookingFields(b);
    this.lineItems = await this.loadItems(id, b);

    // A GENERATED title must not survive the copy as though a person had written it.
    // `suggestBookingTitle` builds the title out of the CLIENT, the work and the location,
    // and `applyBookingFields` marks any non-empty title as touched, which freezes it. So
    // copying a job and then changing the client left the previous client's name sitting
    // in the title — and from there on the booking, on its calendar event and on the new
    // invoice's title. (Reported 30 Nov: "when I make a copy, it brings back some of the
    // names".)
    //
    // Telling generated from hand-written without storing a flag: ask the suggester what
    // it WOULD have produced for the booking being copied. Everything it reads is loaded
    // by now — the line items last, which is why this sits after `loadItems`. An exact
    // match means nobody typed this, so the copy is free to re-suggest.
    //
    // Deliberately NOT done when EDITING: that booking already exists, its title is on a
    // calendar event people may have seen, and silently rewriting it underneath them is a
    // different and worse surprise than leaving it.
    if ((b.title ?? '').trim() === this.suggestedTitle.trim()) {
      this.titleTouched = false;
      this.title = this.suggestedTitle;
    }

    this.copiedFrom.set(b.booking_ref);
    // §45: the division carries, the ids do not. A repeat of a job two people shared is
    // shared again on the same terms; re-typing the percentages is how they drift.
    await this.loadSplit(id);
  }

  // ── Derived ─────────────────────────────────────────────────────────
  get isEditing(): boolean { return this.editingId() !== null; }
  /** Any bookable worker — availability is worker-based. */
  get workers(): AdminStaff[] { return this.staff(); }
  /** Booking total = sum of the line items (source of truth). */
  get priceTotal(): number { return this.lineItems.reduce((s, i) => s + (Number(i.amount) || 0), 0); }
  get selectedClient(): Client | undefined { return this.data.clients().find(c => c.id === this.clientId); }
  /** A customer is set when an existing client is picked, or a quick name is typed. */
  get hasCustomer(): boolean {
    return this.clientMode === 'existing' ? !!this.clientId : this.contactName.trim().length > 0;
  }
  // ── Shoot vs post-production (§30) ──────────────────────────────────
  /** Blocks that belong to the BOOKING. The job's dates come from these alone, so an
   *  editing evening never stretches the shoot. */
  get shootBlocks(): PickedSlot[] { return this.selectedSlots.filter(s => s.kind !== 'work'); }
  /** Blocks that belong to the work TICKET. Still reserved, still blocking — they just
   *  answer a different question on the calendar. */
  get workBlocks(): PickedSlot[] { return this.selectedSlots.filter(s => s.kind === 'work'); }
  get hasWork(): boolean { return this.workBlocks.length > 0; }
  /**
   * Nothing but post-production time — your own work, with no client job behind it.
   *
   * This form then creates a WORK TASK and no booking at all. The two stay separate
   * records on purpose: a booking carries a reference, a price, a deposit and a
   * client-facing pay link, and giving every editing evening those would eventually mean
   * invoicing somebody for work they had already paid for. What is shared is this form —
   * which is the part that was actually annoying.
   */
  get isWorkOnly(): boolean { return !this.shootBlocks.length && this.hasWork; }

  /**
   * The DB slots to persist — one row per chosen SHOOT block, PER PERSON whose time the
   * job takes (§45).
   *
   * A job two people turn up to is two reservations for the same hours, not one. That is
   * safe because `booking_slots_no_overlap` is partitioned by worker: the two rows sit in
   * different partitions, each person's own diary is correctly blocked, and each block
   * goes to its own Google calendar. Somebody who only takes a cut (`blocks` off) gets no
   * row at all, so their evening stays free.
   *
   * With no split this returns exactly what it always did: one row per block, no worker
   * named, which `create_booking` fills in with the booking's own.
   */
  get slotsValue(): BookingSlot[] {
    const owners = this.splitOn
      ? this.splitMembers.filter(m => m.blocks).map(m => m.staffId)
      : [];
    return this.shootBlocks.flatMap(s => {
      const base = {
        start: s.iso, end: s.endIso,
        // `label` is the block's NAME; `timeLabel` is the derived "Mon 5 Oct · 08:00–09:00"
        // display string and must never be persisted.
        label: s.label?.trim() || null,
      };
      return owners.length ? owners.map(staff_id => ({ ...base, staff_id })) : [base];
    });
  }

  // ── §45. Sharing the job ────────────────────────────────────────────
  /** Everyone who could be added: the bookable roster minus whoever is already on it. */
  get splitCandidates(): SelectOption[] {
    const taken = new Set(this.splitMembers.map(m => m.staffId));
    return this.workers.filter(w => !taken.has(w.id)).map(w => ({ value: w.id, label: w.name }));
  }

  get splitTotalPct(): number {
    return Math.round(this.splitMembers.reduce((t, m) => t + (Number(m.pct) || 0), 0) * 100) / 100;
  }

  /** The server refuses anything but exactly 100, so the form says so before it is sent. */
  get splitReady(): boolean {
    return !this.splitOn || (this.splitMembers.length >= 2 && this.splitTotalPct === 100);
  }

  staffName(id: string | null): string {
    return this.workers.find(w => w.id === id)?.name ?? 'Someone';
  }

  /** Turning it on seeds the lead at 100%: the job is still entirely theirs until
   *  somebody is actually added, which is the only honest starting point. */
  toggleSplit(on: boolean): void {
    this.splitOn = on;
    if (on && !this.splitMembers.length && this.staffId) {
      this.splitMembers = [{ staffId: this.staffId, pct: 100, blocks: true }];
    }
    void this.refreshSplitPreview();
  }

  addSplitPerson(staffId: string): void {
    if (!staffId || this.splitMembers.some(m => m.staffId === staffId)) return;
    this.splitMembers = [...this.splitMembers, { staffId, pct: 0, blocks: true }];
    this.evenSplit();
  }

  removeSplitPerson(i: number): void {
    const gone = this.splitMembers[i];
    this.splitMembers = this.splitMembers.filter((_, n) => n !== i);
    // A deduction belonging to somebody no longer in the split has nothing to come off,
    // and the server refuses it — so it goes back to being shared rather than blocking
    // the save with an error about a person who is no longer on screen.
    this.splitDeductions = this.splitDeductions.map(d =>
      d.staffId === gone?.staffId ? { ...d, staffId: null } : d);
    if (this.splitMembers.length < 2) this.splitOn = false;
    this.evenSplit();
  }

  /** Equal shares, with the remainder on the first person so it totals exactly 100. */
  evenSplit(): void {
    const n = this.splitMembers.length;
    if (n) {
      const each = Math.floor((100 / n) * 100) / 100;
      this.splitMembers = this.splitMembers.map((m, i) => ({
        ...m, pct: i === 0 ? Math.round((100 - each * (n - 1)) * 100) / 100 : each,
      }));
    }
    void this.refreshSplitPreview();
  }

  addDeduction(): void {
    this.splitDeductions = [...this.splitDeductions,
      { label: '', mode: 'pct', value: 0, staffId: null }];
  }

  removeDeduction(i: number): void {
    this.splitDeductions = this.splitDeductions.filter((_, n) => n !== i);
    void this.refreshSplitPreview();
  }

  /** Whose a deduction is. '' is the shared one, which is why it cannot be a plain null
   *  in the select: a native select has no null. */
  deductionOwnerOptions(): SelectOption[] {
    return [{ value: '', label: 'Off the top (both of you)' },
            ...this.splitMembers.map(m => ({ value: m.staffId, label: `Only ${this.staffName(m.staffId)}` }))];
  }

  splitInput(): SplitInput {
    return {
      shares: this.splitOn && this.splitMembers.length >= 2
        ? this.splitMembers.map(m => ({ staff_id: m.staffId, share_pct: Number(m.pct) || 0 }))
        : [],
      deductions: this.splitOn
        ? this.splitDeductions
            .filter(d => d.label.trim() && Number(d.value) > 0)
            .map(d => ({
              label: d.label.trim(),
              amount: d.mode === 'amount' ? Number(d.value) : null,
              pct:    d.mode === 'pct'    ? Number(d.value) : null,
              staff_id: d.staffId,
            }))
        : [],
      detail: this.shareDetail,
    };
  }

  /** What each person would keep. Computed by the server so the form and the dashboard
   *  can never promise different numbers for the same job. */
  async refreshSplitPreview(): Promise<void> {
    const input = this.splitInput();
    if (!input.shares.length) { this.splitPreview.set(null); return; }
    this.splitPreview.set(await this.data.previewSplit(this.priceTotal, input));
  }

  takeFor(staffId: string): number | null {
    return this.splitPreview()?.workers.find(w => w.staff_id === staffId)?.take ?? null;
  }

  /** What one person's own deductions come to — the difference between their percentage
   *  and what they actually keep, which is the bit worth saying out loud. */
  personalFor(staffId: string): number {
    return this.splitPreview()?.workers.find(w => w.staff_id === staffId)?.personal ?? 0;
  }

  get sharedDeducted(): number { return this.splitPreview()?.shared_deducted ?? 0; }

  readonly deductionModeOptions: SelectOption[] = [
    { value: 'pct',    label: '% of the job' },
    { value: 'amount', label: 'a fixed amount' },
  ];

  setDeductionMode(d: SplitDeductionRow, mode: string): void {
    d.mode = mode === 'amount' ? 'amount' : 'pct';
    void this.refreshSplitPreview();
  }

  /** '' is the shared one: a native select has no null, so the empty value carries it. */
  setDeductionOwner(d: SplitDeductionRow, staffId: string): void {
    d.staffId = staffId || null;
    void this.refreshSplitPreview();
  }

  setShareDetail(v: string): void {
    this.shareDetail = (v === 'full' || v === 'none') ? v : 'own';
  }

  // ── Change handlers ─────────────────────────────────────────────────
  // Charges (pricing) are decoupled from the calendar — editing items never touches the time blocks.
  onItemsChange(items: LineItem[]): void {
    this.lineItems = items; this.syncTitle();
    // The split divides the JOB TOTAL, so changing a charge changes what each person
    // keeps. Without this the preview would quietly go stale mid-edit.
    void this.refreshSplitPreview();
  }
  // The picker clears its blocks (and emits []) when the worker changes, so no manual reset needed.
  onSlotsChanged(slots: PickedSlot[]): void { this.selectedSlots = slots; }

  // ── Client (reuses the full client editor — never a stub) ────────────
  openClientEditor(): void { this.clientEditorOpen.set(true); }
  onClientCreated(c: Client): void { this.clientMode = 'existing'; this.clientId = c.id; }

  // ── Submit ──────────────────────────────────────────────────────────
  get canSubmit(): boolean {
    // A charge may be €0: the job is agreed before the price sometimes is. What a line
    // still MUST have is a description — that is what the client reads on the invoice,
    // and a nameless zero line is not a placeholder, it is nothing.
    const itemsOk = this.lineItems.length > 0
      && this.lineItems.every(i => i.description.trim().length > 0);
    // Your own work needs no customer and no charges — there is nobody to bill. It needs
    // a worker, a block and something to call it.
    if (this.isWorkOnly) {
      return !this.saving() && !!this.staffId
        && (this.title.trim().length > 0 || this.workTitle.trim().length > 0);
    }
    // No title requirement: it is derived from the job when left blank (see
    // suggestedTitle). "I don't have a title" should never be the thing stopping a
    // booking from being saved.
    return !this.saving() && this.hasCustomer && !!this.staffId && this.shootBlocks.length > 0
      && itemsOk && (this.title.trim().length > 0 || this.suggestedTitle.length > 0);
  }

  /** The first thing still missing, in the order the form asks for it. Empty when the
   *  booking is ready to save. Surfaced next to a disabled Create button so the reason is
   *  never off-screen — the time blocks in particular are picked far below it on a phone. */
  /** What pressing the button will actually make — said out loud, because this one form
   *  now produces two different things depending on what is in it. */
  get submitLabel(): string {
    if (this.saving()) return 'Saving…';
    if (this.isEditing) return 'Save changes';
    return this.isWorkOnly ? 'Create work task' : 'Create booking';
  }

  get blockedReason(): string {
    if (this.isWorkOnly) {
      if (!this.staffId) return 'Pick who is doing it';
      if (!this.title.trim() && !this.workTitle.trim()) return 'Say what the work is';
      return '';
    }
    if (!this.hasCustomer) return 'Pick a customer';
    if (!this.staffId) return 'Pick a worker';
    if (!this.lineItems.length) return 'Add a charge';
    if (this.lineItems.some(i => !i.description.trim())) return 'Describe each charge';
    // Only reachable when the charges say nothing a title could be built from.
    if (!this.title.trim() && !this.suggestedTitle) return 'Add a title';
    if (!this.shootBlocks.length) return 'Pick a time block';
    return '';
  }

  async submit(): Promise<void> {
    if (!this.canSubmit) return;
    const org = this.auth.orgId();
    if (!org) { this.errorMsg.set('No organization context.'); return; }

    this.saving.set(true);
    this.errorMsg.set('');
    try {
      // Your own work: a work task and nothing else — no booking reference, no invoice,
      // no client link. Handled before anything else so none of the booking machinery
      // below can half-run.
      if (!this.isEditing && this.isWorkOnly) { await this.createWorkOnly(org); return; }

      // Keep the service metadata (serviceId/hours) so the breakdown round-trips on edit.
      const items: LineItem[] = this.lineItems.map(i => ({
        description: i.description.trim(), amount: Number(i.amount) || 0,
        ...(i.serviceId ? { serviceId: i.serviceId } : {}),
        ...(i.hours ? { hours: i.hours } : {}),
      }));
      const shared = {
        staffId: this.staffId, serviceId: null,
        clientId: this.clientMode === 'existing' ? this.clientId : null,
        contactName: this.clientMode === 'quick' ? this.contactName.trim() : null,
        title: this.title.trim() || this.suggestedTitle,
        description: items.map(i => i.description).join('\n'),  // client-facing summary on the pay page
        slots: this.slotsValue,
        priceTotal: this.priceTotal,
        allowCard: this.paymentMode !== 'later',
        allowInperson: this.paymentMode !== 'card',
        depositAllowed: this.depositMode === 'deposit',
        depositPercent: this.depositPercent,
        // Legacy column: the form no longer offers it. A ticket exists because a block
        // says so, not because a flag was set.
        needsProduction: false,
        calendarDetail: this.calendarDetail,
        calendarColorId: this.calendarColorId || null,
        location: this.location.trim() || null, notes: this.notes.trim() || null,
        // Always sent from this form, in both directions: it is the only screen that
        // offers the flag, so it is the only one that can take it back off.
        outsourced: this.outsourced,
      };

      if (this.isEditing) {
        const res = await this.data.updateBooking(this.editingId()!, shared);
        if (res.error) { this.errorMsg.set(this.errorText(res.error)); return; }
        await this.data.saveInvoice(org, this.editingId()!, { lineItems: items });
        // §45. After the booking, because the split belongs to a booking that exists. A
        // failure here is reported and does not discard the edit, which is already saved.
        const splitRes = await this.data.saveBookingSplit(this.editingId()!, this.splitInput());
        if (!splitRes.ok) this.toast.error(this.splitError(splitRes.error), 9000);
        // `update_booking` deletes slots WHERE booking_id, so the ticket's blocks survive
        // it untouched — but it cannot create or change a ticket, so that goes through the
        // work APIs here. Not atomic like the create path; the booking is already saved by
        // this point, so a failure is reported without losing the edit.
        const workNote = await this.syncWorkOnEdit(org, this.editingId()!);
        if (workNote) this.toast.error(workNote, 9000);
        else this.toast.success(`${this.editingRef || 'Booking'} updated`);
        if (this.paymentMode !== 'later') {
          const link = await this.data.generateLink(this.editingId()!);
          this.created.set({ id: this.editingId()!, ref: this.editingRef, link });
        } else {
          this.goToList();
        }
        return;
      }

      const res = await this.data.createBooking({
        orgId: org, ...shared, confirmed: this.confirmed,
        // The post-production ticket, created in the SAME transaction as the booking —
        // the same way the invoice is created from the line items. Null when no block was
        // marked for it.
        work: this.hasWork ? {
          title: this.workTitle.trim() || this.title.trim(),
          description: this.workDescription.trim() || null,
          workType: this.workType || null,
          dueAt: this.workDue ? new Date(`${this.workDue}T12:00:00`).toISOString() : null,
          assigneeId: this.workAssignee || null,
          slots: this.workBlocks.map(b => ({
            start: b.iso, end: b.endIso, label: b.label?.trim() || null,
          })),
        } : null,
      });
      if (res.error || !res.id) { this.errorMsg.set(this.errorText(res.error)); return; }
      // Persist the line-item breakdown as the invoice (source of truth).
      await this.data.saveInvoice(org, res.id, { lineItems: items });
      // §45. Before the calendar push: the push reads the time blocks, which already carry
      // both people, but a job that divides should be whole in the database first.
      const splitRes = await this.data.saveBookingSplit(res.id, this.splitInput());
      if (!splitRes.ok) this.toast.error(this.splitError(splitRes.error), 9000);
      // Onto the calendar either way. A tentative booking already HOLDS the slot, so
      // keeping it out of the diary hid time that was genuinely gone — the day looked free
      // and was not. It goes on in the reserved grey, marked "to confirm", and becomes a
      // normal shoot by itself once the client pays or it is confirmed by hand.
      await this.data.pushToCalendar(res.id);
      // The ticket's reserved time needs its OWN calendar event, and nothing was pushing
      // it: create_booking makes the work item and its blocks in the database, but only
      // sync-work-event writes the calendar. So a booking created with a post-production
      // block reserved the time — it blocked, correctly — and then never appeared in the
      // diary. The id is fetched rather than returned, to avoid changing the RPC's shape.
      if (this.hasWork) {
        const card = await this.admin.workItemForBooking(res.id);
        if (card) this.admin.syncWorkEvent(card.id, []);
      }
      // The work ticket (if any) was created by create_booking itself, so there is no
      // second call here that could fail and leave the booking without it.
      const link = await this.data.generateLink(res.id);
      this.created.set({ id: res.id, ref: res.ref ?? '', link });
      this.toast.success(`Booking ${res.ref ?? ''} created`);
    } finally {
      this.saving.set(false);
    }
  }

  /** The server's refusals, said in the owner's terms rather than as an error code. */
  private splitError(code: string): string {
    if (code.startsWith('shares_must_total_100')) {
      return `The shares have to add up to 100%. They currently total ${this.splitTotalPct}%.`;
    }
    if (code === 'deduction_worker_not_in_split') {
      return 'One of the deductions belongs to somebody who is no longer sharing this job. '
           + 'Set it to come off the top, or give it to one of the people on it.';
    }
    if (code === 'deduction_needs_amount_or_pct') {
      return 'Every deduction needs either an amount or a percentage.';
    }
    if (code === 'unknown_worker') return 'One of the people on this job is not on your team any more.';
    if (code === 'forbidden') return 'Only an owner or admin can divide a job.';
    return `The job was saved, but its split was not: ${code}`;
  }

  private errorText(error?: string): string {
    // The message names the third way out on purpose. A clash is exactly the moment the
    // owner finds out they cannot enter a job they have genuinely sold, and "pick another
    // slot or worker" is no help when the client has already named the evening and the
    // answer is that somebody else is shooting it.
    if (error === 'slot_taken') {
      return this.outsourced
        ? 'That time is already taken on this worker. An outsourced job reserves nobody, '
          + 'so this clash is with another outsourced or cancelled booking — check the calendar.'
        : (this.splitOn
          ? 'One of the people on this job is already booked for that time. It reserves the '
            + 'evening of everybody you ticked “books their time too”, so the clash may be '
            + 'theirs rather than yours — check the calendar, or untick it for whoever is '
            + 'only taking a share.'
          : 'That worker is already booked for that time. Pick another slot or worker — or, if '
            + 'somebody outside the team is doing this one, tick \u201cSomebody else is doing this '
            + 'job\u201d under Options and it will stop needing the time.');
    }
    return error ?? 'Something went wrong. Please try again.';
  }

  /** Shareable invoice link (anon, token-based) — derived from the client link. */
  get invoiceLink(): string | null {
    const link = this.created()?.link;
    return link ? link.replace('/book/', '/book/invoice?token=') : null;
  }

  /** Which link was just copied — drives the "✓ Copied" button feedback. */
  readonly copied = signal<'pay' | 'invoice' | null>(null);

  private async copyTo(text: string | null | undefined, which: 'pay' | 'invoice'): Promise<void> {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(which);
      setTimeout(() => { if (this.copied() === which) this.copied.set(null); }, 1600);
    } catch { /* clipboard blocked — input stays selectable for manual copy */ }
  }

  copyLink(): void { void this.copyTo(this.created()?.link, 'pay'); }
  copyInvoiceLink(): void { void this.copyTo(this.invoiceLink, 'invoice'); }

  reset(): void {
    this.editingId.set(null);
    this.clientMode = 'existing';
    this.clientId = '';
    this.contactName = '';
    this.applyWorkerScope();
    this.selectedSlots = [];
    this.prefillSlots = [];
    this.lineItems = [];
    this.title = ''; this.titleTouched = false; this.location = ''; this.notes = '';
    this.paymentMode = 'both';
    this.depositMode = this.orgDefaults.depositAllowed ? 'deposit' : 'full';
    this.depositPercent = this.orgDefaults.depositPercent;
    this.calendarColorId = '';
    this.workTitle = ''; this.workType = ''; this.workDue = '';
    this.workAssignee = ''; this.workDescription = '';
    this.calendarDetail = 'full';
    this.confirmed = false;
    this.outsourced = false;
    // §45. "Create another" is a blank job, not a repeat: leaving a division behind would
    // quietly divide the NEXT client's money by the last one's terms.
    this.splitOn = false; this.splitMembers = []; this.splitDeductions = [];
    this.shareDetail = 'own'; this.splitPreview.set(null);
    this.created.set(null); this.errorMsg.set('');
    // "Create another" starts from blank, so the clone banner must not linger.
    this.copiedFrom.set('');
  }

  /**
   * Create or update the job's post-production ticket from the form, on the EDIT path.
   * Returns a message when something could not be done, '' when all is well.
   *
   * Removing every post-production block clears the ticket's reserved time but KEEPS the
   * ticket: the work still has to happen, you just have not said when any more. Deleting
   * it would silently throw away its brief, its checklist and its place on the board.
   */
  private async syncWorkOnEdit(org: string, bookingId: string): Promise<string> {
    const blocks = this.workBlocks;
    let itemId = this.existingWorkItemId();
    if (!itemId && !blocks.length) return '';          // nothing to do, nothing to undo

    if (!itemId) {
      itemId = await this.admin.addWorkItem(org, bookingId, this.workTitle.trim() || this.title.trim());
      if (!itemId) return 'The booking was saved, but its post-production ticket could not be created.';
      this.existingWorkItemId.set(itemId);
    }

    await this.admin.updateWorkItem(itemId, {
      title: this.workTitle.trim() || this.title.trim(),
      description: this.workDescription.trim() || null,
      work_type: this.workType || null,
    });
    const assignee = this.workAssignee || this.staffId;
    await this.admin.assignCard(itemId, assignee || null);
    await this.admin.setDue(itemId, this.workDue ? new Date(`${this.workDue}T12:00:00`).toISOString() : null);

    const { clashes, orphanEventIds } = await this.admin.setWorkSlots(
      org, itemId, assignee,
      blocks.map(b => ({ start: b.iso, end: b.endIso, label: b.label?.trim() || null })));
    this.admin.syncWorkEvent(itemId, orphanEventIds);

    // Said out loud, never swallowed: time that could not be reserved is time the calendar
    // would otherwise claim is free.
    return clashes.length
      ? `Booking saved, but ${clashes.length} post-production block${clashes.length > 1 ? 's' : ''} could not be reserved — that time is already taken.`
      : '';
  }

  /**
   * Reserve time for your own work with no client job behind it — an editing evening, a
   * site recce, admin. Creates a work task and its blocks; nothing that bills anyone.
   */
  private async createWorkOnly(org: string): Promise<void> {
    const title = (this.workTitle.trim() || this.title.trim());
    const id = await this.admin.addWorkItem(org, null, title);
    if (!id) { this.errorMsg.set('Could not create the work task.'); return; }

    const assignee = this.workAssignee || this.staffId;
    await this.admin.updateWorkItem(id, {
      title,
      description: this.workDescription.trim() || null,
      work_type: this.workType || null,
    });
    await this.admin.assignCard(id, assignee || null);
    await this.admin.setDue(id, this.workDue ? new Date(`${this.workDue}T12:00:00`).toISOString() : null);

    const { clashes, orphanEventIds } = await this.admin.setWorkSlots(
      org, id, assignee,
      this.workBlocks.map(b => ({ start: b.iso, end: b.endIso, label: b.label?.trim() || null })));
    this.admin.syncWorkEvent(id, orphanEventIds);

    if (clashes.length) {
      this.toast.error(
        `Work task saved, but ${clashes.length} block${clashes.length > 1 ? 's' : ''} could not be reserved — that time is already taken.`, 9000);
    } else {
      this.toast.success(`“${title}” added to the Work board`);
    }
    this.router.navigate(['/bookings/work']);
  }

  goToList(): void { this.router.navigate(['/bookings/list']); }
}
