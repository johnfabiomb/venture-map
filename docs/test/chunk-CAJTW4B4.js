import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  UserDataService
} from "./chunk-6CUX5LFG.js";
import "./chunk-AZW3AVPC.js";
import "./chunk-YLTD74ZE.js";
import {
  AuthService
} from "./chunk-KHXE5ETO.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-RGFBAFU4.js";
import {
  Router
} from "./chunk-LCEUBFXA.js";
import "./chunk-IIM6DD7U.js";
import "./chunk-7RV5UTLD.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser
} from "./chunk-DSIKVVGE.js";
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
    loadComponent: () => import("./chunk-4YAWNUW3.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "malta"
      },
      {
        path: "",
        loadComponent: () => import("./chunk-RPCVHDXT.js").then((mod) => mod.HomeComponent)
      },
      {
        path: "privacy",
        loadComponent: () => import("./chunk-N2EKHTFR.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-K4KZNWBQ.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-GNZIKLDY.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-IUPRE22E.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-IZLRJYPA.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-CITKRU24.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-MG4YC3PC.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-VQJQAS26.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-V4UUKIFQ.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-HGSRH67O.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-UYY77XWH.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-W7HQFZJ2.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-IWLZPMMH.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-EB5JWHJB.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-BCA6HTI6.js").then((m) => m.AdminPanelComponent)
              },
              {
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-ZMMJQWXA.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-PPQP7RYN.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-2K4BO2UJ.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          {
            path: "30-places-2026",
            loadComponent: () => import("./chunk-CSY45J34.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-XMZSQEG2.js").then((m) => m.ExplorersComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-XKAFSVTX.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        path: "pay",
        loadComponent: () => import("./chunk-6AZKPX4T.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-UU5D3WHU.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-CAJTW4B4.js.map
