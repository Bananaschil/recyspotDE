import { H, L } from '../lib.mjs';
const src = 'https://mags.de/abfall-sperrmuell/wertstoffhoefe/';
const common = {
  kreis: '05116', city: 'Mönchengladbach', operator: 'mags Mönchengladbacher Abfall-, Grün- und Straßenbetriebe AöR', appointment: 'none',
  hours_note: 'Montags geschlossen. An Feiertagen, Karneval, Weihnachten und Silvester kann es zu geänderten Öffnungszeiten kommen.',
  fees: [
    { item: 'Wertstoffe wie Altmetalle, Elektrogeräte, Lampen, Altöl (max. 5 l)', price: 'kostenlos' },
    { item: 'Rest-/Sperrmüll, Altholz, Dämmwolle, Kunststoffteile, Sonderglas, Farben: bis 0,5 m³ und 100 kg', price: '15 EUR' },
    { item: 'dto. mehr als 0,5 m³ bis 200 kg', price: '30 EUR' },
    { item: 'dto. mehr als 200 kg', price: '180-220 EUR/t (gestaffelt)' },
    { item: 'Bauschutt bis 0,5 m³ und 500 kg', price: '15 EUR' },
  ],
  payment: 'Bar- oder EC-Kartenzahlung', hazardous: true, phone: '02161 4910-10',
  limits: 'Für Mengen über 5 m³ andere Entsorgungsstätten nutzen.', source_url: src,
};
export default [
  L({ ...common, site: 'heidgesberg', name: 'Wertstoffhof Heidgesberg', address: 'Heidgesberg 10, 41068 Mönchengladbach',
    hours: H('di 08:00-14:30; mi 08:00-18:00; do 08:00-14:30; fr 08:00-18:00; sa 08:00-14:30'),
    fees: [...common.fees, { item: 'Pkw-Altreifen mit/ohne Felge (max. 4)', price: '2,50 / 1,50 Euro pro Stück' }],
    notes: ['Schadstoffmobil vor Ort: Mi und Fr 11:30-13:00 Uhr.', 'Altreifen und Leuchtstoffröhren nur hier.'] }),
  L({ ...common, site: 'luisental', name: 'Wertstoffhof Luisental', address: 'Luisental, 41199 Mönchengladbach',
    hours: H('di 08:00-18:00; mi 08:00-14:30; do 08:00-18:00; fr 08:00-14:30; sa 08:00-14:30'),
    notes: ['Schadstoffmobil vor Ort: Di und Do 11:30-13:00 Uhr.'] }),
];
