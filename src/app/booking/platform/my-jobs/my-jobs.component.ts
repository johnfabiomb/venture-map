import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { BookingAdminService, MyJob } from '@booking/core/services/booking-admin.service';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';

/**
 * MY JOBS — what a worker signs in for (§38c).
 *
 * A worker-role member can reach the studio now, and a login that shows you nothing but
 * your own settings page is not a reason to sign in. This is the other half: the work that
 * is yours, with enough of the client's details to actually do it.
 *
 * Served by the `my_jobs` RPC, not by reading the tables: the alternative was opening
 * `clients` to every org member through RLS, and a job you cannot phone about is not a job,
 * so "read-only on my own bookings" had to include contact details. One function with a
 * fixed shape is a much narrower door than a policy that lets a worker query the whole
 * client list.
 *
 * Admins keep the full bookings list; this page stays open to them because an owner who
 * also shoots is a worker as well, and it is the fastest way to see only their own day.
 */
@Component({
  selector: 'app-my-jobs',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './my-jobs.component.html',
  styleUrl: './my-jobs.component.scss',
})
export class MyJobsComponent implements OnInit {
  private readonly admin = inject(BookingAdminService);
  readonly auth = inject(BookingsAuthService);

  readonly loading = signal(true);
  readonly jobs = signal<MyJob[]>([]);

  /** Anything not finished yet, soonest first — the actual reason to open this page. */
  readonly upcoming = computed(() => {
    const now = Date.now();
    return this.jobs().filter(j => new Date(j.end_at).getTime() >= now);
  });
  /** Done, most recent first: the "what did I shoot last week" question. */
  readonly past = computed(() => {
    const now = Date.now();
    return this.jobs()
      .filter(j => new Date(j.end_at).getTime() < now)
      .sort((a, b) => b.start_at.localeCompare(a.start_at));
  });

  async ngOnInit(): Promise<void> {
    await this.auth.initialize();
    const org = this.auth.orgId();
    if (org) this.jobs.set(await this.admin.myJobs(org));
    this.loading.set(false);
  }

  /** Blank when there is no number to call, so the template needs no second check. */
  telHref(j: MyJob): string | null { return j.client_phone ? `tel:${j.client_phone}` : null; }
  mailHref(j: MyJob): string | null { return j.client_email ? `mailto:${j.client_email}` : null; }
}
