// Data access for recyspot.de: one page per Ort (town), grouped by Kreis and Land, plus waste-stream pages.
import raw from '../data/locations-de.json';
import KREISE from '../data/kreise.json';
import WASTE_JSON from '../data/waste-de.json';
import { WASTE_EN } from './waste-en.mjs';

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const locations = raw.locations;
// Waste vocabulary (slug -> German label), written by raw/de/build.mjs from raw/de/lib.mjs.
export const WASTE = WASTE_JSON;

export const slug = (s) =>
  s.replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue')
    .toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const isOpenLoc = (l) => !String(l.status || '').startsWith('closed');
// A record blocks indexing when it has an open question about its data. "[2027]" only means next year's fees
// are not published yet; the 2026 values are correct, so that tag does not block.
import { coreDoubt } from './verify-rule.mjs';
// A page is noindex while a location on it has an open doubt about a core fact (see verify-rule.mjs).
export const blocking = (l) => coreDoubt(l);

// "Recyclinghof" in the west, "Wertstoffhof" elsewhere: use the word most of the town's own Höfe are called.
export function termFor(locs) {
  const r = locs.filter((l) => /recyclinghof/i.test(l.name)).length;
  const w = locs.filter((l) => /wertstoffhof/i.test(l.name)).length;
  return r > w ? 'Recyclinghof' : 'Wertstoffhof';
}
export const plural = (term) => (term === 'Recyclinghof' ? 'Recyclinghöfe' : 'Wertstoffhöfe');

// Kreise. Display name without the ", Stadt" suffix of Destatis; kreisfreie Städte have no Kreis page (their Ort page covers it).
const CITY_TYPES = new Set(['Kreisfreie Stadt', 'Stadtkreis']);
const cleanKreis = (n) => n.replace(/,\s*(Stadt|Landeshauptstadt|Hansestadt|Freie und Hansestadt|Freie Hansestadt|Universitätsstadt|kreisfreie Stadt|Wissenschaftsstadt|documenta-Stadt|Klingenstadt).*$/, '').trim();
let _kreise = null;
export function kreise() {
  if (_kreise) return _kreise;
  const names = new Map();
  _kreise = KREISE.map((k) => {
    const name = cleanKreis(k.name);
    const isCity = CITY_TYPES.has(k.type);
    const label = isCity ? name : k.type === 'Regionalverband' ? `Regionalverband ${name.replace(/^Regionalverband\s*/, '')}` : `${k.type === 'Kreis' ? 'Kreis' : 'Landkreis'} ${name}`;
    const locs = locations.filter((l) => l.kreis === k.code);
    const shared = locations.filter((l) => l.kreis !== k.code && (l.serves || []).includes(k.code));
    return { code: k.code, name, label, type: k.type, isCity, land: k.land, pop: k.pop, locations: locs, shared };
  });
  // Slugs: Landkreis names can repeat (Landkreis Kassel and Kassel, Stadt): add "-stadt"/"-landkreis" when needed.
  for (const k of _kreise) { const s = slug(k.name); names.set(s, (names.get(s) || 0) + 1); }
  for (const k of _kreise) k.slug = names.get(slug(k.name)) > 1 ? `${slug(k.name)}-${k.isCity ? 'stadt' : 'landkreis'}` : slug(k.name);
  _kreise.sort((a, b) => a.name.localeCompare(b.name, 'de'));
  return _kreise;
}
let _kByCode = null;
// "im Landkreis X" / "in München"
export const inK = (k) => (k.isCity ? `in ${k.name}` : `im ${k.label}`);
export const kreisByCode = (code) => (_kByCode ||= new Map(kreise().map((k) => [k.code, k]))).get(code);

