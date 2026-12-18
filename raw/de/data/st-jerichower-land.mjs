import { H, X, L } from '../lib.mjs';
// Landkreis Jerichower Land: three Wertstoffhöfe (Burg, Genthin, Gommern). Same hours everywhere.
// Hours, addresses, phones: lkjl.de/de/wertstoffhoefe_.html. Postcodes not given on the official page, so left out.
const src = 'https://www.lkjl.de/de/wertstoffhoefe_.html';
const common = {
  kreis: '15086', operator: 'Landkreis Jerichower Land', appointment: 'none',
  hours: H('di,do 10:00-12:00,13:00-16:00; fr 13:00-16:00; sa 09:00-12:00'),
  alt_hours: [{ label: 'März bis Oktober', hours: H('di,do 09:00-12:00,13:00-18:00; fr 13:00-18:00; sa 09:00-13:00'), period: { from: '03-01', to: '10-31' } }],
  fees: [
    { item: 'Sperrmüll bis 5 m³ (wenn im selben Zeitraum keine gebührenfreie Sperrmüll-Abholung genutzt wurde)', price: 'gebührenfrei' },
    { item: 'Grünabfall bis 3 m³', price: 'gebührenfrei' },
    { item: 'Größere Mengen und andere gebührenpflichtige Abfälle', price: 'nach Abfallgebührensatzung' },
  ],
  fees_source_url: src,
  limits: 'Sperrmüll gebührenfrei bis 5 m³, Grünabfall bis 3 m³.',
  payment: 'Barzahlung möglich (Stand Abfallwegweiser 2025)',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: src,
  source_url: src,
  checked_at: '2026-12-08',
};
export default [
  L({ ...common, city: 'Burg', site: 'berliner-chaussee', name: 'Wertstoffhof Burg', address: 'Berliner Chaussee 138 a, Burg', phone: '0170 5546407' }),
  L({ ...common, city: 'Genthin', site: 'nikolaus-otto-strasse', name: 'Wertstoffhof Genthin', address: 'Nikolaus-Otto-Straße, Genthin', phone: '0170 5934912' }),
  L({ ...common, city: 'Gommern', site: 'rudolf-diesel-strasse', name: 'Wertstoffhof Gommern', address: 'Rudolf-Diesel-Straße, Gommern', phone: '0170 5934747' }),
];
