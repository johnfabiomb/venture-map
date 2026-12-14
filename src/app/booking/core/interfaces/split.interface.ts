/**
 * A job two people share (§45).
 *
 * The booking keeps its single worker — the LEAD, whose job it is and who invoices it.
 * These shapes say how the money divides and whose diaries the job reaches, which are
 * different questions and deliberately separate data.
 *
 * Every figure here comes from `get_booking_split`, never from arithmetic on screen: the
 * dashboard's per-worker earnings are computed by the SAME SQL, and a second calculation
 * in the client is how two of them start to disagree about what somebody is owed.
 */

/** One person's slice. `share_pct` is of the POT, not of the client's total. */
export interface SplitWorker {
  staff_id: string;
  staff_name: string | null;
  share_pct: number;
  /** Their cut of the pot, before anything of their own comes off. */
  pot_share: number;
  /** Their own deductions (the ones marked as theirs), summed. */
  personal: number;
  /** What they actually keep: pot_share − personal. */
  take: number;
  /** The booking's own worker. Rounding remainders land on the largest share. */
  is_lead: boolean;
}

/**
 * Something that comes off before the division.
 *
 * `staff_id` is the whole point of this shape:
 *   null     → SHARED: off the job total first, so everybody carries it.
 *   a worker → PERSONAL: off that one person's share, after the division.
 */
export interface SplitDeduction {
  id?: string;
  label: string;
  /** Exactly one of `amount` / `pct` is set. A rate resolves against the job total. */
  amount: number | null;
  pct: number | null;
  /** What the rate or amount works out to in euros, computed server-side. */
  resolved: number;
  staff_id: string | null;
  staff_name: string | null;
  scope: 'shared' | 'personal';
}

/**
 * How much of a shared job's money the OTHER people on it may read.
 * Chosen per job, exactly like `calendar_detail`: one shoot is a true partnership and the
 * next is a day rate the other person has no business auditing.
 */
export type ShareDetail = 'full' | 'own' | 'none';

export interface BookingSplit {
  booking_id: string;
  /** False = an ordinary one-person job. Everything below is then empty. */
  shared: boolean;
  detail: ShareDetail;
  /** Whether the person reading it may change it (org admins only). */
  can_edit: boolean;
  /** The job's money: the issued invoice when there is one, else the agreed price. */
  base: number | null;
  base_source: 'invoice' | 'booking' | null;
  /** The shared deductions, summed — what came off before anybody's percentage. */
  shared_deducted: number | null;
  /** base − shared_deducted: what the percentages actually divide. */
  pot: number | null;
  deductions: SplitDeduction[];
  workers: SplitWorker[];
}

/** What the form sends back. Percentages must total exactly 100 or the save is refused. */
export interface SplitInput {
  shares: { staff_id: string; share_pct: number }[];
  deductions: { label: string; amount: number | null; pct: number | null; staff_id: string | null }[];
  detail: ShareDetail;
}

/**
 * The same division, computed from unsaved form values by `preview_booking_split`.
 * Deliberately the same SQL as the saved one: the figure the form promises and the
 * figure the dashboard reports are produced by one function, not two.
 */
export interface SplitPreview {
  base: number;
  shared_deducted: number;
  workers: Pick<SplitWorker, 'staff_id' | 'share_pct' | 'pot_share' | 'personal' | 'take'>[];
}
