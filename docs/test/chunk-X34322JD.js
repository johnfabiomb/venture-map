import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  UserDataService
} from "./chunk-N7XZSJPO.js";
import "./chunk-WTPUH62M.js";
import "./chunk-XHS5AMKG.js";
import {
  AuthService
} from "./chunk-KTIVIXCK.js";
import "./chunk-5FMFH5XE.js";
import "./chunk-EV3GYCRN.js";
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
    loadComponent: () => import("./chunk-2J7I4E6N.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "malta"
      },
      {
        path: "",
        loadComponent: () => import("./chunk-SZSSP55J.js").then((mod) => mod.HomeComponent)
      },
      {
        path: "privacy",
        loadComponent: () => import("./chunk-LWYZOZNC.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-BIS2YZNJ.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-H7BBHTBC.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-3GJY3NBF.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-IUSUKIOF.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-X3G7XDSG.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-RRLQNJ24.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-DZOQQTJM.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-VSHQEMZR.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-IBBTGSTY.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-ENZHHEBI.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-VUD7IIOL.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-33UIARWF.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-GTBFIRJH.js").then((m) => m.TripComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-WHABI37N.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-FRST4GGP.js").then((m) => m.AdminPanelComponent)
              },
              {
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-HQSN2HDE.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-YR2UUPNN.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-3Y5HFJGB.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          {
            path: "30-places-2026",
            loadComponent: () => import("./chunk-VXL7B2NN.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-Y7AWM2HL.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-DFDVR3IE.js").then((m) => m.PassportComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-ASQQZXCS.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        path: "pay",
        loadComponent: () => import("./chunk-RDJ7JU37.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-LU4NYRPK.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-X34322JD.js.map
