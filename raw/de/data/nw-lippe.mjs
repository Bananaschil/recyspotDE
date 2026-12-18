import { H, X, L } from '../lib.mjs';
// Kreis Lippe: the Abfallwirtschaftsverband Lippe (abfall-lippe.de) lists three Abgabestellen for the whole Kreis.
// abg-lippe.de (ABG Abfallbeseitigungs GmbH Lippe) refuses the TLS handshake.
const k = '05766';
const awv = (s) => `https://www.abfall-lippe.de/de/abgabestellen/${s}.php`;
const pauschal = [
  { item: 'Pkw bis 0,5 m³ (sonstige Abfälle / Gartenabfälle)', price: '8,00 € / 4,00 €' },
  { item: 'Pkw bis 1,0 m³ (sonstige Abfälle / Gartenabfälle)', price: '16,00 € / 8,00 €' },
  { item: 'Pkw-Kombi bis 1,5 m³ (sonstige Abfälle / Gartenabfälle)', price: '24,00 € / 12,00 €' },
  { item: 'Pkw-Kombi bis 2,0 m³ (sonstige Abfälle / Gartenabfälle)', price: '32,00 € / 16,00 €' },
  { item: 'Mindestbetrag Pkw-Waage (100 kg)', price: '18,00 €' },
  { item: 'Elektrogeräte aus privaten Haushalten', price: 'kostenlos' },
];
const common = {
  kreis: k, operator: 'Abfallwirtschaftsverband Lippe', appointment: 'none', phone: '05261 9487-0',
  payment: 'Bar oder Girocard', limits: 'Nur Kleinmengen bis max. 3 m³ Anlieferungsvolumen.',
  hours_note: 'Letzte Verwiegung 30 Minuten, letzter Einlass 15 Minuten vor Schließung.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
  checked_at: '2026-12-16',
};
export default [
  L({ ...common, city: 'Detmold', site: 'hellsiek', name: 'Recyclinghof Hellsiek', address: 'Barntruper Straße 115, 32758 Detmold', phone: '05261 94870',
    hours: H('mo-do 09:00-16:30; fr 09:00-18:00; sa 09:00-13:00'), hazardous: true,
    access: 'Für Bürgerinnen und Bürger des Kreises Lippe.',
    fees: pauschal, fees_source_url: awv('recyclinghof-hellsiek-detmold'),
    notes: ['Gartenabfälle nur bis 2 m³ und nur per Pkw/Kombi.', 'Sondermüll nur an den monatlichen Sammelterminen (in der Regel 1. Donnerstag im Monat).', 'Auch Asbestzement, Styropor und Dämmstoffe (bis 2 m³).'],
    exceptions_source_url: awv('recyclinghof-hellsiek-detmold'), source_url: awv('recyclinghof-hellsiek-detmold') }),
  L({ ...common, city: 'Lemgo', site: 'maibolte', name: 'Recyclinghof Maibolte (Kompostwerk Lemgo)', address: 'Zum Kompostwerk 200, 32657 Lemgo',
    hours: H('mo-fr 08:00-18:00; sa 08:00-12:00'), hazardous: true,
    fees: [...pauschal, { item: 'Pkw-Altreifen (bis 16 Stück)', price: '4,00 € pro Stück' }, { item: 'Altöl (max. 60 Liter)', price: '0,50 € pro Liter' },
      { item: 'Autobatterie', price: '2,50 € pro Stück' }, { item: 'Sondermüll (max. ca. 60 Liter)', price: 'kostenlos' }],
    fees_source_url: awv('recyclinghof-maibolte-lemgo'),
    notes: ['Sondermüll in haushaltsüblichen Mengen samstags 08:00-12:00 Uhr.', 'Kompost und Erdenprodukte erhältlich.'],
    exceptions_source_url: awv('recyclinghof-maibolte-lemgo'), source_url: awv('recyclinghof-maibolte-lemgo') }),
  L({ kreis: k, city: 'Detmold', site: 'fliegerhorst', name: 'Recyclinghof der AGA', operator: 'AGA gGmbH Detmold',
    address: 'Im Fliegerhorst 17+19, 32756 Detmold', appointment: 'none', phone: '05231 966-211',
    hours: H('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-12:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung.',
    access: 'Bürgerinnen und Bürger des Kreises Lippe; die Sperrmüll-Regelung gilt nicht für Horn-Bad Meinberg.',
    fees: [{ item: 'Sperrmüll im Rahmen des Jahreskontingents (2 m³)', price: 'kostenlos' }, { item: 'Sperrmüll über das Kontingent hinaus', price: 'kostenpflichtig' },
      { item: 'Elektroschrott, saubere Alttextilien', price: 'kostenlos' }],
    fees_source_url: awv('recyclinghof-der-aga-detmold'),
    notes: ['Angenommen werden nur Sperrmüll, Elektroschrott und Textilien; laut Stadt Detmold auch Papier und Metallschrott.'],
    source_url: awv('recyclinghof-der-aga-detmold'), checked_at: '2026-12-16' }),
];
