import { H, X, L, A } from '../lib.mjs';
// Landkreis Grafschaft Bentheim, Abfallwirtschaftsbetrieb (AWB): Entsorgungszentrum Wilsum + Wertstoffhöfe Nordhorn, Bad Bentheim, Isterberg.
const base = 'https://awb.grafschaft-bentheim.de/awb/annahmesstellen/';
const feesUrl = 'https://awb.grafschaft-bentheim.de/awb/abfallgebuehren/abfall-annahmestellen.php';
const common = {
  kreis: '03456', operator: 'Landkreis Grafschaft Bentheim, Abfallwirtschaftsbetrieb (AWB)', appointment: 'none', phone: '05921 96-1666',
  payment: 'Bar oder EC/girocash.',
  fees_source_url: feesUrl,
  // Round 8: fee page lists the rates valid from 01.01.2027 in brackets (Pauschale bis 0,5 m³ / ab 0,5 m³ bis 200 kg / je t ab 200 kg).
  fees_year: 2027,
  fees: [
    { item: 'Altpapier, Altmetall, Elektroaltgeräte, Lampen, Kabel, Mehrmengen Gelbe Tonne', price: 'kostenlos' },
    { item: 'Hausmüll, Restabfall', price: '€ 16,00 bis 0,5 m³ (Kofferraum); € 29,00 bis 200 kg; € 150,00 pro t' },
    { item: 'Sperrmüll, Baumischabfall, Hartkunststoffe (heizwertreich)', price: '€ 16,00 / € 35,00; € 183,00 pro t' },
    { item: 'Altholz ohne / mit Holzschutzmitteln', price: '€ 16,00 / € 29,00 bzw. € 48,00; € 150,00 bzw. € 250,00 pro t' },
    { item: 'Bauschutt, Bodenaushub', price: '€ 7,00 / € 7,00; € 38,00 pro t' },
    { item: 'Flachglas', price: '€ 16,00 / € 18,00; € 93,00 pro t' },
    { item: 'Mineralwolle (in Säcken)', price: '€ 16,00 / € 78,00; € 409,00 pro t' },
    { item: 'Altreifen ohne Felge (Felge je € 5,00)', price: '€ 16,00 / € 58,00; € 306,00 pro t' },
    { item: 'AWB-Abfallsack (ca. 50 l)', price: '€ 10,00 pro Sack' },
    { item: 'Wiegegebühr', price: '€ 10,00 je Wägevorgang' },
  ],
  limits: 'Fahrzeuge bis max. 3,5 t zulässiges Gesamtgewicht. Ab 200 kg Abrechnung nach Gewicht (Hin- und Rückwiegung).',
  access: 'Private und gewerbliche Anlieferer; Mehrmengen Gelbe Tonne aus Gewerbe nur begrenzt. Sonderabfälle aus Gewerbe nur in Wilsum.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  none: ['holidays'], checked_at: '2026-12-18',
};
const hof = {
  restafval: '€ 16,00 bis 0,5 m³, € 150,00 pro t', 'grof-restafval': '€ 16,00 / € 35,00; € 183,00 pro t', 'bouw-sloopafval': 'Baumischabfall € 183,00 pro t', textiel: '',
  puin: 'Beton, Steine, Ziegel, Keramik: € 7,00; € 38,00 pro t', grond: 'Bodenaushub € 38,00 pro t', hout: 'auch belastetes Altholz; € 150,00 bzw. € 250,00 pro t', metaal: 'kostenlos', papier: 'kostenlos',
  batterijen: 'auch Kfz-Batterien', elektrisch: 'kostenlos (keine PV-Module)', lampen: 'kostenlos', cd: '', cartridges: '', pmd: 'Mehrmengen Gelbe Tonne kostenlos', 'harde-kunststof': '€ 183,00 pro t',
};
export default [
  L({ ...common, city: 'Wilsum', site: 'entsorgungszentrum-wilsum', name: 'Entsorgungszentrum Wilsum', address: 'Kiesstraße 4, 49849 Wilsum', phone: '05945 91090',
    hours: H('mo-mi 08:00-16:00; do 08:00-17:00; fr 08:00-16:00; sa 08:00-12:00'), hazardous: true, limits: 'Ab 200 kg Abrechnung nach Gewicht (Hin- und Rückwiegung); keine Fahrzeugbeschränkung.',
    fees: [...common.fees, { item: 'Asbestabfall (ab 2027)', price: '€ 16,00 / € 27,00; € 143,00 pro t' }],
    accepts: A({ ...hof, elektrisch: 'kostenlos, inkl. PV-Module', zonnepanelen: '', asbest: 'Verpackungshinweise beachten; € 143,00 pro t', mineralwolle: 'in Säcken; € 409,00 pro t', vlakglas: 'Rahmen und Glas getrennt',
      tuinafval: '', kca: 'privat kostenlos; Gewerbe nach Preisliste', altolie: '' }),
    accepts_source_url: base + 'wilsum.php',
    notes: ['Mit Wertstoffhof, Sondermüllannahmestelle und Grünabfallsammelplatz; auch Asbest und Photovoltaik-Module.'],
    lat: 52.54602636502657, lng: 6.89468339595753, exceptions_source_url: base + 'wilsum.php', source_url: base + 'wilsum.php' }),
  L({ ...common, city: 'Nordhorn', site: 'otto-hahn-strasse', name: 'Wertstoffhof Nordhorn', address: 'Otto-Hahn-Str. 79, 48529 Nordhorn',
    hours: H('mo,di 10:00-17:00; mi 14:00-18:00; do,fr 10:00-17:00; sa 09:00-17:00'), hazardous: true,
    hours_note: 'Sonderabfälle privater Herkunft 14-tägig samstags 09:00-13:00 (Termine beim AWB).',
    notes: ['Keine Asbestabfälle und keine Photovoltaik-Module.'],
    accepts: A({ ...hof, kca: 'privat, 14-tägig samstags 09:00-13:00' }), not_accepted: ['asbest', 'zonnepanelen'], accepts_source_url: base + 'nordhorn.php',
    lat: 52.39892, lng: 7.06906, exceptions_source_url: base + 'nordhorn.php', source_url: base + 'nordhorn.php' }),
  L({ ...common, city: 'Bad Bentheim', site: 'gildestrasse', name: 'Wertstoffhof Bad Bentheim', address: 'Gildestr. 10, 48455 Bad Bentheim',
    hours: H('mo,di 10:00-17:00; mi 14:00-18:00; do,fr 10:00-17:00; sa 09:00-17:00'), hazardous: true,
    hours_note: 'Sonderabfälle privater Herkunft 14-tägig samstags 09:00-13:00 (Termine beim AWB).',
    notes: ['Keine Asbestabfälle und keine Photovoltaik-Module.'],
    accepts: A({ ...hof, kca: 'privat, 14-tägig samstags 09:00-13:00' }), not_accepted: ['asbest', 'zonnepanelen'], accepts_source_url: base + 'bad-bentheim.php',
    lat: 52.29105, lng: 7.18266, exceptions_source_url: base + 'bad-bentheim.php', source_url: base + 'bad-bentheim.php' }),
  L({ ...common, city: 'Isterberg', site: 'lehmstrasse', name: 'Wertstoffhof Isterberg', address: 'Lehmstraße 2/B 403, 48465 Isterberg', location_hint: 'Nähe Aussichtsturm.',
    hours: H('sa 09:00-13:00'), exceptions: undefined, none: ['exceptions', 'holidays'],
    accepts: A(hof), not_accepted: ['kca', 'tuinafval', 'asbest', 'zonnepanelen'], accepts_source_url: base + 'isterberg.php',
    notes: ['Keine Sonderabfälle, Gartenabfälle und Asbestabfälle.'],
    lat: 52.351767016482974, lng: 7.148707769814158, source_url: base + 'isterberg.php' }),
];
