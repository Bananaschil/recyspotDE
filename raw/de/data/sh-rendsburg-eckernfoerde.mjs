import { H, X, L, A } from '../lib.mjs';
// AWR Abfallwirtschaft Rendsburg-Eckernförde: 9 Wertstoffhöfe, all with the same hours (overview page).
const page = (s) => `https://www.awr.de/wertstoffhoefe/wertstoffhof-${s}/`;
const feesUrl = 'https://www.awr.de/service-preise/preise/';
const common = {
  kreis: '01058', operator: 'AWR Abfallwirtschaft Rendsburg-Eckernförde', appointment: 'none',
  access: 'Nur für Bürgerinnen und Bürger aus dem Kreis Rendsburg-Eckernförde; auf Aufforderung Wohnortnachweis (z. B. Personalausweis) vorlegen.',
  hours: H('di-fr 09:00-12:00,12:30-17:00; sa 09:00-13:00'),
  hours_note: 'An gesetzlichen Feiertagen, Ostersamstag, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-03-27': 0 }),
  holidays: 'closed', checked_at: '2026-12-18',
  limits: 'Abfälle vorsortiert anliefern; ab 1. Juli 2026 keine unsortierten Abfälle in Säcken, Kartons oder anderen Transportgefäßen. Restabfall nicht auf dem Wertstoffhof (AWR-Säcke nutzen).',
  payment: 'Nur bargeldlos (Girokarte, Kreditkarte, Smartphone/Smartwatch); Kennzeichen wird bei Ein- und Ausfahrt gescannt.',
  phone: '04331 345123', hazardous: true,
  fees: [
    { item: 'Sperrmüll, Elektrogeräte, Metalle, Papier/Pappe, Glas, Schadstoffe', price: 'kostenlos' },
    { item: 'Altholz unbelastet', price: '€ 6,00 pro 0,25 m³' },
    { item: 'Holz aus dem Außenbereich', price: '€ 10,00 pro 0,25 m³' },
    { item: 'Sperrige Abfälle (z. B. Laminat)', price: '€ 4,00 pro 0,25 m³' },
    { item: 'Pflanzenabfälle', price: '€ 1,50 bis 120 l; € 3,00 pro 0,25 m³' },
    { item: 'Bauschutt (Ziegel)', price: '€ 0,50 bis 20 l; € 5,50 pro 0,25 m³' },
    { item: 'Bauschutt belastet (Fliesen, Keramik)', price: '€ 2,00 bis 20 l; € 25,00 pro 0,25 m³' },
    { item: 'Pkw-Reifen', price: '€ 5,00 ohne Felge, € 6,00 mit Felge' },
    { item: 'Leichtbaustoffe (Gips, Ytong)', price: '€ 7,50 bis 120 l; € 15,00 pro 0,25 m³' },
    { item: 'Kunststoffe (keine Verpackungen)', price: '€ 4,00 pro 0,25 m³' },
    { item: 'PE-Folie sauber', price: '€ 5,00 pro 0,25 m³' },
    { item: 'Flachglas / Isolierglas', price: '€ 0,50' },
    { item: 'Holzfenster komplett', price: '€ 12,00 bis 1 m²; € 21,00 bis 2,5 m²; € 30,00 größer' },
    { item: 'Kunststofffenster komplett', price: '€ 9,00 bis 1 m²; € 14,00 bis 2,5 m²; € 21,00 größer' },
    { item: 'Stubben (30 cm)', price: '€ 3,00 pro Stück; € 15,00 pro 0,25 m³' },
    { item: 'Altöl', price: '€ 0,60 pro Liter' },
    { item: 'Asbestzement (nur in Mineralfasersäcken, nur 6 Höfe)', price: '€ 25,00 pro 0,125 m³; € 50,00 pro 0,25 m³' },
    { item: 'Glaswolle (nur in Mineralfasersäcken, nur 6 Höfe)', price: '€ 7,50 pro 0,125 m³; € 15,00 pro 0,25 m³' },
    { item: 'Teerpappe (nur 6 Höfe)', price: '€ 33,00 pro 0,125 m³; € 65,00 pro 0,25 m³' },
  ],
  fees_source_url: feesUrl,
};
const accBase = {
  'grof-restafval': 'kostenlos', hout: '€ 6,00 pro 0,25 m³', 'c-hout': 'Holz aus dem Außenbereich € 10,00 pro 0,25 m³; Fenster nach Größe',
  puin: 'Ziegel: € 0,50 bis 20 l, € 5,50 pro 0,25 m³; belastet (Fliesen, Keramik): € 2,00 bis 20 l, € 25,00 pro 0,25 m³',
  gips: '€ 7,50 bis 120 l; € 15,00 pro 0,25 m³', tuinafval: '€ 1,50 bis 120 l; € 3,00 pro 0,25 m³', boomstronken: '€ 3,00 pro Stück; € 15,00 pro 0,25 m³',
  metaal: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', batterijen: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos',
  vlakglas: '€ 0,50', 'harde-kunststof': '€ 4,00 pro 0,25 m³ (keine Verpackungen)', folie: 'PE-Folie sauber € 5,00 pro 0,25 m³',
  banden: '€ 5,00 ohne Felge, € 6,00 mit Felge', kca: 'kostenlos', altolie: '€ 0,60 pro Liter',
};
const accAsb = { asbest: '€ 25,00 pro 0,125 m³; € 50,00 pro 0,25 m³, nur in Mineralfasersäcken', mineralwolle: 'Glaswolle € 7,50 pro 0,125 m³; € 15,00 pro 0,25 m³, nur in Mineralfasersäcken', dakleer: 'Teerpappe € 33,00 pro 0,125 m³; € 65,00 pro 0,25 m³' };
const asb = 'Annahme von Asbestzement, Glaswolle (nur in Big Bags) und Teerpappe gegen Entgelt.';
const tg = 'Ab 1. Juli 2026 keine Annahme von Abfällen in Transportgefäßen (Kisten, Kartons, Säcke).';
const hof = (s, city, street, zip, notes, extra = {}) => L({
  ...common, accepts: A({ ...accBase, ...(notes.some((n) => n.startsWith('Annahme von Asbestzement')) ? accAsb : {}), ...(notes.some((n) => n.includes('Photovoltaik')) ? { zonnepanelen: '' } : {}) }),
  accepts_source_url: feesUrl, not_accepted: ['restafval', ...(notes.some((n) => n.startsWith('Annahme von Asbestzement')) ? [] : ['asbest', 'mineralwolle', 'dakleer'])],
  site: s, city, name: `Wertstoffhof ${city}`, address: `${street}, ${zip} ${city}`,
  notes: [...notes, tg], source_url: page(s), exceptions_source_url: page(s), ...extra,
});
export default [
  hof('altenholz', 'Altenholz', 'Kubitzberg 8', '24161', [asb, 'Annahme von Photovoltaik-Modulen.', 'Ebenerdiges Abladen von Möbelholz, Sperrmüll und Bauschutt.']),
  hof('bordesholm', 'Bordesholm', 'Neuer Haidkrug 10', '24582', ['Schadstoffannahme nur dienstags 9:30-17:00 Uhr.', 'Nur belasteter Bauschutt (Preis für belasteten Bauschutt gilt auch für reinen Bauschutt).', 'Grünabfälle täglich nur bis 16 Uhr.'],
    { access: 'Für Bürgerinnen und Bürger aus dem Kreis Rendsburg-Eckernförde; keine Anlieferungen aus Kiel.', payment: 'Nur bargeldlos am EC-Terminal (Girokarte, Kreditkarte, Smartphone/Smartwatch).' }),
  hof('borgstedt', 'Borgstedt', 'Borgstedtfelde 15', '24794', [asb + ' Asbest und Nachtspeichergeräte nicht samstags.', 'Nachtspeichergeräte nur einzeln in Schrumpffolie, Öffnungen abgeklebt, auf Palette verzurrt.', 'Kompostverkauf.']),
  hof('eckernfoerde', 'Eckernförde', 'Goldammerweg 14', '24340', [asb, 'Annahme von Photovoltaik-Modulen.', 'Kompostverkauf.']),
  hof('hohenwestedt', 'Hohenwestedt', 'Vaasbüttel 37', '24594', [asb, 'Schadstoffannahme nur jeden dritten Donnerstag im Monat 14:00-17:00 Uhr.'],
    { payment: 'Nur bargeldlos am EC-Terminal (Girokarte, Kreditkarte, Smartphone/Smartwatch).' }),
  hof('kronshagen', 'Kronshagen', 'Ottendorfer Weg 63', '24119', ['Nur belasteter Bauschutt (Preis für belasteten Bauschutt gilt auch für reinen Bauschutt).', 'Keine Fenster.'],
    { access: 'Für Bürgerinnen und Bürger aus dem Kreis Rendsburg-Eckernförde; keine Anlieferungen aus Kiel.' }),
  hof('nortorf', 'Nortorf', 'Gnutzer Straße 5', '24589', [asb, 'Ebenerdiges Abladen von Möbelholz, Holz Außenbereich, Sperrmüll, Bauschutt, Gips und Pflanzenabfall.']),
  hof('osterroenfeld', 'Osterrönfeld', 'Werner-von-Siemens-Straße 36', '24783', [asb, 'Annahme von Photovoltaik-Modulen.']),
  hof('rendsburg', 'Rendsburg', 'St.-Peter-Ording-Straße 10', '24768', ['Keine Annahme von Asbest, Glaswolle und Teerpappe.', 'Annahme von Photovoltaik-Modulen.']),
];
