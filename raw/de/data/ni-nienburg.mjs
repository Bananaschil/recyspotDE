import { H, X, L } from '../lib.mjs';
// BAWN Betrieb Abfallwirtschaft Nienburg/Weser (AöR), Landkreis Nienburg (Weser).
// The six seasonal Grüngutannahmestellen (Doenhausen, Lichtenmoor, Lemke, Rehburg, Wenden-Lohe, Lavelsloh) and Liebenau are not listed (Grüngut only).
const listUrl = 'https://www.bawn.de/portal/seiten/wertstoffhoefe-und-oeffnungszeiten-901000543-10009.html?rubrik=900000001';
const common = {
  kreis: '03256', operator: 'BAWN Betrieb Abfallwirtschaft Nienburg/Weser', appointment: 'none',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: listUrl,
};
const zNotes = ['Angenommen werden u. a. Altglas, Alttextilien, Boden, Elektrogeräte (auch Großgeräte), Grüngut, mineralische Bauabfälle, Papier, Sperrmüll/Sperrschrott und Wertstoffe.'];
export default [
  L({ ...common, city: 'Nienburg/Weser', district: 'Krähe', site: 'kraehe', name: 'Entsorgungszentrum Nienburg/Krähe',
    address: 'An der Steingrube 1-3, 31582 Nienburg', phone: '05021 9219-560',
    hours: H('mo-fr 07:15-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'Samstag 1. März bis 30. November', hours: H('mo-fr 07:15-17:00; sa 08:00-14:00'), period: { from: '03-01', to: '11-30' } }],
    hazardous: true,
    fees: [{ item: 'Altpapier/Pappe, Metalle und Kunststoffe', price: 'kostenlos' }, { item: 'Sperrmüll-Freimenge 6 m³ pro Jahr (mit Berechtigungsschein vom Servicecenter)', price: 'kostenlos' }],
    fees_source_url: 'https://www.bawn.de/portal/seiten/entsorgungszentrum-nienburg-kraehe-901000542-10009.html?rubrik=900000001',
    limits: 'Mengen bis 2 m³ werden pauschal abgerechnet, darüber wird verwogen.',
    exceptions: X({ '2026-12-08': 0, '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: 'https://www.bawn.de/portal/meldungen/softwareumstellung-entsorgungszentrum-am-8-dezember-geschlossen-901001543-10009.html?rubrik=900000001',
    notes: ['Auch Restmüll, Altholz, Agrarfolien (besenrein) und Sonderabfälle.'],
    source_url: listUrl }),
  L({ ...common, city: 'Hoya', site: 'vor-dem-bussche-strasse', name: 'Zentraler Wertstoffhof Hoya', address: 'Vor-dem-Bussche-Straße 1, 27318 Hoya',
    location_hint: 'Auf dem Gelände der Weser-Wertstoff-Gesellschaft.',
    hours: H('mo-fr 09:00-17:30; sa 09:00-14:00'), notes: zNotes, source_url: listUrl }),
  L({ ...common, city: 'Leese', site: 'oehmer-feld', name: 'Zentraler Wertstoffhof Leese', address: 'Oehmer Feld 1, 31633 Leese',
    location_hint: 'Gewerbegebiet Oehmer-Feld, nördlich von Leese.',
    hours: H('mo-fr 08:00-17:00; sa 08:00-14:00'), notes: zNotes, source_url: listUrl }),
  L({ ...common, city: 'Uchte', site: 'auf-dem-berge', name: 'Zentraler Wertstoffhof Uchte', address: 'Auf dem Berge 17, 31600 Uchte',
    location_hint: 'Gewerbegebiet Am Richteberg, südlich der Ortsumgehung.',
    hours: H('mo 09:00-17:00; mi-fr 09:00-17:00; sa 09:00-14:00'), notes: zNotes, source_url: listUrl }),
];
