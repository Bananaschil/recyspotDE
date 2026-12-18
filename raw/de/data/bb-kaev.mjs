import { H, X, L, R } from '../lib.mjs';
// Kommunaler Abfallentsorgungsverband Niederlausitz (KAEV): Abfallannahmestellen Lübben, Luckau (Dahme-Spreewald) und Göritz/Vetschau (Oberspreewald-Lausitz).
const src = 'https://www.kaev.de/KAEV/Standorte-Deponien';
const common = {
  operator: 'Kommunaler Abfallentsorgungsverband Niederlausitz (KAEV)',
  appointment: 'none',
  access: 'Kleinanlieferer aus Haushalten und Gewerbe (bis 0,5 m³ je Pkw-Anhänger in die Container).',
  fees: [
    { item: 'Sperrmüll mit Abrufkarte (bis 5 m³ je Anlieferung), Schrott, Elektrogeräte, CDs, Tonerkartuschen, Energiesparlampen/Leuchtstoffröhren, Batterien, Röntgenbilder', price: 'kostenlos' },
    { item: 'Bau- und Abbruchabfälle, Kunststoff-, Gips- und Holzabfälle, Baustellenabfälle, Sperrmüll ohne Abrufkarte, Altreifen, Altfenster/-türen, Grünabfälle', price: 'kostenpflichtig (Satzung/Entgeltordnung des KAEV)' },
  ],
  fees_source_url: src,
  payment: 'Kartenzahlung möglich',
  phone: '03546 27040',
  notes: ['Kein Hausmüll (Restabfall).', 'Dämmmaterial und Baustyropor nur in Folie verpackt; Big-Bags vor Ort erhältlich.'],
  exceptions_source_url: 'https://www.kaev.de/',
  source_url: src,
};
export default [
  L({ ...common, kreis: '12061', city: 'Lübben (Spreewald)', district: 'Ratsvorwerk', site: 'ratsvorwerk', name: 'Entsorgungszentrum Lübben-Ratsvorwerk (Abfallannahmestelle)', address: 'Ratsvorwerk 20, 15907 Lübben (Spreewald)',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    notes: [...common.notes, 'Asbest (verpackt) und Dachpappe nur hier und nur mittwochs 08:00-17:00.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    hours_note: 'Zur Weihnachts- und Neujahrszeit 2026/27 nur am 21.-23. und 28.-30.12.2026 geöffnet.', checked_at: '2026-12-18' }),
  L({ ...common, kreis: '12061', city: 'Luckau', district: 'Wittmannsdorf', site: 'wittmannsdorf', name: 'Abfallannahmestelle Luckau-Wittmannsdorf', address: 'An der B 96, 15926 Luckau',
    hours: H('do 08:00-16:00'), rules: [R('sa 08:00-13:00', { weeks: 'odd' })], hours_note: 'Zusätzlich samstags 08:00-13:00 in ungeraden Kalenderwochen.',
    exceptions: X({ '2027-01-02': 0 }),
    verify: '[quelle] KAEV-Mitteilung zu Weihnachten 2026/27 nennt Luckau nicht; ob am 24. und 31.12. (Do) geöffnet ist, steht auf keiner offiziellen Seite.' }),
  L({ ...common, kreis: '12066', city: 'Vetschau/Spreewald', district: 'Göritz', site: 'goeritz', name: 'Abfallannahmestelle Göritz', address: 'Beltener Weg, OT Göritz, 03226 Vetschau/Spreewald',
    hours: H('di 09:00-17:00'), rules: [R('sa 08:00-13:00', { weeks: 'even' })], hours_note: 'Zusätzlich samstags 08:00-13:00 in geraden Kalenderwochen.',
    exceptions: X({ '2026-12-26': 0, '2027-01-02': 0 }) }),
];
