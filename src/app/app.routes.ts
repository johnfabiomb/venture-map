// Root router. Order matters: booking routes first, then the personal landing page at exactly "/", then
// everything else (map, legal pages, 404) lazily from map/map.routes.ts.
import { Routes } from '@angular/router';
import { bookingRoutes } from './booking/booking.routes';
import { paoPanelRoutes } from './pao-panel/pao-panel.routes';

export const routes: Routes = [
    ...bookingRoutes,
    // Private Pao panel at one hidden path. Before the landing and map routes so nothing there can claim it.
    ...paoPanelRoutes,
    // Personal landing page at the exact root (johnfabiomb.com/). Standalone — it must NOT
    // sit inside the map chrome, so it precedes the map module and uses pathMatch: 'full'.
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent),
    },
    // Map routes are loaded lazily so the map Supabase client (and the full
    // AuthService / UserDataService chain) is never initialised on booking pages.
    // Handles /malta, /privacy, /contact, /pay, … (everything except the bare root).
    {
        path: '',
        loadChildren: () => import('./map/map.routes').then(m => m.mapRoutes),
    },
];
