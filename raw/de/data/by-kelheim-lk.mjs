import { A, H, X, L } from '../lib.mjs';
// Landkreis Kelheim: Wertstoffhöfe und Wertstoffzentren (Kommunale Abfallwirtschaft; Öffnungszeiten der Höfe legen maßgeblich die Gemeinden fest).
// Hours, closures and coordinates from the Landkreis AWIDO portal (Online-Service Abfall, landkreis-kelheim.de/tonne).
const src = 'https://portal.awido.de/Customer/kelheim/v3/Recycling.aspx';
const r = (city, site, name, address, summer, winter, period, lat, lng, exc, extra = {}) => L({
  kreis: '09273', city, site, name, operator: 'Landkreis Kelheim (Kommunale Abfallwirtschaft)',
  address, hours: H(summer),
  ...(winter ? { alt_hours: [{ label: period.label, hours: H(winter), period: { from: period.from, to: period.to } }] } : {}),
  hours_note: 'Ab 10 Minuten vor Schließung (mittags und abends) kein Einlass mehr.',
  ...(exc ? { exceptions: X(exc), exceptions_source_url: src } : {}),
  lat, lng, source_url: src, ...extra,
});
const news27 = 'https://www.landkreis-kelheim.de/landratsamt/meldungen/neue-abfallgebuehren-im-landkreis-kelheim-ab-2027-offiziell-beschlossen/';
// Round 8: accepted materials and current fees from the AWIDO detail popups (getRecyclingDetails); 2027 fees and the
// 2027 Altholz-A-IV collection from the Landkreis press release of 20.10.2026 (news27).
const F27 = {
  sperr: { item: 'Sperrmüll', price: '€ 10,00 je ½ m³' },
  holz: { item: 'Altholz', price: '€ 10,00 je ½ m³' },
  kunst: { item: 'Verpackungsfremde Kunststoffe (sortenreine Kunststoffgroßteile)', price: '€ 10,00 je ½ m³' },
  reifenF: { item: 'Altreifen mit Felge', price: '€ 5,00 je Stück' },
  reifen: { item: 'Altreifen ohne Felge', price: '€ 2,50 je Stück' },
  erde: { item: 'Erdaushub', price: '€ 20,00 je ½ m³' },
  gips: { item: 'Gipsbaustoffe', price: '€ 47,00 je ½ m³' },
  rest: { item: 'Restbauschutt', price: '€ 47,00 je ½ m³' },
  recy: { item: 'Recyclingbauschutt', price: '€ 27,00 je ½ m³' },
};
const V27 = '[2027] Gebühren 2027 aus der Pressemitteilung vom 20.10.2026; die Gebührensatzung 2027-2030 wurde am 14.12.2026 nach Urteilen des VG Regensburg neu gefasst, Satzungstext noch nicht online lesbar.';
// Base list of every Wertstoffhof (AWIDO "Kostenfrei: ...")
const BASE = {
  metaal: 'Alteisen, Metall und Kabel', glas: 'nur Hohlglas', frituurvet: '', textiel: '', altolie: '', batterijen: 'inkl. Ni-Cd-Akkus', cd: '',
  piepschuim: 'nur saubere, große weiße Formteile aus Verpackungen', lampen: '', tuinafval: 'kostenfrei bis 1 m³', cartridges: '',
  elektrisch: 'Groß- und Kleingeräte in haushaltsüblichen Mengen',
};
const PUIN14 = { puin: 'unbelastet, kostenfrei bis ¼ m³' };
const WSZ = {
  ...BASE, tuinafval: 'kostenfrei, haushaltsübliche Mengen', vlakglas: 'gebührenfrei', 'koel-vries': 'inkl. Bildschirmgeräte', papier: 'nur Kartonagen',
  'harde-kunststof': 'sortenreine Kunststoffgroßteile, € 10,00 je ½ m³ (ab 2027)', hout: '€ 10,00 je ½ m³ (ab 2027)', 'c-hout': 'ab 2027 in separatem Container',
  banden: 'ohne Felge € 2,50, mit Felge € 5,00 je Stück (ab 2027)', 'grof-restafval': '€ 10,00 je ½ m³ (ab 2027)',
};
const WSZ_FEES = [F27.sperr, F27.holz, F27.kunst, F27.reifen, F27.reifenF, { item: 'Flachglas', price: 'gebührenfrei' }, { item: 'Pflanzliche Abfälle', price: 'gebührenfrei' }];
const lim = (x) => ['Wertstoffe und Elektrogeräte nur in haushaltsüblichen Mengen', ...x].join('; ') + '.';
const COMMON8 = {
  checked_at: '2026-12-18', accepts_source_url: src, appointment: 'none',
  access: 'Für Haushalte; Wertstoffe und Elektrogeräte in haushaltsüblichen Mengen.',
  none: ['phone', 'payment', 'holidays'],
};
const kind = {
  hof: (extra = {}) => ({ ...COMMON8, accepts: A({ ...BASE, ...PUIN14, ...(extra.acc || {}) }), limits: lim(['Grüngut kostenfrei bis 1 m³', 'Bauschutt (unbelastet) kostenfrei bis ¼ m³, größere Mengen direkt an die Bauschuttdeponien']),
    fees: [{ item: 'Wertstoffe, Grüngut bis 1 m³, Bauschutt bis ¼ m³', price: 'kostenfrei' }], fees_source_url: src, notes: ['Hier erhältlich: Infobroschüren, Gelbe Säcke, Sperrmüllmeldekarten.'] }),
  wsz: (extra = {}) => ({ ...COMMON8, accepts: A({ ...WSZ, ...PUIN14, ...(extra.acc || {}) }), limits: lim(extra.lim || ['Bauschutt (unbelastet) kostenfrei bis ¼ m³, größere Mengen direkt an die Bauschuttdeponien']),
    fees: [...WSZ_FEES, ...(extra.fees || [])], fees_year: 2027, fees_source_url: news27, verify: V27,
    notes: ['Wertstoffzentrum: zusätzlich Flachglas, Bildschirm- und Kühlgeräte, sortenreine Kunststoffgroßteile, PU-Schaumdosen und Kartonagen.', 'Ab 2027 wird auch Altholz der Klasse A IV (z. B. Zäune, Bahnschwellen) getrennt angenommen.', 'Hier erhältlich: Infobroschüren, Gelbe Säcke, Sperrmüllmeldekarten.', ...(extra.notes || [])] }),
};
kind.plus = (extra = {}) => ({ ...COMMON8,
  accepts: A({ ...BASE, papier: '', hout: '€ 10,00 je ½ m³ (ab 2027)', 'c-hout': 'ab 2027 in separatem Container', banden: 'ohne Felge € 2,50, mit Felge € 5,00 je Stück (ab 2027)', 'grof-restafval': '€ 10,00 je ½ m³ (ab 2027)', ...extra.acc }),
  limits: lim(['Grüngut kostenfrei bis 1 m³', extra.lim]), fees: [F27.sperr, F27.holz, F27.reifen, F27.reifenF, ...extra.fees, { item: 'Pflanzliche Abfälle', price: 'gebührenfrei' }],
  fees_year: 2027, fees_source_url: news27, verify: V27,
  notes: ['Ab 2027 wird auch Altholz der Klasse A IV (z. B. Zäune, Bahnschwellen) getrennt angenommen.', 'Hier erhältlich: Infobroschüren, Gelbe Säcke, Sperrmüllmeldekarten.'] });
