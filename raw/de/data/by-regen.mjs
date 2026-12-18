import { H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const common = {
  kreis: '09276', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0 }),
};
const z = (city, site, name, address, hours, phone, slug, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
  notes: [...(extra.sperr ? ['Sperrmüll wird angenommen; er wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
  source_url: base + slug, exceptions_source_url: base + slug, ...(extra.verify ? { verify: extra.verify } : {}),
});
export default [
z('Achslach', 'achslach', 'Recyclinghof Achslach', 'Gotteszeller Weg 7, 94250 Achslach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99294375', 'recyclinghof-achslach'),
  z('Arnbruck', 'arnbruck', 'Recyclinghof Arnbruck', 'Max-Ruderer-Str. 3, 93471 Arnbruck', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 99452545', 'recyclinghof-arnbruck'),
  z('Bayer. Eisenstein', 'bayer-eisenstein', 'Recyclinghof Bayer. Eisenstein', 'Hauptstr. 1 a, 94252 Bayer. Eisenstein', 'mi 13:00-16:00; sa 09:00-12:00', '+49 99251829998', 'recyclinghof-bayer-eisenstein'),
  z('Bischofsmais', 'bischofsmais', 'Recyclinghof Bischofsmais', 'Hochbruck, Bauhof 6, 94253 Bischofsmais', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 99201489', 'recyclinghof-bischofsmais'),
  z('Bodenmais', 'bodenmais', 'Recyclinghof Bodenmais', 'Kötztinger Str. 49 (ehem. Mooshof 3), 94249 Bodenmais', 'mi 09:00-16:00; fr 13:00-16:00; sa 09:00-12:00', '+49 99241609', 'recyclinghof-bodenmais', { sperr: true }),
  z('Böbrach', 'boebrach', 'Recyclinghof Böbrach', 'Wieshof 10, 94255 Böbrach', 'di 13:00-16:00; sa 09:00-12:00', '+49 99233019', 'recyclinghof-boebrach'),
  z('Drachselsried', 'drachselsried', 'Recyclinghof Drachselsried', 'Gewerbegebiet 8, 94256 Drachselsried', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99452644', 'recyclinghof-drachselsried'),
  z('Frauenau', 'frauenau', 'Recyclinghof Frauenau', 'Auweg 27, 94258 Frauenau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 99268219', 'recyclinghof-frauenau'),
  z('Geiersthal', 'geiersthal-teisnach', 'Recyclinghof und Grüngutannahmestelle Geiersthal-Teisnach', 'Gewerbestr. Linden 6, 94244 Geiersthal', 'di,sa 09:00-12:00; mi 13:00-16:00; fr 09:00-16:00', '+49 99233669', 'recyclinghof-geiersthal-teisnach', { sperr: true }),
  z('Gotteszell', 'gotteszell', 'Recyclinghof Gotteszell', 'Erlenweg 5, 94239 Gotteszell', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99294248', 'recyclinghof-gotteszell'),
  z('Kirchberg', 'kirchberg', 'Recyclinghof Kirchberg', 'Hackenfeld 2 a, 94259 Kirchberg', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99271428', 'recyclinghof-kirchberg'),
  z('Kollnburg', 'kollnburg', 'Recyclinghof Kollnburg', 'Am Perlbach 2, 94262 Kollnburg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9942902384', 'recyclinghof-kollnburg'),
  z('Langdorf', 'langdorf', 'Recyclinghof Langdorf', 'Am Sportplatz 17, 94264 Langdorf', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99216528', 'recyclinghof-langdorf'),
  z('Lindberg', 'lindberg', 'Recyclinghof Lindberg', 'Zwieselauer Str. 30, 94227 Lindberg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 992260497', 'recyclinghof-lindberg'),
  z('Prackenbach', 'prackenbach', 'Recyclinghof Prackenbach', 'Maierhof 5, 94267 Prackenbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99427168', 'recyclinghof-prackenbach'),
  z('Ruhmannsfelden', 'ruhmannsfelden', 'Recyclinghof Ruhmannsfelden', 'Am Bahnhof 2, 94239 Ruhmannsfelden', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99294349', 'recyclinghof-ruhmannsfelden'),
  z('Viechtach', 'viechtach', 'Recyclinghof Viechtach', 'Am Regen 11, 94234 Viechtach', 'mi,fr 09:00-16:00; sa 09:00-12:00', '+49 99426541', 'recyclinghof-viechtach', { sperr: true }),
  z('Zwiesel', 'zwiesel', 'Recyclinghof und Grüngutannahmestelle Zwiesel', 'Frauenauer Str. 147, 94227 Zwiesel', 'mo 13:00-16:00; mi,fr 09:00-16:00; sa 09:00-12:00', '+49 992260788', 'recyclinghof-zwiesel', { sperr: true }),
  z('Regen', 'regen', 'Entsorgungs- und Recyclingzentrum Regen', 'Poschetsried 115, 94209 Regen', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 992194540', 'recyclingzentrum-regen', { sperr: true }),
];
