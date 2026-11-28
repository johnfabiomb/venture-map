import { Routes } from '@angular/router';
import { adminGuard, loginGuard, memberGuard } from '@booking/core/guards/booking-auth.guards';

export const bookingRoutes: Routes = [
  // ── Public (no auth) ──────────────────────────────────────────────
  {
    path: 'book',
    loadComponent: () => import('@booking/public/service-picker/service-picker.component').then(m => m.ServicePickerComponent),
  },
  {
    // literals must precede 'book/:token' so they aren't captured as a token
    path: 'book/calendar',
    loadComponent: () => import('@booking/public/booking-calendar/booking-calendar.component').then(m => m.BookingCalendarComponent),
  },
  {
    path: 'book/checkout',
    loadComponent: () => import('@booking/public/booking-checkout/booking-checkout.component').then(m => m.BookingCheckoutComponent),
  },
  {
    path: 'book/mine',
    loadComponent: () => import('@booking/public/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent),
  },
  {
    // Printable invoice. ?token=… serves anon pay-link customers (get_invoice_by_token);
    // the /:id form below serves admins + the booking's own client (get_invoice).
    // Both precede 'book/:token' so 'invoice' isn't captured as a token.
    path: 'book/invoice',
    loadComponent: () => import('@booking/public/invoice/invoice.component').then(m => m.InvoiceComponent),
  },
  {
    path: 'book/invoice/:id',
    loadComponent: () => import('@booking/public/invoice/invoice.component').then(m => m.InvoiceComponent),
  },
  {
    path: 'book/:token',
    loadComponent: () => import('@booking/public/book-page/book-page.component').then(m => m.BookPageComponent),
  },
  {
    path: 'pay/success',
    loadComponent: () => import('@booking/public/payment-success/payment-success.component').then(m => m.PaymentSuccessComponent),
  },

  // ── Per-org public booking (slug-driven) ──────────────────────────
  // `:org/book*` — the `book` second segment can't collide with the map app
  // (no map route has `/book` as its 2nd segment). The default `/book` above
  // stays for the primary org.
  {
    path: ':org/book',
    loadComponent: () => import('@booking/public/service-picker/service-picker.component').then(m => m.ServicePickerComponent),
  },
  {
    path: ':org/book/calendar',
    loadComponent: () => import('@booking/public/booking-calendar/booking-calendar.component').then(m => m.BookingCalendarComponent),
  },
  {
    path: ':org/book/checkout',
    loadComponent: () => import('@booking/public/booking-checkout/booking-checkout.component').then(m => m.BookingCheckoutComponent),
  },
  {
    path: ':org/book/mine',
    loadComponent: () => import('@booking/public/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent),
  },

  // ── Studio (logged-in platform) ───────────────────────────────────
  {
    path: 'bookings',
    children: [
      {
        path: 'login',
        canActivate: [loginGuard],
        loadComponent: () => import('@booking/auth/login/login.component').then(m => m.LoginComponent),
      },
      {
        // Any member, including a worker (§38). The admin pages below carry `adminGuard`
        // themselves — the shell is the building, not the office.
        path: '',
        canActivate: [memberGuard],
        loadComponent: () => import('@booking/platform/platform-shell/platform-shell.component').then(m => m.PlatformShellComponent),
        children: [
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
          // ── A person's own two pages: theirs whatever their role ──────────
          {
            // Their profile, their calendar, their sending address, their payouts.
            path: 'me',
            loadComponent: () => import('@booking/platform/account/my-account.component').then(m => m.MyAccountComponent),
          },
          {
            // A worker's own diary. Admins have the full bookings list instead, but this
            // page is open to them too: an owner who also shoots is a worker as well.
            path: 'my-jobs',
            loadComponent: () => import('@booking/platform/my-jobs/my-jobs.component').then(m => m.MyJobsComponent),
          },
          {
            // The studio's diary (§39). Reads booking_slots, not Google: a job is here the
            // moment it is booked, with its client and a link through to it.
            path: 'calendar',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/calendar/calendar.component').then(m => m.CalendarComponent),
          },
          {
            path: 'dashboard',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/dashboard/dashboard.component').then(m => m.DashboardComponent),
          },
          {
            path: 'list',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/bookings/booking-list/booking-list.component').then(m => m.BookingListComponent),
          },
          {
            path: 'new',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/bookings/booking-form/booking-form.component').then(m => m.BookingFormComponent),
          },
          {
            path: ':id/edit',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/bookings/booking-form/booking-form.component').then(m => m.BookingFormComponent),
          },
          {
            path: 'expenses',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/expenses/expenses-admin.component').then(m => m.ExpensesAdminComponent),
          },
          {
            path: 'organizations',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/organizations/organizations.component').then(m => m.OrganizationsComponent),
          },
          {
            path: 'invoices',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/invoices/invoices-admin.component').then(m => m.InvoicesAdminComponent),
          },
          {
            // Standalone invoice — no booking, no time slot. Must precede 'invoices/edit/:invoiceId'
            // so 'new' isn't captured as an id.
            path: 'invoices/new',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/invoices/invoice-edit.component').then(m => m.InvoiceEditComponent),
          },
          {
            // Keyed on the INVOICE id — the only way to open an invoice that has no booking.
            path: 'invoices/edit/:invoiceId',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/invoices/invoice-edit.component').then(m => m.InvoiceEditComponent),
          },
          {
            // Keyed on the BOOKING id (kept: the booking detail page links here).
            // Literal segment, so it precedes the catch-all ':id' below.
            path: 'invoice-edit/:id',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/invoices/invoice-edit.component').then(m => m.InvoiceEditComponent),
          },
          {
            path: 'clients',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/clients/client-list/client-list.component').then(m => m.ClientListComponent),
          },
          {
            path: 'services',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/services/services-admin.component').then(m => m.ServicesAdminComponent),
          },
          {
            path: 'staff',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/staff/staff-admin.component').then(m => m.StaffAdminComponent),
          },
          {
            path: 'settings',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/settings/settings-admin.component').then(m => m.SettingsAdminComponent),
          },
          {
            path: 'work',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/work/work-board.component').then(m => m.WorkBoardComponent),
          },
          {
            // Keep LAST: ':id' matches a single segment, so it must come after all
            // the literal routes above (list/new/clients/…) to avoid shadowing them.
            path: ':id',
            canActivate: [adminGuard],
            loadComponent: () => import('@booking/platform/bookings/booking-detail/booking-detail.component').then(m => m.BookingDetailComponent),
          },
        ],
      },
    ],
  },
];
