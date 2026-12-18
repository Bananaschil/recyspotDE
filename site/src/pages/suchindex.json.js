import { orte, ortUrl, hasEn, kreise, kreisUrl, kreisHasPage } from '../lib/data.mjs';

// Compact index for the search boxes, fetched only when someone focuses one.
// Row: [name, "Kreis · Land", number of Höfe, url, extra search words (Ortsteile, Kreis name), English url or '']
export function GET() {
  const rows = [
    ...orte().map((o) => [o.city, `${o.kreis.isCity ? o.kreis.land : `${o.kreis.label} · ${o.kreis.land}`}`, o.locations.length, ortUrl(o),
      [...new Set(o.locations.map((l) => l.district).filter(Boolean))].join(' '), hasEn(o) ? ortUrl(o, 'en') : '']),
    ...kreise().filter((k) => !k.isCity && kreisHasPage(k)).map((k) => [k.label, k.land, k.locations.length, kreisUrl(k), k.name, '']),
  ];
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
