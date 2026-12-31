// App entry of the browser build (angular.json "browser"): boots AppComponent with appConfig, then registers
// the hand-written offline worker /sw.js after the page load event. Angular's own ngsw is not used.
// The prerender build uses src/server.ts instead.
// OpenLayers expects a Node.js-style `global` — polyfill it for the browser
(window as any).global = window;

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

// Absolute "/sw.js": the worker at the site root, also when this is the /test/ staging build. A failed registration is ignored on purpose.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
