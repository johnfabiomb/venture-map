import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  UserDataService
} from "./chunk-DBLYDXR3.js";
import "./chunk-OXXQQYXC.js";
import {
  AuthService
} from "./chunk-7ZO25RHP.js";
import "./chunk-QD6JTEKE.js";
import "./chunk-4CG2YBOQ.js";
import "./chunk-IEJ4QYF7.js";
import "./chunk-VBEFZ6GR.js";
import {
  Router
} from "./chunk-4VTL5EBL.js";
import "./chunk-DKJSHDXK.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser
} from "./chunk-RMIAQS63.js";
import {
  __async,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/guards/admin.guard.ts
var adminMatch = () => __async(void 0, null, function* () {
  if (!isPlatformBrowser(inject(PLATFORM_ID)))
    return false;
  const auth = inject(AuthService);
  const userData = inject(UserDataService);
  yield auth.ready;
  if (!auth.isLoggedIn())
    return false;
  yield userData.whenLoaded();
  return userData.isAdmin();
});

// src/app/map/map.routes.ts
var mapRoutes = [
  __spreadValues({
    path: "",
    loadComponent: () => import("./chunk-CCNDG34Y.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "privacy",
        loadComponent: () => import("./chunk-PFXMYRKP.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-ZDJR5O3W.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-FMOP7MYD.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-3HDUJL3A.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-OIS25GKJ.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-RXL6UXBI.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-MC5TMEGO.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-HYPBUSPJ.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                // Matches only while FEATURES.EVENTS is true (false today); otherwise the redirect below takes the URL.
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-5KLPBVPR.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-G6SSPF4F.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-KQLGVQ43.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-FOSYLBHQ.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-PVVHLD45.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-ZZXIMVV3.js").then((m) => m.TripComponent)
              },
              {
                path: "spot",
                loadComponent: () => import("./chunk-XPITAGV7.js").then((m) => m.SpotPageComponent)
              },
              {
                path: "add-spot",
                loadComponent: () => import("./chunk-DETHUUDW.js").then((m) => m.AddSpotComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-PIMRQLAF.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                // Admins only (admin.guard.ts). A UI gate: the data itself is protected by Supabase RLS and RPC checks.
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-2KC4SCLN.js").then((m) => m.AdminPanelComponent)
              },
              {
                // Both group routes match only while FEATURES.GROUPS is true (false in every build since 30 Dec 2026: groups are retired).
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-OPWFQN7V.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-7SI2WGG5.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-SKJ5X742.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          // The 30 Places lists, one page per year (data.year). The current one (top-places.year.ts) is linked
          // everywhere; 2026 stays reachable for the links Instagram and ManyChat automations still send.
          {
            path: "30-places-2027",
            data: { year: 2027 },
            loadComponent: () => import("./chunk-IXQH7F7E.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "30-places-2026",
            data: { year: 2026 },
            loadComponent: () => import("./chunk-IXQH7F7E.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-J34NCDOD.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-ANGWI42J.js").then((m) => m.PassportComponent)
          },
          {
            path: "wrapped",
            loadComponent: () => import("./chunk-Z6J5STOF.js").then((m) => m.WrappedComponent)
          },
          {
            path: "together",
            loadComponent: () => import("./chunk-EYS5FYW3.js").then((m) => m.TogetherComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            // The itinerary builder; false in every build today, so /malta/plan lands on the not-found page.
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-BHWY5AN3.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        // The map app's payment page (the booking app's own pay/success route in app.routes.ts is matched first).
        path: "pay",
        loadComponent: () => import("./chunk-LN2CSYIV.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-NBQVXSN4.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-SPHVBSEC.js.map
