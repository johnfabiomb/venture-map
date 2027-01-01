// Writes the SEO tags of the current page into the document head: title, description, keywords, Open Graph, Twitter, robots,
// canonical link and (for places and the 30 places list) the JSON-LD block that index.html ships.
// Pages call it from their own component code; texts for fixed pages come from seo.config.ts. Browser and prerender both run it.
// Every call writes the whole set, so nothing is left over from the previous page: keywords are removed when a page has none, and
// every page that is not a place or the 30 places list gets the site's default JSON-LD back.
import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Experience, Location, Provider } from '@map/core/models';
import {
  SeoConfig, SeoPage, BASE_URL, DEFAULT_IMAGE,
  TREND_SEO, PAGE_SEO, PLACE_COUNT,
} from './seo.config';
import type { TopPlacesYear } from '@map/pages/top-places/top-places.year';

export type { SeoPage } from './seo.config';

/** One entry of the "30 Places" ItemList (structurally matched by the page's TopPlace). */
export interface TrendListItem {
  num: number;
  name: string;
  slug: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  // Fixed pages, with the default JSON-LD (so a place's TouristAttraction data never stays in the head on the next page).
  setPage(page: SeoPage): void {
    this.apply(PAGE_SEO[page]);
    this.resetJsonLd();
  }

  // A 30 Places page: its year's head tags, and the list as JSON-LD (an older year is noindex but keeps its list data).
  setTrendPage(year: TopPlacesYear, places: TrendListItem[]): void {
    this.apply(TREND_SEO[year]);
    this.setTrendJsonLd(TREND_SEO[year], places);
  }

  // Place page. The title carries the name people search when the place has another (`aka`: "Babu Valley (Wied Babu)"):
  // Search Console showed the pages ranking 4 to 9 for those names with almost no clicks, the title not saying them.
  // "Malta Hidden Gem" only for places flagged `hidden`; the others say what the page gives.
  updateMetaData(location: Location): void {
    const rawDesc = location.description.replace(/<[^>]+>/g, '').trim();
    const image = location.img?.startsWith('http') ? location.img : `${BASE_URL}${location.img}`;
    const url = `${BASE_URL}/malta/locations/${location.slug}/`;

    const name = location.aka?.length ? `${location.title} (${location.aka[0]})` : location.title;
    const keywords = location.keywords ?? 'Malta, travel, nature, hidden gems, sightseeing';
    const config: SeoConfig = {
      title: location.hidden ? `${name} - Malta Hidden Gem | Malta Map` : `${name}, Malta: Route & Photos | Malta Map`,
      desc: this.truncate(rawDesc, 155),
      url,
      image,
      imageAlt: `${location.title} - Malta`,
      keywords: location.aka?.length ? `${keywords}, ${location.aka.join(', ')}` : keywords,
    };

    this.apply(config);
    this.updateJsonLd(location, config);
  }

  setProviderPage(provider: Provider): void {
    const rawDesc = provider.description?.replace(/<[^>]+>/g, '').trim() ?? provider.tagline ?? '';
    const image = provider.coverImage
      ? (provider.coverImage.startsWith('http') ? provider.coverImage : `${BASE_URL}${provider.coverImage}`)
      : DEFAULT_IMAGE;

    this.apply({
      title: `${provider.name} · Malta ${this.categoryLabel(provider.category)} | Malta Map`,
      desc: this.truncate(rawDesc || `Book exclusive deals with ${provider.name} in Malta.`, 155),
      url: `${BASE_URL}/malta/providers/${provider.id}/`,
      image,
      imageAlt: `${provider.name} - Malta`,
      keywords: `${provider.name}, Malta ${provider.category}, Malta deals, Malta Map`,
    });
    this.resetJsonLd();
  }

  setExperiencePage(experience: Experience, provider: Provider): void {
    const rawDesc = experience.description?.replace(/<[^>]+>/g, '').trim() || experience.tagline;
    const cover = experience.coverImage ?? provider.coverImage ?? null;
    const image = cover
      ? (cover.startsWith('http') ? cover : `${BASE_URL}${cover}`)
      : DEFAULT_IMAGE;

    this.apply({
      title: `${experience.title} in Malta · with ${provider.name} | Malta Map`,
      desc: this.truncate(rawDesc || `${experience.title} in Malta with ${provider.name}.`, 155),
      url: `${BASE_URL}/malta/experiences/${experience.id}/`,
      image,
      imageAlt: `${experience.title} - Malta`,
      keywords: `${experience.title}, Malta, ${provider.name}, things to do in Malta, Malta Map`,
    });
    this.resetJsonLd();
  }

