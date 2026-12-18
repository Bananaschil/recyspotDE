import raw from '../data/locations.json';
import { FR_NAMES, NL_NAMES } from './placenames.mjs';

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const locations = raw.locations;

export const slug = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Page "markets": NL (Dutch only) and BE (both Dutch and French versions of every city page).
export const MARKET = {
  nl: { nl: { path: 'milieustraat', Term: 'Milieustraat', term: 'milieustraat' } },
  be: {
    nl: { path: 'recyclagepark', Term: 'Recyclagepark', term: 'recyclagepark' },
    fr: { path: 'fr/recyparc', Term: 'Recyparc', term: 'recyparc' },
  },
};

// City name as shown in a given language (Gent -> Gand, Liège -> Luik).
export function cityName(city, lang) {
  if (lang === 'fr') return FR_NAMES[city] || city;
  return NL_NAMES[city] || city;
}

export function cities(country) {
  const map = new Map();
  for (const l of locations.filter((l) => l.country === country)) {
    const key = slug(l.city);
    if (!map.has(key)) map.set(key, { slug: key, city: l.city, country, region: l.region, locations: [] });
    map.get(key).locations.push(l);
  }
  return [...map.values()].sort((a, b) => a.city.localeCompare(b.city));
}

export function cityUrl(c, lang = 'nl') {
  const m = MARKET[c.country][lang] || MARKET[c.country].nl;
  return `/${m.path}/${c.slug}/`;
}

// A city is only indexable when none of its locations has an open verification item.
export function needsVerification(c) {
  return c.locations.some((l) => l.verify);
}

export function openNow(l, now) {
  const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const d = days[now.getDay()];
  const m = now.getHours() * 60 + now.getMinutes();
  const toMin = (s) => { const [h, mi] = s.split(':').map(Number); return h * 60 + mi; };
  return (l.hours[d] || []).some((span) => { const [a, b] = span.split('-'); return m >= toMin(a) && m < toMin(b); });
}

// Province from the Belgian postcode in the address.
const PROV = [
  [1000, 1299, 'brussel', 'Brussel', 'Bruxelles'], [1300, 1499, 'waals-brabant', 'Waals-Brabant', 'Brabant wallon'],
  [1500, 1999, 'vlaams-brabant', 'Vlaams-Brabant', 'Brabant flamand'], [2000, 2999, 'antwerpen', 'Antwerpen', 'Anvers'],
  [3000, 3499, 'vlaams-brabant', 'Vlaams-Brabant', 'Brabant flamand'], [3500, 3999, 'limburg', 'Limburg', 'Limbourg'],
  [4000, 4999, 'luik', 'Luik', 'Liège'], [5000, 5999, 'namen', 'Namen', 'Namur'], [6000, 6599, 'henegouwen', 'Henegouwen', 'Hainaut'],
  [6600, 6999, 'luxemburg', 'Luxemburg', 'Luxembourg'], [7000, 7999, 'henegouwen', 'Henegouwen', 'Hainaut'],
  [8000, 8999, 'west-vlaanderen', 'West-Vlaanderen', 'Flandre-Occidentale'], [9000, 9999, 'oost-vlaanderen', 'Oost-Vlaanderen', 'Flandre-Orientale'],
];
export function provinceOf(l) {
  if (l.province_slug) { const q = PROV.find((x) => x[2] === l.province_slug); return { slug: q[2], nl: q[3], fr: q[4] }; }
  const all = [...(l.address || '').matchAll(/(?:^|,\s*)(\d{4})\s+(?![A-Z]{2}\b)[A-Z\u00C0-\u017F']/g)];
  if (!all.length) return null;
  const pc = Number(all[all.length - 1][1]);
  const p = PROV.find(([a, b]) => pc >= a && pc <= b);
  return p ? { slug: p[2], nl: p[3], fr: p[4] } : null;
}
export function provinces() {
  const map = new Map();
  for (const c of cities('be')) {
    const p = provinceOf(c.locations[0]);
    if (!p) continue;
    if (!map.has(p.slug)) map.set(p.slug, { ...p, cities: [] });
    map.get(p.slug).cities.push(c);
  }
  return [...map.values()];
}
export const provinceUrl = (p, lang) => (lang === 'fr' ? `/fr/recyparcs/${p.slug}/` : `/recyclageparken/${p.slug}/`);

// Topic pages generated from the data.
export const sundayUrl = (lang) => (lang === 'fr' ? '/fr/recyparc-ouvert-le-dimanche/' : '/recyclagepark-open-op-zondag/');
export const isOpenLoc = (l) => !String(l.status || '').startsWith('closed');
// Belgian parks open on Sunday, only from cities without an open verify item (same rule as indexing).
export function sundayParks() {
  return cities('be')
    .filter((c) => !needsVerification(c))
    .flatMap((c) => c.locations.filter((l) => isOpenLoc(l) && (l.hours.sun || []).length).map((l) => ({ l, c, p: provinceOf(l) })))
    .filter((x) => x.p);
}

// Split free text into plain parts and links to our own city pages, for every other municipality
// in the same country that the text mentions by name (any of its NL/FR names). Case-sensitive, whole
// words only (no match inside "Sint-Truiden" or "Sporthalle"), longest names first.
const linkCache = new Map();
function linkTargets(c, lang) {
  const key = `${c.country}|${c.slug}|${lang}`;
  if (linkCache.has(key)) return linkCache.get(key);
  const names = [];
  for (const o of cities(c.country)) {
    if (o.slug === c.slug) continue;
    const url = cityUrl(o, lang);
    for (const n of new Set([o.city, cityName(o.city, 'nl'), cityName(o.city, 'fr')])) names.push([n, url]);
  }
  names.sort((a, b) => b[0].length - a[0].length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const alt = names.map(([n]) => esc(n)).join('|');
  // Skip province mentions ("province de Namur", "provincie Antwerpen"): those mean the province, not the city.
  const notProvince = String.raw`(?<![Pp]rovince de |[Pp]rovince du |[Pp]rovince d'|[Pp]rovince d’|[Pp]rovincie |[Pp]rov\. )`;
  const re = names.length ? new RegExp(notProvince + String.raw`(?<![\p{L}\p{N}-])(` + alt + String.raw`)(?![\p{L}\p{N}-])`, 'gu') : null;
  const out = { re, url: new Map(names) };
  linkCache.set(key, out);
  return out;
}
export function linkCityNames(text, c, lang) {
  if (!text) return [];
  const { re, url } = linkTargets(c, lang);
  if (!re) return [text];
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ text: m[0], href: url.get(m[0]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
export const holidayUrl = (lang) => (lang === 'fr' ? '/fr/recyparc-ouvert-fetes-fin-annee/' : '/recyclagepark-open-kerstvakantie/');
