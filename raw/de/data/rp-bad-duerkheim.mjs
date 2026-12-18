import { H, L, X, A } from '../lib.mjs';
const XMAS = 'https://www.kreis-bad-duerkheim.de/aktuelles/bekanntmachungen/pressemeldungen/2026/dezember/bevorstehende-feiertage-muellabfuhr-und-wertstoffhoefe/';
const HRS27 = 'https://www.kreis-bad-duerkheim.de/aktuelles/bekanntmachungen/pressemeldungen/2026/dezember/kein-langer-donnerstag-auf-wertstoffhoefen/';
const winterBreak = X(Object.fromEntries(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'].map((d) => [d, 0])));
const free = { 'grof-restafval': 'kostenlos (privat, haushaltsübliche Mengen)', elektrisch: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos', pmd: 'kostenlos (Gelber Sack)', banden: '3,00 € ohne, 6,00 € mit Felge' };
// Abfallwirtschaftsbetrieb (AWB) Landkreis Bad Dürkheim: four Wertstoffhöfe (data from the AWIDO Abfall-App web version embedded on kreis-bad-duerkheim.de).
const SRC = 'https://www.kreis-bad-duerkheim.de/buergerservice/einrichtungen/abfallwirtschaftsbetrieb-awb/funktionen-abfall-app/';
const FEES = 'https://rp.egovernor.de/api/datei/E2EkLOQMxtBBC2DSuuxhr';
// Source HRS27. Ab 1.1.2027 kein „Langer Donnerstag“ mehr im Winter: donnerstags bis 16 Uhr, nur 28.03.-31.10. bis 17 Uhr.
const MAIN = H('mo-fr 08:00-11:45,12:30-16:00; sa 08:00-12:00');
const SUMMER = [{ label: '28. März bis 31. Oktober', hours: H('mo-mi,fr 08:00-11:45,12:30-16:00; do 08:00-11:45,12:30-17:00; sa 08:00-12:00'), period: { from: '03-28', to: '10-31' } }];
const ACCESS = 'Anlieferung nur durch Privathaushalte des Landkreises Bad Dürkheim sowie Gewerbetreibende.';
const fees = [
  { item: 'Sperrmüll (Privathaushalte, haushaltsübliche Mengen)', price: 'kostenlos' },
  { item: 'Elektroschrott, Schrott, Papier, Altglas, Gelber Sack', price: 'kostenlos' },
  { item: 'Restmüll / Abfälle zur Beseitigung', price: '€ 4,00 je Sack (ca. 100 l); € 15,00 Kofferraum pauschal; € 40,00 bis 200 kg' },
  { item: 'Altreifen', price: '€ 6,00 je Stück mit Felge; € 3,00 ohne Felge' },
];
const hof = (city, site, name, address, lat, lng, extra = {}) => L({
  kreis: '07332', city, site, name, operator: 'Abfallwirtschaftsbetrieb Landkreis Bad Dürkheim', address,
  hours: MAIN, alt_hours: SUMMER, access: ACCESS, fees, fees_source_url: FEES, exceptions_source_url: XMAS,
  limits: 'Anlieferungen über 200 kg werden verwogen und nach Gewicht berechnet.',
  phone: '06322 961-5599', lat, lng, source_url: SRC,
  verify: '[quelle] AWIDO-Abfall-App zeigt „Wertstoffhof-Ticket beantragen“, ob Ticket/Termin Pflicht ist, steht auf keiner offiziellen Seite; AWB-Webseite derzeit offline.', checked_at: '2026-12-18',
  ...extra,
});
export default [
  hof('Grünstadt', 'awz', 'Abfallwirtschaftszentrum Grünstadt', 'Obersülzer Str. 44, 67269 Grünstadt', 49.563446, 8.18563, {
    notes: ['Annahme u. a. von Sperrmüll, Altholz, Bauschutt, Asbest, Glas- und Steinwolle, Grünschnitt, Elektroschrott, Altreifen, Flachglas und Dispersionsfarben.'],
    exceptions: winterBreak,
    accepts: A({ ...free, restafval: '4,00 € je Sack; 15,00 € Kofferraum', hout: '', puin: '', asbest: '', mineralwolle: '', tuinafval: '', vlakglas: '' }),
  }),
  hof('Friedelsheim', 'wertstoffhof', 'Wertstoffhof Friedelsheim', 'An der L 527, 67159 Friedelsheim', 49.465464, 8.226276, {
    notes: ['Navi: Bahnhofstr., 67159 Friedelsheim.', 'Fast alle Abfälle von Restmüll über Mineralfasern bis Asbest, auch Bodenaushub; kein Problemmüll (Farben, Lacke, Altöl).'],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    accepts: A({ ...free, restafval: '4,00 € je Sack; 15,00 € Kofferraum', mineralwolle: '', asbest: '', grond: '' }), not_accepted: ['kca', 'altolie'],
  }),
  hof('Haßloch', 'wertstoffhof', 'Wertstoffhof Haßloch', 'Westrandstr. 1, 67454 Haßloch', 49.380234, 8.251296, {
    notes: ['Annahme u. a. von Sperrmüll, Altholz, Bauschutt, Elektroschrott, Altreifen, Flachglas und Dispersionsfarben; kein Grünschnitt und kein Asbest.'],
    exceptions: winterBreak,
    accepts: A({ ...free, hout: '', puin: '', vlakglas: '' }), not_accepted: ['tuinafval', 'asbest'],
  }),
  hof('Esthal', 'wertstoffhof', 'Wertstoffhof Esthal', 'Klosterstraße, 67472 Esthal', 49.381847, 7.996958, {
    hours: H('sa 09:00-12:00'),
    exceptions: X({ '2026-12-19': 0, '2026-12-26': 0, '2027-01-02': 0, '2027-01-09': 0 }),
    accepts: A({ hout: 'A1-A3', textiel: '', banden: '', puin: '', elektrisch: 'ohne Kühlgeräte', tuinafval: '', restafval: '4,00 € je Sack; 15,00 € Kofferraum', metaal: '', 'grof-restafval': 'kostenlos (privat)' }), not_accepted: ['koel-vries'],
    alt_hours: [{ label: 'März bis Oktober', hours: H('mi 13:30-16:30; sa 09:00-12:00'), period: { from: '03-01', to: '10-31' } }],
    limits: 'Nur private Anlieferungen in haushaltsüblichen Mengen.',
    fees: [{ item: 'Sperrmüll (privat, haushaltsübliche Mengen)', price: 'kostenlos' }, { item: 'Restmüll', price: '€ 4,00 je Müllsack (ca. 100 l); € 15,00 Kofferraum pauschal' }],
    fees_source_url: 'https://rp.egovernor.de/api/datei/dnKNTdnUbzj57N7IAii0I',
    notes: ['Annahme: Altholz A1-A3, Altkleider, Altreifen, Bauschutt, Elektroschrott (keine Kühlgeräte), Dispersionsfarben, Grünschnitt, Restmüll, Schrott, Sperrmüll.', 'Fragen: Abfallberatung 06322 961-5524.'],
  }),
];
