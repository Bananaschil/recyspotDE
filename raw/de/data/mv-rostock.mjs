import { H, X, L, A } from '../lib.mjs';
// Hanse- und Universitätsstadt Rostock; Recyclinghöfe run by Stadtentsorgung Rostock GmbH.
const src = 'https://www.stadtentsorgung-rostock.de/leistungen/recyclinghoefe';
const common = {
  checked_at: '2026-12-18', kreis: '13003', city: 'Rostock', operator: 'Stadtentsorgung Rostock GmbH (im Auftrag der Hansestadt Rostock)', appointment: 'none',
  hours: H('mo-fr 10:00-18:15; sa 09:00-12:45'),
  access: 'Für Rostocker Bürger viele Abfälle kostenfrei; gültigen Personalausweis mitbringen. Nicht-Rostocker und Kleingewerbe nur gegen Gebühr.',
  fees: [
    { item: 'Alttextilien, Batterien, Elektro- und Kühlgeräte, Garten- und Parkabfälle, Schrott, Sonderabfälle aus Haushalten, Sperrmüll, Wertstoffe, PU-Schaumdosen, Medikamente (Rostocker Bürger)', price: 'kostenlos' },
    { item: 'Altfenster, Altreifen, Bauschutt, Baustellenabfälle', price: 'kostenpflichtig laut Preisliste vor Ort' },
  ],
  fees_source_url: src,
  phone: '0381 4593-100',
  hazardous: true,
  // Round 8: Liste der für Rostocker kostenfreien/kostenpflichtigen Abfälle auf der Recyclinghof-Seite; Preise nur auf der Preisliste vor Ort.
  accepts: A({ textiel: 'kostenlos (Rostocker)', batterijen: 'kostenlos (Rostocker)', elektrisch: 'kostenlos (Rostocker)', 'koel-vries': 'kostenlos (Rostocker)',
    tuinafval: 'Garten- und Parkabfälle kostenlos (Rostocker)', metaal: 'Schrott kostenlos (Rostocker)', kca: 'Sonderabfälle aus Haushalten und PU-Schaumdosen kostenlos (Rostocker)',
    'grof-restafval': 'kostenlos (Rostocker)', puin: 'kostenpflichtig laut Preisliste vor Ort', 'bouw-sloopafval': 'Baustellenabfälle kostenpflichtig laut Preisliste vor Ort',
    banden: 'mit und ohne Felge kostenpflichtig laut Preisliste vor Ort' }),
  accepts_source_url: src,
  none: ['limits', 'payment', 'holidays'],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: src,
  notes: ['Gültig ist die auf den Recyclinghöfen ausliegende Preisliste.'],
  source_url: src,
};
export default [
  L({ ...common, site: 'luetten-klein', district: 'Lütten Klein', name: 'Recyclinghof Lütten Klein', address: 'Koppelweg 1, 18107 Rostock',
    notes: ['Gültig ist die auf den Recyclinghöfen ausliegende Preisliste.', 'Einziger Recyclinghof, auf dem Nicht-Rostocker und Kleingewerbe auch Sperrmüll und Grünschnitt (kostenpflichtig) abgeben können.'] }),
  L({ ...common, site: 'suedstadt', district: 'Südstadt', name: 'Recyclinghof Südstadt', address: 'Schwaaner Landstr. 12, 18059 Rostock' }),
  L({ ...common, site: 'reutershagen', district: 'Reutershagen', name: 'Recyclinghof Reutershagen', address: 'Etkar-André-Straße 54, 18069 Rostock' }),
  L({ ...common, site: 'toitenwinkel', district: 'Toitenwinkel', name: 'Recyclinghof Toitenwinkel', address: 'Hainbuchenring 4, 18147 Rostock' }),
];
