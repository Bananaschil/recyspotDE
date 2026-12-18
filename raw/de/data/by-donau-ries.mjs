import { A, H, X, L, R } from '../lib.mjs';
// Landkreis Donau-Ries: Recyclinghöfe des Abfallwirtschaftsverbands (AWV) Nordschwaben (Zweckverband der Landkreise Donau-Ries und Dillingen).
// Hours + coordinates from the AWV AWIDO portal (Sammelstellen, Detailansicht je Recyclinghof), embedded on awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html.
const src = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const exc = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const WINTER = { from: '12-01', to: '02-29' };
const WD = '08:30-12:00,13:00-17:00';
// Round 8: AWV Nordschwaben Abfall-ABC (AWIDO, getAbcDetails) names which Recyclinghöfe take which streams; fees from Gebührensatzung 2026
// (https://www.awv-nordschwaben.de/der-awv/satzungen.html). No 2027 Satzung online yet.
const ABC = 'https://awido.cubefour.de/Customer/awv-nordschwaben/v3/ABC.aspx';
const FEES_SRC = 'https://www.awv-nordschwaben.de/files/awv/Dokumente/Satzung/Gebuehrensatzung-2026.pdf';
const BIG = ['Bachhagel', 'Bissingen', 'Dillingen', 'Binsberg', 'Glockenfeldweg', 'Gundelfingen', 'Höchstädt', 'Monheim', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const A4 = [...BIG, 'Buttenwiesen', 'Fremdingen', 'Harburg', 'Tapfheim'];
const KMF = BIG.filter((k) => k !== 'Monheim');
const FLACH = ['Bachhagel', 'Dillingen', 'Binsberg', 'Gundelfingen', 'Höchstädt', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const FENSTER = ['Dillingen', 'Glockenfeldweg', 'Binsberg', 'Gundelfingen', 'Monheim', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const EBIKE = ['Binsberg', 'Dillingen', 'Gundelfingen', 'Nördlingen', 'Rain', 'Wertingen'];
const LOESCH = ['Binsberg', 'Glockenfeldweg', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Gundelfingen', 'Dillingen', 'Wertingen'];
const awv = (k) => {
  const has = (l) => l.includes(k);
  const fees = [
    { item: 'Sperrmüll', price: '€ 4,50 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' },
    { item: 'Altholz A I–A III (sortenrein, haushaltsübliche Menge)', price: '€ 3,50 je angefangene 250 l' },
    { item: 'Bauschutt sortenrein', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' },
    { item: 'Baustellenabfälle', price: '€ 15,00 je angefangene 250 l; Kleinmenge bis 50 l € 3,00' },
    { item: 'Schrott, Elektrogeräte, Gelbe Säcke, Papier', price: 'kostenlos' },
    { item: 'Hausmüllähnlicher Gewerbemüll', price: '€ 10,00 je angefangene 250 l' },
    { item: 'KMF-Sack (Verkauf)', price: '€ 2,00 (groß) / € 3,50 (XXL) pro Sack' },
    ...(has(A4) ? [{ item: 'Altholz A IV aus Privathaushalt', price: '€ 9,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(FENSTER) ? [{ item: 'Altfenster (A IV) aus Privathaushalt', price: '€ 9,00 je angefangene 250 l' }] : []),
    ...(has(FLACH) ? [{ item: 'Flachglas', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(BIG) ? [{ item: 'Gipskarton', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(KMF) ? [{ item: 'Künstliche Mineralfasern (nur in KMF-Säcken)', price: '€ 15,00 je angefangene 250 l; Kleinmenge bis 50 l € 3,00' }] : []),
    ...(has(LOESCH) ? [{ item: 'Feuerlöscher 1–6 kg / 7–12 kg', price: '€ 12,00 / € 20,00 pro Stück' }] : []),
  ];
  return {
    phone: '0906 7803-0', appointment: 'none',
    accepts: A({
      'grof-restafval': '€ 4,50 je angefangene 250 l; bis 50 l € 2,00', matrassen: '', tapijt: '',
      hout: 'A I–A III, € 3,50 je angefangene 250 l',
      ...(has(A4) ? { 'c-hout': '€ 9,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      puin: 'sortenrein, € 10,00 je angefangene 250 l; bis 50 l € 2,00', 'bouw-sloopafval': '€ 15,00 je angefangene 250 l; bis 50 l € 3,00',
      metaal: 'kostenlos', papier: 'kostenlos', pmd: 'Gelbe Säcke, kostenlos', 'harde-kunststof': '', piepschuim: 'sauberes weißes Styropor, kostenlos', kurk: '',
      ...(has(BIG) ? { elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: '', cartridges: '', gips: '€ 10,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      ...(has(KMF) ? { mineralwolle: 'nur in zugelassenen KMF-Säcken, € 15,00 je angefangene 250 l; bis 50 l € 3,00' } : {}),
      ...(has(FLACH) ? { vlakglas: '€ 10,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      ...(has(EBIKE) ? { batterijen: 'E-Bike-Akkus kostenlos' } : {}),
    }),
    not_accepted: ['banden', 'zonnepanelen', 'gasflessen', 'asbest', 'kca', ...(has(BIG) ? [] : ['elektrisch', 'koel-vries', 'lampen', 'gips'])],
    accepts_source_url: ABC,
    fees, fees_year: 2026, fees_source_url: FEES_SRC,
    limits: 'Haushaltsübliche Menge, max. 5 m³; Bauschutt und Baustellenabfälle max. 2.500 Liter pro Tag (selbst abladen).',
    hazardous: false,
    holidays: 'closed',
    none: ['access', 'payment'],
    checked_at: '2026-12-18',
  };
};
const keyOf = (city, site) => (site === 'binsberg' ? 'Binsberg' : site === 'glockenfeldweg' ? 'Glockenfeldweg' : city.split(/[ .]/)[0]);
const r = (city, site, street, hours, lat, lng, extra = {}) => L({
  kreis: '09779', city, site, name: `Recyclinghof ${city}`, operator: 'AWV Nordschwaben',
  address: `${street}, ${city}`, hours: H(hours),
  phone: '0906 7803-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': '12:00' }),
  exceptions_source_url: exc,
  notes: ['An gesetzlichen Feiertagen, Faschingsdienstag (nachmittags), 15.08., 24.12. und 31.12. geschlossen.', 'Einige Abfälle nur gegen Gebühr; Schrott, Elektrogeräte, Gelbe Säcke und Papier kostenlos.'],
  lat, lng, source_url: src, ...awv(keyOf(city, site)), ...extra,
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
