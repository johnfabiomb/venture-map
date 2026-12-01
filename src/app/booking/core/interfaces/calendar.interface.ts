/**
 * The CALENDAR page's unit (§39).
 *
 * One entry is one `booking_slots` row, NOT one booking. A job split across two days is
 * two entries, which is exactly what Google Calendar receives — so the page and the real
 * diary can never disagree about where a job sits. Reserved post-production time is the
 * same shape with `kind: 'work'`, because on a calendar an editing evening and a shoot are
 * both simply time that is taken.
 */
export interface CalendarEntry {
  /** The SLOT id. Not the booking's: one booking can appear several times. */
  id: string;
  kind: 'shoot' | 'work';
  /** ISO instants, as stored. All display maths is done in the viewer's local time. */
  start: string;
  end: string;
  title: string;
  clientName: string | null;
  /** Booking status, or the work stage key. Drives the muted look of a cancelled job. */
  status: string | null;
  bookingId: string | null;
  workItemId: string | null;
  staffId: string | null;
  staffName: string | null;
  /** The worker's Google colour id — the calendar is coloured by WHO, which is the
   *  question a shared diary is opened to answer once more than one person is in it. */
  colorId: string | null;
  /** Booking reference, for the tooltip and the detail link. */
  ref: string | null;
  /**
   * §44 — sold, and carried out by somebody outside the team.
   *
   * It MUST be visible here. An outsourced job keeps its time blocks, so it draws in the
   * grid exactly where it happens; drawn like any other job it would make the evening
   * read as double-booked on precisely the night this feature exists to keep free. The
   * entry stays on the page (the delivery is still owed and the owner has to know it is
   * happening) and says it is not their hours.
   */
  outsourced: boolean;
}

export type CalendarView = 'month' | 'week' | 'day';
