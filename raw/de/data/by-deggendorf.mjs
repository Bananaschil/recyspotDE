import { H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const common = {
  kreis: '09271', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0 }),
};
const z = (city, site, name, address, hours, phone, slug, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
  notes: [...(extra.sperr ? ['Sperrmüll wird angenommen; er wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
  source_url: base + slug, exceptions_source_url: base + slug, ...(extra.verify ? { verify: extra.verify } : {}),
});
export default [
z('Aholming', 'aholming', 'Recyclinghof Aholming', 'Sportplatzstr. 27, 94527 Aholming', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9938490', 'recyclinghof-aholming'),
  z('Auerbach', 'auerbach', 'Recyclinghof Auerbach', 'Am Lehmhügel 1, 94530 Auerbach', 'sa 09:00-12:00', '+49 99012730', 'recyclinghof-auerbach'),
  z('Außernzell', 'aussernzell', 'Entsorgungs- und Recyclingzentrum Außernzell', 'Eginger Str. 40, 94532 Außernzell', 'mo-fr 09:00-16:00; sa 09:00-14:00', '+49 9903920300', 'recyclinghof-aussernzell', { sperr: true }),
  z('Bernried', 'bernried', 'Recyclinghof Bernried', 'Kaltecker Str. 33, 94505 Bernried', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 9905705974', 'recyclinghof-bernried'),
  z('Buchhofen', 'buchhofen', 'Recyclinghof Buchhofen', 'Manndorf 1 a, 94533 Buchhofen', 'sa 09:00-12:00', '+49 99328184', 'recyclinghof-buchhofen'),
  z('Grafling', 'grafling', 'Recyclinghof Grafling', 'Dattinger Str. 14, 94539 Grafling', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 991286029', 'recyclinghof-grafling'),
  z('Grattersdorf', 'grattersdorf', 'Recyclinghof Grattersdorf', 'Lanzinger Str. 1, 94551 Grattersdorf', 'sa 09:00-12:00', '+49 99047598', 'recyclinghof-grattersdorf'),
  z('Hengersberg', 'hengersberg', 'Recyclinghof Hengersberg', 'Industriestr. 3, 94491 Hengersberg', 'di,fr 13:00-16:00; mi 09:00-16:00; sa 09:00-12:00', '+49 99012562', 'recyclinghof-hengersberg', { sperr: true }),
  z('Iggensbach', 'iggensbach', 'Recyclinghof Iggensbach', 'Lagerhausstr. 2 a, 94547 Iggensbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99032805', 'recyclinghof-iggensbach'),
  z('Künzing', 'kuenzing', 'Recyclinghof Künzing', 'Schulstr. 25, 94550 Künzing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8549508', 'recyclinghof-kuenzing'),
  z('Lalling', 'lalling', 'Recyclinghof Lalling', 'Waldstr. 1, 94551 Lalling', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 9904469', 'recyclinghof-lalling', { sperr: true }),
  z('Metten', 'metten', 'Recyclinghof und Grüngutannahmestelle Metten', 'Jahnstr. 18, 94526 Metten', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 9919883', 'recyclinghof-metten'),
  z('Moos', 'moos', 'Recyclinghof Moos', 'Aufeldstr. 26, 94554 Moos', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99388330', 'recyclinghof-moos'),
  z('Niederalteich', 'niederalteich', 'Recyclinghof Niederalteich', 'Scheibenstr. 7, 94557 Niederalteich', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99015024', 'recyclinghof-niederalteich'),
  z('Oberpöring', 'oberpoering', 'Recyclinghof Oberpöring', 'Wallersdorfer Str. 16, 94562 Oberpöring', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99371418', 'recyclinghof-oberpoering'),
  z('Offenberg', 'offenberg', 'Recyclinghof Offenberg', 'Moosgasse 17 Neuhausen, 94560 Offenberg', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99191121', 'recyclinghof-offenberg'),
  z('Osterhofen', 'osterhofen-gergweis', 'Recyclinghof Osterhofen-Gergweis', 'Auweg 18 an der Kläranlage, 94486 Osterhofen', 'fr 13:00-16:00; sa 09:00-12:00', '+49 854791021', 'recyclinghof-osterhofen-gergweis'),
  z('Osterhofen', 'osterhofen', 'Recyclinghof Osterhofen', 'Am Stadtwald 34, 94486 Osterhofen', 'di,fr 09:00-16:00; mi 13:00-16:00; sa 09:00-12:00', '+49 9932400118', 'recyclinghof-osterhofen', { sperr: true }),
  z('Otzing', 'otzing', 'Recyclinghof Otzing', 'Arndorfer Str. 2, 94563 Otzing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9931920397', 'recyclinghof-otzing'),
  z('Plattling', 'plattling', 'Recyclinghof und Grüngutannahmestelle Plattling', 'Nicolausstr. 8, 94447 Plattling', 'di,fr 09:00-16:00; mi 09:00-12:00; sa 09:00-14:00', '+49 993173720', 'recyclinghof-plattling', { sperr: true }),
  z('Schöllnach', 'schoellnach', 'Recyclinghof Schöllnach', 'Oblfinger Str. 3, 94508 Schöllnach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99032191', 'recyclinghof-schoellnach'),
  z('Stephansposching', 'stephansposching', 'Recyclinghof Stephansposching', 'Friedhofstr. 5, 94569 Stephansposching', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9935903991', 'recyclinghof-stephansposching'),
  z('Wallerfing', 'wallerfing', 'Recyclinghof Wallerfing', 'Oberpöringer Str. 16, 94574 Wallerfing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99361098', 'recyclinghof-wallerfing'),
  z('Winzer', 'winzer', 'Recyclinghof Winzer', 'Ottach 4, 94577 Winzer', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8545255', 'recyclinghof-winzer'),
  z('Deggendorf', 'deggendorf', 'Recyclingzentrum Deggendorf', 'Hauptstr. 32, 94469 Deggendorf', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 991342921', 'recyclingzentrum-deggendorf', { sperr: true }),
];
