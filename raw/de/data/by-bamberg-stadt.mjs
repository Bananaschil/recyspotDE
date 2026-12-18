import { H, L } from '../lib.mjs';
const src = 'https://www.stadt.bamberg.de/B%C3%BCrgerservice/%C3%84mter/Bamberg-Service-/Abfallwirtschaft/Entsorgungsarten/Recycling-Wertstoffhof/';
export default [
  L({
    kreis: '09461', city: 'Bamberg', site: 'rheinstrasse',
    name: 'Recycling- und Wertstoffhof Bamberg', operator: 'Stadt Bamberg',
    address: 'Rheinstraße 8, 96052 Bamberg',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    hours_note: 'Die Sondermüllannahme ist Montag bis Freitag von 12:00 bis 12:30 Uhr geschlossen.',
    hazardous: true,
    phone: '0951 6030250',
    fees_source_url: 'https://stadt.bamberg.de/media/custom/1829_5080_1.PDF?1611136366',
    notes: ['Für einige Abfälle fallen Gebühren nach der Gebührenordnung des Wertstoffhofs an.'],
    source_url: src,
  }),
];
