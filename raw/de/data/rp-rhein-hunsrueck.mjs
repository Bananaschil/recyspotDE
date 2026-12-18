import { H, X, L, A } from '../lib.mjs';
// Rhein-Hunsrück Entsorgung AöR (RHE): one Wertstoffhof at the Kreismülldeponie Kirchberg (Weitersheck).
const SRC = 'https://www.rh-entsorgung.de/wertstoffhof';
export default [
  L({
    kreis: '07140', city: 'Kirchberg (Hunsrück)', site: 'weitersheck', name: 'Wertstoffhof Kreismülldeponie Kirchberg',
    operator: 'Rhein-Hunsrück Entsorgung AöR', address: 'Weitersheck, 55481 Kirchberg',
    hours: H('mo-fr 08:30-11:45,12:45-16:15; sa 08:30-11:45'),
    appointment: 'none',
    fees: [
      { item: 'Kostenpflichtige Anlieferung (Mindestgebühr)', price: '€ 7,00' },
      { item: 'Holz und unbelasteter Bauschutt (Mindestgebühr)', price: '€ 4,00' },
      { item: 'CD/DVD, Korken, Batterien', price: 'kostenlos' },
    ],
    fees_source_url: SRC,
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: SRC,
    notes: [
      '16 Container u. a. für Holz, Metallschrott, Baustellenabfälle, Papier, Fenster, Glas, Folien, Restabfall, Sperrmüll, Bauschutt, Asbest und Mineralwolle; dazu Elektroschrott und Altglas.',
      'Keine Sonderabfälle; diese nur am Sonderabfallsammelfahrzeug.',
      'Über Weihnachten, Silvester und am 02.01.2027 geschlossen.',
    ],
    accepts: A({ hout: 'Mindestgebühr 4,00 €', 'c-hout': 'Mindestgebühr 7,00 €', metaal: '', 'bouw-sloopafval': 'Mindestgebühr 7,00 €', papier: '', glas: '', vlakglas: '', folie: '', restafval: 'Mindestgebühr 7,00 €', 'grof-restafval': 'Mindestgebühr 7,00 €',
      puin: 'Mindestgebühr 4,00 € (unbelastet)', asbest: 'kostenpflichtig', mineralwolle: 'kostenpflichtig', elektrisch: '', lampen: '', cd: 'kostenlos', kurk: 'kostenlos', batterijen: 'kostenlos' }),
    not_accepted: ['kca'],
    phone: '06763 3020-0', source_url: SRC, checked_at: '2026-12-18',
  }),
];
