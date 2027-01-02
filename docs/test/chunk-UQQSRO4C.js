import {
  BASE_URL,
  DEFAULT_IMAGE,
  PAGE_SEO,
  PLACE_COUNT,
  TREND_SEO
} from "./chunk-AZUYFLWW.js";
import {
  Meta,
  Title
} from "./chunk-B2FSYYRL.js";
import {
  DOCUMENT,
  inject,
  ɵɵdefineInjectable
} from "./chunk-V6RNGEAB.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/map/core/services/seo.service.ts
var SeoService = class _SeoService {
  constructor() {
    this.titleService = inject(Title);
    this.metaService = inject(Meta);
    this.document = inject(DOCUMENT);
  }
  // Fixed pages, with the default JSON-LD (so a place's TouristAttraction data never stays in the head on the next page).
  setPage(page) {
    this.apply(PAGE_SEO[page]);
    this.resetJsonLd();
  }
  // A 30 Places page: its year's head tags, and the list as JSON-LD (an older year is noindex but keeps its list data).
  setTrendPage(year, places) {
    this.apply(TREND_SEO[year]);
    this.setTrendJsonLd(TREND_SEO[year], places);
  }
  // Place page. The title carries the name people search when the place has another (`aka`: "Babu Valley (Wied Babu)"):
  // Search Console showed the pages ranking 4 to 9 for those names with almost no clicks, the title not saying them.
  // "Malta Hidden Gem" only for places flagged `hidden`; the others say what the page gives.
  updateMetaData(location) {
    const rawDesc = location.description.replace(/<[^>]+>/g, "").trim();
    const image = location.img?.startsWith("http") ? location.img : `${BASE_URL}${location.img}`;
    const url = `${BASE_URL}/malta/locations/${location.slug}/`;
    const name = location.aka?.length ? `${location.title} (${location.aka[0]})` : location.title;
    const keywords = location.keywords ?? "Malta, travel, nature, hidden gems, sightseeing";
    const config = {
      title: location.hidden ? `${name} - Malta Hidden Gem | Malta Map` : `${name}, Malta: Route & Photos | Malta Map`,
      desc: this.truncate(rawDesc, 155),
      url,
      image,
      imageAlt: `${location.title} - Malta`,
      keywords: location.aka?.length ? `${keywords}, ${location.aka.join(", ")}` : keywords
    };
    this.apply(config);
    this.updateJsonLd(location, config);
  }
  setProviderPage(provider) {
    const rawDesc = provider.description?.replace(/<[^>]+>/g, "").trim() ?? provider.tagline ?? "";
    const image = provider.coverImage ? provider.coverImage.startsWith("http") ? provider.coverImage : `${BASE_URL}${provider.coverImage}` : DEFAULT_IMAGE;
    this.apply({
      title: `${provider.name} \xB7 Malta ${this.categoryLabel(provider.category)} | Malta Map`,
      desc: this.truncate(rawDesc || `Book exclusive deals with ${provider.name} in Malta.`, 155),
      url: `${BASE_URL}/malta/providers/${provider.id}/`,
      image,
      imageAlt: `${provider.name} - Malta`,
      keywords: `${provider.name}, Malta ${provider.category}, Malta deals, Malta Map`
    });
    this.resetJsonLd();
  }
  setExperiencePage(experience, provider) {
    const rawDesc = experience.description?.replace(/<[^>]+>/g, "").trim() || experience.tagline;
    const cover = experience.coverImage ?? provider.coverImage ?? null;
    const image = cover ? cover.startsWith("http") ? cover : `${BASE_URL}${cover}` : DEFAULT_IMAGE;
    this.apply({
      title: `${experience.title} in Malta \xB7 with ${provider.name} | Malta Map`,
      desc: this.truncate(rawDesc || `${experience.title} in Malta with ${provider.name}.`, 155),
      url: `${BASE_URL}/malta/experiences/${experience.id}/`,
      image,
      imageAlt: `${experience.title} - Malta`,
      keywords: `${experience.title}, Malta, ${provider.name}, things to do in Malta, Malta Map`
    });
    this.resetJsonLd();
  }
  // robots is set on every call: noindex pages must say so explicitly, because the next page would otherwise inherit "noindex, nofollow".
  apply(config) {
    const image = config.image ?? DEFAULT_IMAGE;
    const imageAlt = config.imageAlt ?? "";
    const robots = config.noindex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large";
    this.titleService.setTitle(config.title);
    this.metaService.updateTag({ name: "description", content: config.desc });
    if (config.keywords) {
      this.metaService.updateTag({ name: "keywords", content: config.keywords });
    } else {
      this.metaService.removeTag("name='keywords'");
    }
    this.metaService.updateTag({ property: "og:title", content: config.title });
    this.metaService.updateTag({ property: "og:description", content: config.desc });
    this.metaService.updateTag({ property: "og:url", content: config.url });
    this.metaService.updateTag({ property: "og:image", content: image });
    this.metaService.updateTag({ property: "og:image:alt", content: imageAlt });
    this.metaService.updateTag({ property: "og:locale", content: "en_US" });
    this.metaService.updateTag({ name: "twitter:title", content: config.title });
    this.metaService.updateTag({ name: "twitter:description", content: config.desc });
    this.metaService.updateTag({ name: "twitter:image", content: image });
    this.metaService.updateTag({ name: "twitter:image:alt", content: imageAlt });
    this.metaService.updateTag({ name: "robots", content: robots });
    this.updateCanonical(config.url);
  }
  updateCanonical(url) {
    let link = this.document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement("link");
      link.setAttribute("rel", "canonical");
      this.document.head.appendChild(link);
    }
    link.setAttribute("href", url);
  }
  // Replaces the whole @graph, which also removes the default TouristInformationCenter node (resetJsonLd puts it back on the next fixed page).
  updateJsonLd(location, config) {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script)
      return;
    const attraction = __spreadProps(__spreadValues({
      "@type": "TouristAttraction",
      "@id": config.url,
      name: location.title
    }, location.aka?.length ? { alternateName: location.aka } : {}), {
      description: config.desc,
      url: config.url,
      image: config.image,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.locality ?? "Malta",
        addressCountry: "MT"
      },
      creator: { "@id": `${BASE_URL}/#person` }
    });
    if (location.lat && location.lon) {
      attraction["geo"] = {
        "@type": "GeoCoordinates",
        latitude: location.lat,
        longitude: location.lon
      };
    }
    if (location.tags?.length) {
      attraction["amenityFeature"] = location.tags.map((tag) => ({
        "@type": "LocationFeatureSpecification",
        name: tag,
        value: true
      }));
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [this.websiteNode(), this.personNode(), attraction]
    });
  }
  setTrendJsonLd(config, places) {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script)
      return;
    if (!places.length) {
      this.resetJsonLd();
      return;
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        this.websiteNode(),
        this.personNode(),
        {
          "@type": "ItemList",
          "@id": config.url,
          name: config.title.replace(/ ·.*$/, ""),
          description: config.desc,
          url: config.url,
          numberOfItems: places.length,
          // Canonical location URLs: the old `/malta?locationId=` form only redirects.
          itemListElement: places.map((place) => ({
            "@type": "ListItem",
            position: place.num,
            name: place.name,
            url: `${BASE_URL}/malta/locations/${place.slug}/`,
            image: `${BASE_URL}${place.image}`
          }))
        }
      ]
    });
  }
  resetJsonLd() {
    const script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script)
      return;
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        __spreadProps(__spreadValues({}, this.websiteNode()), {
          description: "Interactive map of Malta's best hidden gems, caves, beaches and historical sites curated by John Monta\xF1o.",
          inLanguage: "en",
          image: DEFAULT_IMAGE
        }),
        this.personNode(),
        {
          "@type": "TouristInformationCenter",
          "@id": `${BASE_URL}/#map`,
          name: "Malta Map - Free Interactive Map",
          description: `Free interactive map featuring ${PLACE_COUNT} hidden gems, caves, beaches and historical sites across Malta and Gozo, with photos and reviews from explorers.`,
          url: `${BASE_URL}/`,
          image: DEFAULT_IMAGE,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Malta",
            addressCountry: "MT"
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 35.9375,
            longitude: 14.3754
          },
          creator: { "@id": `${BASE_URL}/#person` }
        }
      ]
    });
  }
  websiteNode() {
    return {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: "Malta Map",
      author: { "@id": `${BASE_URL}/#person` }
    };
  }
  personNode() {
    return {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "John Monta\xF1o",
      jobTitle: "Explorer & Content Creator",
      url: `${BASE_URL}/`,
      sameAs: ["https://www.instagram.com/johnfabiomb/"]
    };
  }
  categoryLabel(category) {
    const labels = {
      "water-sports": "Water Sports",
      "tour": "Boat Tour",
      "hotel": "Hotel",
      "restaurant": "Restaurant",
      "experience": "Experience",
      "tours": "Tours"
    };
    return labels[category] ?? category;
  }
  truncate(text, maxLength) {
    return text.length <= maxLength ? text : `${text.substring(0, maxLength - 3)}...`;
  }
  static {
    this.\u0275fac = function SeoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SeoService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SeoService, factory: _SeoService.\u0275fac, providedIn: "root" });
  }
};

export {
  SeoService
};
//# sourceMappingURL=chunk-UQQSRO4C.js.map
