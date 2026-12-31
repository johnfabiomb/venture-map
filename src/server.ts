// Entry for the Angular prerender builder only (angular.json "server", ssr:false): it renders the routes in
// prerender-routes.txt to static HTML at build time. No Node server runs in production.
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(AppComponent, config);
export default bootstrap;
