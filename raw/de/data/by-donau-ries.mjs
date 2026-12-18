import { H, X, L, R } from '../lib.mjs';
// Landkreis Donau-Ries: Recyclinghöfe des Abfallwirtschaftsverbands (AWV) Nordschwaben (Zweckverband der Landkreise Donau-Ries und Dillingen).
// Hours + coordinates from the AWV AWIDO portal (Sammelstellen, Detailansicht je Recyclinghof), embedded on awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html.
const src = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const exc = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const WINTER = { from: '12-01', to: '02-29' };
const WD = '08:30-12:00,13:00-17:00';
const r = (city, site, street, hours, lat, lng, extra = {}) => L({
  kreis: '09779', city, site, name: `Recyclinghof ${city}`, operator: 'AWV Nordschwaben',
  address: `${street}, ${city}`, hours: H(hours),
  phone: '0906 7803-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: exc,
  notes: ['An gesetzlichen Feiertagen, Faschingsdienstag (nachmittags), 15.08., 24.12. und 31.12. geschlossen.', 'Einige Abfälle nur gegen Gebühr; Schrott, Elektrogeräte, Gelbe Säcke und Papier kostenlos.'],
  lat, lng, source_url: src, ...extra,
});
const winter = (h, label = 'Dezember bis Februar') => ({ alt_hours: [{ label, hours: H(h), period: WINTER }] });
// Winter only on the n-th Saturdays: empty winter schedule + a rule limited to the winter period.
const winterNth = (spec, nth, label) => ({ ...winter('', label), rules: [R(spec, { nth, period: WINTER, label: 'Dezember bis Februar' })] });
const nth = (spec, ...n) => ({ rules: [R(spec, { nth: n })] });
const m13 = 'Nur am 1. und 3. Samstag im Monat geöffnet.';
const m24 = 'Nur am 2. und 4. Samstag im Monat geöffnet.';
export default [
  r('Asbach-Bäumenheim', 'bahnhofstrasse', 'Bahnhofstraße', 'sa 13:00-14:00', 48.672865, 10.814272),
  r('Buchdorf', 'roemerweg', 'Römerweg 49', 'sa 09:00-13:00', 48.780317, 10.821007),
  r('Daiting', 'bindergasse', 'Bindergasse', '', 48.788153, 10.905052, { hours_note: m13, ...nth('sa 12:00-14:00', 1, 3) }),
  r('Deiningen', 'raiffeisenstrasse', 'Raiffeisenstraße', 'sa 09:00-12:00', 48.853848, 10.569776, { hours_note: 'März bis November.', ...winter('sa 10:00-12:00') }),
  r('Donauwörth', 'glockenfeldweg', 'Glockenfeldweg 9', 'sa 09:00-14:00', 48.70316, 10.780739, { name: 'Recyclinghof Donauwörth Glockenfeldweg' }),
  r('Donauwörth', 'binsberg', 'Binsberg 10', `di-fr ${WD}; sa 09:00-14:00`, 48.748012, 10.747944, { district: 'Binsberg', name: 'Recyclinghof Donauwörth-Binsberg', address: 'Binsberg 10, Donauwörth' }),
  r('Forheim', 'klaeranlage', 'bei der Kläranlage', '', 48.759898, 10.445933, { hours_note: m13, ...nth('sa 10:00-12:00', 1, 3) }),
  r('Fremdingen', 'fremdingen', 'Richtung Oettingen', 'sa 09:00-12:00', 48.970076, 10.465821),
  r('Fünfstetten', 'fuenfstetten', 'Richtung Sulzdorf', 'sa 12:00-14:00', 48.830257, 10.767197, { hours_note: 'März bis November jeden Samstag; Dezember bis Februar nur am 2. und 4. Samstag im Monat.', ...winterNth('sa 12:00-14:00', [2, 4], 'Dezember bis Februar (nur 2. und 4. Samstag im Monat)') }),
  r('Harburg', 'ronheim', 'Ronheim 1 (beim Steinbruch)', 'sa 09:00-13:00', 48.794627, 10.695936, { district: 'Ronheim' }),
  r('Huisheim', 'huisheim', 'Richtung Gosheim', 'sa 09:00-11:00', 48.830654, 10.709771, { hours_note: 'März bis November jeden Samstag; Dezember bis Februar nur am 2. und 4. Samstag im Monat.', ...winterNth('sa 09:00-11:00', [2, 4], 'Dezember bis Februar (nur 2. und 4. Samstag im Monat)') }),
  r('Maihingen', 'gewerbegebiet', 'Gewerbegebiet', '', 48.926204, 10.507951, { hours_note: m24, ...nth('sa 09:00-11:00', 2, 4) }),
  r('Marktoffingen', 'marktoffingen', 'bei der Mehrzweckhalle', '', 48.931786, 10.473173, { hours_note: m24, ...nth('sa 12:00-14:00', 2, 4) }),
  r('Marxheim', 'bauhof', 'beim Bauhof', '', 48.740316, 10.957317, { hours_note: m24, ...nth('sa 12:00-13:00', 2, 4) }),
  r('Mertingen', 'lauterbacher-strasse', 'Lauterbacher Straße', 'sa 10:00-12:00', 48.648485, 10.783521),
  r('Mönchsdeggingen', 'moenchsdeggingen', 'Richtung Ziswingen', 'sa 10:00-12:00', 48.777927, 10.584206),
  r('Monheim', 'nuernberger-strasse', 'Nürnberger Straße', 'fr 14:00-17:00; sa 09:00-13:00', 48.853876, 10.859411, { hours_note: 'März bis November.', ...winter('sa 09:00-13:00') }),
  r('Möttingen', 'balgheimer-strasse', 'Balgheimer Straße', 'sa 10:00-12:00', 48.808188, 10.572297),
  r('Nördlingen', 'aumuehle', 'Aumühle 10 (Zufahrt Richtung Flugplatz)', `di-fr ${WD}; sa 09:00-14:00`, 48.864759, 10.503884),
  r('Oberndorf am Lech', 'rainer-strasse', 'Rainer Straße', 'sa 09:00-11:00', 48.680793, 10.871513, { name: 'Recyclinghof Oberndorf' }),
  r('Oettingen i. Bay.', 'hans-boeckler-strasse', 'Hans-Böckler-Straße 1', `di,mi,fr ${WD}; sa 09:00-14:00`, 48.940684, 10.60367, { name: 'Recyclinghof Oettingen' }),
  r('Otting', 'sportplatz', 'Am alten Sportplatz', '', 48.869157, 10.804362, { hours_note: m13, ...nth('sa 12:00-14:00', 1, 3) }),
  r('Rain', 'sallach', 'Verbindungsstraße Rain-Sallach', `di-fr ${WD}; sa 09:00-14:00`, 48.67568, 10.93908, { name: 'Recyclinghof Rain am Lech' }),
  r('Rögling', 'roeglinger-berg', 'Am Röglinger Berg', '', 48.847766, 10.931407, { hours_note: m24, ...nth('sa 12:00-14:00', 2, 4) }),
  r('Tagmersheim', 'kreisstrasse', 'Kreisstraße 22', 'sa 09:00-11:00', 48.81703, 10.968368),
  r('Tapfheim', 'dillinger-strasse', 'Dillinger Straße', 'sa 09:00-12:00', 48.681299, 10.703792),
  r('Wallerstein', 'wallerstein', 'Richtung Birkhausen', 'sa 10:00-12:00', 48.895675, 10.475008),
  r('Wemding', 'stadelmuellerweg', 'Stadelmüllerweg 24', `mi,fr ${WD}; sa 09:00-13:00`, 48.866049, 10.715189),
  r('Wolferstadt', 'zwerchstrasse', 'Zwerchstraße', 'sa 09:00-11:00', 48.910873, 10.791077, { hours_note: 'März bis November jeden Samstag; Dezember bis Februar nur am 1. und 3. Samstag im Monat.', ...winterNth('sa 09:00-11:00', [1, 3], 'Dezember bis Februar (nur 1. und 3. Samstag im Monat)') }),
];
