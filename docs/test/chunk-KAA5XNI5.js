import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  UserDataService
} from "./chunk-FLEXE4U7.js";
import "./chunk-QKITVQ3R.js";
import {
  AuthService
} from "./chunk-KNQ7QBXY.js";
import "./chunk-Y4H4IA7B.js";
import "./chunk-YYIJMTZJ.js";
import "./chunk-YOVHTHEQ.js";
import {
  Router
} from "./chunk-HL7C3TMQ.js";
import "./chunk-5HLY5KWO.js";
import "./chunk-IKFBBJ5V.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser
} from "./chunk-QTIQZLCA.js";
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
    loadComponent: () => import("./chunk-VO7IB3K3.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "malta"
      },
      {
        path: "",
        loadComponent: () => import("./chunk-UI4TA4QG.js").then((mod) => mod.HomeComponent)
      },
      {
        path: "privacy",
        loadComponent: () => import("./chunk-QGQ6IP24.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-KTG7IKI5.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-525XJYDO.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-2PWJ2WWI.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-AM737HEJ.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-SWLQ4N6F.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-2MS2AL4Y.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-AK2LKPTF.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-AWJPCNSB.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-RJ5FL55R.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-G3RLBF5D.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-IQXNLHHD.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-FNSZ7ULZ.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-3BS5LAZH.js").then((m) => m.TripComponent)
              },
              {
                path: "spot",
                loadComponent: () => import("./chunk-V4M76TX3.js").then((m) => m.SpotPageComponent)
              },
              {
                path: "add-spot",
                loadComponent: () => import("./chunk-YYTGBDEP.js").then((m) => m.AddSpotComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-SB4X6VGU.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-WAB4H5OM.js").then((m) => m.AdminPanelComponent)
              },
              {
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-NHVCGDD2.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-WS7GC2KH.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-MX7J7BTJ.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          {
            path: "30-places-2026",
            loadComponent: () => import("./chunk-SGNUGQ5W.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-KE6E2TN6.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-RAIJR3DX.js").then((m) => m.PassportComponent)
          },
          {
            path: "wrapped",
            loadComponent: () => import("./chunk-LAZK5CNB.js").then((m) => m.WrappedComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-JCBGLJQK.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        path: "pay",
        loadComponent: () => import("./chunk-AZQ7OFDF.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-HZYDAOZJ.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-KAA5XNI5.js.map
