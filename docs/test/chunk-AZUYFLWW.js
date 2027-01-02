import {
  locations
} from "./chunk-IEJ4QYF7.js";
import {
  PAO_PANEL_PATH
} from "./chunk-2SL27FRV.js";

// src/app/map/core/services/seo.config.ts
var BASE_URL = "https://johnfabiomb.com";
var PLACE_COUNT = locations.length;
var DEFAULT_IMAGE = `${BASE_URL}/assets/og-malta.jpg`;
var TREND_SEO = {
  2027: {
    title: "30 Best Places to Visit in Malta (2027) \xB7 Explorer's Guide",
    // Says nothing about which places: the list is revealed one by one (top-places.data.ts).
    desc: "30 new places to visit in Malta in 2027, revealed one by one as John Monta\xF1o films them, each pinned on a free map, one tap from Google Maps.",
    url: `${BASE_URL}/malta/30-places-2027/`,
    image: `${BASE_URL}/assets/og-30-places-2027.jpg`,
    imageAlt: "30 places to visit in Malta, 2027 edition, revealed one by one by John Monta\xF1o",
    keywords: "places to visit in Malta, best places Malta 2027, things to do in Malta 2027, top 30 Malta, Malta bucket list, Malta hidden gems, Malta travel guide, what to see in Malta, Malta 2027"
  },
  2026: {
    title: "30 Best Places to Visit in Malta (2026) \xB7 Explorer's Guide",
    desc: "Explore 30 of Malta's most breathtaking places: sea caves, cliff trails, remote valleys and secret coastlines most tourists never find. A firsthand bucket list by John Monta\xF1o.",
    url: `${BASE_URL}/malta/30-places-2026/`,
    image: `${BASE_URL}/assets/og-30-places-2026.jpg`,
    imageAlt: "30 places to visit in Malta, 2026 edition, by John Monta\xF1o",
    keywords: "places to visit in Malta, best places Malta 2026, Malta bucket list, Malta hidden gems, Malta travel guide, Malta sea caves, Malta cliff walks, Gozo hidden spots, Malta hiking trails, what to see in Malta, Malta must see, Malta off the beaten path",
    noindex: true
  }
};
var PAGE_SEO = {
  map: {
    title: "Malta Map - Hidden Gems, Caves & Secret Spots | Free Interactive Map",
    desc: `Discover Malta's best hidden gems, secret caves, beaches and historical sites with the free Malta Map by John Monta\xF1o. ${PLACE_COUNT} places with routes, photos, reviews from explorers and partner deals.`,
    url: `${BASE_URL}/malta/`
  },
  list: {
    title: "All Places in Malta & Gozo \xB7 Malta Map",
    desc: `Browse ${PLACE_COUNT} hidden gems, caves, beaches and historical sites across Malta, Gozo and Comino. Search, filter by type, or sort by what is nearest to you.`,
    url: `${BASE_URL}/malta/list/`
  },
  deals: {
    title: "Malta Local Deals | Tours, Stays & Water Sports | Malta Map",
    desc: "Real discounts from local Malta businesses: water sports, kayaking, boat trips, hotels and restaurants. Partner deals personally recommended by John Monta\xF1o.",
    url: `${BASE_URL}/malta/deals/`
  },
  events: {
    title: "What's On in Malta | Parties, Pool Days & Events | Malta Map",
    desc: "The best events in Malta: pool parties, beach parties, club nights and live shows. Browse what's on by date and grab your tickets.",
    url: `${BASE_URL}/malta/events/`
  },
  plan: {
    title: "Route Builder \xB7 Malta Map",
    desc: "Plan your perfect route across Malta's hidden gems. Build a custom route connecting caves, beaches and historical sites curated by John Monta\xF1o.",
    url: `${BASE_URL}/malta/plan/`
  },
  // A payment link for a client John sends himself, not a page for search: noindex (it stays prerendered so it opens at once),
  // and Analytics leaves /pay out too (UNTRACKED in analytics.service.ts).
  pay: {
    title: "Payment \xB7 John Monta\xF1o",
    desc: "Secure payment page for content creation services by John Monta\xF1o. Pay safely via Stripe.",
    url: `${BASE_URL}/pay/`,
    noindex: true
  },
  admin: {
    title: "Admin \xB7 Malta Map",
    desc: "Moderation for the Malta Map.",
    url: `${BASE_URL}/malta/admin/`,
    noindex: true
  },
  privacy: {
    title: "Privacy Policy \xB7 Malta Map",
    desc: "Read the Privacy Policy for the Malta Map, covering account data, photos and reviews you post, XP and levels, groups, Google Analytics and your GDPR rights.",
    url: `${BASE_URL}/privacy/`
  },
  cookies: {
    title: "Cookie Policy \xB7 Malta Map",
    desc: "Read the Cookie Policy for the Malta Map, including cookies and localStorage used for sign-in, saved places, analytics and personalised ads.",
    url: `${BASE_URL}/cookies/`
  },
  about: {
    title: "About \xB7 Malta Map",
    desc: `The Malta Map is an original travel guide by John Monta\xF1o: ${PLACE_COUNT} hidden gems, sea caves, trails and partner deals across Malta and Gozo.`,
    url: `${BASE_URL}/about/`
  },
  contact: {
    title: "Contact \xB7 Malta Map",
    desc: "Contact information for the Malta Map and site owner John Monta\xF1o.",
    url: `${BASE_URL}/contact/`
  },
  groups: {
    title: "Explore Together \xB7 Find Hiking Groups in Malta",
    desc: "Join or create hiking groups for Malta's best spots. Find others to explore sea caves, cliffs and hidden gems with, organised by real explorers.",
    url: `${BASE_URL}/malta/groups/`
  },
  explorers: {
    title: "Malta Explorers: Photos, Reviews & Rankings | Malta Map",
    desc: "Fresh photos and reviews of Malta and Gozo from explorers who were there, plus the rankings of the most active explorers this month and of all time.",
    url: `${BASE_URL}/malta/explorers/`
  },
  passport: {
    title: "Malta Passport: How Much of Malta Have You Explored? | Malta Map",
    desc: "Collect a stamp for every place you visit in Malta and Gozo, track the 30 places to visit in Malta 2026 and share your Malta Passport. Free on the Malta Map.",
    url: `${BASE_URL}/malta/passport/`,
    image: `${BASE_URL}/assets/og-malta-passport.jpg`,
    imageAlt: "Malta Passport: a stamp for every place explored in Malta"
  },
  wrapped: {
    title: "Your Malta 2026 Wrapped | Malta Map",
    desc: "Your year on the Malta Map: how many places in Malta and Gozo you explored, your top places, what kind of explorer you are, and a story picture to share.",
    url: `${BASE_URL}/malta/wrapped/`,
    image: `${BASE_URL}/assets/og-malta-wrapped.jpg`,
    imageAlt: "Your Malta 2026 Wrapped on the Malta Map",
    noindex: true
  },
  together: {
    title: "You Were Tagged on the Malta Map | Explore Malta Together",
    desc: "A friend tagged you in their photo of a place in Malta. Say yes and you both earn XP, and the place goes in your Malta Passport. Free on the Malta Map.",
    url: `${BASE_URL}/malta/together/`,
    image: `${BASE_URL}/assets/og-malta-passport.jpg`,
    imageAlt: "Explore Malta together on the Malta Map",
    noindex: true
  },
  trip: {
    title: "A Malta Trip List for You | Malta Map",
    desc: "Places in Malta and Gozo shared with you on the Malta Map. Open them on the map and save the ones you want to visit.",
    url: `${BASE_URL}/malta/trip/`,
    image: `${BASE_URL}/assets/og-malta-passport.jpg`,
    imageAlt: "A list of places to visit in Malta on the Malta Map",
    noindex: true
  },
  spot: {
    title: "A Spot in Malta, Found by an Explorer | Malta Map",
    desc: "A spot in Malta or Gozo an explorer found and pinned on the Malta Map, with their photo. See where it is, recommend it, add your own photo and say something.",
    url: `${BASE_URL}/malta/spot/`,
    image: `${BASE_URL}/assets/og-malta-passport.jpg`,
    imageAlt: "A spot in Malta found by an explorer on the Malta Map",
    noindex: true
  },
  "add-spot": {
    title: "Add a Spot to the Malta Map | Malta Map",
    desc: "Found somewhere in Malta that is not on the map? Pin it with your photo for the other explorers and earn XP once it is approved.",
    url: `${BASE_URL}/malta/add-spot/`,
    noindex: true
  },
  notifications: {
    title: "Notifications | Malta Map",
    desc: "Your updates, level-ups and announcements from the Malta Map.",
    url: `${BASE_URL}/malta/notifications/`,
    noindex: true
  },
  me: {
    title: "Me | Malta Map",
    desc: "Your level, the places you saved and visited, and your account on the Malta Map.",
    url: `${BASE_URL}/malta/me/`,
    noindex: true
  },
  saved: {
    title: "Saved Places | Malta Map",
    desc: "The places in Malta you saved for later.",
    url: `${BASE_URL}/malta/saved/`,
    noindex: true
  },
  "not-found": {
    title: "Page Not Found | Malta Map",
    desc: "This page does not exist. Search the Malta Map for hidden gems, caves and beaches instead.",
    url: `${BASE_URL}/malta/`,
    noindex: true
  },
  // Private client panel: reachable only by its hidden URL, never indexed, never in the sitemap.
  "pao-panel": {
    title: "Panel",
    desc: "Private panel.",
    url: `${BASE_URL}/${PAO_PANEL_PATH}/`,
    noindex: true
  }
};

export {
  BASE_URL,
  PLACE_COUNT,
  DEFAULT_IMAGE,
  TREND_SEO,
  PAGE_SEO
};
//# sourceMappingURL=chunk-AZUYFLWW.js.map
