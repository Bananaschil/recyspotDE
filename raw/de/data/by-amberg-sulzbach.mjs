import { H, X, L } from '../lib.mjs';
// Landkreis Amberg-Sulzbach: 28 Wertstoffhöfe des Landkreises (Amt für Abfallwirtschaft).
// Opening days + rules from the Abfallwirtschaftsbroschüre 2027 (same rules in the 2026 edition; Sommerzeit = Zeitumstellung,
// 29.03.–25.10.2026 / 28.03.–31.10.2027). The "ganzer Tag" days (red in the brochure) come from the Standorte category filter on kreis-as.de.
const src = 'https://www.kreis-as.de/output/download.php?fid=3132.1424.1..PDF';
const list = 'https://www.kreis-as.de/Natur-Umwelt/Abfall-M%C3%BCll/Wertstoffh%C3%B6fe/Standorte/';
const WINTER = { wintertime: true, offset_days: 0 };
const NORMAL = { s: '15:00-18:00', w: '14:00-17:00' };
const FULL = { s: '10:00-18:00', w: '09:00-17:00' };
const DAYS = { mo: 'mo', di: 'di', mi: 'mi', do: 'do', fr: 'fr' };
// days: e.g. 'di mi*' – '*' marks the full-day opening
const spec = (days, season) => days.split(' ').map((d) => `${DAYS[d.replace('*', '')]} ${(d.endsWith('*') ? FULL : NORMAL)[season]}`).concat('sa 09:00-12:00').join('; ');
const w = (city, site, address, days, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09371', city, site, name: `Wertstoffhof ${city}`, operator: 'Landratsamt Amberg-Sulzbach (Amt für Abfallwirtschaft)',
  address, appointment: 'none',
  hours: H(spec(days, 's')),
  alt_hours: [{ label: 'Winterzeit', hours: H(spec(days, 'w')), period: WINTER }],
  limits: 'Bauschutt (auch Porzellan, Steingut) max. 0,3 m³; Grün- und Gartenabfälle nur in haushaltsüblichen Mengen (max. 6 m³ je Öffnungstag).',
  fees: [{ item: 'Bauschutt', price: '€ 0,50 pro angefangene 10 Liter' }], fees_source_url: src,
  notes: [
    'Angenommen u. a.: Verkaufsverpackungen (getrennt), Glas, Kartonagen, Altmetall, Batterien, Elektrogeräte, Grün- und Gartenabfälle, Bioabfall (im Bioabfallbeutel), Kunststoffe, Textilien/Schuhe, CDs/DVDs, Druckerpatronen.',
    'Nicht angenommen: Eternit, Rigips, Ytong, Mineralfaser und Asbest.',
    'An gesetzlichen Feiertagen, Heiligabend, Silvester und Faschingsdienstag geschlossen.',
  ],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: src,
  source_url: src, ...extra,
});
export default [
  w('Ammerthal', 'dietersberger-strasse', 'Dietersberger Str., 92260 Ammerthal', 'di'),
  w('Auerbach i.d.OPf.', 'an-der-speckmuehle', 'An der Speckmühle, 91275 Auerbach', 'di fr*', { name: 'Wertstoffhof Auerbach' }),
  w('Birgland', 'schwenderoed', 'Schwenderöd, 92262 Birgland', 'di', { district: 'Schwenderöd' }),
  w('Ebermannsdorf', 'wiegentalweg', 'Wiegentalweg, 92263 Ebermannsdorf', 'di'),
  w('Edelsfeld', 'weissenberger-strasse', 'Weißenberger Str., 92265 Edelsfeld', 'di'),
  w('Ensdorf', 'thanheimer-strasse', 'Thanheimer Str., 92266 Ensdorf', 'mi'),
  w('Etzelwang', 'wiesenstrasse', 'Wiesenstr., 92268 Etzelwang', 'di'),
  w('Freihung', 'industriestrasse', 'Industriestr., 92271 Freihung', 'di'),
  w('Freudenberg', 'lintach', 'Lintach, 92272 Freudenberg', 'di', { district: 'Lintach' }),
  w('Gebenbach', 'hauptstrasse', 'Hauptstr. 57, 92274 Gebenbach', 'mi'),
  w('Hahnbach', 'frohnbergstrasse', 'Frohnbergstr., 92256 Hahnbach', 'do*'),
  w('Hirschau', 'wolfgang-drossbach-strasse', 'Wolfgang-Droßbach-Str., 92242 Hirschau', 'di do*'),
  w('Hirschbach', 'oberachtel', 'Oberachtel, 92275 Hirschbach', 'mi', { district: 'Oberachtel' }),
  w('Hohenburg', 'weihermuehlweg', 'Weihermühlweg, 92277 Hohenburg', 'di'),
  w('Illschwang', 'waldstrasse', 'Waldstr., 92278 Illschwang', 'mi'),
  w('Kastl', 'gewerbegebiet', 'Im Gewerbegebiet, 92280 Kastl', 'mi'),
  w('Königstein', 'auerbacher-strasse', 'Auerbacher Str., 92281 Königstein', 'mi'),
  w('Kümmersbruck', 'lengenfeld', 'Lengenfeld, 92245 Kümmersbruck', 'mo mi*', { district: 'Lengenfeld' }),
  w('Neukirchen b. Sulzbach-Rosenberg', 'etzelwanger-strasse', 'Etzelwanger Str., 92259 Neukirchen', 'mi', { name: 'Wertstoffhof Neukirchen' }),
  w('Poppenricht', 'trasslberger-strasse', 'Traßlberger Str., 92284 Poppenricht', 'mi*'),
  w('Rieden', 'vilshofen-aufheim', 'Vilshofen-Aufheim, 92286 Rieden', 'di', { district: 'Vilshofen' }),
  w('Schmidmühlen', 'gewerbepark', 'Gewerbepark 13, 92287 Schmidmühlen', 'mi*'),
  w('Schnaittenbach', 'an-der-b14', 'an der B 14, 92253 Schnaittenbach', 'mo* mi'),
  w('Sulzbach-Rosenberg', 'erlheimer-weg', 'Erlheimer Weg, 92237 Sulzbach-Rosenberg', 'mo* mi', { name: 'Wertstoffhof Sulzbach', district: 'Sulzbach' }),
  w('Sulzbach-Rosenberg', 'erzhausstrasse', 'Erzhausstraße, 92237 Sulzbach-Rosenberg', 'di* do', { name: 'Wertstoffhof Rosenberg', district: 'Rosenberg' }),
  w('Ursensollen', 'kolpingstrasse', 'Kolpingstr., 92289 Ursensollen', 'di*'),
  w('Vilseck', 'rinostrasse', 'Rinostr., 92249 Vilseck', 'mo mi*'),
  w('Weigendorf', 'gewerbegebiet', 'Gewerbegebiet, 91249 Weigendorf', 'mi'),
];
void list;
