import { H, X, L, A } from '../lib.mjs';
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
const BO = 'https://www.landkreis-sigmaringen.de/ceasy/resource/?id=1347&download=1';
// Benutzungsordnung § 3 (gültig ab 01.08.2016): Recyclinghöfe der Gemeinden nehmen Wertstoffe, Grünabfälle, Elektrokleingeräte und nicht verwertbaren Bauschutt in Kleinmengen an.
const BO_ACC = { papier: 'Altpapier und Kartonagen', glas: '', hout: '', metaal: 'Schrott', elektrisch: 'nur Elektrokleingeräte', tuinafval: 'holzig und krautig getrennt', puin: 'nicht verwertbarer Bauschutt, nur Kleinmengen' };
const BO_NOT = ['restafval', 'grof-restafval', 'banden', 'mineralwolle', 'kca'];
// Standortseiten Bad Saulgau, Herbertingen, Mengen (Stand 2026-12-18)
const PAGE_ACC = {
  glas: '', batterijen: 'Geräte- und Lithiumbatterien', hout: '', textiel: '', metaal: '', kurk: 'Flaschenkorken', puin: 'mineralisch/unverwertbar', elektrisch: '', frituurvet: 'Speiseöle und -fette',
  papier: 'Mischpapier und Kartonagen', cd: 'CDs/DVDs/Blu-Rays', cartridges: 'Tinten- und Tonerpatronen', tuinafval: '', pmd: 'Verkaufsverpackungen', piepschuim: 'Verpackungsstyropor',
};
const R8 = { checked_at: '2026-12-18', hazardous: false, none: ['fees', 'limits', 'payment', 'access', 'exceptions', 'holidays'] };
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
  accepts: A(BO_ACC), accepts_source_url: BO, not_accepted: [...BO_NOT, 'koel-vries'],
  ...R8,
  ...(o.r8 || {}),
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
    fees_year: 2026,
    fees: [
      { item: 'Sortenreine Altstoffe und Gartenabfälle, haushaltsübliche Kleinmengen (1 m³ pro Tag)', price: 'kostenlos' },
      { item: 'Haus- und Sperrmüll ab 100 kg', price: '300,31 Euro/Tonne' },
      { item: 'Haus- und Sperrmüll bis 0,25 m³ / bis 0,60 m³ / bis 1,20 m³', price: '7,00 / 16,00 / 35,00 Euro je Anlieferung' },
      { item: 'Altstoffe über der Freimenge', price: '152,77 Euro/Tonne' },
      { item: 'Altfenster', price: '295,01 Euro/Tonne' },
      { item: 'Gartenabfälle über der Freimenge', price: '131,61 Euro/Tonne' },
      { item: 'Baumstümpfe und Wurzelstöcke', price: '151,19 Euro/Tonne' },
      { item: 'Pkw- und Motorradreifen / Lkw- und Sonderreifen', price: '4,66 / 53,95 Euro je Stück' },
      { item: 'Nicht thermisch relevante Abfälle (z. B. Rigips mit Styropor)', price: '125,55 Euro/Tonne' },
      { item: 'Künstliche Mineralfasern bis 0,60 m³ / bis 1,20 m³ / ab 100 kg', price: '37,00 / 74,00 Euro je Anlieferung; 776,70 Euro/Tonne' },
      { item: 'BigBag 90x90x110 cm', price: '6,00 Euro' },
    ],
    accepts: A({
      restafval: '300,31 Euro/t; Kleinmengen 7-35 Euro', 'grof-restafval': '300,31 Euro/t; Kleinmengen 7-35 Euro', kca: 'Problemstoffe aus Haushalten', hout: '', 'c-hout': 'Altfenster 295,01 Euro/t',
      banden: 'Pkw 4,66 Euro, Lkw bis 140 cm ohne Felge 53,95 Euro', puin: '', elektrisch: '', 'koel-vries': '', tuinafval: '', boomstronken: '151,19 Euro/t', papier: '', glas: '', metaal: '',
      mineralwolle: 'KMF ab 37,00 Euro je Anlieferung', gips: 'Rigips mit Styropor 125,55 Euro/t',
    }),
    accepts_source_url: RING,
    limits: 'Gebührenfrei nur haushaltsübliche Mengen (1 m³ pro Anlieferung und Tag); Tageshöchstmengen: Papier/Kartonagen 0,30 t, Holz 0,40 t, Metall 0,50 t, Styropor 0,04 t. Lkw- und Sonderreifen nur ohne Felge bis 140 cm.',
    none: ['payment', 'holidays'],
    checked_at: '2026-12-18',
    notes: ['Angenommen u. a. Haus- und Sperrmüll, Gewerbemüll, Problemstoffe, Altholz, Altholzfenster, Altreifen, Bauschutt, Elektroschrott, Kühlgeräte, Grünabfälle, Wurzelstöcke, Papier, Glas, Metall.'],
    source_url: RING,
  }),
  hof('Bad Saulgau', 'moosheimer-strasse', 'Moosheimer Straße, 88348 Bad Saulgau', 'di 13:00-18:00; mi,do 10:00-15:00; fr 13:00-18:00; sa 09:30-15:00', null, {
    src: BASE + 'Recyclinghof-Bad-Saulgau',
    r8: {
      accepts: A({ ...PAGE_ACC, puin: 'mineralisch/unverwertbar, max. 100 Liter', elektrisch: 'Groß- und Kleingeräte, Bildschirme', 'koel-vries': '' }), accepts_source_url: BASE + 'Recyclinghof-Bad-Saulgau',
      not_accepted: ['restafval', 'grof-restafval', 'banden', 'mineralwolle', 'kca'],
      limits: 'Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag); Bauschutt max. 100 Liter.',
      none: ['fees', 'payment', 'access', 'exceptions', 'holidays'],
    },
    notes: ['Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag), u. a. Glas, Papier, Kartonagen, Altholz, Altmetall, Elektrogeräte inkl. Kühl- und Bildschirmgeräte, Grünabfälle, Bauschutt bis 100 l, Verpackungen.'],
  }),
  hof('Bingen', 'im-winkel', 'Im Winkel (beim Bauhof), Bingen', 'fr 14:00-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'fr 15:00-18:00; sa 09:00-14:00'], { note: 'Mai bis Oktober zusätzlich Mi 17:00–19:00 Uhr nur für Grüngut.' }),
  hof('Gammertingen', 'b32', 'An der B 32 Richtung Hettingen, 72501 Gammertingen', 'di 15:00-17:00; do,fr 14:00-17:00; sa 09:00-12:30', [S('März bis Oktober', '03-01', '10-31'), 'di 14:30-18:00; do,fr 14:00-17:00; sa 09:00-12:30'], {
    notes: ['Grünabfälle, Kühlgeräte und Bildschirmgeräte nimmt die ehemalige Umladestation gegenüber (bei Firma Korn) zu den gleichen Zeiten an.'],
    src: GAM,
    r8: { not_accepted: BO_NOT },
  }),
  hof('Herbertingen', 'recyclinghof', 'Obere Bergenstraße, 88518 Herbertingen', 'mi,fr 14:00-16:30; sa 09:30-14:30', [S('April bis Oktober', '04-01', '10-31'), 'mi,fr 15:00-17:30; sa 09:30-14:30'], {
    src: BASE + 'Recyclinghof-Herbertingen', notes: SPERR,
    r8: {
      accepts: A({ ...PAGE_ACC, 'grof-restafval': 'Kleinmengen bis 1,2 m³ nur mit Datenmatrix vom Gebührenbescheid', 'pmd': 'Verkaufsverpackungen' }), accepts_source_url: BASE + 'Recyclinghof-Herbertingen', not_accepted: ['restafval', 'banden', 'mineralwolle', 'kca'],
      limits: 'Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag); Sperrmüll-Kleinmengen bis 1,2 m³.',
      access: 'Sperrmüll ohne Ausnahme nur gegen Vorlage der Datenmatrix vom Gebührenbescheid.',
      payment: 'Keine Barkasse; Sperrmüll wird über den Gebührenbescheid abgerechnet.',
      fees: [{ item: 'Sperrmüll-Kleinmengen bis 1,2 m³', price: 'Abrechnung über den Gebührenbescheid (Datenmatrix)' }],
      none: ['exceptions', 'holidays'],
    },
    verify: '[quelle] Adresse: Standortseite des Landkreises nennt "Obere Bergenstraße", die Übersichtstabelle (PDF, Stand Februar 2026) "am Weg 2665 (bei der Kläranlage)".',
  }),
  hof('Herdwangen-Schönach', 'kleinschoenach', 'Tongrubenstraße, Kleinschönach', 'fr 15:00-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'mi 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'], { district: 'Kleinschönach' }),
  hof('Hettingen', 'inneringen', 'Brühlstraße 12, Inneringen', 'mi 14:00-17:00; sa 09:00-12:00', null, { district: 'Inneringen' }),
  hof('Hohentengen', 'enzkofen', 'Schützenweg, Enzkofen', 'fr 14:00-17:00; sa 09:00-12:00', [DST, 'di,fr 15:00-18:30; sa 09:00-12:00'], { district: 'Enzkofen' }),
  hof('Illmensee', 'feuerwehrhaus', 'Hauptstraße (beim Feuerwehrhaus), Illmensee', 'mi,fr 15:00-17:00; sa 10:00-12:00', [DST, 'mi,fr 16:00-18:00; sa 10:00-12:00']),
  hof('Inzigkofen', 'k8267', 'An der K 8267 Richtung Göggingen, Inzigkofen', 'mi,fr 15:00-17:00; sa 09:00-12:00', [S('Februar bis Oktober', '02-01', '10-31'), 'mi,fr 16:00-18:00; sa 09:00-12:00']),
  hof('Leibertingen', 'roemerstrasse', 'Römerstraße, Leibertingen', 'fr 13:30-17:00; sa 09:00-12:00', [S('Mai bis Oktober', '05-01', '10-31'), 'mi 17:00-18:30; fr 13:30-17:00; sa 09:00-12:00']),
  hof('Mengen', 'bussenstrasse', 'Bussenstraße, 88512 Mengen', 'di 08:00-12:00,13:00-17:00; mi,fr 13:00-17:00; sa 08:00-12:00', [DST, 'di 08:00-12:00,14:00-18:00; mi,fr 13:00-17:00; sa 08:00-12:00'], { src: BASE + 'Recyclinghof-Mengen', notes: SPERR,
    r8: {
      accepts: A({ ...PAGE_ACC, 'grof-restafval': 'Kleinmengen bis 1,2 m³ nur mit Datenmatrix vom Gebührenbescheid' }), accepts_source_url: BASE + 'Recyclinghof-Mengen', not_accepted: ['restafval', 'banden', 'mineralwolle', 'kca'],
      limits: 'Wertstoffe in haushaltsüblichen Mengen (1 m³ pro Tag); Sperrmüll-Kleinmengen bis 1,2 m³.',
      access: 'Sperrmüll ohne Ausnahme nur gegen Vorlage der Datenmatrix vom Gebührenbescheid.',
      payment: 'Keine Barkasse; Sperrmüll wird über den Gebührenbescheid abgerechnet.',
      fees: [{ item: 'Sperrmüll-Kleinmengen bis 1,2 m³', price: 'Abrechnung über den Gebührenbescheid (Datenmatrix)' }],
      none: ['exceptions', 'holidays'],
    },
  }),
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
