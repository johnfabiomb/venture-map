// Prerender-only config: the browser config plus provideServerRendering(). Used by src/server.ts when the build
// prerenders prerender-routes.txt; nothing is served from a Node server.
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering()],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
