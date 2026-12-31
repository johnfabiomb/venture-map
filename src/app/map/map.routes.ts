// Every route of the map app, lazy-loaded from app.routes.ts and all wrapped by MapRootComponent (modals, toasts).
// Under "malta", the pages inside MapShellComponent share one persistent OpenLayers map while the panel page swaps;
// 30-places-2027 (and 2026), explorers, passport, wrapped, together and plan are full-screen pages without the map.
// Prerendered routes are listed in prerender-routes.txt, SEO texts in core/services/seo.config.ts.
import { Router, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { FEATURES } from './feature-flags';
import { adminMatch } from '@map/core/guards/admin.guard';

export const mapRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./map-root.component').then(m => m.MapRootComponent),
        children: [
            {
                path: 'privacy',
                loadComponent: () => import('@map/pages/privacy/privacy.component').then(mod => mod.PrivacyComponent)
            },
            {
                path: 'cookies',
                loadComponent: () => import('@map/pages/cookies/cookies.component').then(mod => mod.CookiesComponent)
            },
            {
                path: 'about',
                loadComponent: () => import('@map/pages/about/about.component').then(mod => mod.AboutComponent)
            },
            {
                path: 'contact',
                loadComponent: () => import('@map/pages/contact/contact.component').then(mod => mod.ContactComponent)
            },
            {
                path: 'malta',
                children: [
                    {
                        path: '',
                        loadComponent: () => import('@map/features/map/shell/map-shell.component').then(m => m.MapShellComponent),
                        children: [
                            {
                                path: '',
                                pathMatch: 'full',
                                loadComponent: () => import('@map/features/map/explore/map-explore.component').then(mod => mod.MapExploreComponent)
                            },
                            {
                                path: 'list',
                                loadComponent: () => import('@map/features/map/list/location-list.component').then(m => m.LocationListComponent)
                            },
                            {
                                path: 'deals',
                                loadComponent: () => import('@map/features/map/deals/deals.component').then(m => m.DealsComponent)
                            },
                            {
                                path: 'events',
                                // Matches only while FEATURES.EVENTS is true (false today); otherwise the redirect below takes the URL.
                                canMatch: [() => FEATURES.EVENTS],
                                loadComponent: () => import('@map/features/events/events-page/events.component').then(m => m.EventsComponent)
                            },
                            // Events switched off: old links and shares land on the map, not on Not found.
                            {
                                path: 'events',
                                redirectTo: '',
                            },
                            {
                                path: 'providers/:id',
                                loadComponent: () => import('@map/features/providers/provider-page/provider-page.component').then(m => m.ProviderPageComponent)
                            },
                            {
                                path: 'experiences/:id',
                                loadComponent: () => import('@map/features/experiences/experience-page/experience-page.component').then(m => m.ExperiencePageComponent)
                            },
                            {
                                path: 'locations/:slug',
                                loadComponent: () => import('@map/features/locations/location-page/location-page.component').then(m => m.LocationPageComponent)
                            },
                            {
                                path: 'saved',
                                loadComponent: () => import('@map/features/saved-places/saved-places.component').then(m => m.SavedPlacesComponent)
                            },
                            {
                                path: 'trip',
                                loadComponent: () => import('@map/features/trip/trip.component').then(m => m.TripComponent)
                            },
                            {
                                path: 'spot',
                                loadComponent: () => import('@map/features/spots/spot-page/spot-page.component').then(m => m.SpotPageComponent)
                            },
                            {
                                path: 'add-spot',
                                loadComponent: () => import('@map/features/spots/add-spot/add-spot.component').then(m => m.AddSpotComponent)
                            },
                            {
                                path: 'me',
                                loadComponent: () => import('@map/features/me/me-page.component').then(m => m.MePageComponent)
                            },
                            {
                                path: 'admin',
                                // Admins only (admin.guard.ts). A UI gate: the data itself is protected by Supabase RLS and RPC checks.
                                canMatch: [adminMatch],
                                loadComponent: () => import('@map/pages/admin/admin-panel.component').then(m => m.AdminPanelComponent)
                            },
                            {
                                // Both group routes match only while FEATURES.GROUPS is true (false in every build since 30 Dec 2026: groups are retired).
                                path: 'groups',
                                canMatch: [() => FEATURES.GROUPS],
                                loadComponent: () => import('@map/features/groups/groups-list/explore-together.component').then(m => m.ExploreTogetherComponent)
                            },
                            {
                                path: 'groups/:id',
                                canMatch: [() => FEATURES.GROUPS],
                                loadComponent: () => import('@map/features/groups/group-detail/group-detail.component').then(m => m.GroupDetailComponent)
                            },
                            {
                                path: 'notifications',
                                loadComponent: () => import('@map/features/notifications/notifications.component').then(m => m.NotificationsComponent)
                            },
                        ]
                    },
                    // The 30 Places lists, one page per year (data.year). The current one (top-places.year.ts) is linked
                    // everywhere; 2026 stays reachable for the links Instagram and ManyChat automations still send.
                    {
                        path: '30-places-2027',
                        data: { year: 2027 },
                        loadComponent: () => import('@map/pages/top-places/top-places.component').then(m => m.TopPlacesComponent)
                    },
                    {
                        path: '30-places-2026',
                        data: { year: 2026 },
                        loadComponent: () => import('@map/pages/top-places/top-places.component').then(m => m.TopPlacesComponent)
                    },
                    {
                        path: 'explorers',
                        loadComponent: () => import('@map/features/explorers/explorers.component').then(m => m.ExplorersComponent)
                    },
                    {
                        path: 'passport',
                        loadComponent: () => import('@map/features/passport/passport.component').then(m => m.PassportComponent)
                    },
                    {
                        path: 'wrapped',
                        loadComponent: () => import('@map/features/wrapped/wrapped.component').then(m => m.WrappedComponent)
                    },
                    {
                        path: 'together',
                        loadComponent: () => import('@map/features/together/together.component').then(m => m.TogetherComponent)
                    },
                    // The rankings moved into Explorers; old links and shares land on that tab.
                    {
                        path: 'leaderboard',
                        redirectTo: () => inject(Router).createUrlTree(['/malta/explorers'], { queryParams: { tab: 'rankings' } }),
                    },
                    {
                        path: 'plan',
                        // The itinerary builder; false in every build today, so /malta/plan lands on the not-found page.
                        canMatch: [() => FEATURES.ROUTE_BUILDER],
                        loadComponent: () => import('@map/features/route-builder/route-builder.component').then(m => m.RouteBuilderComponent)
                    },
                ]
            },
            {
                // The map app's payment page (the booking app's own pay/success route in app.routes.ts is matched first).
                path: 'pay',
                loadComponent: () => import('@map/pages/payment/payment.component').then(m => m.PaymentComponent)
            },
            // Anything else under the map: a way on instead of a blank page or a silent bounce.
            {
                path: '**',
                loadComponent: () => import('@map/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
            },
        ]
    },
];
