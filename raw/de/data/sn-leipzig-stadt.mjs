import { H, X, L, R } from '../lib.mjs';
// Stadtreinigung Leipzig. Hours/materials from the ArcGIS layer behind the official Wertstoffhof list
// (services2.arcgis.com/MRKb3GTGdZqdYx9o/.../Wertstoffhoefe/FeatureServer/0), embedded on the source page.
const src = 'https://stadtreinigung-leipzig.de/sie-kommen-zu-uns/wertstoffhoefe';
const news = 'https://stadtreinigung-leipzig.de/aktuelles/wertstoffhof-dieskaustrasse-schliesst-zum-30.-november';
const common = {
  kreis: '14713', city: 'Leipzig', operator: 'Stadtreinigung Leipzig (Eigenbetrieb der Stadt Leipzig)', appointment: 'none',
  access: 'Nur für Personen mit amtlicher Meldeadresse in Leipzig; Personalausweis oder Meldeschein vorzeigen. Gewerbe nur mit haushaltstypischen Mengen; Transport-, Entsorgungs-, Hausmeister- und Gartenbaubetriebe ausgeschlossen.',
  fees: [
    { item: 'Sperrmüll, Elektroschrott, Alttextilien/Schuhe, Haushaltsbatterien, Energiesparlampen', price: 'kostenlos' },
    { item: 'Gartenabfälle', price: '€ 0,70 pro 100 Liter (Wertmarke)' },
    { item: 'Reines Laub (Oktober bis Dezember, max. 1 m³ pro Anfuhr)', price: 'kostenlos' },
  ],
  fees_source_url: src, phone: '0341 6571-111', source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://stadtreinigung-leipzig.de/aktuelles/verschiebung-der-abfallentsorgung-an-weihnachten2026-und-neujahr2027',
};
const card = { payment: 'Kartenzahlung für Gartenabfall-Wertmarken möglich.' };
const odd = (t) => `In ungeraden Kalenderwochen ${t}`;
export default [
  L({ ...common, site: 'am-pfingstanger', district: 'Lützschena-Stahmeln', name: 'Wertstoffhof Am Pfingstanger', address: 'Am Pfingstanger 11, 04159 Leipzig', lat: 51.379739, lng: 12.268801,
    hours: H(''),
    rules: [
      R('di 10:00-13:15,14:00-17:45', { weeks: 'even', period: { from: '03-01', to: '10-31' } }),
      R('di 08:00-12:15,13:00-15:45', { weeks: 'even', period: { from: '11-01', to: '11-30' } }),
      R('sa 08:30-13:45', { weeks: 'odd', period: { from: '03-01', to: '11-30' } }),
    ],
    hours_note: 'März bis November: Dienstag nur in geraden, Samstag nur in ungeraden Kalenderwochen (im November dienstags 08:00-12:15 und 13:00-15:45 Uhr). Für Dezember bis Februar sind keine Öffnungszeiten angegeben.',
    notes: ['Keine Annahme von Papier/Pappe und Leichtverpackungen.'] }),
  L({ ...common, ...card, site: 'augustinerstrasse', name: 'Wertstoffhof Augustinerstraße', address: 'Augustinerstraße 8, 04289 Leipzig', lat: 51.307557, lng: 12.426614,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00; sa 08:30-14:00') }),
  L({ ...common, site: 'brentanostrasse', district: 'Wiederitzsch', name: 'Wertstoffhof Brentanostraße', address: 'Brentanostraße 7, 04158 Leipzig', lat: 51.401538, lng: 12.38594,
    hours: H('mi 10:00-13:15,14:00-18:00'),
    alt_hours: [{ label: 'November bis März (Winterschließzeit Dezember bis Februar)', hours: H(''), period: { from: '11-01', to: '03-31' } }],
    rules: [
      R('fr 10:00-13:15,14:00-18:00', { weeks: 'odd', period: { from: '04-01', to: '10-31' } }),
      R('sa 08:30-14:00', { weeks: 'even', period: { from: '03-01', to: '11-30' } }),
    ],
    hours_note: 'April bis Oktober: Mittwoch jede Woche; Freitag nur in ungeraden, Samstag nur in geraden Kalenderwochen. November und März: nur Samstag 08:30-14:00 in geraden Kalenderwochen. Winterschließzeit Dezember bis Februar.',
    notes: ['Keine Annahme von Papier/Pappe und Leichtverpackungen.'] }),
  L({ ...common, site: 'doellingstrasse', name: 'Wertstoffhof Döllingstraße', address: 'Döllingstraße 29A, 04328 Leipzig', lat: 51.34782, lng: 12.450996,
    hours: H('mo-mi 10:00-13:15,14:00-18:00; do 10:00-13:15,14:00-19:00; fr 10:00-13:15,14:00-18:00'), rules: [R('sa 08:30-14:00', { weeks: 'even' })],
    hours_note: 'Samstag nur in geraden Kalenderwochen geöffnet.' }),
  L({ ...common, site: 'gaertnerstrasse', name: 'Wertstoffhof Gärtnerstraße', address: 'Gärtnerstraße 36, 04209 Leipzig', lat: 51.316711, lng: 12.310423,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00; sa 08:30-14:00') }),
  L({ ...common, ...card, site: 'geithainer-strasse', name: 'Wertstoffhof Geithainer Straße', address: 'Geithainer Straße 13, 04328 Leipzig', lat: 51.342278, lng: 12.436581,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00; sa 08:30-14:00') }),
  L({ ...common, site: 'johannes-r-becher-strasse', name: 'Wertstoffhof Johannes-R.-Becher-Straße', address: 'Johannes-R.-Becher-Straße 13, 04279 Leipzig', lat: 51.301883, lng: 12.39964,
    hours: H('mo-mi 10:00-13:15,14:00-18:00; do 10:00-13:15,14:00-19:00; fr 10:00-13:15,14:00-18:00'), rules: [R('sa 08:30-14:00', { weeks: 'odd' })],
    hours_note: 'Samstag nur in ungeraden Kalenderwochen geöffnet.' }),
  L({ ...common, site: 'knautnaundorfer-strasse', name: 'Wertstoffhof Knautnaundorfer Straße', address: 'Knautnaundorfer Straße 231, 04249 Leipzig', lat: 51.257014, lng: 12.283752,
    hours: H('di 10:00-13:15,14:00-18:00; do 10:00-13:15,14:00-19:00; fr 10:00-13:15,14:00-18:00'),
    hours_note: 'Im Dezember 2026 durchgehend geöffnet; die Winterschließzeit beginnt erst im Januar.',
    alt_hours: [{ label: 'Winterschließzeit (Januar und Februar)', hours: H(''), period: { from: '01-01', to: '02-28' } }],
    verify: '[2027] Winterschließzeit beginnt laut Meldung vom 03.11.2026 im Januar; Ende (hier Ende Februar angenommen) steht auf keiner aktuellen Seite.' }),
  L({ ...common, site: 'krakauer-strasse', name: 'Wertstoffhof Krakauer Straße', address: 'Krakauer Straße 2, 04207 Leipzig', lat: 51.310886, lng: 12.271452,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00'), hours_note: 'Seit Dezember 2026 ganztägig ohne Mittagspause geöffnet.' }),
  L({ ...common, site: 'liebertwolkwitzer-strasse', name: 'Wertstoffhof Liebertwolkwitzer Straße', address: 'Liebertwolkwitzer Straße 39, 04288 Leipzig', lat: 51.29909, lng: 12.453254,
    hours: H('mi 10:00-13:15,14:00-18:00; sa 08:30-14:00'),
    alt_hours: [{ label: 'November bis März', hours: H('mi 08:00-12:15,13:00-16:00; sa 08:30-14:00'), period: { from: '11-01', to: '03-31' } }] }),
  L({ ...common, ...card, site: 'loessniger-strasse', name: 'Wertstoffhof Lößniger Straße', address: 'Lößniger Straße 7, 04275 Leipzig', lat: 51.325563, lng: 12.38112,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00; sa 08:30-14:00'),
    notes: ['Am selben Standort befindet sich die stationäre Schadstoffsammelstelle.'] }),
  L({ ...common, ...card, site: 'ludwig-hupfeld-strasse', name: 'Wertstoffhof Ludwig-Hupfeld-Straße', address: 'Ludwig-Hupfeld-Straße 9, 04179 Leipzig', lat: 51.349958, lng: 12.301256,
    hours: H('mo-mi 10:00-13:15,14:00-18:00; do 10:00-13:15,14:00-19:00; fr 10:00-13:15,14:00-18:00; sa 08:30-14:00') }),
  L({ ...common, ...card, site: 'max-liebermann-strasse', name: 'Wertstoffhof Max-Liebermann-Straße', address: 'Max-Liebermann-Straße 97, 04157 Leipzig', lat: 51.376804, lng: 12.376821,
    hours: H('mo-mi 10:00-18:00; do 10:00-19:00; fr 10:00-18:00; sa 08:30-14:00') }),
  L({ ...common, site: 'schulweg', name: 'Wertstoffhof Schulweg', address: 'Schulweg 4, 04319 Leipzig', lat: 51.335546, lng: 12.482998,
    hours: H('di 10:00-13:15,14:00-18:00; do 10:00-13:15,14:00-19:00'), rules: [R('sa 08:30-14:00', { weeks: 'odd' })],
    hours_note: 'Samstag nur in ungeraden Kalenderwochen. Donnerstag nur April bis Oktober.',
    alt_hours: [{ label: 'November bis März', hours: H('di 10:00-13:15,14:00-18:00'), period: { from: '11-01', to: '03-31' } }] }),
];
