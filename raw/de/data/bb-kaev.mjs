import { H, X, L, R, A } from '../lib.mjs';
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
  limits: 'Kleinanlieferer bis 0,5 m³ je Pkw-Anhänger in die Container; Sperrmüll mit Abrufkarte bis 5 m³ je Anlieferung. Dämmmaterial und Styropor nur in Folie verpackt.',
  accepts_source_url: 'https://www.kaev.de/Media/public/Website/Downloads/Satzungen/Vierte-Aenderung-Abfallgebuehrensatzung_2026-inkl-Anlagen-1-2.pdf',
  none: ['holidays'], checked_at: '2026-12-18',
};
// Free items: Standorte page; per-t prices: Anlage 1 of the Abfallgebührensatzung (4. Änderung, in force 01.01.2026).
const acc = {
  'grof-restafval': 'mit Abrufkarte bis 5 m³ kostenlos; ohne Abrufkarte 223,00 € pro t', metaal: 'kostenlos', elektrisch: 'kostenlos', cd: 'kostenlos',
  cartridges: 'Tonerkartuschen kostenlos', lampen: 'Energiesparlampen und Leuchtstoffröhren kostenlos', batterijen: 'kostenlos', papier: 'kostenlos',
  puin: 'Bauschutt, Beton, Fliesen, Ziegel gebührenpflichtig', grond: 'Boden gebührenpflichtig', gips: 'Gipskartonplatten gebührenpflichtig',
  'harde-kunststof': 'Kunststoffabfälle gebührenpflichtig', hout: 'Altholz A I-A III 85,00 € pro t', 'c-hout': 'Altholz A IV, Altfenster und -türen 170,00 € pro t',
  'bouw-sloopafval': 'Baustellenabfälle gebührenpflichtig', mineralwolle: 'in Folie verpackt; 600,00 € pro t', piepschuim: 'Baustyropor nur verpackt, gebührenpflichtig',
  banden: 'gebührenpflichtig, Preis je Reifenart', tuinafval: '50,00 € pro t; Kleinmengen pauschal',
};
const lub = { ...acc, asbest: 'nur verpackt, nur mittwochs 08:00-17:00; 95,00 € pro t', dakleer: 'nur mittwochs 08:00-17:00; 709,00 € pro t' };
export default [
  L({ ...common, kreis: '12061', city: 'Lübben (Spreewald)', district: 'Ratsvorwerk', site: 'ratsvorwerk', name: 'Entsorgungszentrum Lübben-Ratsvorwerk (Abfallannahmestelle)', address: 'Ratsvorwerk 20, 15907 Lübben (Spreewald)',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    accepts: A(lub), not_accepted: ['restafval'],
    notes: [...common.notes, 'Asbest (verpackt) und Dachpappe nur hier und nur mittwochs 08:00-17:00.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    hours_note: 'Zur Weihnachts- und Neujahrszeit 2026/27 nur am 21.-23. und 28.-30.12.2026 geöffnet.' }),
  L({ ...common, kreis: '12061', city: 'Luckau', district: 'Wittmannsdorf', site: 'wittmannsdorf', name: 'Abfallannahmestelle Luckau-Wittmannsdorf', address: 'An der B 96, 15926 Luckau',
    hours: H('do 08:00-16:00'), rules: [R('sa 08:00-13:00', { weeks: 'odd' })], hours_note: 'Zusätzlich samstags 08:00-13:00 in ungeraden Kalenderwochen.',
    exceptions: X({ '2027-01-02': 0 }), accepts: A(acc), not_accepted: ['restafval', 'asbest', 'dakleer'],
    verify: '[quelle] KAEV-Mitteilung zu Weihnachten 2026/27 nennt Luckau nicht; ob am 24. und 31.12. (Do) geöffnet ist, steht auf keiner offiziellen Seite.' }),
  L({ ...common, kreis: '12066', city: 'Vetschau/Spreewald', district: 'Göritz', site: 'goeritz', name: 'Abfallannahmestelle Göritz', address: 'Beltener Weg, OT Göritz, 03226 Vetschau/Spreewald',
    hours: H('di 09:00-17:00'), rules: [R('sa 08:00-13:00', { weeks: 'even' })], hours_note: 'Zusätzlich samstags 08:00-13:00 in geraden Kalenderwochen.',
    exceptions: X({ '2026-12-26': 0, '2027-01-02': 0 }), accepts: A(acc), not_accepted: ['restafval', 'asbest', 'dakleer'] }),
];