  // robots is set on every call: noindex pages must say so explicitly, because the next page would otherwise inherit "noindex, nofollow".
  private apply(config: SeoConfig): void {
    const image = config.image ?? DEFAULT_IMAGE;
    const imageAlt = config.imageAlt ?? '';
    const robots = config.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:-1, max-image-preview:large';

    this.titleService.setTitle(config.title);
    this.metaService.updateTag({ name: 'description', content: config.desc });
    if (config.keywords) {
      this.metaService.updateTag({ name: 'keywords', content: config.keywords });
    } else {
      this.metaService.removeTag("name='keywords'");
    }
    this.metaService.updateTag({ property: 'og:title', content: config.title });
    this.metaService.updateTag({ property: 'og:description', content: config.desc });
    this.metaService.updateTag({ property: 'og:url', content: config.url });
    this.metaService.updateTag({ property: 'og:image', content: image });
    this.metaService.updateTag({ property: 'og:image:alt', content: imageAlt });
    this.metaService.updateTag({ property: 'og:locale', content: 'en_US' });
    this.metaService.updateTag({ name: 'twitter:title', content: config.title });
    this.metaService.updateTag({ name: 'twitter:description', content: config.desc });
    this.metaService.updateTag({ name: 'twitter:image', content: image });
    this.metaService.updateTag({ name: 'twitter:image:alt', content: imageAlt });
    this.metaService.updateTag({ name: 'robots', content: robots });
    this.updateCanonical(config.url);
  }

  private updateCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  // Replaces the whole @graph, which also removes the default TouristInformationCenter node (resetJsonLd puts it back on the next fixed page).
  private updateJsonLd(location: Location, config: SeoConfig): void {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script) return;

    const attraction: Record<string, unknown> = {
      '@type': 'TouristAttraction',
      '@id': config.url,
      name: location.title,
      ...(location.aka?.length ? { alternateName: location.aka } : {}),
      description: config.desc,
      url: config.url,
      image: config.image,
      address: {
        '@type': 'PostalAddress',
        addressLocality: location.locality ?? 'Malta',
        addressCountry: 'MT',
      },
      creator: { '@id': `${BASE_URL}/#person` },
    };

    if (location.lat && location.lon) {
      attraction['geo'] = {
        '@type': 'GeoCoordinates',
        latitude: location.lat,
        longitude: location.lon,
      };
    }

    if (location.tags?.length) {
      attraction['amenityFeature'] = location.tags.map((tag: string) => ({
        '@type': 'LocationFeatureSpecification',
        name: tag,
        value: true,
      }));
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [this.websiteNode(), this.personNode(), attraction],
    });
  }

  private setTrendJsonLd(config: SeoConfig, places: TrendListItem[]): void {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script) return;

    // A list with nothing revealed yet is no list to Google: an ItemList without items is invalid structured data.
    if (!places.length) {
      this.resetJsonLd();
      return;
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        this.websiteNode(),
        this.personNode(),
        {
          '@type': 'ItemList',
          '@id': config.url,
          name: config.title.replace(/ ·.*$/, ''),
          description: config.desc,
          url: config.url,
          numberOfItems: places.length,
          // Canonical location URLs: the old `/malta?locationId=` form only redirects.
          itemListElement: places.map(place => ({
            '@type': 'ListItem',
            position: place.num,
            name: place.name,
            url: `${BASE_URL}/malta/locations/${place.slug}/`,
            image: `${BASE_URL}${place.image}`,
          })),
        },
      ],
    });
  }

  private resetJsonLd(): void {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script) return;

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...this.websiteNode(),
          description: "Interactive map of Malta's best hidden gems, caves, beaches and historical sites curated by John Montaño.",
          inLanguage: 'en',
          image: DEFAULT_IMAGE,
        },
        this.personNode(),
        {
          '@type': 'TouristInformationCenter',
          '@id': `${BASE_URL}/#map`,
          name: 'Malta Map - Free Interactive Map',
          description: `Free interactive map featuring ${PLACE_COUNT} hidden gems, caves, beaches and historical sites across Malta and Gozo, with photos and reviews from explorers.`,
          url: `${BASE_URL}/`,
          image: DEFAULT_IMAGE,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Malta',
            addressCountry: 'MT',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 35.9375,
            longitude: 14.3754,
          },
          creator: { '@id': `${BASE_URL}/#person` },
        },
      ],
    });
  }

  private websiteNode(): Record<string, unknown> {
    return {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: 'Malta Map',
      author: { '@id': `${BASE_URL}/#person` },
    };
  }

  private personNode(): Record<string, unknown> {
    return {
      '@type': 'Person',
      '@id': `${BASE_URL}/#person`,
      name: 'John Montaño',
      jobTitle: 'Explorer & Content Creator',
      url: `${BASE_URL}/`,
      sameAs: ['https://www.instagram.com/johnfabiomb/'],
    };
  }

  private categoryLabel(category: string): string {
    const labels: Record<string, string> = {
      'water-sports': 'Water Sports', 'tour': 'Boat Tour', 'hotel': 'Hotel',
      'restaurant': 'Restaurant', 'experience': 'Experience', 'tours': 'Tours',
    };
    return labels[category] ?? category;
  }

  private truncate(text: string, maxLength: number): string {
    return text.length <= maxLength ? text : `${text.substring(0, maxLength - 3)}...`;
  }
}
