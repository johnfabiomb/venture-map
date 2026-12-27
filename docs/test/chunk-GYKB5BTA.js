import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  UserDataService
} from "./chunk-7WWMIM3U.js";
import "./chunk-WQVN5N7X.js";
import "./chunk-YLTD74ZE.js";
import {
  AuthService
} from "./chunk-CP6KJD27.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-CNHGRCFN.js";
import {
  Router
} from "./chunk-EE2DV5RU.js";
import "./chunk-PKYISKCU.js";
import "./chunk-CZGRDU5K.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser
} from "./chunk-OPOWX75C.js";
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
    loadComponent: () => import("./chunk-C65CS7FP.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "malta"
      },
      {
        path: "",
        loadComponent: () => import("./chunk-PTEOMMPY.js").then((mod) => mod.HomeComponent)
      },
      {
        path: "privacy",
        loadComponent: () => import("./chunk-XBQMKUTP.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-7BTZQB43.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-YPA22YU5.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-C3OBKVN7.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-YOBL7UPU.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-J5XYN3O2.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-JKIIKEBN.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-VYXJLB4W.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-VFNYX7AI.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-2GB4BPUG.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-2YXPVLBQ.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-WRFJOBBR.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-5FHJVL6P.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-5IJYVALJ.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-MXSQJYSM.js").then((m) => m.AdminPanelComponent)
              },
              {
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-T3MPC7BZ.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-LJ5DFVZG.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-AZO74H3B.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          {
            path: "30-places-2026",
            loadComponent: () => import("./chunk-GMDNRNI4.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-ONGL5QAT.js").then((m) => m.ExplorersComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-3Q7TEIGW.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        path: "pay",
        loadComponent: () => import("./chunk-MJEXUFMQ.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-5LCHD44F.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-GYKB5BTA.js.map
