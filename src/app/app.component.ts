import { Component, DestroyRef, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnalyticsService } from '@map/core/services/analytics.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styles: [`a { text-decoration: none; }`],
})
export class AppComponent {
  constructor() {
    inject(AnalyticsService).trackPageViews(inject(DestroyRef));
  }
}
