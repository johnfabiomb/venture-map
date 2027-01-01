import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  UserDataService
} from "./chunk-4VDFQCNX.js";
import "./chunk-OXXQQYXC.js";
import {
  AuthService
} from "./chunk-7ZO25RHP.js";
import "./chunk-QD6JTEKE.js";
import "./chunk-WKWRNPGJ.js";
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
    loadComponent: () => import("./chunk-LDLCYRUH.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "privacy",
        loadComponent: () => import("./chunk-M6G7NT3L.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-MSOOTN3F.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-6OMPJ7YU.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-BYV37ON5.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-2SCENNZZ.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-72QPARG6.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-KQWFKGMV.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-5RLOCYRL.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                // Matches only while FEATURES.EVENTS is true (false today); otherwise the redirect below takes the URL.
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-CMHSIQHA.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-PFJRYI3M.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-2CFCXPJR.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-QO7JAOLS.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-6FUXQFCK.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-TAX3MKOW.js").then((m) => m.TripComponent)
              },
              {
                path: "spot",
                loadComponent: () => import("./chunk-5YNIZWLP.js").then((m) => m.SpotPageComponent)
              },
              {
                path: "add-spot",
                loadComponent: () => import("./chunk-HSBIJFKJ.js").then((m) => m.AddSpotComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-Z4NLDQU7.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                // Admins only (admin.guard.ts). A UI gate: the data itself is protected by Supabase RLS and RPC checks.
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-3N2CRCJZ.js").then((m) => m.AdminPanelComponent)
              },
              {
                // Both group routes match only while FEATURES.GROUPS is true (false in every build since 30 Dec 2026: groups are retired).
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-47MS74NF.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-RNHTVBNK.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-JWGN43TT.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          // The 30 Places lists, one page per year (data.year). The current one (top-places.year.ts) is linked
          // everywhere; 2026 stays reachable for the links Instagram and ManyChat automations still send.
          {
            path: "30-places-2027",
            data: { year: 2027 },
            loadComponent: () => import("./chunk-I5RDAUH4.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "30-places-2026",
            data: { year: 2026 },
            loadComponent: () => import("./chunk-I5RDAUH4.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-W4OAUOAR.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-CK27AXOU.js").then((m) => m.PassportComponent)
          },
          {
            path: "wrapped",
            loadComponent: () => import("./chunk-DLIDN5WL.js").then((m) => m.WrappedComponent)
          },
          {
            path: "together",
            loadComponent: () => import("./chunk-V5SEW35Q.js").then((m) => m.TogetherComponent)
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
        loadComponent: () => import("./chunk-QNMXKPRS.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-FYC4IUSO.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-WX2RCVUV.js.map
