import { H, L, A } from '../lib.mjs';
// Landkreis Rostock, Eigenbetrieb Abfallwirtschaft (abfall-lro.de). Hours/list: Wertstoffhöfe page; street addresses: Flyer Wertstoffhöfe (Stand 12/2019, still linked on the page, no postcodes given).
const src = 'https://www.abfall-lro.de/de/wertstoffhof-wertstoffe/wertstoffhoefe.php';

const common = {
  checked_at: '2026-12-18', kreis: '13072', operator: 'Landkreis Rostock, Eigenbetrieb Abfallwirtschaft', appointment: 'none',
  hours: H('di-fr 12:00-18:00; sa 09:00-15:00'),
  hours_note: 'Montag geschlossen. Annahmeschluss 15 Minuten vor Ende der Öffnungszeit.',
  access: 'Für private Haushalte aus dem Landkreis. Anlieferung mit persönlicher, kostenloser Wertstoffhof-Nutzerkarte; wer noch keine hat, erhält sie beim nächsten Besuch gegen Vorlage eines gültigen Ausweises. Gewerbe, Vereine u. ä. nur mit eigener Nutzerkarte und nur Abfälle, die nicht aus der gewerblichen Tätigkeit stammen.',
  fees: [
    { item: 'Baustellenabfall / Dispersionsfarbe', price: '82,97 €/m³' },
    { item: 'Bauschutt', price: '65,08 €/m³' },
    { item: 'Grüngut', price: '16,37 €/m³' },
    { item: 'Restabfall', price: '70,05 €/m³' },
    { item: 'Sperrmüll, Elektrogeräte, Altmetall, Papier, Verpackungen, Glas, Alttextilien, Sonderabfälle u. a.', price: 'kostenlos' },
  ],
  fees_source_url: src,
  payment: 'Keine Zahlung vor Ort; Gebühren werden per Bescheid festgesetzt.',
  limits: 'Pro Anlieferung ca. 1 m³, Sonderabfälle ca. 10 kg; Einzelstücke max. 2,00 x 1,00 x 0,75 m und 25 kg.',
  hazardous: true,
  accepts: A({
    'bouw-sloopafval': 'Baustellenabfall (auch Dispersionsfarbe) 82,97 €/m³', puin: '65,08 €/m³', tuinafval: 'Grüngut 16,37 €/m³', restafval: '70,05 €/m³',
    textiel: 'nur gut erhalten, gebührenfrei', metaal: 'gebührenfrei', cd: 'gebührenfrei', elektrisch: 'gebührenfrei', glas: 'Flaschen und Gläser gebührenfrei',
    batterijen: 'nur Gerätebatterien, keine Starterbatterien', 'harde-kunststof': 'nur aus Restabfall bzw. Sperrmüll, gebührenfrei', pmd: 'gebührenfrei',
    kurk: 'Naturkork gebührenfrei', papier: 'gebührenfrei', kca: 'Sonderabfälle gebührenfrei (ca. 10 kg pro Anlieferung)', 'grof-restafval': 'gebührenfrei', cartridges: 'gebührenfrei',
  }),
  not_accepted: ['asbest', 'dakleer', 'mineralwolle', 'altolie', 'gft'],
  none: ['exceptions', 'holidays'],
  notes: [
    'Nicht angenommen: Asbest, teerhaltige Abfälle, Mineralwolle, Baustyropor/HBCD-Dämmung, Kfz-Teile und Betriebsmittel, Küchenabfälle, nicht gekennzeichnete Abfälle.',
    'Keine Starterbatterien.',
    'Adressen laut Flyer Wertstoffhöfe (www.abfall-lro.de).',
  ],
  source_url: src,
};
export default [
  L({ ...common, city: 'Bad Doberan', site: 'eickboomstrasse', name: 'Wertstoffhof Bad Doberan', address: 'Eickboomstraße 7, Bad Doberan', phone: '038203 747261',
    hours: H('di-fr 10:00-18:00; sa 09:00-15:00') }),
  L({ ...common, city: 'Gnoien', site: 'gewerbestrasse', name: 'Wertstoffhof Gnoien', address: 'Gewerbestraße 14, Gnoien', phone: '039971 14000' }),
  L({ ...common, city: 'Güstrow', site: 'industriegelaende', name: 'Wertstoffhof Güstrow', address: 'Industriegelände 5, Güstrow', phone: '03843 842462',
    hours: H('di-fr 10:00-18:00; sa 09:00-15:00') }),
  L({ ...common, city: 'Rühn', site: 'hof-ruehn', name: 'Wertstoffhof Hof Rühn', address: 'Hof Rühn 20 A, Rühn', phone: '038461 65174' }),
  L({ ...common, city: 'Krakow am See', site: 'muehlenberg', name: 'Wertstoffhof Krakow am See', address: 'Mühlenberg 8, Krakow am See', phone: '038457 503035' }),
  L({ ...common, city: 'Laage', site: 'bahnhofstrasse', name: 'Wertstoffhof Laage', address: 'Bahnhofstraße 34, Laage', phone: '038459 30023' }),
  L({ ...common, city: 'Neubukow', site: 'huehnerhorn', name: 'Wertstoffhof Neubukow', address: 'Hühnerhorn 2, Neubukow', phone: '038294 156015' }),
  L({ ...common, city: 'Broderstorf', district: 'Pastow', site: 'pastow', name: 'Wertstoffhof Pastow', address: 'Wendenstraße 5, Pastow', phone: '038204 695725' }),
  L({ ...common, city: 'Schwaan', site: 'gewerbegebiet-ost', name: 'Wertstoffhof Schwaan', address: 'Gewerbegebiet Ost 7, Schwaan', phone: '03844 8912933' }),
  L({ ...common, city: 'Teterow', site: 'pampower-weg', name: 'Wertstoffhof Teterow', address: 'Pampower Weg 1 C, Teterow', phone: '03996 183398' }),
];
