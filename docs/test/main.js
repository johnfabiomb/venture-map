import {
  AnalyticsService
} from "./chunk-FEA5G2QH.js";
import {
  PAO_PANEL_PATH
} from "./chunk-2SL27FRV.js";
import {
  adminGuard,
  loginGuard,
  memberGuard
} from "./chunk-YOF3H6NI.js";
import "./chunk-YIJX2KKE.js";
import "./chunk-NVNXUO5H.js";
import {
  DomRendererFactory2,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withInMemoryScrolling
} from "./chunk-B2FSYYRL.js";
import "./chunk-756Q34RN.js";
import "./chunk-OCNK24DV.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  DOCUMENT,
  DestroyRef,
  IMAGE_CONFIG,
  Injectable,
  InjectionToken,
  Injector,
  NgZone,
  RendererFactory2,
  RuntimeError,
  inject,
  makeEnvironmentProviders,
  performanceMarkFeature,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵinvalidFactory
} from "./chunk-V6RNGEAB.js";
import {
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/booking/booking.routes.ts
var bookingRoutes = [
  // ── Public (no auth) ──────────────────────────────────────────────
  __spreadValues({
    path: "book",
    loadComponent: () => import("./chunk-7QRNXS4V.js").then((m) => m.ServicePickerComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/service-picker/service-picker.component.ts" } : {}),
  __spreadValues({
    // literals must precede 'book/:token' so they aren't captured as a token
    path: "book/calendar",
    loadComponent: () => import("./chunk-YV7S5N7U.js").then((m) => m.BookingCalendarComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/booking-calendar/booking-calendar.component.ts" } : {}),
  __spreadValues({
    path: "book/checkout",
    loadComponent: () => import("./chunk-XKJPPUBX.js").then((m) => m.BookingCheckoutComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/booking-checkout/booking-checkout.component.ts" } : {}),
  __spreadValues({
    path: "book/mine",
    loadComponent: () => import("./chunk-JRYYJNNL.js").then((m) => m.MyBookingsComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/my-bookings/my-bookings.component.ts" } : {}),
  __spreadValues({
    // Printable invoice. ?token=… serves anon pay-link customers (get_invoice_by_token);
    // the /:id form below serves admins + the booking's own client (get_invoice).
    // Both precede 'book/:token' so 'invoice' isn't captured as a token.
    path: "book/invoice",
    loadComponent: () => import("./chunk-XHXJW7KN.js").then((m) => m.InvoiceComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/invoice/invoice.component.ts" } : {}),
  __spreadValues({
    path: "book/invoice/:id",
    loadComponent: () => import("./chunk-XHXJW7KN.js").then((m) => m.InvoiceComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/invoice/invoice.component.ts" } : {}),
  __spreadValues({
    path: "book/:token",
    loadComponent: () => import("./chunk-L37ZTNBT.js").then((m) => m.BookPageComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/book-page/book-page.component.ts" } : {}),
  __spreadValues({
    path: "pay/success",
    loadComponent: () => import("./chunk-P2NYYJCM.js").then((m) => m.PaymentSuccessComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/payment-success/payment-success.component.ts" } : {}),
  // ── Per-org public booking (slug-driven) ──────────────────────────
  // `:org/book*` — the `book` second segment can't collide with the map app
  // (no map route has `/book` as its 2nd segment). The default `/book` above
  // stays for the primary org.
  __spreadValues({
    path: ":org/book",
    loadComponent: () => import("./chunk-7QRNXS4V.js").then((m) => m.ServicePickerComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/service-picker/service-picker.component.ts" } : {}),
  __spreadValues({
    path: ":org/book/calendar",
    loadComponent: () => import("./chunk-YV7S5N7U.js").then((m) => m.BookingCalendarComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/booking-calendar/booking-calendar.component.ts" } : {}),
  __spreadValues({
    path: ":org/book/checkout",
    loadComponent: () => import("./chunk-XKJPPUBX.js").then((m) => m.BookingCheckoutComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/booking-checkout/booking-checkout.component.ts" } : {}),
  __spreadValues({
    path: ":org/book/mine",
    loadComponent: () => import("./chunk-JRYYJNNL.js").then((m) => m.MyBookingsComponent)
  }, false ? { \u0275entryName: "src/app/booking/public/my-bookings/my-bookings.component.ts" } : {}),
  // ── Studio (logged-in platform) ───────────────────────────────────
  {
    path: "bookings",
    children: [
      __spreadValues({
        path: "login",
        canActivate: [loginGuard],
        loadComponent: () => import("./chunk-MMNZQ5W4.js").then((m) => m.LoginComponent)
      }, false ? { \u0275entryName: "src/app/booking/auth/login/login.component.ts" } : {}),
      __spreadValues({
        // Any member, including a worker (§38). The admin pages below carry `adminGuard`
        // themselves — the shell is the building, not the office.
        path: "",
        canActivate: [memberGuard],
        loadComponent: () => import("./chunk-42OQ5QB6.js").then((m) => m.PlatformShellComponent),
        children: [
          { path: "", redirectTo: "dashboard", pathMatch: "full" },
          // ── A person's own two pages: theirs whatever their role ──────────
          {
            // Their profile, their calendar, their sending address, their payouts.
            path: "me",
            loadComponent: () => import("./chunk-AYZIJEJS.js").then((m) => m.MyAccountComponent)
          },
          {
            // A worker's own diary. Admins have the full bookings list instead, but this
            // page is open to them too: an owner who also shoots is a worker as well.
            path: "my-jobs",
            loadComponent: () => import("./chunk-HDK3VFST.js").then((m) => m.MyJobsComponent)
          },
          {
            // The studio's diary (§39). Reads booking_slots, not Google: a job is here the
            // moment it is booked, with its client and a link through to it.
            path: "calendar",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-EHHMJ5LR.js").then((m) => m.CalendarComponent)
          },
          {
            path: "dashboard",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-KNUGHDVD.js").then((m) => m.DashboardComponent)
          },
          {
            path: "list",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-A2HGICEG.js").then((m) => m.BookingListComponent)
          },
          {
            path: "new",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-3RL3IBBP.js").then((m) => m.BookingFormComponent)
          },
          {
            path: ":id/edit",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-3RL3IBBP.js").then((m) => m.BookingFormComponent)
          },
          {
            path: "expenses",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-A2JVLUXR.js").then((m) => m.ExpensesAdminComponent)
          },
          {
            path: "organizations",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-YWOHYH63.js").then((m) => m.OrganizationsComponent)
          },
          {
            path: "invoices",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-IWQP2ZM7.js").then((m) => m.InvoicesAdminComponent)
          },
          {
            // Standalone invoice — no booking, no time slot. Must precede 'invoices/edit/:invoiceId'
            // so 'new' isn't captured as an id.
            path: "invoices/new",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-6YCRSPPK.js").then((m) => m.InvoiceEditComponent)
          },
          {
            // Keyed on the INVOICE id — the only way to open an invoice that has no booking.
            path: "invoices/edit/:invoiceId",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-6YCRSPPK.js").then((m) => m.InvoiceEditComponent)
          },
          {
            // Keyed on the BOOKING id (kept: the booking detail page links here).
            // Literal segment, so it precedes the catch-all ':id' below.
            path: "invoice-edit/:id",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-6YCRSPPK.js").then((m) => m.InvoiceEditComponent)
          },
          {
            path: "clients",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-PZEV5FIB.js").then((m) => m.ClientListComponent)
          },
          {
            path: "services",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-F7GA2FX6.js").then((m) => m.ServicesAdminComponent)
          },
          {
            path: "staff",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-UIZT7H3K.js").then((m) => m.StaffAdminComponent)
          },
          {
            path: "settings",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-SRKCJSXY.js").then((m) => m.SettingsAdminComponent)
          },
          {
            path: "work",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-KTIEINN2.js").then((m) => m.WorkBoardComponent)
          },
          {
            // Keep LAST: ':id' matches a single segment, so it must come after all
            // the literal routes above (list/new/clients/…) to avoid shadowing them.
            path: ":id",
            canActivate: [adminGuard],
            loadComponent: () => import("./chunk-CYPLDUVM.js").then((m) => m.BookingDetailComponent)
          }
        ]
      }, false ? { \u0275entryName: "src/app/booking/platform/platform-shell/platform-shell.component.ts" } : {})
    ]
  }
];

// src/app/pao-panel/pao-panel.routes.ts
var paoPanelRoutes = [
  __spreadValues({
    path: PAO_PANEL_PATH,
    loadComponent: () => import("./chunk-ZNW7MPCY.js").then((m) => m.PaoPanelShellComponent),
    children: [
      { path: "", redirectTo: "comentarios", pathMatch: "full" },
      {
        path: "comentarios",
        loadComponent: () => import("./chunk-6BNZDC4B.js").then((m) => m.CommentsComponent)
      },
      {
        path: "ideas",
        loadComponent: () => import("./chunk-KTODNW6S.js").then((m) => m.IdeasComponent)
      },
      {
        path: "trabajos",
        loadComponent: () => import("./chunk-LAZ52BOP.js").then((m) => m.JobsComponent)
      },
      {
        path: "numeros",
        loadComponent: () => import("./chunk-QHYUYQZE.js").then((m) => m.NumbersComponent)
      },
      {
        path: "chat",
        loadComponent: () => import("./chunk-N3VEHPNQ.js").then((m) => m.ChatListComponent)
      },
      {
        path: "chat/:chatId",
        loadComponent: () => import("./chunk-ML27CYLI.js").then((m) => m.ChatThreadComponent)
      },
      { path: "**", redirectTo: "comentarios" }
    ]
  }, false ? { \u0275entryName: "src/app/pao-panel/shell/pao-panel-shell.component.ts" } : {})
];

// src/app/app.routes.ts
var routes = [
  ...bookingRoutes,
  // Private Pao panel at one hidden path. Before the landing and map routes so nothing there can claim it.
  ...paoPanelRoutes,
  // Personal landing page at the exact root (johnfabiomb.com/). Standalone — it must NOT
  // sit inside the map chrome, so it precedes the map module and uses pathMatch: 'full'.
  __spreadValues({
    path: "",
    pathMatch: "full",
    loadComponent: () => import("./chunk-BJCNDNPB.js").then((m) => m.LandingComponent)
  }, false ? { \u0275entryName: "src/app/landing/landing.component.ts" } : {}),
  // Map routes are loaded lazily so the map Supabase client (and the full
  // AuthService / UserDataService chain) is never initialised on booking pages.
  // Handles /malta, /privacy, /contact, /pay, … (everything except the bare root).
  __spreadValues({
    path: "",
    loadChildren: () => import("./chunk-D3TLFWKU.js").then((m) => m.mapRoutes)
  }, false ? { \u0275entryName: "src/app/map/map.routes.ts" } : {})
];

// ../map-refresh/repo/node_modules/@angular/platform-browser/fesm2022/animations/async.mjs
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  doc;
  delegate;
  zone;
  animationType;
  moduleImpl;
  _rendererFactoryPromise = null;
  scheduler = null;
  injector = inject(Injector);
  loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
    optional: true
  });
  _engine;
  /**
   *
   * @param moduleImpl allows to provide a mock implmentation (or will load the animation module)
   */
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
  }
  /** @nodoc */
  ngOnDestroy() {
    this._engine?.flush();
  }
  /**
   * @internal
   */
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-OIXNRVM4.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  /**
   * This method is delegating the renderer creation to the factories.
   * It uses default factory while the animation factory isn't loaded
   * and will rely on the animation factory once it is loaded.
   *
   * Calling this method will trigger as side effect the loading of the animation module
   * if the renderered component uses animations.
   */
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    if (typeof renderer.throwOnSyntheticProps === "boolean") {
      renderer.throwOnSyntheticProps = false;
    }
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler ??= this.injector.get(ChangeDetectionScheduler, null, {
        optional: true
      });
      this.scheduler?.notify(
        10
        /* NotificationSource.AsyncAnimationsLoaded */
      );
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
  /**
   * Used during HMR to clear any cached data about a component.
   * @param componentId ID of the component that is being replaced.
   */
  componentReplaced(componentId) {
    this._engine?.flush();
    this.delegate.componentReplaced?.(componentId);
  }
  static \u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
    \u0275\u0275invalidFactory();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AsyncAnimationRendererFactory,
    factory: _AsyncAnimationRendererFactory.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  delegate;
  // List of callbacks that need to be replayed on the animation renderer once its loaded
  replay = [];
  \u0275type = 1;
  constructor(delegate) {
    this.delegate = delegate;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement) {
    this.delegate.removeChild(parent, oldChild, isHostElement);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback, options) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback, options));
    }
    return this.delegate.listen(target, eventName, callback, options);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  if (false) {
    type = "noop";
  }
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: (doc, renderer, zone) => {
      return new AsyncAnimationRendererFactory(doc, renderer, zone, type);
    },
    deps: [DOCUMENT, DomRendererFactory2, NgZone]
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/app/app.config.ts
var appConfig = {
  providers: [
    // Start new navigations at the top; restore the saved position on back/forward.
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: "enabled" })),
    provideAnimationsAsync(),
    {
      // Turns off the NgOptimizedImage console warnings about oversized images and lazy-loaded largest images.
      provide: IMAGE_CONFIG,
      useValue: {
        disableImageSizeWarning: true,
        disableImageLazyLoadWarning: true
      }
    }
  ]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  constructor() {
    inject(AnalyticsService).trackPageViews(inject(DestroyRef));
  }
  static {
    this.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet");
      }
    }, dependencies: [RouterOutlet], styles: ["\n\na[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 14 });
})();

// src/main.ts
window.global = window;
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
    });
  });
}
/*! Bundled license information:

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v19.2.1
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
