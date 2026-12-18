import { H, X, L, A } from '../lib.mjs';
// Entsorgungs- und Wirtschaftsbetrieb Landau (EWL): one Wertstoffhof in Landau-Mörlheim.
const SRC = 'https://www.ew-landau.de/Abfall/Wertstoffhof/';
const OZ = 'https://www.ew-landau.de/Kurzmen%C3%BC/%C3%96ffnungszeiten/';
export default [
  L({
    kreis: '07313', city: 'Landau in der Pfalz', district: 'Mörlheim', site: 'wertstoffhof', name: 'Wertstoffhof Landau',
    operator: 'Entsorgungs- und Wirtschaftsbetrieb Landau (EWL)', address: 'Am Hölzel 28, Landau-Mörlheim',
    hours: H('mo-sa 07:30-12:00,13:00-16:30'),
    hours_note: 'Anlieferungen bis 15 Minuten vor Mittagspause bzw. Dienstschluss.',
    appointment: 'none',
    payment: 'Vor Ort nur bargeldlos; alternativ später per Rechnung oder Gebührenbescheid.',
    fees_source_url: 'https://www.ew-landau.de/Abfall/Wertstoffhof/index.php?La=1&object=tx,2901.13.1&kat=&kuo=2&sub=0',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-03-27': 0, '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: OZ,
    notes: ['Mit Grünschnittsammelplatz, Umschlaganlage, Wiegestation und Annahme von Bauschutt-Kleinmengen.'],
    accepts: A({ tuinafval: '', puin: 'Kleinmengen' }),
    verify: '[quelle] Gebührenseite https://www.ew-landau.de/Abfall/Wertstoffhof/index.php?La=1&object=tx,2901.13.1&kat=&kuo=2&sub=0 liefert 404.',
    source_url: SRC, checked_at: '2026-12-18',
  }),
];
