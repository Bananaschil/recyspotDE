import { H, X, L } from '../lib.mjs';
// Landkreis Sigmaringen (Kreisabfallwirtschaft): Entsorgungsanlage Ringgenbach + 23 Recyclinghöfe.
// Hours of all Höfe from the Landkreis table "Öffnungszeiten der Recyclinghöfe, Stand Februar 2026" (read visually; diagonal = closed).
// "Sommerzeit/Winterzeit" in the table = daylight saving time; periods set to the 2027 dates.
// Deponie Menningen (Baureststoffe) is out of scope.
const PDF = 'https://www.landkreis-sigmaringen.de/ceasy/resource/?id=10651&download=1';
const BASE = 'https://www.landkreis-sigmaringen.de/abfallwesen/Standorte-oeffnungszeiten/';
const RING = 'https://www.landkreis-sigmaringen.de/abfallwesen/Standorte-und-oeffnungszeiten/Entsorgungsanlage-Ringgenbach';
const GAM = 'https://www.landkreis-sigmaringen.de/abfallwesen/Standorte-und-oeffnungszeiten/ehemalige-Umladestation-Gammertingen';
const OP = 'Landkreis Sigmaringen, Kreisabfallwirtschaft';
const GEMEINDE = 'An Brückentagen, Feiertagen und zum Jahreswechsel können die Zeiten abweichen; Auskunft gibt die Gemeinde.';
const DST = { label: 'Sommerzeit (2027: 28.03. bis 30.10.)', from: '03-28', to: '10-30' };
const S = (label, from, to) => ({ label, from, to });
const hof = (city, site, address, winter, summer, o = {}) => L({
  kreis: '08437', city, site, name: o.name || `Recyclinghof ${city}`,
  operator: OP, address, hours: H(winter),
  ...(summer ? { alt_hours: [{ label: summer[0].label, hours: H(summer[1]), period: { from: summer[0].from, to: summer[0].to } }] } : {}),
  appointment: 'none',
  phone: '07571 102-6677',
  hours_note: [o.note, GEMEINDE].filter(Boolean).join(' '),
  ...(o.notes ? { notes: o.notes } : {}),
  ...(o.district ? { district: o.district } : {}),
  ...(o.verify ? { verify: o.verify } : {}),
  source_url: o.src || PDF,
});
const SPERR = ['Sperrmüll-Kleinmengen bis 1,2 m³ nur mit der Datenmatrix vom Gebührenbescheid; kein Restmüll, keine Barkasse.', 'Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag), u. a. Glas, Papier, Kartonagen, Altholz, Altmetall, Elektroschrott, Grünabfälle, Bauschutt, Verpackungen.'];
export default [
  L({
    kreis: '08437', city: 'Meßkirch', district: 'Ringgenbach', site: 'ringgenbach',
    name: 'Entsorgungsanlage Ringgenbach', operator: OP,
    address: 'Deponiestraße 100, 88605 Meßkirch',
    phone: '07575 9236-0',
    hours: H('mo 08:30-12:00,13:00-16:30; di-do 08:00-12:00,13:00-16:30; fr 08:00-12:00,13:00-17:00; sa 09:00-12:00'),
    appointment: 'none',
    hazardous: true,
    hours_note: 'Zeiten vom 01.11.2026 bis 27.03.2027. Letzter Einlass 15 Minuten vor Schließung.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: RING,
    access: 'Annahme nur mit der Datenmatrix vom Gebührenbescheid.',
    fees_source_url: 'https://www.landkreis-sigmaringen.de/abfallwesen/Kosten-und-Gebuehren/Entsorgungsanlagen',
    notes: ['Angenommen u. a. Haus- und Sperrmüll, Gewerbemüll, Problemstoffe, Altholz, Altholzfenster, Altreifen, Bauschutt, Elektroschrott, Kühlgeräte, Grünabfälle, Wurzelstöcke, Papier, Glas, Metall.'],
    source_url: RING,
  }),
  hof('Bad Saulgau', 'moosheimer-strasse', 'Moosheimer Straße, 88348 Bad Saulgau', 'di 13:00-18:00; mi,do 10:00-15:00; fr 13:00-18:00; sa 09:30-15:00', null, {
    src: BASE + 'Recyclinghof-Bad-Saulgau',
    notes: ['Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag), u. a. Glas, Papier, Kartonagen, Altholz, Altmetall, Elektrogeräte inkl. Kühl- und Bildschirmgeräte, Grünabfälle, Bauschutt bis 100 l, Verpackungen.'],
  }),
  hof('Bingen', 'im-winkel', 'Im Winkel (beim Bauhof), Bingen', 'fr 14:00-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'fr 15:00-18:00; sa 09:00-14:00'], { note: 'Mai bis Oktober zusätzlich Mi 17:00–19:00 Uhr nur für Grüngut.' }),
  hof('Gammertingen', 'b32', 'An der B 32 Richtung Hettingen, 72501 Gammertingen', 'di 15:00-17:00; do,fr 14:00-17:00; sa 09:00-12:30', [S('März bis Oktober', '03-01', '10-31'), 'di 14:30-18:00; do,fr 14:00-17:00; sa 09:00-12:30'], {
    notes: ['Grünabfälle, Kühlgeräte und Bildschirmgeräte nimmt die ehemalige Umladestation gegenüber (bei Firma Korn) zu den gleichen Zeiten an.'],
    src: GAM,
  }),
  hof('Herbertingen', 'recyclinghof', 'Obere Bergenstraße, 88518 Herbertingen', 'mi,fr 14:00-16:30; sa 09:30-14:30', [S('April bis Oktober', '04-01', '10-31'), 'mi,fr 15:00-17:30; sa 09:30-14:30'], {
    src: BASE + 'Recyclinghof-Herbertingen', notes: SPERR,
    verify: '[quelle] Adresse: Standortseite des Landkreises nennt "Obere Bergenstraße", die Übersichtstabelle (PDF, Stand Februar 2026) "am Weg 2665 (bei der Kläranlage)".',
  }),
  hof('Herdwangen-Schönach', 'kleinschoenach', 'Tongrubenstraße, Kleinschönach', 'fr 15:00-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'mi 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'], { district: 'Kleinschönach' }),
  hof('Hettingen', 'inneringen', 'Brühlstraße 12, Inneringen', 'mi 14:00-17:00; sa 09:00-12:00', null, { district: 'Inneringen' }),
  hof('Hohentengen', 'enzkofen', 'Schützenweg, Enzkofen', 'fr 14:00-17:00; sa 09:00-12:00', [DST, 'di,fr 15:00-18:30; sa 09:00-12:00'], { district: 'Enzkofen' }),
  hof('Illmensee', 'feuerwehrhaus', 'Hauptstraße (beim Feuerwehrhaus), Illmensee', 'mi,fr 15:00-17:00; sa 10:00-12:00', [DST, 'mi,fr 16:00-18:00; sa 10:00-12:00']),
  hof('Inzigkofen', 'k8267', 'An der K 8267 Richtung Göggingen, Inzigkofen', 'mi,fr 15:00-17:00; sa 09:00-12:00', [S('Februar bis Oktober', '02-01', '10-31'), 'mi,fr 16:00-18:00; sa 09:00-12:00']),
  hof('Leibertingen', 'roemerstrasse', 'Römerstraße, Leibertingen', 'fr 13:30-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'mi 17:00-18:30; fr 13:30-17:00; sa 09:00-12:00']),
  hof('Mengen', 'bussenstrasse', 'Bussenstraße, 88512 Mengen', 'di 08:00-12:00,13:00-17:00; mi,fr 13:00-17:00; sa 08:00-12:00', [DST, 'di 08:00-12:00,14:00-18:00; mi,fr 13:00-17:00; sa 08:00-12:00'], { src: BASE + 'Recyclinghof-Mengen', notes: SPERR }),
  hof('Neufra', 'friedhofstrasse', 'Friedhofstraße 50, Neufra', 'do,fr 15:00-17:00; sa 09:00-12:00', [S('April bis Oktober', '04-01', '10-31'), 'do 16:00-18:00; fr 15:00-17:00; sa 09:00-12:00']),
  hof('Ostrach', 'im-grund', 'Im Grund (beim Bauhof), Ostrach', 'fr 13:00-17:00; sa 09:00-12:00', [S('April bis Oktober', '04-01', '10-31'), 'mi 15:00-18:00; fr 13:00-17:00; sa 09:00-12:00']),
  hof('Pfullendorf', 'mengener-strasse', 'Mengener Straße 71, Pfullendorf', 'di 10:00-13:00; mi 13:00-17:00; do 15:00-18:00; fr 13:00-17:00; sa 09:00-13:00', [DST, 'di 10:00-13:00; mi 14:00-18:00; do 16:00-19:00; fr 14:00-18:00; sa 09:00-13:00']),
  hof('Sauldorf', 'auenbachstrasse', 'Nähe Auenbachstraße, Sauldorf', 'fr 14:00-17:00; sa 09:00-13:00', [DST, 'mi 17:30-19:00; fr 16:00-18:00; sa 09:00-12:30']),
  hof('Scheer', 'friedhofweg', 'Friedhofweg 110, Scheer', 'mi 15:00-18:00; sa 08:00-12:30', [S('April bis Oktober', '04-01', '10-31'), 'mi 15:00-19:00; sa 09:00-12:30']),
  hof('Schwenningen', 'gewerbestrasse', 'Gewerbestraße, Schwenningen (Landkreis Sigmaringen)', 'fr 15:00-17:00; sa 08:00-12:00', [DST, 'fr 16:00-18:00; sa 08:00-12:00']),
  hof('Sigmaringen', 'badstrasse', 'Badstraße, Sigmaringen', 'mi 13:00-17:00; do 15:00-18:00; fr 13:00-17:00; sa 09:00-12:30', [DST, 'mi 14:00-18:00; do 16:00-19:00; fr 14:00-18:00; sa 09:00-12:30'], { name: 'Recyclinghof Sigmaringen I' }),
  hof('Sigmaringen', 'kaeppeleswiesen', 'In den Käppeleswiesen, Sigmaringen', 'di 13:00-17:00; mi 09:00-13:00; do,fr 13:00-17:00; sa 09:00-12:30', [DST, 'di 13:00-18:00; mi 09:00-13:00; do,fr 13:00-18:00; sa 09:00-12:30'], { name: 'Recyclinghof Sigmaringen II' }),
  hof('Sigmaringendorf', 'braunhaldenstrasse', 'Braunhaldenstraße 26, Sigmaringendorf', 'mi,fr 13:00-17:00; sa 09:00-13:00', [S('April bis Oktober', '04-01', '10-31'), 'mi,fr 14:00-18:00; sa 09:00-16:00']),
  hof('Stetten am kalten Markt', 'gaistalweg', 'Gaistalweg, Stetten am kalten Markt', 'fr 14:00-16:00; sa 09:00-12:30', [S('April bis November', '04-01', '11-30'), 'mi 16:00-18:00; fr 15:00-18:00; sa 09:00-12:30']),
  hof('Veringenstadt', 'hohenzollernstrasse', 'Hohenzollernstraße, Veringenstadt', 'mi 15:00-17:00; sa 09:00-12:00', [DST, 'mi 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00']),
  hof('Wald', 'reischacher-strasse', 'Reischacher Straße, Wald', 'fr 14:00-17:00; sa 09:30-12:00', [DST, 'mi 17:00-19:00; fr 15:00-17:00; sa 09:30-12:00']),
];