const NOX = { none: [...COMMON8.none, 'exceptions'] };
const NOV = { label: 'November bis März', from: '11-01', to: '03-31' };
const OKT = { label: 'Oktober bis März', from: '10-01', to: '03-31' };
const NOVF = { label: 'November bis Februar', from: '11-01', to: '02-28' };
const DEZ = { label: 'Dezember bis März', from: '12-01', to: '03-31' };
const range = (from, to) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = 0; return o; };
const XMAS = { '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 };
export default [
  r('Essing', 'giessgraben', 'Wertstoffhof Essing', 'Am Gießgraben 3 (neben der Schule), 93343 Essing', 'mi 17:00-19:00; sa 09:00-12:00', 'sa 09:00-12:00', NOV, 48.928281, 11.79876, null, { ...kind.hof(), ...NOX }),
  r('Hausen', 'herrnwahlthann', 'Wertstoffhof Herrnwahlthann', 'Dorfstr. 62 (beim Feuerwehrhaus), 93345 Herrnwahlthann', 'fr 15:00-18:00; sa 10:00-12:00', 'fr 14:00-17:00; sa 10:00-12:00', OKT, 48.840271, 11.986641,
    range('2026-12-20', '2027-01-08'), { ...kind.hof(), district: 'Herrnwahlthann' }),
  r('Ihrlerstein', 'bauhof', 'Wertstoffhof Ihrlerstein', 'Gronsdorfer Weg 60 (beim Bauhof), 93346 Ihrlerstein', 'di,fr 16:00-19:00; sa 09:00-12:00', 'di,fr 15:00-17:00; sa 09:00-12:00', NOV, 48.9318, 11.854199,
    { ...range('2026-12-08', '2026-12-10'), ...range('2026-12-24', '2027-01-06') }, kind.hof({ acc: { papier: '' } })),
  r('Mainburg', 'eichfeld', 'Wertstoffhof Mainburg', 'Zum Eichfeld 6 (Gewerbegebiet Auhof-Südwest), 84048 Mainburg', 'mo,mi 16:00-19:00; fr 15:00-19:00; sa 09:00-13:00', 'mi,fr 17:00-19:00; sa 09:00-12:00', DEZ, 48.622671, 11.775692,
    { '2026-12-09': 0 }, { ...kind.hof({ acc: { papier: '', 'koel-vries': 'inkl. Bildschirmgeräte' } }), ...NOX }),
  r('Painten', 'keh16', 'Wertstoffhof Painten', 'an der KEH 16 zwischen Maierhofen und Painten, 93351 Painten', 'di 16:00-19:00; fr 14:00-18:00; sa 10:00-13:00', 'fr 12:30-16:30; sa 10:00-13:00', NOV, 48.993397, 11.803045,
    range('2026-12-24', '2027-01-02'), kind.plus({ acc: { puin: 'bis 2 m³ gegen Gebühr: Restbauschutt € 47,00, Recyclingbauschutt € 27,00 je ½ m³ (ab 2027)' }, lim: 'Bauschutt bis 2 m³ gegen Gebühr', fees: [F27.rest, F27.recy] })),
  r('Rohr i. NB', 'landshuter-strasse', 'Wertstoffhof Rohr in Niederbayern', 'Landshuter Str. 18 (alte Kläranlage), 93352 Rohr in Niederbayern', 'di 16:00-19:00; do 17:00-19:00; sa 09:00-12:00', 'di 14:00-17:00; sa 09:00-12:00', NOV, 48.768195, 11.97643,
    range('2026-12-24', '2027-01-06'), kind.hof({ acc: { puin: 'nur recyclingfähiger Bauschutt (Beton, Ziegel), kostenfrei bis ¼ m³' } })),
  r('Siegenburg', 'perkaer-weg', 'Wertstoffhof Siegenburg', 'Perkaer Weg (Nähe Freibad), 93354 Siegenburg', 'mi 15:00-18:00; sa 09:00-12:00', 'mi 13:00-16:00; sa 09:00-12:00', OKT, 48.761865, 11.850813,
    range('2026-12-24', '2027-01-06'), kind.hof()),
  r('Teugn', 'kreutweg', 'Wertstoffhof Teugn', 'Kreutweg (Nähe Sportanlage), 93342 Teugn', 'fr 15:00-17:00', null, null, 48.88883, 12.018086, null, { ...kind.hof(), ...NOX }),
  r('Wildenberg', 'willersdorf', 'Wertstoffhof Wildenberg', 'OT Willersdorf (ehemalige Bauschuttdeponie), Wildenberg', 'fr 13:00-17:00; sa 08:00-12:00', 'fr 12:30-16:30; sa 08:00-12:00', NOV, 48.722564, 11.91645,
    range('2026-12-10', '2027-01-06'), { ...kind.plus({ acc: { puin: 'nur unbelasteter, recyclingfähiger Bauschutt, auch größere Mengen; € 27,00 je ½ m³ (ab 2027)' }, lim: 'Recyclingfähiger Bauschutt auch in größeren Mengen (gebührenpflichtig)', fees: [F27.recy] }), district: 'Willersdorf' }),
  r('Abensberg', 'arnhofen', 'Wertstoffzentrum Arnhofen', 'An der Verbindungsstraße Arnhofen - Offenstetten, Arnhofen', 'mo,di,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo,di,do,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.826282, 11.893377,
    XMAS, { ...kind.wsz({ acc: { zonnepanelen: '', folie: 'nur Agrarfolien (Aktion im November)', gips: 'Gipsabfälle und Rigipsplatten, € 47,00 je ½ m³ (ab 2027)' }, fees: [F27.gips], notes: ['Speziell in Arnhofen: Nachtspeicheröfen (ganzjährig, kostenfrei), Photovoltaikmodule, Gas- und Porenbeton, Gipsabfälle; Agrarfolien als Aktion im November.'] }), district: 'Arnhofen' }),
  r('Bad Abbach', 'stinkelbrunnstrasse', 'Wertstoffzentrum Bad Abbach', 'Stinkelbrunnstraße, 93077 Bad Abbach', 'mo 09:00-12:00; di-do 16:00-18:00; fr 14:00-18:00; sa 09:00-13:00', 'mo 10:00-12:00; di-do 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00', NOV, 48.923722, 12.0336,
    { '2026-12-08': 0, ...XMAS }, kind.wsz()),
  r('Haunsbach', 'bauschuttdeponie', 'Wertstoffzentrum Haunsbach', 'Haunsbach (eingegliedert in die Bauschuttdeponie)', 'mo-mi,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo-mi,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.696827, 11.779288,
    XMAS, kind.wsz({ acc: { elektrisch: 'nur Kleingeräte sowie Bildschirm- und Kühlgeräte, haushaltsübliche Mengen', puin: 'kostenfrei bis ¼ m³; größere Mengen gegen Gebühr', grond: '€ 20,00 je ½ m³ (ab 2027)', gips: '€ 47,00 je ½ m³ (ab 2027)' }, fees: [F27.erde, F27.rest, F27.recy, F27.gips], lim: ['Bauschutt kostenfrei bis ¼ m³; größere Mengen Bauschutt und Erdaushub gegen Gebühr (Bauschuttdeponie Haunsbach)'], notes: ['In die Bauschuttdeponie Haunsbach eingegliedert: auch große Mengen Bauschutt und Erdaushub.'] })),
  r('Kelheim', 'saal', 'Wertstoffzentrum Kelheim/Saal', 'Am Heidacker 1, 93309 Kelheim', 'mo,mi,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo,mi,do,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.893299, 11.911673,
    range('2026-12-24', '2027-01-03'), kind.wsz()),
  r('Langquaid', 'florianstrasse', 'Wertstoffzentrum Langquaid', 'Florianstraße 15 (Richtung Kaltenberg), Langquaid', 'mo 09:00-12:00; mi,fr 14:00-18:00; sa 09:00-13:00', 'mo 09:00-12:00; mi,fr 14:00-17:00; sa 09:00-12:00', NOV, 48.837891, 12.052245,
    { '2027-01-02': 0 }, kind.wsz()),
  r('Neustadt a.d. Donau', 'bad-goegginger-strasse', 'Wertstoffzentrum Neustadt a.d. Donau', 'Bad Gögginger Str., 93333 Neustadt a.d. Donau', 'mo,mi,fr 14:00-18:00; sa 12:00-17:00', 'mo,mi,fr 14:00-17:00; sa 09:00-13:00', NOV, 48.814039, 11.767912,
    range('2026-12-24', '2027-01-01'), kind.wsz()),
  r('Riedenburg', 'haidhof', 'Wertstoffzentrum Riedenburg', 'Zur Güterlände 3 (Haidhof), 93339 Riedenburg', 'di 15:00-18:00; mi 10:00-12:00; fr 15:00-18:00; sa 09:00-12:00', 'di,fr 16:00-18:00; sa 09:00-12:00', NOV, 48.984999, 11.687233,
    { '2027-01-02': 0 }, { ...kind.wsz({ acc: { puin: 'bis 2 m³ gegen Gebühr: Restbauschutt € 47,00, Recyclingbauschutt € 27,00 je ½ m³ (ab 2027)' }, fees: [F27.rest, F27.recy], lim: ['Bauschutt bis 2 m³ gegen Gebühr, größere Mengen direkt an die Bauschuttdeponien'] }), district: 'Haidhof' }),
];
