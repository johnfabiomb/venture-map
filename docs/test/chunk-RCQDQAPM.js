import {
  EventCardComponent
} from "./chunk-FSTX3TWS.js";
import {
  DAY_FILTERS,
  EVENT_FILTERS,
  PERIOD_FILTERS,
  eventBookUrl,
  events,
  getEventVenuePins,
  matchesDay,
  matchesPeriod,
  nextDate,
  upcomingEvents
} from "./chunk-EAUURBHF.js";
import {
  NavigationService
} from "./chunk-67C7Z5DO.js";
import {
  PanelShellComponent
} from "./chunk-NHU4LUBK.js";
import {
  providers
} from "./chunk-II6LB624.js";
import {
  getExperiencePins
} from "./chunk-2WY2EEL5.js";
import {
  MapBridgeService
} from "./chunk-WFDKVOBO.js";
import "./chunk-CGQMASCW.js";
import {
  IconComponent
} from "./chunk-QX5BTQKJ.js";
import "./chunk-QD6JTEKE.js";
import {
  CURRENT_TOP_YEAR,
  TOP_PLACES_PATH
} from "./chunk-7GAP36IM.js";
import {
  SeoService
} from "./chunk-UQQSRO4C.js";
import "./chunk-AZUYFLWW.js";
import "./chunk-IEJ4QYF7.js";
import "./chunk-2SL27FRV.js";
import {
  takeUntilDestroyed
} from "./chunk-YIJX2KKE.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-B2FSYYRL.js";
import {
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  isPlatformBrowser,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-V6RNGEAB.js";
import "./chunk-2SLMQRIO.js";

// src/app/map/features/events/events-page/events.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function EventsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 3);
    \u0275\u0275element(2, "app-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 5);
    \u0275\u0275text(4, "No events listed right now");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275text(6, "New parties, concerts and pool days in Malta appear here as soon as tickets go on sale.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 7)(8, "a", 8);
    \u0275\u0275text(9, "Browse places");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 9);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(8);
    \u0275\u0275property("routerLink", ctx_r0.topPlacesPath);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("30 Places ", ctx_r0.topPlacesYear, "");
  }
}
function EventsComponent_Conditional_3_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", p_r3.id)("selected", ctx_r0.activePeriod() === p_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r3.label);
  }
}
function EventsComponent_Conditional_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", d_r4.id)("selected", ctx_r0.activeDay() === d_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r4.label);
  }
}
function EventsComponent_Conditional_3_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", c_r5.id)("selected", ctx_r0.activeCategory() === c_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r5.id === "all" ? "All types" : c_r5.label);
  }
}
function EventsComponent_Conditional_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "span");
    \u0275\u0275element(2, "app-icon", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 21);
    \u0275\u0275listener("click", function EventsComponent_Conditional_3_Conditional_10_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.clearVenue());
    });
    \u0275\u0275element(5, "app-icon", 22);
    \u0275\u0275text(6, " Clear");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
  }
}
function EventsComponent_Conditional_3_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-event-card", 23);
    \u0275\u0275listener("selected", function EventsComponent_Conditional_3_For_15_Template_app_event_card_selected_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEvent($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("event", e_r9)("now", ctx_r0.now);
  }
}
function EventsComponent_Conditional_3_ForEmpty_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "p");
    \u0275\u0275text(2, "No events match these filters.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 24);
    \u0275\u0275listener("click", function EventsComponent_Conditional_3_ForEmpty_16_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.clearFilters());
    });
    \u0275\u0275text(4, "Show all events");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "select", 11);
    \u0275\u0275listener("change", function EventsComponent_Conditional_3_Template_select_change_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPeriod($event.target.value));
    });
    \u0275\u0275repeaterCreate(2, EventsComponent_Conditional_3_For_3_Template, 2, 3, "option", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 13);
    \u0275\u0275listener("change", function EventsComponent_Conditional_3_Template_select_change_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setDay($event.target.value));
    });
    \u0275\u0275repeaterCreate(5, EventsComponent_Conditional_3_For_6_Template, 2, 3, "option", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "select", 14);
    \u0275\u0275listener("change", function EventsComponent_Conditional_3_Template_select_change_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setCategory($event.target.value));
    });
    \u0275\u0275repeaterCreate(8, EventsComponent_Conditional_3_For_9_Template, 2, 3, "option", 12, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, EventsComponent_Conditional_3_Conditional_10_Template, 7, 3, "div", 15);
    \u0275\u0275elementStart(11, "div", 16);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 17);
    \u0275\u0275repeaterCreate(14, EventsComponent_Conditional_3_For_15_Template, 1, 2, "app-event-card", 18, _forTrack0, false, EventsComponent_Conditional_3_ForEmpty_16_Template, 5, 0, "div", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.periodFilters);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.dayFilters);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.categoryFilters);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_4_0 = ctx_r0.selectedVenue()) ? 10 : -1, tmp_4_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.filtered().length, " event", ctx_r0.filtered().length === 1 ? "" : "s", "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.filtered());
  }
}
var EventsComponent = class _EventsComponent {
  constructor() {
    this.topPlacesPath = TOP_PLACES_PATH;
    this.topPlacesYear = CURRENT_TOP_YEAR;
    this.now = /* @__PURE__ */ new Date();
    this.allEvents = upcomingEvents(events, this.now);
    this.hasUpcoming = this.allEvents.length > 0;
    this.categoryFilters = EVENT_FILTERS;
    this.periodFilters = PERIOD_FILTERS;
    this.dayFilters = DAY_FILTERS;
    this.activeCategory = signal("all");
    this.activePeriod = signal("all");
    this.activeDay = signal("all");
    this.selectedVenue = signal(null);
    this.filtered = computed(() => {
      const cat = this.activeCategory();
      const period = this.activePeriod();
      const day = this.activeDay();
      const venue = this.selectedVenue();
      return this.allEvents.filter((e) => cat === "all" || e.category === cat).filter((e) => matchesPeriod(e, period, this.now)).filter((e) => matchesDay(e, day)).filter((e) => !venue || e.venue === venue).sort((a, b) => (nextDate(a, this.now) ?? "").localeCompare(nextDate(b, this.now) ?? ""));
    });
    this.platformId = inject(PLATFORM_ID);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.nav = inject(NavigationService);
    this.seo = inject(SeoService);
    this.bridge = inject(MapBridgeService);
  }
  ngOnInit() {
    this.seo.setPage("events");
    if (!isPlatformBrowser(this.platformId))
      return;
    const backTo = this.route.snapshot.queryParamMap.get("backTo");
    const backBtn = backTo === "list" ? { label: "Back", accent: true } : { label: "Back to map" };
    this.bridge.enterPanelMode([], backBtn);
    this.bridge.showGems.set(false);
    this.bridge.clusterPins.set(false);
    this.bridge.experiencePins.set(getExperiencePins(providers));
    this.bridge.eventVenuePins.set(getEventVenuePins(this.allEvents));
    const venue = this.route.snapshot.queryParamMap.get("venue");
    if (venue)
      this.selectedVenue.set(venue);
    this.bridge.eventVenueSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((pin) => {
      this.selectedVenue.set(pin.venue);
      this.bridge.scrollToTop$.next();
    });
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((loc) => {
      if (loc)
        this.router.navigate(["/malta/locations", loc.slug]);
    });
    this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.navigateBack());
  }
  setCategory(id) {
    this.activeCategory.set(id);
  }
  setPeriod(id) {
    this.activePeriod.set(id);
  }
  setDay(id) {
    this.activeDay.set(id);
  }
  clearVenue() {
    this.selectedVenue.set(null);
  }
  clearFilters() {
    this.activeCategory.set("all");
    this.activePeriod.set("all");
    this.activeDay.set("all");
    this.selectedVenue.set(null);
  }
  openEvent(event) {
    if (isPlatformBrowser(this.platformId))
      window.open(eventBookUrl(event), "_blank", "noopener");
  }
  onPanelCloseRequested() {
    this.navigateBack();
  }
  navigateBack() {
    this.nav.back(this.route.snapshot.queryParamMap);
  }
  static {
    this.\u0275fac = function EventsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EventsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventsComponent, selectors: [["app-events"]], decls: 4, vars: 1, consts: [["title", "What's On in Malta", 3, "closeRequested", "dragStart", "dragMove", "dragEnd", "bodyDragStart", "bodyDragMove", "bodyDragEnd"], [1, "events"], [1, "events__none"], [1, "events__none-icon"], ["name", "ticket", 3, "size"], [1, "events__none-title"], [1, "events__none-text"], [1, "events__none-links"], ["routerLink", "/malta/list", 1, "events__btn", "events__btn--primary"], [1, "events__btn", 3, "routerLink"], [1, "events__filters"], ["aria-label", "When", 1, "events__select", 3, "change"], [3, "value", "selected"], ["aria-label", "Day", 1, "events__select", 3, "change"], ["aria-label", "Type", 1, "events__select", 3, "change"], [1, "events__venue-filter"], [1, "events__count"], [1, "events__list"], [3, "event", "now"], [1, "events__empty"], ["name", "pin", 3, "size"], ["type", "button", "aria-label", "Show every venue", 3, "click"], ["name", "close", 3, "size"], [3, "selected", "event", "now"], ["type", "button", 1, "events__btn", 3, "click"]], template: function EventsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-panel-shell", 0);
        \u0275\u0275listener("closeRequested", function EventsComponent_Template_app_panel_shell_closeRequested_0_listener() {
          return ctx.onPanelCloseRequested();
        })("dragStart", function EventsComponent_Template_app_panel_shell_dragStart_0_listener($event) {
          return ctx.bridge.panel.onDragStart($event);
        })("dragMove", function EventsComponent_Template_app_panel_shell_dragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("dragEnd", function EventsComponent_Template_app_panel_shell_dragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        })("bodyDragStart", function EventsComponent_Template_app_panel_shell_bodyDragStart_0_listener($event) {
          return ctx.bridge.panel.startDrag($event);
        })("bodyDragMove", function EventsComponent_Template_app_panel_shell_bodyDragMove_0_listener($event) {
          return ctx.bridge.panel.onDragMove($event);
        })("bodyDragEnd", function EventsComponent_Template_app_panel_shell_bodyDragEnd_0_listener($event) {
          return ctx.bridge.panel.onDragEnd($event);
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275template(2, EventsComponent_Conditional_2_Template, 12, 3, "div", 2)(3, EventsComponent_Conditional_3_Template, 17, 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.hasUpcoming ? 2 : 3);
      }
    }, dependencies: [RouterLink, PanelShellComponent, EventCardComponent, IconComponent], styles: ["\n\n.events[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px 14px 20px;\n}\n.events__filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.events__select[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  padding: 7px 8px;\n  cursor: pointer;\n  appearance: none;\n  -webkit-appearance: none;\n  text-overflow: ellipsis;\n}\n.events__venue-filter[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  background: var(--color-bg-light);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-lg);\n  padding: 8px 12px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-text-secondary);\n}\n.events__venue-filter[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--color-text-secondary);\n}\n.events__venue-filter[_ngcontent-%COMP%]   app-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary-deep);\n}\n.events__venue-filter[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n  border: none;\n  background: none;\n  color: var(--color-text-light);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.events__venue-filter[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--color-text-base);\n}\n.events__count[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--color-text-light);\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.events__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.events__empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  text-align: center;\n  color: var(--color-text-muted);\n  font-size: 13px;\n  padding: 24px 8px;\n}\n.events__empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.events__none[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 28px 12px 12px;\n}\n.events__none-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--color-charcoal);\n  color: var(--color-primary);\n  margin-bottom: 12px;\n}\n.events__none-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--color-text-base);\n}\n.events__none-text[_ngcontent-%COMP%] {\n  margin: 6px 0 16px;\n  max-width: 300px;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: var(--color-text-muted);\n}\n.events__none-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n}\n.events__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  min-height: 40px;\n  padding: 0 18px;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-bg);\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--color-text-base);\n  text-decoration: none;\n  cursor: pointer;\n}\n.events__btn--primary[_ngcontent-%COMP%] {\n  background: var(--color-primary);\n  border-color: var(--color-primary);\n  color: var(--color-charcoal);\n}\n/*# sourceMappingURL=events.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventsComponent, { className: "EventsComponent", filePath: "src/app/map/features/events/events-page/events.component.ts", lineNumber: 34 });
})();
export {
  EventsComponent
};
//# sourceMappingURL=chunk-RCQDQAPM.js.map
