const fs   = require('fs');
const path = require('path');

const BASE  = 'https://johnfabiomb.com';
const today = new Date().toISOString().split('T')[0];

const locs      = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/assets/locations.json'),  'utf8'));
const providers = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/assets/providers.json'), 'utf8'));

const locArray      = Array.isArray(locs)      ? locs      : (locs.locations      ?? locs);
const providerArray = Array.isArray(providers) ? providers : (providers.providers ?? providers);

// Every page is a folder on GitHub Pages (/malta/list/index.html), so the address without
// the trailing slash 301s to the one with it. List the final address, the same one each
// page declares as canonical, or Search Console reports every entry as a redirect.
const withSlash = p => (p.endsWith('/') ? p : `${p}/`);

const url = (loc, priority, changefreq, extra = '') => `  <url>
    <loc>${BASE}${withSlash(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${extra}
  </url>`;

const homeExtra = `
    <image:image>
      <image:loc>${BASE}/assets/map-min.png</image:loc>
      <image:title>Explore Malta - Interactive Map of Hidden Gems</image:title>
      <image:caption>Free interactive map of Malta featuring ${locArray.length}+ hidden gems, caves, beaches and historical sites by FPV drone pilot John Montaño</image:caption>
    </image:image>`;

const staticUrls = [
  url('/',                    '1.0', 'weekly'),
  url('/malta',               '0.9', 'weekly',  homeExtra),
  url('/malta/list',          '0.7', 'weekly'),
  url('/malta/deals',         '0.7', 'weekly'),
  // /malta/events is left out while FEATURES.EVENTS is off: url('/malta/events', '0.7', 'daily')
  url('/malta/groups',        '0.6', 'weekly'),
  url('/malta/30-places-2026','0.6', 'monthly'),
  url('/malta/explorers',     '0.6', 'daily'),
  url('/malta/passport',      '0.5', 'weekly'),
  url('/about',               '0.4', 'monthly'),
  url('/contact',             '0.4', 'monthly'),
  url('/privacy',             '0.4', 'monthly'),
  url('/cookies',             '0.4', 'monthly'),
];

const locationUrls = locArray.map(loc =>
  url(`/malta/locations/${loc.slug}`, '0.8', 'daily'),
);

const providerUrls = providerArray.map(p =>
  url(`/malta/providers/${p.id}`, '0.5', 'weekly'),
);

const experienceUrls = providerArray.flatMap(p =>
  (p.experiences ?? []).map(e => url(`/malta/experiences/${e.id}`, '0.7', 'weekly')),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticUrls, ...locationUrls, ...providerUrls, ...experienceUrls].join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(__dirname, '../src/sitemap.xml'), sitemap);
const total = staticUrls.length + locationUrls.length + providerUrls.length + experienceUrls.length;
console.log(`Sitemap generated: ${total} URLs (${today})`);
