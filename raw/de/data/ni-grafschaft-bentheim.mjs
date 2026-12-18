import { H, X, L } from '../lib.mjs';
// Landkreis Grafschaft Bentheim, Abfallwirtschaftsbetrieb (AWB): Entsorgungszentrum Wilsum + Wertstoffhöfe Nordhorn, Bad Bentheim, Isterberg.
const base = 'https://awb.grafschaft-bentheim.de/awb/annahmesstellen/';
const feesUrl = 'https://awb.grafschaft-bentheim.de/awb/abfallgebuehren/abfall-annahmestellen.php';
const common = {
  kreis: '03456', operator: 'Landkreis Grafschaft Bentheim, Abfallwirtschaftsbetrieb (AWB)', appointment: 'none', phone: '05921 96-1666',
  payment: 'Bar oder EC/girocash.',
  fees_source_url: feesUrl,
  fees: [
    { item: 'Altpapier, Altmetall, Elektroaltgeräte, Lampen, Kabel, Mehrmengen Gelbe Tonne', price: 'kostenlos' },
    { item: 'Hausmüll, Sperrmüll, Baumischabfall', price: '€ 14,00 bis 0,5 m³ (Kofferraum); € 29,00 ab 0,5 m³ bis 200 kg; € 150,00 pro t ab 200 kg' },
    { item: 'Altholz ohne Holzschutzmittel', price: '€ 14,00 / € 29,00; € 150,00 pro t' },
    { item: 'Bauschutt, Bodenaushub', price: '€ 7,00 / € 7,00; € 38,00 pro t' },
    { item: 'AWB-Abfallsack (ca. 50 l)', price: '€ 4,00 pro Sack' },
  ],
  limits: 'Fahrzeuge bis max. 3,5 t zulässiges Gesamtgewicht.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
};
export default [
  L({ ...common, city: 'Wilsum', site: 'entsorgungszentrum-wilsum', name: 'Entsorgungszentrum Wilsum', address: 'Kiesstraße 4, 49849 Wilsum', phone: '05945 91090',
    hours: H('mo-mi 08:00-16:00; do 08:00-17:00; fr 08:00-16:00; sa 08:00-12:00'), hazardous: true, limits: undefined,
    fees: [...common.fees, { item: 'Asbestabfall', price: '€ 14,00 / € 27,00; € 143,00 pro t' }],
    notes: ['Mit Wertstoffhof, Sondermüllannahmestelle und Grünabfallsammelplatz; auch Asbest und Photovoltaik-Module.'],
    lat: 52.54602636502657, lng: 6.89468339595753, exceptions_source_url: base + 'wilsum.php', source_url: base + 'wilsum.php' }),
  L({ ...common, city: 'Nordhorn', site: 'otto-hahn-strasse', name: 'Wertstoffhof Nordhorn', address: 'Otto-Hahn-Str. 79, 48529 Nordhorn',
    hours: H('mo,di 10:00-17:00; mi 14:00-18:00; do,fr 10:00-17:00; sa 09:00-17:00'), hazardous: true,
    hours_note: 'Sonderabfälle privater Herkunft 14-tägig samstags 09:00-13:00 (Termine beim AWB).',
    notes: ['Keine Asbestabfälle und keine Photovoltaik-Module.'],
    lat: 52.39892, lng: 7.06906, exceptions_source_url: base + 'nordhorn.php', source_url: base + 'nordhorn.php' }),
  L({ ...common, city: 'Bad Bentheim', site: 'gildestrasse', name: 'Wertstoffhof Bad Bentheim', address: 'Gildestr. 10, 48455 Bad Bentheim',
    hours: H('mo,di 10:00-17:00; mi 14:00-18:00; do,fr 10:00-17:00; sa 09:00-17:00'), hazardous: true,
    hours_note: 'Sonderabfälle privater Herkunft 14-tägig samstags 09:00-13:00 (Termine beim AWB).',
    notes: ['Keine Asbestabfälle und keine Photovoltaik-Module.'],
    lat: 52.29105, lng: 7.18266, exceptions_source_url: base + 'bad-bentheim.php', source_url: base + 'bad-bentheim.php' }),
  L({ ...common, city: 'Isterberg', site: 'lehmstrasse', name: 'Wertstoffhof Isterberg', address: 'Lehmstraße 2/B 403, 48465 Isterberg', location_hint: 'Nähe Aussichtsturm.',
    hours: H('sa 09:00-13:00'), exceptions: undefined,
    notes: ['Keine Sonderabfälle, Gartenabfälle und Asbestabfälle.'],
    lat: 52.351767016482974, lng: 7.148707769814158, source_url: base + 'isterberg.php' }),
];
