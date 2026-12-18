import { H, X, L, A } from '../lib.mjs';
// Eigen- und Wirtschaftsbetrieb Frankenthal (EWF): Wertstoffcenter Starenweg.
const SRC = 'https://www.frankenthal.de/ewf/de/abfall/wertstoffcenter/';
const XMAS = 'https://www.frankenthal.de/stadt-frankenthal/de/neuigkeiten/verwaltung/2026/stadtverwaltung-oeffnet-zwischen-den-jahren/';
export default [
  L({
    kreis: '07311', city: 'Frankenthal (Pfalz)', site: 'wertstoffcenter', name: 'Wertstoffcenter Frankenthal',
    operator: 'Eigen- und Wirtschaftsbetrieb Frankenthal (EWF)', address: 'Starenweg 54, Frankenthal',
    hours: H('mi 16:00-18:00; fr 13:00-16:30; sa 08:00-12:00'),
    appointment: 'none',
    access: 'Nur für Bürgerinnen und Bürger der Stadt Frankenthal. Wertstoffe vorsortiert anliefern; keine Anlieferung mit Lkw.',
    fees: [
      { item: 'Altkleider, Batterien, CDs, Elektrogeräte, Lampen, Korken, Metall, Papier, Speisefette, Toner, Styropor, Wertstoffsäcke, Windelsäcke', price: 'kostenlos' },
      { item: 'Grünschnitt bis 500 Liter (ein Pkw-Kofferraum)', price: 'kostenlos' },
      { item: 'Altholz, Bauschutt, Leichtbaustoffe, Dispersionsfarbe, Flachglas, Gipskarton, Restabfall, Sperrabfall, Tapetenreste', price: 'gebührenpflichtig' },
    ],
    fees_source_url: SRC,
    limits: 'Altholz und Bauschutt/Leichtbaustoffe max. ein einachsiger Pkw-Anhänger je Annahmetag.',
    exceptions: X({ '2026-12-23': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-05-26': 0, '2027-05-28': 0, '2027-05-29': 0, '2027-06-18': 0, '2027-12-10': 0 }),
    holidays: 'closed',
    accepts: A({ textiel: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', kurk: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', frituurvet: 'kostenlos', cartridges: 'kostenlos', piepschuim: 'kostenlos',
      pmd: 'kostenlos (Wertstoffsäcke)', luiers: 'kostenlos (Windelsäcke)', tuinafval: 'kostenlos bis 500 l', hout: 'gebührenpflichtig', puin: 'gebührenpflichtig', vlakglas: 'gebührenpflichtig', gips: 'gebührenpflichtig', restafval: 'gebührenpflichtig', 'grof-restafval': 'gebührenpflichtig' }),
    exceptions_source_url: XMAS,
    notes: ['Letzte Öffnung 2026 am Samstag, 19.12.; erste Öffnung 2027 am Mittwoch, 6.1.', 'An gesetzlichen Feiertagen geschlossen.', 'Weitere Schließtage 2027 laut Wertstoffcenter-Seite: 26.05., 28.05., 29.05., 18.06. und 10.12.2027.', 'Tauschregal für gut erhaltene private Gegenstände.'],
    source_url: SRC, checked_at: '2026-12-18',
  }),
];
