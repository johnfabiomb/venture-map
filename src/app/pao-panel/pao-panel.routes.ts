import { Routes } from '@angular/router';
import { PAO_PANEL_PATH } from './pao-panel.config';

/**
 * The private Pao panel, at one hidden path. Not linked from anywhere, not in the sitemap, not
 * in prerender-routes.txt (it is served by the 404.html fallback like the rest of the booking
 * app, and SeoService marks it noindex). Tabs are child routes so the phone's back button and
 * a reload land where you were.
 */
export const paoPanelRoutes: Routes = [
  {
    path: PAO_PANEL_PATH,
    loadComponent: () => import('./shell/pao-panel-shell.component').then(m => m.PaoPanelShellComponent),
    children: [
      { path: '', redirectTo: 'comentarios', pathMatch: 'full' },
      {
        path: 'comentarios',
        loadComponent: () => import('./screens/comments/comments.component').then(m => m.CommentsComponent),
      },
      {
        path: 'ideas',
        loadComponent: () => import('./screens/ideas/ideas.component').then(m => m.IdeasComponent),
      },
      {
        path: 'trabajos',
        loadComponent: () => import('./screens/jobs/jobs.component').then(m => m.JobsComponent),
      },
      {
        path: 'numeros',
        loadComponent: () => import('./screens/numbers/numbers.component').then(m => m.NumbersComponent),
      },
      {
        path: 'chat',
        loadComponent: () => import('./screens/chat/chat-list.component').then(m => m.ChatListComponent),
      },
      {
        path: 'chat/:chatId',
        loadComponent: () => import('./screens/chat/chat-thread.component').then(m => m.ChatThreadComponent),
      },
      { path: '**', redirectTo: 'comentarios' },
    ],
  },
];
