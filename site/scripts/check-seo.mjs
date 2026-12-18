// Audits the built site in dist/ against the rules in .claude/skills/seo-geo/SKILL.md.
// Run after `npm run build`: `npm run check-seo`. Exits 1 on errors; warnings don't fail the run.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) { console.error('No dist/. Run npm run build first.'); process.exit(1); }

const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === 'index.html') pages.push(p);
  }
})(DIST);

const sitemapUrls = new Set();
for (const f of readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
  for (const m of readFileSync(join(DIST, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) sitemapUrls.add(new URL(m[1]).pathname);
}

const errors = [], warnings = [];
const info = new Map(); // path -> { noindex, alternates, canonical }
const titles = new Map(), descs = new Map();
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`)) || [])[1];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');

for (const file of pages) {
  const path = '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const err = (m) => errors.push(`${path}  ${m}`);
  const warn = (m) => warnings.push(`${path}  ${m}`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const descTag = (html.match(/<meta name="description"[^>]*>/) || [])[0] || '';
  const desc = decode(attr(descTag, 'content') || '');
  const canonical = attr((html.match(/<link rel="canonical"[^>]*>/) || [])[0] || '', 'href');
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const h1s = html.match(/<h1[\s>]/g) || [];
  const lang = attr((html.match(/<html[^>]*>/) || [])[0] || '', 'lang');
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], new URL(m[2]).pathname]);

  if (!title) err('missing <title>');
  else if (title.length > 65) warn(`title is ${title.length} chars (aim for 65 or fewer)`);
  if (!desc) err('missing meta description');
  else {
    if (desc.length > 160) warn(`description is ${desc.length} chars (aim for 160 or fewer)`);
    if (desc.length < 70) warn(`description is only ${desc.length} chars`);
  }
  if (h1s.length !== 1) err(`${h1s.length} <h1> elements (need exactly 1)`);
  if (!lang) err('missing <html lang>');
  if (!canonical) err('missing canonical');
  else {
    if (new URL(canonical).pathname !== path) err(`canonical points to ${new URL(canonical).pathname}`);
    if (/example\.com/.test(canonical)) warnings.push('SITE_URL is still example.com (set the real domain in src/config.mjs)');
  }
  if (noindex && sitemapUrls.has(path)) err('noindex page is in the sitemap');
  if (!noindex && sitemapUrls.size && !sitemapUrls.has(path)) err('indexable page is missing from the sitemap');
  if (alternates.length && !alternates.some(([, p]) => p === path)) err('hreflang set has no self-reference');

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const nodes = [].concat(data['@graph'] || data);
      for (const n of nodes) {
        if (n['@type'] === 'RecyclingCenter') {
          if (!n.name || !n.address) err('RecyclingCenter without name or address');
          for (const o of [].concat(n.openingHoursSpecification || [])) {
            if (o.opens && !/^\d{2}:\d{2}/.test(o.opens)) err(`bad opens time "${o.opens}" in schema`);
          }
        }
      }
    } catch { err('JSON-LD does not parse'); }
  }

  // Count only <main>: header, footer and nav are the same on every page and would hide thin content.
  // 100 words in <main> matches the old 120-word whole-page threshold (old header + footer were ~20 words).
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
  const text = main.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  if (!noindex && text.split(' ').length < 100) warn('fewer than 100 words of visible text (thin page?)');
  for (const m of html.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) {
    if (/data-partner/.test(m[0]) && !/rel="[^"]*sponsored[^"]*"/.test(m[0])) err(`partner link without rel=sponsored: ${m[1]}`);
  }

  info.set(path, { noindex, alternates });
  if (!noindex) {
    if (titles.has(title)) err(`duplicate title, same as ${titles.get(title)}`); else titles.set(title, path);
    if (desc && descs.has(desc)) warn(`duplicate description, same as ${descs.get(desc)}`); else descs.set(desc, path);
  }
}

// hreflang must be reciprocal: every page I point to must point back to me.
for (const [path, { alternates }] of info) {
  for (const [code, target] of alternates) {
    if (target === path) continue;
    const other = info.get(target);
    if (!other) errors.push(`${path}  hreflang ${code} points to a page that does not exist: ${target}`);
    else if (!other.alternates.some(([, p]) => p === path)) errors.push(`${path}  hreflang ${code} to ${target} is not returned`);
  }
}

if (!existsSync(join(DIST, 'robots.txt'))) errors.push('/robots.txt is missing');
else {
  const r = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  if (!/Sitemap:/.test(r)) errors.push('/robots.txt has no Sitemap line');
  for (const bot of ['OAI-SearchBot', 'Bingbot']) {
    const block = r.split(/\n\s*\n/).find((b) => b.includes(`User-agent: ${bot}`));
    if (block && /Disallow: \/\s*$/m.test(block)) errors.push(`/robots.txt blocks ${bot}`);
  }
}

const uniq = (a) => [...new Set(a)];
const noindexCount = [...info.values()].filter((i) => i.noindex).length;
console.log(`${pages.length} pages, ${noindexCount} noindex, ${sitemapUrls.size} in sitemap`);
const show = (label, list) => { if (list.length) { console.log(`\n${label} (${list.length})`); list.slice(0, 40).forEach((l) => console.log('  ' + l)); if (list.length > 40) console.log(`  … and ${list.length - 40} more`); } };
show('ERRORS', uniq(errors));
show('WARNINGS', uniq(warnings));
if (!errors.length && !warnings.length) console.log('All checks passed.');
process.exit(errors.length ? 1 : 0);
