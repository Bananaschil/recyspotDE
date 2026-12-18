import { H, L } from '../lib.mjs';
const src = 'https://buerger-portal-neuulmlandkreis.azurewebsites.net/container';
const AWB = 'Abfallwirtschaftsbetrieb des Landkreises Neu-Ulm (AWB)';
const common = { kreis: '09775', appointment: 'none', source_url: src };
const S = (spec) => [{ label: 'Sommer (15. März bis 14. November)', hours: H(spec), period: { from: '03-15', to: '11-14' } }];
const awb = (city, site, address, lat, lng, winter, summer, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, operator: AWB, address, phone: '07309 878-1800',
  ...(lat ? { lat, lng } : {}), hours: H(winter), ...(summer ? { alt_hours: S(summer) } : {}), ...extra,
});
const gem = (city, site, address, lat, lng, op, hours, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, operator: op, address, lat, lng, hours: H(hours),
  notes: [`Für den Wertstoffhof ist die ${op} zuständig.`], ...extra,
});
export default [
  awb('Altenstadt', 'hammerschmiede', 'Hammerschmiede 1, 89281 Altenstadt', 48.1840666, 10.1065043, 'di 14:00-18:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00'),
  awb('Kellmünz a.d. Iller', 'weiherstrasse', 'Weiherstraße 15, 89293 Kellmünz a.d. Iller', 48.1250307, 10.1198592, 'mo 16:00-17:00; sa 13:00-15:00', 'mo 16:00-18:00; sa 13:00-15:00'),
  awb('Osterberg', 'babenhauser-strasse', 'Babenhauser Straße, 89296 Osterberg', 48.1481912, 10.1745559, 'do 16:00-17:00; sa 13:00-15:00', 'do 16:00-18:00; sa 13:00-15:00'),
  awb('Buch', 'werkstrasse', 'Werkstraße 4, 89290 Buch', 48.2232843, 10.1710666, 'di 09:00-12:00; do-fr 14:00-18:00; sa 09:00-12:00'),
  awb('Illertissen', 'au', 'Stockäcker 2, 89257 Illertissen', 48.232792, 10.0778519, 'di 10:00-18:00; mi-do 14:00-18:00; fr 10:00-18:00; sa 09:00-16:00', null, { district: 'Au' }),
  awb('Oberroth', 'dattenhauser-strasse', 'Dattenhauser Straße 39, 89294 Oberroth', 48.1746398, 10.1858514, 'mo 16:00-17:00; sa 13:00-15:00', 'mo 16:00-18:00; sa 13:00-15:00'),
  awb('Pfaffenhofen a.d. Roth', 'berg', 'Nersinger Straße, 89284 Pfaffenhofen a.d. Roth', 48.3622966, 10.1577746, 'di 14:00-18:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00', null, { district: 'Berg' }),
  awb('Holzheim', 'kirchstrasse', 'Kirchstraße 37, 89291 Holzheim', 48.3852125, 10.1050114, 'mo 16:00-17:00; mi 16:00-17:00; sa 09:00-12:00', 'mo 16:00-18:00; mi 16:00-18:00; sa 09:00-12:00'),
  awb('Roggenburg', 'biberach', 'Rosenbergweg 100, 89297 Roggenburg', null, null, 'mo 16:00-17:00; mi 14:00-17:00; fr 09:00-12:00; sa 13:00-16:00', 'mo 16:00-18:00; mi 14:00-18:00; fr 09:00-12:00; sa 13:00-16:00', { district: 'Biberach' }),
  awb('Unterroth', 'bergenstetter-weg', 'Bergenstetter Weg 2, 89299 Unterroth', 48.1947566, 10.1697446, 'do 16:00-17:00; sa 13:00-15:00', 'do 16:00-18:00; sa 13:00-15:00'),
  awb('Weißenhorn', 'memminger-strasse', 'Memminger Straße, 89264 Weißenhorn', 48.2877845, 10.162496, 'di 14:00-18:00; mi 09:00-12:00; do-fr 14:00-18:00; sa 09:00-12:00'),
  awb('Weißenhorn', 'eww', 'Daimlerstraße 36, 89264 Weißenhorn', 48.3004391, 10.1344192, 'mo-fr 08:00-12:00,13:00-17:00; sa 09:00-13:00', null, {
    name: 'Entsorgungs- und Wertstoffzentrum Weißenhorn (EWW)',
    hours_note: 'Ab 01.01.2027 neue Öffnungszeiten: Mo–Fr 9:00–17:00 Uhr, Sa 9:00–13:00 Uhr.',
    verify: '[2027] Ab 01.01.2027 laut AWB-Bürgerportal (nur per JS lesbar) Mo–Fr 09:00–17:00, Sa 09:00–13:00; im Januar prüfen und hours umstellen.' }),
  gem('Bellenberg', 'tiefenbacher-strasse', 'Tiefenbacher Straße, Bellenberg', 48.2531793, 10.1056319, 'Gemeinde Bellenberg', 'mi 14:00-16:00; sa 10:00-14:00',
    { alt_hours: [{ label: 'Sommer (15. März bis 14. November)', hours: H('mi 15:00-17:00; fr 15:00-18:00; sa 10:00-14:00'), period: { from: '03-15', to: '11-14' } }] }),
  gem('Elchingen', 'staatsstrasse', 'Staatsstraße 2021, Elchingen', 48.4455832, 10.0945073, 'Gemeinde Elchingen', 'mo-di 15:30-16:30; mi 11:00-12:00,15:30-16:30; do 15:30-16:30; sa 09:00-13:00',
    { alt_hours: [{ label: 'Sommer (April bis Oktober)', hours: H('mo-di 15:30-16:30; mi 11:00-12:00,15:30-18:30; do 15:30-16:30; sa 09:00-15:00'), period: { from: '04-01', to: '10-31' } }] }),
  gem('Nersingen', 'buergermeister-seissler-strasse', 'Bürgermeister-Seißler-Str., Nersingen', 48.4153472, 10.15585, 'Gemeinde Nersingen', 'di 10:00-12:00,16:00-18:00; fr 14:00-18:00; sa 10:00-15:00'),
  gem('Neu-Ulm', 'breitenhof', 'Breitenhofstraße 166, Neu-Ulm', 48.388348, 10.0473019, 'Stadt Neu-Ulm', 'di-fr 09:00-12:30,13:30-17:30; sa 09:00-17:30',
    { district: 'Breitenhof', hours_note: 'Die Entsorgung muss innerhalb der Öffnungszeiten beendet sein.' }),
  gem('Senden', 'grundweg', 'Grundweg, Senden', 48.3276941, 10.0813502, 'Stadt Senden', 'mo 17:00-19:00; mi 17:00-20:00; fr 15:00-18:00; sa 10:00-15:00',
    { alt_hours: [{ label: 'Sommer (Mai bis September)', hours: H('mo 17:00-19:00; mi 17:00-20:00; fr 15:00-18:00; sa 10:00-18:00'), period: { from: '05-01', to: '09-30' } }] }),
  gem('Vöhringen', 'birkach', 'Birkach 1, Vöhringen', 48.2953836, 10.0857479, 'Stadt Vöhringen', 'di 09:00-13:00; do-fr 13:00-16:00; sa 09:00-15:00',
    { alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('di 09:00-13:00; do-fr 13:00-17:00; sa 09:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
];
