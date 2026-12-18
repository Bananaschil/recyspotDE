import { H, X, L, R, A } from '../lib.mjs';
const base = 'https://www.stuttgart.de/organigramm/verwaltungseinheit/wertstoffhof-';
const info = 'https://www.stuttgart.de/service/entsorgung/annahmestellen/wertstoffhof.php';
// Exclusions: Ergänzung zur Betriebs- und Benutzungsordnung (31.03.2023), § 2 (3).
const ordnung = 'https://www.stuttgart.de/medien/ibs/ergaenzung_zur_betriebs_und_benutzungsordnung_wertstoffhoefe.pdf';
const sperr = 'mit Anlieferschein 2-mal pro Jahr bis 3 m³ kostenlos; sonst € 5,00 je angefangenem m³ bis 6 m³, darüber € 15,00 je angefangenem 0,5 m³';
const acceptsBase = {
  batterijen: 'kostenlos; keine Fahrzeug-, Starter- oder Industriebatterien', glas: 'kostenlos', textiel: 'kostenlos; trocken, Schuhe paarweise gebunden, in Säcken',
  metaal: 'kostenlos (auch Kabel)', papier: 'kostenlos', cd: 'kostenlos, ohne Hülle', cartridges: 'kostenlos', elektrisch: 'kostenlos; Batterien und Leuchtmittel vorher entfernen',
  lampen: 'kostenlos; keine Glühbirnen', tuinafval: 'kostenlos, max. 2 m³ pro Tag; Äste max. 1,50 m lang und 10 cm dick', kurk: 'kostenlos, nur Naturkorken',
  'harde-kunststof': 'kostenlos; stoffgleiche Nichtverpackungen (z. B. Eimer, Wäschekörbe)', folie: 'kostenlos', piepschuim: 'kostenlos, kein Baustyropor',
  puin: '€ 6,00 pro Anlieferung und Tag, max. 60 Liter', 'grof-restafval': sperr, hout: 'nur Holz für den Innenbereich (A I - A III); ' + sperr,
};
const common = {
  kreis: '08111', city: 'Stuttgart', operator: 'Abfallwirtschaft Stuttgart (AWS)', appointment: 'none', phone: '0711 216-88700',
  access: 'Nur für Stuttgarter Haushalte und Gewerbebetriebe in haushaltsüblichen Mengen. Herkunftsnachweis mitbringen (Personalausweis, Reisepass mit Mietvertrag, Meldebescheinigung oder Gebührenbescheid). Helfer brauchen eine Vollmacht und eine Ausweiskopie des Auftraggebers.',
  limits: 'Nur Pkw, Pkw mit Anhänger oder Kleintransporter bis 3,5 t. Grüngut max. 2 m³ pro Tag. Kein Restabfall.',
  fees: [
    { item: 'Wertstoffe (Glas, Metall, Papier, Elektrogeräte, Kunststoffe u. a.)', price: 'kostenlos' },
    { item: 'Grüngut (max. 2 m³ pro Tag)', price: 'kostenlos' },
    { item: 'Sperrabfall mit Anlieferschein (2-mal pro Jahr bis 3 m³)', price: 'kostenlos' },
    { item: 'Sperrabfall ohne Anlieferschein / Mehrmengen (bis 6 m³)', price: '€ 5,00 je angefangenem m³' },
    { item: 'Sperrabfall über 6 m³', price: '€ 15,00 je angefangenem 0,5 m³' },
    { item: 'Bauschutt-Kleinmengen (max. 60 Liter)', price: '€ 6,00 pro Anlieferung und Tag' },
  ],
  fees_source_url: info,
  accepts: A(acceptsBase),
  accepts_source_url: info,
  not_accepted: ['restafval', 'gft', 'pmd', 'banden', 'c-hout', 'bouw-sloopafval', 'asbest', 'kca', 'gasflessen', 'boomstronken', 'grond'],
  hazardous: false,
  holidays: 'closed',
  none: ['payment'],
  checked_at: '2026-12-18',
  hours_note: 'Geschlossen an Feiertagen, Karsamstag, Heiligabend und Silvester sowie am 14. April, 11. Juni und 12. Oktober.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-03-27': 0 }),
  notes: ['Sperrabfall-Anlieferschein online bei der AWS erstellen.', 'Das Personal darf beim Ausladen nicht helfen.'],
};
const di_sa = H('di-mi 08:00-12:00,13:00-16:00; do 08:00-12:00,13:00-18:00; fr 08:00-12:00,13:00-16:00; sa 08:00-13:00');
const di_fr = H('di-mi 08:00-12:00,13:00-16:00; do 08:00-12:00,13:00-18:00; fr 08:00-12:00,13:00-16:00');
const hof = (site, name, district, address, hours, extra = {}) => L({
  ...common, site, district, name: `Wertstoffhof ${name}`, address, hours, source_url: base + site, exceptions_source_url: base + site, ...extra,
});
export default [
  hof('hedelfingen', 'Hedelfingen', 'Hedelfingen', 'Einödstraße 50, 70329 Stuttgart', di_sa,
    { hours_note: common.hours_note + ' Öffnungszeiten weichen von denen der Deponie Einöd ab.' }),
  hof('muenster', 'Münster', 'Münster', 'Burgholzstraße 31, 70376 Stuttgart', H('mo-mi 08:00-12:00,13:00-16:00; do 08:00-12:00,13:00-18:00; fr 08:00-12:00,13:00-16:00; sa 08:00-13:00')),
  hof('plieningen', 'Plieningen', 'Plieningen', 'In den Entenäckern 3, 70599 Stuttgart', di_fr,
    { rules: [R('sa 08:00-13:00', { nth: [1, 3] })], hours_note: 'Zusätzlich jeden 1. und 3. Samstag im Monat 08:00-13:00 geöffnet. ' + common.hours_note,
      notes: [...common.notes, 'Nachtspeicherheizgeräte (max. 7 Stück) und Photovoltaikmodule (max. 5 Stück) nur hier.'],
      accepts: A({ ...acceptsBase, zonnepanelen: 'kostenlos, ohne Voranmeldung max. 5 Stück' }) }),
  hof('vaihingen', 'Vaihingen', 'Vaihingen', 'Liebknechtstraße 49/1, 70565 Stuttgart', di_sa),
  hof('weilimdorf', 'Weilimdorf', 'Weilimdorf', 'Hemminger Straße 125, 70499 Stuttgart', di_fr,
    { rules: [R('sa 08:00-13:00', { nth: [2, 4] })], hours_note: 'Zusätzlich jeden 2. und 4. Samstag im Monat 08:00-13:00 geöffnet. ' + common.hours_note }),
];
