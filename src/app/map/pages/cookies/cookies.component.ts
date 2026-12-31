// Static Cookie Policy page at /cookies. The tables are written by hand in the template, not generated from
// the code. Sets the SEO tags only. No data, no storage.
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '@map/core/services/seo.service';

@Component({
  selector: 'app-cookies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cookies.component.html',
  styleUrl: './cookies.component.scss',
})
export class CookiesComponent implements OnInit {
  // Shown on the page by hand: change it together with the cookie tables in the template.
  lastUpdated = 'December 2026';

  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage('cookies');
  }
}
