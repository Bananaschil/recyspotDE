import { H, X, L } from '../lib.mjs';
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
const NOV = { label: 'November bis März', from: '11-01', to: '03-31' };
const OKT = { label: 'Oktober bis März', from: '10-01', to: '03-31' };
const NOVF = { label: 'November bis Februar', from: '11-01', to: '02-28' };
const DEZ = { label: 'Dezember bis März', from: '12-01', to: '03-31' };
const range = (from, to) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = 0; return o; };
const XMAS = { '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 };
export default [
  r('Essing', 'giessgraben', 'Wertstoffhof Essing', 'Am Gießgraben 3 (neben der Schule), 93343 Essing', 'mi 17:00-19:00; sa 09:00-12:00', 'sa 09:00-12:00', NOV, 48.928281, 11.79876),
  r('Hausen', 'herrnwahlthann', 'Wertstoffhof Herrnwahlthann', 'Dorfstr. 62 (beim Feuerwehrhaus), 93345 Herrnwahlthann', 'fr 15:00-18:00; sa 10:00-12:00', 'fr 14:00-17:00; sa 10:00-12:00', OKT, 48.840271, 11.986641,
    range('2026-12-20', '2027-01-08'), { district: 'Herrnwahlthann' }),
  r('Ihrlerstein', 'bauhof', 'Wertstoffhof Ihrlerstein', 'Gronsdorfer Weg 60 (beim Bauhof), 93346 Ihrlerstein', 'di,fr 16:00-19:00; sa 09:00-12:00', 'di,fr 15:00-17:00; sa 09:00-12:00', NOV, 48.9318, 11.854199,
    { ...range('2026-12-08', '2026-12-10'), ...range('2026-12-24', '2027-01-06') }, { notes: ['Vom 30.11. bis 10.12.2026 wegen Pflaster- und Asphaltarbeiten geschlossen.'] }),
  r('Mainburg', 'eichfeld', 'Wertstoffhof Mainburg', 'Zum Eichfeld 6 (Gewerbegebiet Auhof-Südwest), 84048 Mainburg', 'mo,mi 16:00-19:00; fr 15:00-19:00; sa 09:00-13:00', 'mi,fr 17:00-19:00; sa 09:00-12:00', DEZ, 48.622671, 11.775692,
    { '2026-12-09': 0 }),
  r('Painten', 'keh16', 'Wertstoffhof Painten', 'an der KEH 16 zwischen Maierhofen und Painten, 93351 Painten', 'di 16:00-19:00; fr 14:00-18:00; sa 10:00-13:00', 'fr 12:30-16:30; sa 10:00-13:00', NOV, 48.993397, 11.803045,
    range('2026-12-24', '2027-01-02')),
  r('Rohr i. NB', 'landshuter-strasse', 'Wertstoffhof Rohr in Niederbayern', 'Landshuter Str. 18 (alte Kläranlage), 93352 Rohr in Niederbayern', 'di 16:00-19:00; do 17:00-19:00; sa 09:00-12:00', 'di 14:00-17:00; sa 09:00-12:00', NOV, 48.768195, 11.97643,
    range('2026-12-24', '2027-01-06')),
  r('Siegenburg', 'perkaer-weg', 'Wertstoffhof Siegenburg', 'Perkaer Weg (Nähe Freibad), 93354 Siegenburg', 'mi 15:00-18:00; sa 09:00-12:00', 'mi 13:00-16:00; sa 09:00-12:00', OKT, 48.761865, 11.850813,
    range('2026-12-24', '2027-01-06')),
  r('Teugn', 'kreutweg', 'Wertstoffhof Teugn', 'Kreutweg (Nähe Sportanlage), 93342 Teugn', 'fr 15:00-17:00', null, null, 48.88883, 12.018086),
  r('Wildenberg', 'willersdorf', 'Wertstoffhof Wildenberg', 'OT Willersdorf (ehemalige Bauschuttdeponie), Wildenberg', 'fr 13:00-17:00; sa 08:00-12:00', 'fr 12:30-16:30; sa 08:00-12:00', NOV, 48.722564, 11.91645,
    range('2026-12-10', '2027-01-06'), { district: 'Willersdorf' }),
  r('Abensberg', 'arnhofen', 'Wertstoffzentrum Arnhofen', 'An der Verbindungsstraße Arnhofen - Offenstetten, Arnhofen', 'mo,di,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo,di,do,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.826282, 11.893377,
    XMAS, { district: 'Arnhofen' }),
  r('Bad Abbach', 'stinkelbrunnstrasse', 'Wertstoffzentrum Bad Abbach', 'Stinkelbrunnstraße, 93077 Bad Abbach', 'mo 09:00-12:00; di-do 16:00-18:00; fr 14:00-18:00; sa 09:00-13:00', 'mo 10:00-12:00; di-do 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00', NOV, 48.923722, 12.0336,
    { '2026-12-08': 0, ...XMAS }),
  r('Haunsbach', 'bauschuttdeponie', 'Wertstoffzentrum Haunsbach', 'Haunsbach (eingegliedert in die Bauschuttdeponie)', 'mo-mi,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo-mi,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.696827, 11.779288,
    XMAS),
  r('Kelheim', 'saal', 'Wertstoffzentrum Kelheim/Saal', 'Am Heidacker 1, 93309 Kelheim', 'mo,mi,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', 'mo,mi,do,fr 08:00-12:00,12:30-16:30; sa 08:00-13:00', NOVF, 48.893299, 11.911673,
    range('2026-12-24', '2027-01-03')),
  r('Langquaid', 'florianstrasse', 'Wertstoffzentrum Langquaid', 'Florianstraße 15 (Richtung Kaltenberg), Langquaid', 'mo 09:00-12:00; mi,fr 14:00-18:00; sa 09:00-13:00', 'mo 09:00-12:00; mi,fr 14:00-17:00; sa 09:00-12:00', NOV, 48.837891, 12.052245,
    { '2027-01-02': 0 }),
  r('Neustadt a.d. Donau', 'bad-goegginger-strasse', 'Wertstoffzentrum Neustadt a.d. Donau', 'Bad Gögginger Str., 93333 Neustadt a.d. Donau', 'mo,mi,fr 14:00-18:00; sa 12:00-17:00', 'mo,mi,fr 14:00-17:00; sa 09:00-13:00', NOV, 48.814039, 11.767912,
    range('2026-12-24', '2027-01-01')),
  r('Riedenburg', 'haidhof', 'Wertstoffzentrum Riedenburg', 'Zur Güterlände 3 (Haidhof), 93339 Riedenburg', 'di 15:00-18:00; mi 10:00-12:00; fr 15:00-18:00; sa 09:00-12:00', 'di,fr 16:00-18:00; sa 09:00-12:00', NOV, 48.984999, 11.687233,
    { '2027-01-02': 0 }, { district: 'Haidhof' }),
];
