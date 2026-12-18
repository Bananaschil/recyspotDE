import { H, L, X, A } from '../lib.mjs';
// Stadtkreis Heilbronn: 7 Recyclinghöfe der Abfallwirtschaft der Stadt Heilbronn (Entsorgungsbetriebe).
const SRC = 'https://abfallwirtschaft.heilbronn.de/abfallentsorgung/abfallannahme/recyclinghoefe';
const PLUS = 'https://abfallwirtschaft.heilbronn.de/entsorgungszentrum/recyclinghof-plus';
const JW = 'https://abfallwirtschaft.heilbronn.de/aktuelles/details?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=15193&cHash=a50571514c15c94afc4e6d9d99e30a22';
// Phone: Abfallberatung (Abfallratgeber 2026, https://abfallwirtschaft.heilbronn.de/fileadmin/daten/abfallwirtschaft/Abfallratgeber/Abfallratgeber_2026_BITV.pdf).
// Fees: news "Anpassung der Abfallgebühren" (15.12.2026) says self-delivery fees at Recyclinghof Plus stay unchanged in 2027.
// Accepted at all Recyclinghöfe (table "Entsorgungsmöglichkeiten | alle Recyclinghöfe").
const ACC = {
  glas: 'nach Weiß-, Grün-, Braunglas getrennt', hout: 'max. 1,20 m lang; kein Holz aus dem Außenbereich', textiel: 'sauber, trocken, verpackt; Schuhe paarweise',
  metaal: '', papier: 'Kartonagen flach gefaltet', batterijen: 'keine Autobatterien; Pole von Lithium-Akkus abkleben', elektrisch: 'nur Elektrokleingeräte',
  tuinafval: 'max. 2 m³; kein Fallobst, keine Tierstreu', 'harde-kunststof': 'kein PVC, Gummi, Sanitärartikel, Rollläden', pmd: '',
  lampen: 'nur unzerbrochen, ohne Verpackung', frituurvet: 'kein Motoröl', kurk: 'nur Naturkork', cartridges: '', cd: '',
};
const base = (o) => L({
  kreis: '08121', city: 'Heilbronn',
  operator: 'Stadt Heilbronn, Entsorgungsbetriebe (Abfallwirtschaft)',
  appointment: 'none', phone: '07131 56-2951',
  access: 'Annahme nur aus dem Stadtgebiet Heilbronn; verwertbare Abfälle in haushaltsüblichen Mengen kostenfrei.',
  fees: [{ item: 'Verwertbare Abfälle in haushaltsüblichen Mengen', price: 'kostenlos' }],
  fees_source_url: SRC, fees_year: 2027,
  accepts: A(ACC), not_accepted: ['koel-vries', 'grof-restafval', 'puin', 'restafval', 'c-hout'],
  limits: 'Grünabfälle max. 2 m³; Altholz max. 1,20 m lang (kein Holz aus dem Außenbereich).',
  hours_note: 'Das Gelände muss zur Schließzeit verlassen sein.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: JW,
  notes: ['Abfälle vor der Anlieferung sortieren.', 'Elektrogroßgeräte, Kühlgeräte, Bildschirme, Sperrmüll, Bauschutt und Restmüll nur auf dem Recyclinghof Plus.'],
  none: ['payment', 'holidays'],
  source_url: SRC, checked_at: '2026-12-18',
  ...o,
});
export default [
  base({
    site: 'recyclinghof-plus', name: 'Recyclinghof Plus (Entsorgungszentrum Heilbronn)',
    address: 'Vogelsangklinge 1, 74076 Heilbronn',
    hours: H('mo-fr 08:00-12:00,13:00-16:30; sa 08:00-16:00'),
    fees: [
      { item: 'Verwertbare Abfälle in haushaltsüblichen Mengen, Elektrogroßgeräte, Kühlgeräte, Bildschirme', price: 'kostenlos' },
      { item: 'Sperrmüll mit gültiger Abrufkarte bis 3 m³', price: 'kostenlos' },
      { item: 'Sperrmüll ohne Abrufkarte, Restmüll, Altholz aus dem Außenbereich bis 0,5 m³', price: '15 € pauschal' },
      { item: 'Sperrmüll, Restmüll, Altholz Außenbereich über 0,5 m³ (Sperrmüll mit Karte: über 3 m³)', price: '30 € pro m³' },
      { item: 'Bauschutt (max. 0,5 m³)', price: '20 €' },
      { item: 'Grünabfälle bis 2 m³', price: 'kostenlos' },
      { item: 'Grünabfälle über 2 m³', price: '15 € pro m³' },
    ],
    fees_source_url: PLUS, source_url: PLUS, not_accepted: [],
    accepts: A({ ...ACC, elektrisch: 'Klein- und Großgeräte, Bildschirme', 'koel-vries': 'möglichst stehend transportieren', zonnepanelen: 'getrennte Annahme', metaal: 'auch Fahrräder',
      tuinafval: 'bis 2 m³ kostenlos, darüber 15 € pro m³', restafval: 'max. 1 m³; bis 0,5 m³ 15 € pauschal, darüber 30 € pro m³',
      'grof-restafval': 'mit gültiger Abrufkarte bis 3 m³ kostenlos; ohne Karte bis 0,5 m³ 15 € pauschal, darüber 30 € pro m³',
      puin: 'max. 0,5 m³: 20 €', 'c-hout': 'Holz aus dem Außen-/Dachbereich: bis 0,5 m³ 15 € pauschal, darüber 30 € pro m³' }),
    limits: 'Restmüll max. 1 m³; Bauschutt max. 0,5 m³.',
    notes: ['Abfälle vor der Anlieferung sortieren.', 'Zusätzlich: Elektrogroßgeräte, Kühlgeräte, Bildschirme, Fahrräder sowie kostenpflichtig Sperrmüll, Restmüll, Bauschutt und Altholz aus dem Außenbereich.',
      'Gebühren werden pauschal ohne Verwiegung festgesetzt.', 'Asbest nur im Entsorgungszentrum, regulär donnerstags 8-12 Uhr (am 22.12. und 29.12.2026 dienstags).'],
  }),
  base({ district: 'Böckingen', site: 'boeckingen', name: 'Recyclinghof Böckingen', address: 'Viehweide 4, 74080 Heilbronn', hours: H('di 08:00-12:00,14:00-18:00; do,fr 14:00-18:00; sa 08:00-16:00'), hours_note: 'Neuer Standort seit 17.04.2026 (Übergangslösung für max. fünf Jahre). Das Gelände muss zur Schließzeit verlassen sein.' }),
  base({ district: 'Frankenbach', site: 'frankenbach', name: 'Recyclinghof Frankenbach', address: 'Würzburger Str. 47, 74078 Heilbronn', hours: H('mo 14:00-18:00; mi 08:00-12:00,14:00-18:00; fr 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Ost', site: 'ost', name: 'Recyclinghof HN-Ost', address: 'Im Wannental 2, 74074 Heilbronn', hours: H('mi 14:00-18:00; do 08:00-12:00; fr 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Süd', site: 'sued', name: 'Recyclinghof HN-Süd', address: 'Lise-Meitner-Str. 18, 74074 Heilbronn', hours: H('mo 08:00-12:00,14:00-18:00; mi 14:00-18:00; fr 08:00-12:00,14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Horkheim', site: 'horkheim', name: 'Recyclinghof Horkheim', address: 'Untere Kanalstr. 17, 74081 Heilbronn', hours: H('mi 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Kirchhausen', site: 'kirchhausen', name: 'Recyclinghof Kirchhausen', address: 'Ernst-Abbe-Str. 23, 74078 Heilbronn', hours: H('di,do 14:00-18:00; sa 08:00-16:00') }),
];
