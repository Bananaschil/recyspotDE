import { H, X, L } from '../lib.mjs';
// AWR Abfallwirtschaft Rendsburg-Eckernförde: 9 Wertstoffhöfe, all with the same hours (overview page).
const page = (s) => `https://www.awr.de/wertstoffhoefe/wertstoffhof-${s}/`;
const feesUrl = 'https://www.awr.de/service-preise/preise/';
const common = {
  kreis: '01058', operator: 'AWR Abfallwirtschaft Rendsburg-Eckernförde', appointment: 'none',
  access: 'Für Bürgerinnen und Bürger aus dem Kreis Rendsburg-Eckernförde.',
  hours: H('di-fr 09:00-12:00,12:30-17:00; sa 09:00-13:00'),
  hours_note: 'An gesetzlichen Feiertagen, Ostersamstag, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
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
  ],
  fees_source_url: feesUrl,
};
const asb = 'Annahme von Asbestzement, Glaswolle (nur in Big Bags) und Teerpappe gegen Entgelt.';
const tg = 'Ab 1. Juli 2026 keine Annahme von Abfällen in Transportgefäßen (Kisten, Kartons, Säcke).';
const hof = (s, city, street, zip, notes, extra = {}) => L({
  ...common, site: s, city, name: `Wertstoffhof ${city}`, address: `${street}, ${zip} ${city}`,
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
