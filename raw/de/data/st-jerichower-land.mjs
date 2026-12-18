import { H, X, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): Annahmeliste und €/m³-Sätze aus dem Abfallwegweiser 2025 (neuere Ausgabe nicht online; Gebührensatzung gilt laut lkjl.de 2025-2027).
// Schließtage 24./31.12.2026 laut Wertstoffhof-Seite; keine allgemeine Feiertagsregel veröffentlicht.
const ww = 'https://www.lkjl.de/datei/anzeigen/id/78497,1239/abfallwegweiser_2025_1124_rz.pdf';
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
    { item: 'Sperrmüll über 5 m³ / Grünabfall über 3 m³', price: '21,00 / 10,00 €/m³' },
    { item: 'Altholz A I-A III / A IV', price: '16,00 / 20,00 €/m³' },
    { item: 'Gemischte Siedlungsabfälle / gemischte Bau- und Abbruchabfälle', price: '27,00 / 28,00 €/m³' },
    { item: 'Beton, Ziegel, Fliesen, Keramik', price: '40,00 €/m³' },
    { item: 'Asbesthaltige Baustoffe', price: '125,00 €/m³ bzw. 7,00 € je Asbestplatte (max. 0,9 × 2 m)' },
    { item: 'Dachpappe (teerhaltig) / Bitumengemische', price: '242,00 / 337,00 €/m³' },
    { item: 'Altreifen bis 17" / ab 18"', price: '4,00 / 8,00 € pro Stück' },
    { item: 'Elektrogeräte, Altmetall, Papier, Verpackungen, Lampen, PV-Module', price: '0,00 €' },
  ],
  fees_source_url: ww,
  accepts: A({ 'grof-restafval': 'bis 5 m³ gebührenfrei, darüber 21 €/m³', tuinafval: 'bis 3 m³ gebührenfrei, darüber 10 €/m³', hout: 'A I-A III 16 €/m³', 'c-hout': 'A IV 20 €/m³',
    metaal: 'gebührenfrei', banden: '4 € (bis 17") / 8 € (ab 18") pro Stück', asbest: '125 €/m³ oder 7 € je Platte (max. 0,9 × 2 m)', gips: '36 €/m³', puin: '40 €/m³; Gasbeton 18 €/m³',
    elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', dakleer: 'teerhaltig 242 €/m³, Bitumengemische 337 €/m³', mineralwolle: 'Glas-/Steinwolle 42 €/m³',
    lampen: 'gebührenfrei', kca: 'nur Farben/Klebemittel und Feuerlöscher; übrige Schadstoffe am Schadstoffmobil', 'bouw-sloopafval': '28 €/m³', restafval: '27 €/m³',
    pmd: 'gemischte Verpackungen gebührenfrei', batterijen: 'Gerätebatterien gebührenfrei', 'harde-kunststof': '27 €/m³', papier: 'gebührenfrei', zonnepanelen: 'gebührenfrei' }),
  accepts_source_url: ww,
  access: 'Gebührenfreie Mengen für an die Abfallentsorgung angeschlossene Haushalte; für die Selbstanlieferung von Sperrmüll gibt es ein Formular auf lkjl.de.',
  none: ['holidays'],
  limits: 'Sperrmüll gebührenfrei bis 5 m³, Grünabfall bis 3 m³.',
  payment: 'Barzahlung möglich (Stand Abfallwegweiser 2025)',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: src,
  source_url: src,
  checked_at: '2026-12-18',
};
export default [
  L({ ...common, city: 'Burg', site: 'berliner-chaussee', name: 'Wertstoffhof Burg', address: 'Berliner Chaussee 138 a, Burg', phone: '0170 5546407' }),
  L({ ...common, city: 'Genthin', site: 'nikolaus-otto-strasse', name: 'Wertstoffhof Genthin', address: 'Nikolaus-Otto-Straße, Genthin', phone: '0170 5934912' }),
  L({ ...common, city: 'Gommern', site: 'rudolf-diesel-strasse', name: 'Wertstoffhof Gommern', address: 'Rudolf-Diesel-Straße, Gommern', phone: '0170 5934747' }),
];
