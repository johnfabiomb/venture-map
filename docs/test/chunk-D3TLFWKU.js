import {
  FEATURES
} from "./chunk-OR5GPIPY.js";
import {
  UserDataService
} from "./chunk-UPGHHYZC.js";
import "./chunk-SXDD54F3.js";
import {
  AuthService
} from "./chunk-ZXRMPE5C.js";
import "./chunk-QD6JTEKE.js";
import "./chunk-AZUYFLWW.js";
import "./chunk-IEJ4QYF7.js";
import "./chunk-2SL27FRV.js";
import "./chunk-YIJX2KKE.js";
import {
  Router
} from "./chunk-B2FSYYRL.js";
import "./chunk-OCNK24DV.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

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
    loadComponent: () => import("./chunk-BQ6LJYVK.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "privacy",
        loadComponent: () => import("./chunk-MU2VASBD.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-RXLIMXVQ.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-6RRVALIM.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-QADF642O.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-JNQ37WKY.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-5RSHJ6SG.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-IMDAKJDR.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-I5OLUOGE.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                // Matches only while FEATURES.EVENTS is true (false today); otherwise the redirect below takes the URL.
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-RCQDQAPM.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-MAVQT632.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-77RKJYVK.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-KFGQCT4J.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-ULKLWUBX.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-BYZ3MZCJ.js").then((m) => m.TripComponent)
              },
              {
                path: "spot",
                loadComponent: () => import("./chunk-LPJGNS7A.js").then((m) => m.SpotPageComponent)
              },
              {
                path: "add-spot",
                loadComponent: () => import("./chunk-YAL2JXQN.js").then((m) => m.AddSpotComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-BS6R7UCW.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                // Admins only (admin.guard.ts). A UI gate: the data itself is protected by Supabase RLS and RPC checks.
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-TTZ56OOL.js").then((m) => m.AdminPanelComponent)
              },
              {
                // Both group routes match only while FEATURES.GROUPS is true (false in every build since 30 Dec 2026: groups are retired).
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-DMXXX2HP.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-O6GTWESG.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-W7JI3EJ7.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          // The 30 Places lists, one page per year (data.year). The current one (top-places.year.ts) is linked
          // everywhere; 2026 stays reachable for the links Instagram and ManyChat automations still send.
          {
            path: "30-places-2027",
            data: { year: 2027 },
            loadComponent: () => import("./chunk-AXI6TR2C.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "30-places-2026",
            data: { year: 2026 },
            loadComponent: () => import("./chunk-AXI6TR2C.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-FNSEQTOV.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-5J6HFVXE.js").then((m) => m.PassportComponent)
          },
          {
            path: "wrapped",
            loadComponent: () => import("./chunk-PDZZQ4HD.js").then((m) => m.WrappedComponent)
          },
          {
            path: "together",
            loadComponent: () => import("./chunk-7MSV7KCA.js").then((m) => m.TogetherComponent)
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
            loadComponent: () => import("./chunk-4HF2QU7N.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        // The map app's payment page (the booking app's own pay/success route in app.routes.ts is matched first).
        path: "pay",
        loadComponent: () => import("./chunk-37HS45UP.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-ZNHGOKPZ.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-D3TLFWKU.js.map
