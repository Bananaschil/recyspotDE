import { H, X, L, A } from '../lib.mjs';
const P = 'bis 0,5 m³/100 kg € 15; bis 200 kg € 30; darüber € 180–220 pro t';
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
  limits: 'Abfälle aus dem Privathaushalt bis 5 m³ und max. 500 kg; Altöl max. 5 Liter.', source_url: src,
  access: 'Abfälle und Wertstoffe aus privaten Haushalten.', checked_at: '2026-12-18',
  exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), none: ['holidays'],
};
const acc = { restafval: P, 'grof-restafval': P, hout: P, mineralwolle: P, 'harde-kunststof': P, vlakglas: 'Isolier-, Verbund-, Spiegelglas: ' + P, puin: 'bis 0,5 m³/500 kg € 15',
  metaal: 'kostenfrei', pmd: 'kostenfrei', tuinafval: 'kostenfrei', papier: 'kostenfrei', elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei', glas: 'kostenfrei', textiel: 'kostenfrei', cd: 'kostenfrei', frituurvet: 'kostenfrei', altolie: 'max. 5 Liter, kostenfrei',
  kca: 'am Schadstoffmobil vor Ort (zu festen Zeiten)' };
export default [
  L({ ...common, site: 'heidgesberg', name: 'Wertstoffhof Heidgesberg', address: 'Heidgesberg 10, 41068 Mönchengladbach',
    hours: H('di 08:00-14:30; mi 08:00-18:00; do 08:00-14:30; fr 08:00-18:00; sa 08:00-14:30'),
    fees: [...common.fees, { item: 'Pkw-Altreifen mit/ohne Felge (max. 4)', price: '2,50 / 1,50 Euro pro Stück' }],
    accepts: A({ ...acc, lampen: 'auch Leuchtstoffröhren, kostenfrei', banden: 'Pkw, max. 4: € 2,50 mit / € 1,50 ohne Felge', kca: 'Schadstoffmobil Mi und Fr 11:30–13:00' }),
    notes: ['Schadstoffmobil vor Ort: Mi und Fr 11:30-13:00 Uhr.', 'Altreifen und Leuchtstoffröhren nur hier.'] }),
  L({ ...common, site: 'luisental', name: 'Wertstoffhof Luisental', address: 'Luisental, 41199 Mönchengladbach',
    hours: H('di 08:00-18:00; mi 08:00-14:30; do 08:00-18:00; fr 08:00-14:30; sa 08:00-14:30'),
    accepts: A({ ...acc, lampen: 'LED- und Energiesparlampen (keine Leuchtstoffröhren)', kca: 'Schadstoffmobil Di und Do 11:30–13:00' }), not_accepted: ['banden'],
    notes: ['Schadstoffmobil vor Ort: Di und Do 11:30-13:00 Uhr.'] }),
];
