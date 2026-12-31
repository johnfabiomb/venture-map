// Providers shared by the browser and the prerender build (app.config.server.ts merges this file).
// Not provided anywhere in the app: HttpClient, client hydration, Angular service worker, a global ErrorHandler.
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { IMAGE_CONFIG } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    // Start new navigations at the top; restore the saved position on back/forward.
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
    provideAnimationsAsync(),
    {
      // Turns off the NgOptimizedImage console warnings about oversized images and lazy-loaded largest images.
      provide: IMAGE_CONFIG,
      useValue: {
        disableImageSizeWarning: true,
        disableImageLazyLoadWarning: true,
      },
    },
  ],
};
