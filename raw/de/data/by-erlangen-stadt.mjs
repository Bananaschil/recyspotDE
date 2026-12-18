import { H, X, L } from '../lib.mjs';
// Stadt Erlangen: the city's Wertstoffhof is the Müllumladestation of the Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA).
const zva = 'https://zva-erlangen.de/';
export default [
  L({
    kreis: '09562', city: 'Erlangen', site: 'umladestation', name: 'Wertstoffhof Müllumladestation Erlangen', operator: 'Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA)',
    address: 'Am Hafen 5a, 91056 Erlangen', phone: '09131 992600', lat: 49.5837838, lng: 10.9685996, appointment: 'none',
    hours: H('mo-fr 07:00-12:00,13:00-17:00; sa 08:00-14:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung; Abladen muss innerhalb der Öffnungszeiten beendet sein. Sondermüll nur Mi-Fr und Sa.',
    access: 'Für Haushalte und Gewerbe aus der Stadt Erlangen und dem Landkreis Erlangen-Höchstadt.', serves: ['09572'],
    fees: [
      { item: 'Sperrmüll aus Privathaushalten', price: 'kostenlos bis max. 5 m³' },
      { item: 'Wertstoffe bis 1 m³', price: 'kostenlos; 1 bis 5 m³ € 10,00 pro m³' },
      { item: 'Restmüll (Abfälle zur Beseitigung)', price: '€ 5,00 Kofferraummenge; € 10,00 Kombi (bis 1 m³); darüber € 230,00 pro Tonne' },
      { item: 'Gipskarton, Porenbeton', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi (bis 1 m³)' },
      { item: 'Asbest', price: '€ 10,00 pro 100 kg' },
    ],
    fees_source_url: 'https://zva-erlangen.de/entgelte/',
    limits: 'Grüngut nur in Kofferraum- und Kombi-Mengen. Bauschutt nur mit vorab ausgefülltem und unterschriebenem Anlieferungsformular.',
    hazardous: true,
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: zva,
    source_url: 'https://zva-erlangen.de/ueber-den-zva/muellumladestation-erlangen/',
  }),
];
