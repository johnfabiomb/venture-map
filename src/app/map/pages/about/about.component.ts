// Static About page at /about (text written by hand, the place count read from locations.json). Sets the SEO
// tags only (SeoService page "about"). No data, no storage.
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '@map/core/services/seo.service';
import { PLACE_COUNT } from '@map/core/services/seo.config';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly placeCount = PLACE_COUNT;

  ngOnInit(): void {
    this.seo.setPage('about');
  }
}
