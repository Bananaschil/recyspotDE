import { H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const common = {
  kreis: '09262', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0 }),
};
const z = (city, site, name, address, hours, phone, slug, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
  notes: [...(extra.sperr ? ['Sperrmüll wird angenommen; er wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
  source_url: base + slug, exceptions_source_url: base + slug, ...(extra.verify ? { verify: extra.verify } : {}),
});
export default [
z('Passau', 'auerbach', 'Recyclinghof Passau Auerbach', 'Regensburger Str. 68 a, 94032 Passau', 'di,sa 09:00-12:00; fr 09:00-16:00', '+49 851751731', 'recyclinghof-passau-auerbach'),
  z('Passau', 'grubweg', 'Recyclinghof Passau Grubweg', 'Georg-Phillip-Wörlen-Str. 6, 94034 Passau', 'di,mi,sa 09:00-12:00; fr 13:00-16:00', '+49 85142392', 'recyclinghof-passau-grubweg'),
  z('Passau', 'haibach', 'Recyclinghof Passau Haibach', 'Kapuzinerstr. 57 (am P+R-Parkplatz), 94032 Passau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85130700', 'recyclinghof-passau-haibach'),
  z('Passau', 'heining', 'Recyclinghof Passau Heining', 'Alte Poststr. 77 a, 94036 Passau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85183804', 'recyclinghof-passau-heining'),
  z('Passau', 'hellersberg', 'Entsorgungs- und Recyclingzentrum Passau Hellersberg', 'Hellersberg 10, 94034 Passau', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8519562116', 'recyclingzentrum-passau-hellersberg', { sperr: true }),
];
