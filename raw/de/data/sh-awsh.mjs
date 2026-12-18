import { H, X, L } from '../lib.mjs';
// AWSH Abfallwirtschaft Südholstein: 13 Recyclinghöfe in Kreis Stormarn (01062) and Kreis Herzogtum Lauenburg (01053).
const page = (s) => `https://www.awsh.de/recyclinghoefe/${s}/`;
const overview = 'https://www.awsh.de/recyclinghoefe/uebersicht/';
const fees = (kreis) => [
  { item: 'Sperrmüll inkl. Möbelholz bis 2 m³ pro Monat', price: 'kostenlos; darüber € 6,50 je angef. 100 l' },
  { item: 'Elektrogeräte, Kühlgeräte, Schrott/Metalle, Papier/Pappe, Altkleider', price: 'kostenlos' },
  { item: 'Sonderabfälle bis 30 l Gebinde pro Monat', price: 'kostenlos; Mehrmengen € 0,60 pro Liter' },
  { item: 'Restabfall', price: '€ 6,50 je angef. 100 l' },
  { item: 'Grünabfall (Ø < 20 cm)', price: '€ 2,20 je angef. 100 l' },
  { item: 'Holz innen (A1-A3)', price: '€ 3,30 je angef. 100 l' },
  { item: 'Holz außen (A4)', price: '€ 6,50 je angef. 100 l' },
  { item: 'Bauschutt evtl. belastet', price: '€ 6,00 je angef. 100 l' },
  { item: 'Autoreifen', price: '€ 4,00 pro Stück' },
];
const common = {
  operator: 'AWSH Abfallwirtschaft Südholstein', appointment: 'none',
  access: 'Für das Einzugsgebiet der AWSH (Stormarn, Herzogtum Lauenburg). Bei auswärtigem Kennzeichen Personalausweis mitbringen; bei Wohnsitz außerhalb zusätzlich die AWSH-Jahresrechnung zum Wohnobjekt.',
  payment: 'Nur bargeldlos (EC-/Kreditkarte, Smartphone/Smartwatch)',
  phone: '04151 8793-95', hazardous: true,
  hours_note: 'An gesetzlichen Feiertagen, Karsamstag, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: overview,
};
const stdHours = H('di,mi 10:00-13:00,13:45-18:00; do,fr 10:00-13:00,13:45-17:30; sa 09:00-14:00');
const monHours = H('mo 10:00-13:00,13:45-17:30; di,mi 10:00-13:00,13:45-18:00; do,fr 10:00-13:00,13:45-17:30; sa 09:00-14:00');
const sorm = { kreis: '01062', fees: fees(), fees_source_url: 'https://www.awsh.de/fileadmin/media/PDFs/RHs/Stormarn_Privat_26.pdf' };
const hzgt = { kreis: '01053', fees: fees(), fees_source_url: 'https://www.awsh.de/fileadmin/media/PDFs/RHs/Hzgt_Privat_26.pdf' };
const noSchutt = 'Kein Bauschutt und keine gipshaltigen Abfälle.';
const asb = 'Asbestzement (staubdicht verpackt) gegen Entgelt.';
const seasonal = (sat) => ({
  hours: H(`mo-fr 07:00-16:00; sa 09:00-14:00`),
  alt_hours: [{ label: 'Sommer (März bis Oktober)', hours: H(`mo-fr 07:00-17:00; sa ${sat}`), period: { from: '03-01', to: '10-31' } }],
});
const hof = (base, s, city, address, hours, notes = [], { nameSuffix, ...extra } = {}) => L({
  ...common, ...base, site: s, city, name: 'Recyclinghof ' + (nameSuffix || city), address, ...(hours.hours ? hours : { hours }),
  notes, source_url: page(s), ...extra,
});
export default [
  // Stormarn
  hof(sorm, 'ahrensburg', 'Ahrensburg', 'An der Strusbek 48, 22926 Ahrensburg', stdHours, [noSchutt, 'Kein Holz aus Außenbereichen.', 'Grünabfall max. 1 m³ pro Tag, Äste max. 1,50 m.']),
  hof(sorm, 'bad-oldesloe', 'Bad Oldesloe', 'Elly-Heuss-Knapp-Str. 11, 23843 Bad Oldesloe', stdHours, [asb, 'Grünabfall max. 3 m³ pro Tag, Äste max. 1,50 m.']),
  hof(sorm, 'bargteheide', 'Bargteheide', 'Lise-Meitner-Str. 11, 22941 Bargteheide', monHours, [asb, 'Grünabfall max. 1 m³ pro Tag, Äste max. 1,50 m.']),
  hof(sorm, 'reinbek', 'Reinbek', 'Glinder Str. 30, 21465 Reinbek', stdHours, ['Grünabfall max. 10 m³ pro Tag.']),
  hof(sorm, 'reinfeld', 'Reinfeld', 'Weddernkoppel, 23858 Reinfeld', stdHours, [asb, 'Grünabfall max. 10 m³ pro Tag.']),
  // Stapelfeld (Meiendorfer Amtsweg) closes for good after 30.12.2026 (AWSH); left out on purpose.
  hof(sorm, 'trittau', 'Trittau', 'Technologiepark 23, 22946 Trittau', monHours, [noSchutt, 'Kein Holz aus Außenbereichen.', 'Grünabfall max. 3 m³ pro Tag, Äste max. 1,50 m.']),
  // Herzogtum Lauenburg
  hof(hzgt, 'grambek', 'Grambek', 'Vor dem Bockholt, 23883 Grambek', seasonal('08:00-13:00'), [asb, 'Preise gelten bis 1 m³; darüber eigene Preise.']),
  hof(hzgt, 'lanken', 'Elmenhorst', 'Kesselflickerstraße 14, 21493 Elmenhorst', H('di-fr 10:00-13:00,13:45-17:30; sa 09:00-14:00'), [asb, 'Grünabfall max. 10 m³ pro Tag.'], { nameSuffix: 'Lanken' }),
  hof(hzgt, 'lauenburg', 'Lauenburg', 'Juliusburger Landstr. 12, 21481 Lauenburg', stdHours, [noSchutt, 'Kein Holz aus dem Außenbereich.', 'Schadstoffannahme nur dienstags.', 'Grünabfall max. 1 m³ pro Tag, Äste max. 1,50 m.']),
  hof(hzgt, 'ratzeburg', 'Ratzeburg', 'Robert-Bosch-Str. 7 b, 23909 Ratzeburg', stdHours, [asb, 'Grünabfall max. 1 m³ pro Tag, Äste max. 1,50 m.']),
  hof(hzgt, 'wentorf', 'Wentorf', 'Auf dem Ralande 11, 21465 Wentorf', stdHours, [asb, 'Grünabfall max. 1 m³ pro Tag, Äste max. 1,50 m.']),
  hof(hzgt, 'wiershop', 'Wiershop', 'Rappenberg, 21502 Wiershop', seasonal('09:00-13:00'), [asb, 'Preise gelten bis 1 m³; darüber eigene Preise.']),
];
