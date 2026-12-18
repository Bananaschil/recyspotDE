import { H, L } from '../lib.mjs';
const base = 'https://www.awm-muenchen.de/abfall-entsorgen/abgabestellen/wertstoffhoefe/detail/';
const fees = 'https://www.awm-muenchen.de/fileadmin/Dateien_pdfs/WSH_Preisliste.pdf';
const common = {
  kreis: '09162', city: 'München', operator: 'Abfallwirtschaftsbetrieb München (AWM)', appointment: 'none',
  hours: H('mo 10:30-19:00; di-fr 08:00-18:00; sa 07:30-15:00'),
  hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung. Ist am Montag ein Feiertag, öffnet der Wertstoffhof am Dienstag erst um 10:30 Uhr.',
  access: 'Nur für Münchnerinnen und Münchner. Nachweis über Wohn- oder Firmensitz in München mitbringen (Personalausweis, Reisepass, Abfallgebührenbescheid oder Meldebescheinigung).',
  limits: 'Einmal pro Tag insgesamt max. 2 m³ (etwa ein Pkw-Kombi); bei Überschreitung keine Teilabladung. Bauschutt und größere Mengen nur an den Wertstoffhöfen plus (Freimann, Langwied, Steinhausen).',
  fees: [
    { item: 'Sperrmüll und Holz (bis 2 m³)', price: 'kostenlos' },
    { item: 'Gartenabfälle (max. 1 m³)', price: 'kostenlos' },
    { item: 'Kartonagen und Metalle (max. 2 m³)', price: 'kostenlos' },
    { item: 'Altöl', price: '€ 3,00 pro Liter' },
  ],
  fees_source_url: fees,
};
const plusFees = [
  { item: 'Sperrmüll und Holz (größere Mengen)', price: '€ 177,06 pro 1.000 kg; € 26,00 pauschal unter 200 kg' },
  { item: 'Bauschutt (max. 1 m³)', price: '€ 2,46 pro Eimer (ca. 10 kg, bis 10 Eimer); € 36,87 pauschal bis 200 kg; darüber € 245,82 pro 1.000 kg anteilig' },
  { item: 'Gartenabfälle (max. 3 m³)', price: '€ 81,12 pro 1.000 kg; € 15,00 pauschal unter 200 kg' },
  { item: 'Kartonagen (max. 5 m³) und Metalle', price: 'kostenlos' },
  { item: 'Altöl', price: '€ 3,00 pro Liter' },
];
const P = {
  even: 'Problemabfälle nur in geraden Kalenderwochen.',
  odd: 'Problemabfälle nur in ungeraden Kalenderwochen.',
  all: 'Problemabfälle zu den regulären Öffnungszeiten.',
  none: 'Keine Annahme von Problemabfällen.',
};
const hof = (slug, title, address, phone, lat, lng, prob, plus = false) => L({
  ...common, site: slug.replace(/^(plus-)?in-/, ''), name: `Wertstoffhof ${plus ? 'plus ' : ''}${title}`, address, phone, lat, lng,
  hazardous: prob !== 'none', notes: [P[prob]], ...(plus ? { fees: plusFees } : {}), source_url: base + 'wertstoffhof-' + slug,
});
export default [
  hof('in-allach', 'Allach', 'Am Neubruch 23, 80997 München', '089 233 772401', 48.192879, 11.49239, 'even'),
  hof('in-englschalking', 'Englschalking', 'Savitsstraße 79, 81929 München', '089 233 772406', 48.162792, 11.649281, 'even'),
  hof('in-feldmoching', 'Feldmoching', 'Lerchenstraße 13, 80995 München', '089 233 772404', 48.202858, 11.543413, 'odd'),
  hof('in-grosshadern', 'Großhadern', 'Tischlerstraße 3, 81377 München', '089 233 772408', 48.10397, 11.475825, 'odd'),
  hof('in-nymphenburg', 'Nymphenburg', 'Arnulfstraße 290, 80639 München', '089 233 772402', 48.153641, 11.51443, 'none'),
  hof('in-perlach', 'Perlach', 'Bayerwaldstraße 33, 81737 München', '089 233 772403', 48.088139, 11.63007, 'odd'),
  hof('in-sendling-westpark', 'Sendling-Westpark', 'Tübinger Straße 13, 80686 München', '089 233 772410', 48.132072, 11.526337, 'all'),
  hof('in-thalkirchen', 'Thalkirchen', 'Thalkirchner Straße 260, 81371 München', '089 233 772407', 48.108318, 11.545622, 'all'),
  hof('in-trudering', 'Trudering', 'Mauerseglerstraße 9, 81827 München', '089 233 772405', 48.117729, 11.6906, 'even'),
  hof('plus-in-freimann', 'Freimann', 'Lindberghstraße 8a, 80939 München', '089 233 772411', 48.191097, 11.600079, 'all', true),
  hof('plus-in-langwied', 'Langwied', 'Mühlangerstraße 100, 81245 München', '089 233 772412', 48.170952, 11.442382, 'all', true),
  hof('plus-in-steinhausen', 'Steinhausen', 'Truderinger Straße 2a, 81677 München', '089 233 772409', 48.136761, 11.62077, 'all', true),
];
