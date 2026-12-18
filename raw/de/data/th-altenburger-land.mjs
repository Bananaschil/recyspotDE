import { A, H, X, L, R } from '../lib.mjs';
// Landkreis Altenburger Land (16077): Recyclingzentrum Altenburg + 5 Recyclinghöfe of the Dienstleistungsbetrieb
// Abfallwirtschaft/Kreisstraßenmeisterei. Hours from the Entsorgungskalender 2026 (p. 38); addresses also on the
// Recyclinghöfe page; year-end closures from the news of 01.12.2026.
const cal = 'https://www.awb-altenburg.de/wp-content/uploads/Entsorgungskalender-2026.pdf';
const page = 'https://www.awb-altenburg.de/unternehmen/recyclinghoefe/';
const xmas = 'https://www.awb-altenburg.de/schliesszeiten-der-recyclinghoefe-und-kompostieranlage-am-jahresende/';
const neu27 = 'https://www.awb-altenburg.de/neue-oeffnungszeiten-von-recyclinghoefen-des-landkreises-ab-2027/';
const neuNote = 'Neue Öffnungszeiten ab 04.01.2027.';
const range = (from, to) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = 0; return o; };
// Round 8: accepted list ("Annahme auf den Recyclinghöfen", Sperrmüll and Grünschnitt sections) and Recyclingzentrum fees from the
// Entsorgungskalender 2026; the Kalender 2027 is not online yet (404 on 18.12.2026).
const ACC = {
  papier: 'Zeitungen, Kataloge, Bücher, Pappen (zusammengefaltet)', glas: 'Flaschen und Gläser', pmd: 'Gelbe Säcke (Leichtverpackungen)',
  piepschuim: 'nur Verpackungen', elektrisch: 'nur komplett (unberaubt), auch Kabelreste und Elektromotoren', metaal: 'Haushaltskleinschrott',
  batterijen: 'Haushaltskleinbatterien', tuinafval: 'bis 0,5 m³ pro Anlieferung und Woche kostenlos; Äste bis 15 cm Durchmesser und 2 m Länge',
  'grof-restafval': 'im haushaltsüblichen Umfang bis 1 m³ kostenlos',
};
const base = {
  accepts: A(ACC), fees_year: 2026, none: ['payment', 'holidays'], checked_at: '2026-12-18',
  kreis: '16077', operator: 'Dienstleistungsbetrieb Abfallwirtschaft/Kreisstraßenmeisterei des Landkreises Altenburger Land', appointment: 'none',
  access: 'Für Haushalte aus dem Landkreis, Abgabe im haushaltsüblichen Umfang. Das Personal kann Anlieferungen abweisen, die nach Herkunft, Art oder Menge nicht passen.',
  fees: [
    { item: 'Papier/Pappe, Flaschen/Gläser, Gelbe Säcke, Styropor-Verpackungen, Elektrogeräte, Haushaltskleinschrott, Batterien', price: 'kostenlos' },
    { item: 'Sperrmüll bis 1 m³ pro Quartal', price: 'kostenlos' },
    { item: 'Grünschnitt bis 0,5 m³ pro Anlieferung und Woche', price: 'kostenlos' },
  ],
  fees_source_url: cal,
  limits: 'Sperrmüll max. 1 m³ pro Quartal; Grünschnitt max. 0,5 m³ pro Woche, Äste bis 15 cm Durchmesser und 2 m Länge.',
  exceptions_source_url: xmas, source_url: cal,
};
export default [
  L({ ...base, city: 'Altenburg', site: 'leipziger-strasse', name: 'Recyclingzentrum Altenburg', address: 'Leipziger Straße 122, 04600 Altenburg', phone: '03447 834480',
    hours: H('mo 08:00-16:00; di 08:00-18:00; mi 08:00-16:30; do 08:00-18:00; fr 08:00-16:00; sa 08:00-12:00'),
    notes: ['Hier auch Anlieferung von Abfällen zur Beseitigung gegen Gebühr laut Abfallgebührensatzung.'],
    accepts: A({ ...ACC, restafval: 'Abfälle zur Beseitigung: bis 100 kg Mindestgebühr € 15,00, darüber € 190,00 pro t', puin: 'mineralischer Bauschutt nur von Haushalten, bis 100 kg € 10,00' }),
    fees: [...base.fees, { item: 'Abfälle zur Beseitigung bis 100 kg (Mindestgebühr je Anlieferung)', price: '€ 15,00' },
      { item: 'Abfälle zur Beseitigung über 100 kg', price: '€ 190,00 pro t' }, { item: 'Mineralischer Bauschutt (nur Haushalte) bis 100 kg', price: '€ 10,00' }],
    exceptions: X({ ...range('2026-12-24', '2026-12-27'), ...range('2026-12-31', '2027-01-03') }) }),
  L({ ...base, city: 'Schmölln', site: 'sommeritzer-strasse', name: 'Recyclinghof Schmölln', address: 'Sommeritzer Straße 74/2, 04626 Schmölln', phone: '034491 23157',
    hours: H('mo 09:00-16:00; di 09:00-17:00; mi 09:00-16:00; do 09:00-18:00; fr 09:00-16:00; sa 08:00-12:00'),
    exceptions: X({ ...range('2026-12-24', '2026-12-27'), ...range('2026-12-31', '2027-01-03') }) }),
  L({ ...base, city: 'Gößnitz', site: 'max-jehn-strasse', name: 'Recyclinghof Gößnitz', address: 'Max-Jehn-Straße 17a, 04639 Gößnitz', phone: '0157 38309956', checked_at: '2026-12-18',
    hours: H('di 13:00-18:00; do 08:00-13:00; sa 08:00-12:00'),
    exceptions: X(range('2026-12-22', '2027-01-03')) }),
  L({ ...base, city: 'Lucka', site: 'meuselwitzer-strasse', name: 'Recyclinghof Lucka', address: 'Meuselwitzer Straße 24, 04613 Lucka', phone: '0157 38309918',
    hours: H('di,mi 08:00-13:00; do 13:00-18:00; fr 12:00-18:00'), rules: [R('sa 08:00-12:00', { weeks: 'even' })],
    hours_note: `${neuNote} Samstags nur in geraden Kalenderwochen geöffnet.`, source_url: neu27, checked_at: '2026-12-18',
    exceptions: X(range('2026-12-22', '2027-01-03')) }),
  L({ ...base, city: 'Meuselwitz', site: 'am-lehrbetrieb', name: 'Recyclinghof Meuselwitz', address: 'Am Lehrbetrieb 2, 04610 Meuselwitz', phone: '0157 38309959',
    hours: H('di,mi 13:00-18:00; do 08:00-13:00; fr 08:00-14:00'), rules: [R('sa 08:00-12:00', { weeks: 'odd' })],
    hours_note: `${neuNote} Samstags nur in ungeraden Kalenderwochen geöffnet.`, source_url: neu27, checked_at: '2026-12-18',
    exceptions: X({ '2026-12-19': 0, ...range('2026-12-24', '2026-12-28'), ...range('2026-12-31', '2027-01-03') }) }),
  L({ ...base, city: 'Frohnsdorf', site: 'dorfstrasse', name: 'Recyclinghof Frohnsdorf', address: 'Dorfstraße 12, 04618 Frohnsdorf', phone: '0176 56959767',
    hours: H('di,mi 08:00-13:00; fr 12:00-18:00; sa 08:00-12:00'),
    hours_note: `${neuNote} Donnerstag geschlossen.`, source_url: neu27, checked_at: '2026-12-18',
    exceptions: X(range('2026-12-24', '2027-01-03')) }),
];