// Orte (towns). One page per town name within a Kreis; a name used in several Kreise gets the Kreis in its slug.
let _orte = null;
export function orte() {
  if (_orte) return _orte;
  const map = new Map();
  for (const l of locations) {
    const key = `${l.kreis}|${l.city}`;
    if (!map.has(key)) map.set(key, { city: l.city, kreis: kreisByCode(l.kreis), locations: [] });
    map.get(key).locations.push(l);
  }
  const all = [...map.values()];
  const count = new Map();
  for (const o of all) count.set(slug(o.city), (count.get(slug(o.city)) || 0) + 1);
  for (const o of all) {
    o.slug = count.get(slug(o.city)) > 1 ? `${slug(o.city)}-${o.kreis.slug}` : slug(o.city);
    o.term = termFor(o.locations);
    // Name shown in titles: "Neustadt (Landkreis Coburg)" when the town name is ambiguous.
    o.name = count.get(slug(o.city)) > 1 ? `${o.city} (${o.kreis.label})` : o.city;
  }
  _orte = all.sort((a, b) => a.city.localeCompare(b.city, 'de'));
  return _orte;
}
// English pages exist for the towns in kreisfreie Städte (where most expats live); other towns are German only.
export const hasEn = (o) => o.kreis.isCity;
export const ortUrl = (o, lang = 'de') => (lang === 'en' && hasEn(o) ? `/en/recycling-centre/${o.slug}/` : `/wertstoffhof/${o.slug}/`);
let _ortByKey = null;
export const ortOf = (l) => (_ortByKey ||= new Map(orte().map((o) => [`${o.kreis.code}|${o.city}`, o]))).get(`${l.kreis}|${l.city}`);
let _ortsByKreis = null;
export const orteInKreis = (k) => (_ortsByKreis ||= orte().reduce((m, o) => m.set(o.kreis.code, [...(m.get(o.kreis.code) || []), o]), new Map())).get(k.code) || [];
export const needsVerification = (o) => o.locations.some(blocking);

// Kreis page; a kreisfreie Stadt links to its Ort page instead (the town with the most Höfe).
export function kreisUrl(k, lang = 'de') {
  if (!k.isCity) return `/kreis/${k.slug}/`;
  const os = [...orteInKreis(k)].sort((a, b) => b.locations.length - a.locations.length);
  return os.length ? ortUrl(os[0], lang) : `/kreis/${k.slug}/`;
}
export const kreisHasPage = (k) => !k.isCity || !orteInKreis(k).length;

let _laender = null;
export function laender() {
  if (_laender) return _laender;
  const map = new Map();
  for (const k of kreise()) {
    const s = slug(k.land);
    if (!map.has(s)) map.set(s, { slug: s, name: k.land, kreise: [] });
    map.get(s).kreise.push(k);
  }
  _laender = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'de'));
  for (const L of _laender) L.locations = L.kreise.flatMap((k) => k.locations);
  return _laender;
}
export const landUrl = (L, lang = 'de') => (lang === 'en' ? `/en/state/${L.slug}/` : `/bundesland/${L.slug}/`);
export const landOf = (k) => laender().find((L) => L.name === k.land);
export const HOME_TERM = 'Wertstoffhof';

// Waste streams.
let _waste = null;
export function wasteTypes() {
  if (_waste) return _waste;
  const map = new Map();
  for (const l of locations) for (const a of l.accepts || []) {
    if (!map.has(a.type)) map.set(a.type, { type: a.type, label: WASTE[a.type] || a.label, locations: [] });
    map.get(a.type).locations.push({ l, price: a.price || '' });
  }
  _waste = [...map.values()].sort((a, b) => b.locations.length - a.locations.length);
  return _waste;
}
export const wasteLabel = (type, lang = 'de') => (lang === 'en' ? WASTE_EN[type]?.[1] : WASTE[type]) || WASTE[type] || type;
export const wasteUrl = (type, lang = 'de') => (lang === 'en' ? `/en/what-to-bring/${WASTE_EN[type]?.[0] || type}/` : `/annahme/${type}/`);
export const wasteIndexUrl = (lang = 'de') => (lang === 'en' ? '/en/what-to-bring/' : '/annahme/');
export const homeUrl = (lang = 'de') => (lang === 'en' ? '/en/' : '/');
export const GUIDE_URL = '/en/guide/';
export const WASTE_INDEX_URL = '/annahme/';

// "a, b und c" / "a, b and c".
export const list = (xs, lang = 'de') => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + (lang === 'en' ? ' and ' : ' und ') + xs[xs.length - 1]);
