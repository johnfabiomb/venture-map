import {
  FEATURES
} from "./chunk-OZLPYZWT.js";
import {
  UserDataService
} from "./chunk-S4TDQGMG.js";
import "./chunk-VWNBH64J.js";
import {
  AuthService
} from "./chunk-DLZ26VIF.js";
import "./chunk-4REJZHZU.js";
import "./chunk-IFMBDCKM.js";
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
    loadComponent: () => import("./chunk-DXNSQCOI.js").then((m) => m.MapRootComponent),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "malta"
      },
      {
        path: "",
        loadComponent: () => import("./chunk-HKEX7B7S.js").then((mod) => mod.HomeComponent)
      },
      {
        path: "privacy",
        loadComponent: () => import("./chunk-ZBJJCHA4.js").then((mod) => mod.PrivacyComponent)
      },
      {
        path: "cookies",
        loadComponent: () => import("./chunk-QHJYFZM4.js").then((mod) => mod.CookiesComponent)
      },
      {
        path: "about",
        loadComponent: () => import("./chunk-FA7QIKFA.js").then((mod) => mod.AboutComponent)
      },
      {
        path: "contact",
        loadComponent: () => import("./chunk-CMRM5LSL.js").then((mod) => mod.ContactComponent)
      },
      {
        path: "malta",
        children: [
          {
            path: "",
            loadComponent: () => import("./chunk-2GI2XNME.js").then((m) => m.MapShellComponent),
            children: [
              {
                path: "",
                pathMatch: "full",
                loadComponent: () => import("./chunk-J6GMIUCM.js").then((mod) => mod.MapExploreComponent)
              },
              {
                path: "list",
                loadComponent: () => import("./chunk-QR4FZQ5E.js").then((m) => m.LocationListComponent)
              },
              {
                path: "deals",
                loadComponent: () => import("./chunk-UMDXPNBU.js").then((m) => m.DealsComponent)
              },
              {
                path: "events",
                canMatch: [() => FEATURES.EVENTS],
                loadComponent: () => import("./chunk-S237XL35.js").then((m) => m.EventsComponent)
              },
              // Events switched off: old links and shares land on the map, not on Not found.
              {
                path: "events",
                redirectTo: ""
              },
              {
                path: "providers/:id",
                loadComponent: () => import("./chunk-UWCTZQER.js").then((m) => m.ProviderPageComponent)
              },
              {
                path: "experiences/:id",
                loadComponent: () => import("./chunk-G4ZGPD75.js").then((m) => m.ExperiencePageComponent)
              },
              {
                path: "locations/:slug",
                loadComponent: () => import("./chunk-EFNO535E.js").then((m) => m.LocationPageComponent)
              },
              {
                path: "saved",
                loadComponent: () => import("./chunk-CVQWOVZ6.js").then((m) => m.SavedPlacesComponent)
              },
              {
                path: "trip",
                loadComponent: () => import("./chunk-5IO67B3Y.js").then((m) => m.TripComponent)
              },
              {
                path: "spot",
                loadComponent: () => import("./chunk-CEH3MJ7A.js").then((m) => m.SpotPageComponent)
              },
              {
                path: "add-spot",
                loadComponent: () => import("./chunk-AI2VCWGK.js").then((m) => m.AddSpotComponent)
              },
              {
                path: "me",
                loadComponent: () => import("./chunk-3RTFLBHN.js").then((m) => m.MePageComponent)
              },
              {
                path: "admin",
                canMatch: [adminMatch],
                loadComponent: () => import("./chunk-TGDZND5D.js").then((m) => m.AdminPanelComponent)
              },
              {
                path: "groups",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-CMFDYO3W.js").then((m) => m.ExploreTogetherComponent)
              },
              {
                path: "groups/:id",
                canMatch: [() => FEATURES.GROUPS],
                loadComponent: () => import("./chunk-HNLG64AV.js").then((m) => m.GroupDetailComponent)
              },
              {
                path: "notifications",
                loadComponent: () => import("./chunk-DOZNV7VX.js").then((m) => m.NotificationsComponent)
              }
            ]
          },
          {
            path: "30-places-2026",
            loadComponent: () => import("./chunk-2ASUTOA3.js").then((m) => m.TopPlacesComponent)
          },
          {
            path: "explorers",
            loadComponent: () => import("./chunk-NQ34WPBC.js").then((m) => m.ExplorersComponent)
          },
          {
            path: "passport",
            loadComponent: () => import("./chunk-CUIGADFK.js").then((m) => m.PassportComponent)
          },
          {
            path: "wrapped",
            loadComponent: () => import("./chunk-HMZGSCJR.js").then((m) => m.WrappedComponent)
          },
          {
            path: "together",
            loadComponent: () => import("./chunk-U5LVJNVT.js").then((m) => m.TogetherComponent)
          },
          // The rankings moved into Explorers; old links and shares land on that tab.
          {
            path: "leaderboard",
            redirectTo: () => inject(Router).createUrlTree(["/malta/explorers"], { queryParams: { tab: "rankings" } })
          },
          {
            path: "plan",
            canMatch: [() => FEATURES.ROUTE_BUILDER],
            loadComponent: () => import("./chunk-TIAAUQQQ.js").then((m) => m.RouteBuilderComponent)
          }
        ]
      },
      {
        path: "pay",
        loadComponent: () => import("./chunk-3AFYGLH6.js").then((m) => m.PaymentComponent)
      },
      // Anything else under the map: a way on instead of a blank page or a silent bounce.
      {
        path: "**",
        loadComponent: () => import("./chunk-J3IASBBF.js").then((m) => m.NotFoundComponent)
      }
    ]
  }, false ? { \u0275entryName: "src/app/map/map-root.component.ts" } : {})
];
export {
  mapRoutes
};
//# sourceMappingURL=chunk-M6OXOFEL.js.map
