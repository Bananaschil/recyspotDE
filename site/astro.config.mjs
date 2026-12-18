import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config.mjs';
import { orte, ortUrl, hasEn, needsVerification, kreise, kreisHasPage, isOpenLoc, blocking } from './src/lib/data.mjs';

// Per-URL facts for the sitemap: noindex pages are left out, lastmod = newest checked_at on the page.
const skip = new Set();
const lastmod = new Map();
for (const o of orte()) {
  const newest = o.locations.map((l) => l.checked_at).filter(Boolean).sort().pop();
  for (const u of hasEn(o) ? [ortUrl(o, 'de'), ortUrl(o, 'en')] : [ortUrl(o)]) {
    if (needsVerification(o)) skip.add(u);
    else if (newest) lastmod.set(u, newest);
  }
}
for (const k of kreise().filter(kreisHasPage)) {
  const locs = k.locations.filter(isOpenLoc);
  if (!locs.length || locs.every(blocking)) skip.add(`/kreis/${k.slug}/`);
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
