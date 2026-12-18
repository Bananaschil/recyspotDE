import { H, L, X, A } from '../lib.mjs';
// Landkreis Rotenburg (Wümme), Abfallwirtschaftsbetrieb: Entsorgungsanlagen Helvesiek and Seedorf.
// The lk-awr.de "Standorte" page is a JS map (also Grünabfall points, not included).
const fees = 'https://www.lk-awr.de/de-DE/infos/gebuehren-und-preise/gebuehren-entsorgungsanlagen/';
const common = {
  kreis: '03357', operator: 'Landkreis Rotenburg (Wümme), Abfallwirtschaftsbetrieb', appointment: 'none',
  hours: H('mo-fr 09:00-12:30,13:30-17:00; sa 09:00-13:00'), hazardous: true,
  fees_source_url: fees,
  fees: [
    { item: 'Sperrabfall bis 4 m³', price: '€ 10,00 Mindestgebühr je Anlieferer und Öffnungstag' },
    { item: 'Sperrabfall, Siedlungsabfall, Baustellenabfälle/Altholz A I-A III (ab 100 kg)', price: '€ 208,25 pro t (brutto)' },
    { item: 'Garten- und Parkabfälle aus Privathaushalten bis 4 m³ je Anlieferung und Öffnungstag', price: 'kostenlos' },
    { item: 'Gipskarton (ab 100 kg)', price: '€ 311,78 pro t (brutto)' },
    { item: 'Altholz A IV (ab 100 kg)', price: '€ 238,00 pro t (brutto)' },
    { item: 'Porenbeton (ab 100 kg)', price: '€ 142,80 pro t (brutto)' },
    { item: 'Dachpappe / asbesthaltige Bauabfälle', price: '€ 440,00 / € 191,00 pro t (netto)' },
    { item: 'Elektrogeräte, Leuchtstoffröhren, Batterien, CDs, Verpackungen, Metall, Papier, Glas, Alttextilien', price: 'kostenlos' },
    { item: 'Bauschutt unbelastet (ab 100 kg)', price: '€ 20,23 pro t (brutto)' },
    { item: 'Altreifen ohne / mit Felge', price: '€ 4,76 / € 9,52 pro Stück (brutto)' },
    { item: 'Schadstoffe', price: 'bis 20 kg ohne gesonderte Gebühr; darüber Sonderabfallgebühr' },
  ],
  limits: 'Garten- und Parkabfälle kostenlos bis 4 m³ je Anlieferung und Öffnungstag (Privathaushalte); größere Mengen nur in Helvesiek. Schadstoffe bis 20 kg ohne gesonderte Gebühr.',
  access: 'Private und gewerbliche Anlieferungen; für gewerbliche Abfälle gelten die Gebühren zuzüglich Umsatzsteuer.',
  // Round 8: News "Verschiebung der Abfuhrtermine Weihnachten 2026 und Neujahr 2027": Entsorgungsanlagen am 24.12. und 31.12.2026 geschlossen,
  // zwischen Weihnachten und Neujahr gewohnte Zeiten. Zu 25./26.12. und 01.01. keine Angabe.
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: 'https://www.lk-awr.de/de-DE/news/verschiebung-der-abfuhrtermine-weihnachten-2026-und-neujahr-2027/',
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
  notes: ['Kleinmengen unter 100 kg: Mindestgebühr je 25 Liter (z. B. € 2,50 für Siedlungs- und Baustellenabfälle).'],
};
const acc = {
  'grof-restafval': 'bis 4 m³ Mindestgebühr 10,00 €, sonst 208,25 €/t', restafval: '208,25 €/t, unter 100 kg 2,50 € je 25 l',
  'bouw-sloopafval': '208,25 €/t', hout: 'A I–A III 208,25 €/t', 'c-hout': 'A IV 238,00 €/t', puin: 'unbelastet 20,23 €/t',
  gips: 'Gipskarton 311,78 €/t', dakleer: '440,00 €/t netto', asbest: 'asbesthaltige Bauabfälle 191,00 €/t netto', mineralwolle: 'belastete Dämmstoffe 80,00 €/m³ netto',
  folie: 'Kunststoffe, Silagefolie 208,25 €/t', banden: 'Einzelreifen 4,76 € ohne, 9,52 € mit Felge',
  elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'Leuchtstoffröhren kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', pmd: 'Gelber und Grüner Sack kostenlos',
  metaal: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos', textiel: 'kostenlos', kca: 'bis 20 kg kostenlos, darüber Sonderabfallgebühr',
  tuinafval: 'Privathaushalte bis 4 m³ je Anlieferung und Tag kostenlos',
};
export default [
  L({ ...common, city: 'Helvesiek', site: 'entsorgungsanlage-helvesiek', name: 'Entsorgungsanlage Helvesiek', address: 'Rehr, 27389 Helvesiek', phone: '04261 983-3911',
    accepts: A({ ...acc, tuinafval: 'Privathaushalte bis 4 m³ kostenlos, darüber 66,64 €/t', boomstronken: '66,64 €/t', grond: 'unbelastet 13,69 €/t' }), accepts_source_url: fees,
    notes: [...common.notes, 'Angenommen: Haus- und Sperrmüll, Grünabfall, Elektrogeräte, Schadstoffe, Baustellenabfälle und Bauschutt, Altglas, Altpapier, Altkleider.'],
    source_url: 'https://www.lk-row.de/info/poi/entsorgungsanlage-helvesiek-1008-23700.html' }),
  L({ ...common, city: 'Seedorf', site: 'entsorgungsanlage-seedorf', name: 'Entsorgungsanlage Seedorf', address: 'Godenstedter Str. 17, 27404 Seedorf', phone: '04284 92686-12',
    accepts: A(acc), accepts_source_url: fees, not_accepted: ['boomstronken'],
    notes: [...common.notes, 'Angenommen u. a.: Haus- und Sperrmüll, Grünabfall (nur Laub und Gras), Elektrogeräte, Schadstoffe.'],
    source_url: 'https://www.lk-row.de/info/poi/entsorgungsanlage-seedorf-1202-23700.html' }),
];
