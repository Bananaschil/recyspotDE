import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config.mjs';
import { cities, cityUrl, needsVerification } from './src/lib/data.mjs';

// Per-URL facts for the sitemap: noindex pages are left out, lastmod = newest checked_at on the page.
const skip = new Set();
const lastmod = new Map();
for (const country of ['nl', 'be']) {
  for (const c of cities(country)) {
    const urls = country === 'be' ? [cityUrl(c, 'nl'), cityUrl(c, 'fr')] : [cityUrl(c, 'nl')];
    const newest = c.locations.map((l) => l.checked_at).filter(Boolean).sort().pop();
    for (const u of urls) {
      if (needsVerification(c)) skip.add(u);
      else if (newest) lastmod.set(u, newest);
    }
  }
}
const pathOf = (page) => new URL(page).pathname;

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !skip.has(pathOf(page)),
      serialize: (item) => {
        const d = lastmod.get(pathOf(item.url));
        return d ? { ...item, lastmod: new Date(d).toISOString() } : item;
      },
    }),
  ],
});
