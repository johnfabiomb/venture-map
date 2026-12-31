// Static Privacy Policy page at /privacy (text written by hand in the template). Sets the SEO tags only.
// No data, no storage.
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '@map/core/services/seo.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss',
})
export class PrivacyComponent implements OnInit {
  // Shown on the page by hand: change it together with the policy text in the template.
  lastUpdated = 'December 2026';

  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage('privacy');
  }
}
