import { H, X, L, R } from '../lib.mjs';
// Landkreis Tuttlingen (Amt für Abfallwirtschaft und Deponien): 6 Wertstoffhöfe (Talheim Abfallzentrum, Aldingen Bauschuttdeponie,
// Tuttlingen, Geisingen, Mühlheim, Wehingen). Hours from "Öffnungszeiten 2026" PDF; addresses from the Landkreis list
// reproduced on geisingen.de; year-end closures from the Landkreis press release.
const OZ = 'https://www.abfall-tuttlingen.de/media/custom/3756_156_1.PDF?1772623429';
const ADDR = 'https://www.geisingen.de/de/aktuelles/nachrichten/nachricht?view=publish&item=article&id=2335';
const XMAS = 'https://www.landkreis-tuttlingen.de/Aktuelles-und-Informatives/Newsroom/Pressemitteilungen/Landratsamt-Tuttlingen-bleibt-%C3%BCber-die-Feiertage-geschlossen.php?ModID=255&FID=3878.5383.1';
const closed = (from, to) => {
  const out = {};
  for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) out[d.toISOString().slice(0, 10)] = 0;
  return X(out);
};
const SEASON_NOTE = 'Sommeröffnungszeiten 2026 bis 7. November; die Termine für 2027 stehen im Abfallkalender 2027.';
const hof = (city, site, name, address, hours, o = {}) => L({
  kreis: '08327', city, site, name,
  operator: 'Landratsamt Tuttlingen, Amt für Abfallwirtschaft und Deponien',
  address, hours: H(hours),
  appointment: 'none',
  phone: '07461 926-3400',
  exceptions_source_url: XMAS,
  source_url: OZ,
  ...o,
});
export default [
  hof('Talheim', 'abfallzentrum', 'Abfallzentrum Talheim (Deponie, Umladestation, Wertstoffhof)', 'Im Brenntenwäldle 2, 78607 Talheim', 'mo-fr 08:00-12:00,13:00-17:30', {
    rules: [R('09:00-13:00', { dates: ['2026-12-19'] })],
    hours_note: 'Samstags nur an einzelnen angekündigten Terminen (2026: 10.01., 11.04., 16.05., 06.06. und 19.12., jeweils 9:00–13:00 Uhr); Termine 2027 im Abfallkalender 2027.',
    exceptions: closed('2026-12-24', '2027-01-03'),
  }),
  hof('Aldingen', 'bauschuttdeponie', 'Bauschuttdeponie Aldingen mit Wertstoffhof und Grünguthof', 'In Kuhlen 1, 78554 Aldingen', 'mo-fr 08:00-12:00,13:00-16:30', {
    alt_hours: [{ label: 'Sommer (2026: 9. März bis 7. November)', hours: H('mo-fr 08:00-12:00,13:00-17:30; sa 09:00-13:00'), period: { from: '03-09', to: '11-07' } }],
    hours_note: `Samstags nur Wertstoffhof und Grünguthof geöffnet. ${SEASON_NOTE}`,
    exceptions: closed('2026-12-24', '2027-01-06'),
  }),
  hof('Tuttlingen', 'unterm-hasenholz', 'Wertstoffhof und Grünguthof Tuttlingen', 'Unterm Hasenholz, 78532 Tuttlingen', 'mo-fr 12:00-16:30; sa 09:00-12:00', {
    alt_hours: [{ label: 'Sommer (2026: 9. März bis 7. November)', hours: H('mo-fr 12:00-17:30; sa 09:00-12:00'), period: { from: '03-09', to: '11-07' } }],
    hours_note: SEASON_NOTE,
    exceptions: closed('2026-12-24', '2027-01-06'),
  }),
  hof('Geisingen', 'wertstoffhof', 'Wertstoffhof und Grünguthof Geisingen', 'Tuttlinger Straße, 78187 Geisingen', 'do 15:00-18:00; sa 14:00-17:00', {
    alt_hours: [{ label: 'Sommer (2026: 9. März bis 7. November)', hours: H('mo,do 15:00-19:00; sa 14:00-17:00'), period: { from: '03-09', to: '11-07' } }],
    hours_note: SEASON_NOTE,
    exceptions: closed('2026-12-20', '2027-01-06'),
    exceptions_source_url: OZ,
  }),
  hof('Mühlheim an der Donau', 'wertstoffhof', 'Wertstoffhof und Grünguthof Mühlheim', 'Am Lippach, Mühlheim an der Donau', 'mi 15:00-18:00; sa 14:00-17:00', {
    alt_hours: [{ label: 'Sommer (2026: 11. März bis 7. November)', hours: H('mi,fr 15:00-19:00; sa 14:00-17:00'), period: { from: '03-11', to: '11-07' } }],
    hours_note: SEASON_NOTE,
    exceptions: closed('2026-12-24', '2027-01-08'),
  }),
  hof('Wehingen', 'harras', 'Wertstoffhof und Grünguthof Wehingen', 'Reichenbacher Straße, 78564 Wehingen', 'di 15:00-18:00; sa 09:00-12:00', {
    district: 'Harras',
    alt_hours: [{ label: 'Sommer (2026: 10. März bis 7. November)', hours: H('di,do 15:00-19:00; sa 09:00-12:00'), period: { from: '03-10', to: '11-07' } }],
    hours_note: SEASON_NOTE,
    exceptions: closed('2026-12-23', '2027-01-08'),
    exceptions_source_url: OZ,
  }),
];
// address source: ADDR
