import { H, X, L } from '../lib.mjs';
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
    exceptions: X({ '2026-12-23': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: XMAS,
    notes: ['Letzte Öffnung 2026 am Samstag, 19.12.; erste Öffnung 2027 am Mittwoch, 6.1.', 'An gesetzlichen Feiertagen geschlossen.', 'Tauschregal für gut erhaltene private Gegenstände.'],
    source_url: SRC, checked_at: '2026-12-16',
  }),
];
