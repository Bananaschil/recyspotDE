import { H, X, L } from '../lib.mjs';
// ASF Abfallwirtschaft Schleswig-Flensburg: 5 Recyclinghöfe, read 2026-12-08.
const page = (s) => `https://www.asf-online.de/recyclinghoefe/${s}/`;
const overview = page('uebersicht');
const common = {
  kreis: '01059', operator: 'ASF Abfallwirtschaft Schleswig-Flensburg', appointment: 'none',
  fees: [
    { item: 'Sperrmüll', price: 'bis 9 m³ pro Jahr und Haushalt kostenlos' },
    { item: 'Elektroalt- und Kältegeräte, Metallschrott, Papier/Pappe', price: 'kostenlos' },
    { item: 'Hausmüll', price: '€ 5,80 je angef. 100 Liter (mind. 50 Liter)' },
    { item: 'Grünabfälle', price: '€ 1,50 je 100 Liter; € 12,00 je m³' },
    { item: 'Altholz A I–A III', price: '€ 3,00 je angef. 100 Liter' },
    { item: 'Altholz A IV', price: '€ 5,00 je angef. 100 Liter' },
    { item: 'Bauschutt unbelastet, verwertbar', price: '€ 5,00 je 100 Liter (mind. 50 Liter)' },
    { item: 'Bauschutt nicht verwertbar', price: '€ 15,00 je angef. 100 Liter' },
    { item: 'Gipsabfälle', price: '€ 12,00 je angef. 100 Liter' },
    { item: 'Altreifen PKW', price: '€ 5,00 ohne Felge, € 6,00 mit Felge (pro Stück)' },
    { item: 'Flachglas', price: '€ 3,00 je m²' },
  ],
  fees_source_url: overview,
  limits: 'Nur haushaltsübliche Mengen; Schadstoffe einzeln verpackt, max. Gebinde 20 Liter.',
  payment: 'Nur bargeldlos (EC-/Kreditkarte, Smartphone/Smartwatch)',
  hazardous: true,
  hours_note: 'An gesetzlichen Feiertagen, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: page('schleswig'),
};
const summer = (h) => [{ label: 'Sommer (März bis Oktober)', hours: H(h), period: { from: '03-01', to: '10-31' } }];
const hof = (s, city, address, winter, sum, notes, extra = {}) => L({
  ...common, site: s === 'huesby' ? 'husby' : s, city, name: `Recyclinghof ${city}`, address, hours: H(winter), alt_hours: summer(sum), notes, source_url: page(s), ...extra,
});
export default [
  hof('schleswig', 'Schleswig', 'Haferteich 15, 24837 Schleswig', 'mo-fr 09:00-16:00; sa 09:00-13:00', 'mo-mi,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00',
    ['Asbesthaltige Bauabfälle nur in Big Bags (nur Schleswig und Kappeln).']),
  hof('kappeln', 'Kappeln', 'Flensburger Str. 79, 24376 Kappeln - Mehlby', 'mo-fr 09:00-16:00; sa 09:00-13:00', 'mo-mi,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00',
    ['Asbesthaltige Bauabfälle nur in Big Bags (nur Schleswig und Kappeln).'], { district: 'Mehlby' }),
  hof('kropp', 'Kropp', 'Industriestraße 27, 24848 Kropp', 'mo,mi-fr 09:00-16:00; sa 09:00-13:00', 'mo,mi,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00',
    ['Dienstags geschlossen.', 'Schadstoffannahme nur montags.']),
  hof('eggebek', 'Eggebek', 'Bäckerweg (ehem. Flugplatz), 24852 Eggebek', 'mo,di,do,fr 09:00-16:00; sa 09:00-13:00', 'mo,di,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00',
    ['Mittwochs geschlossen.', 'Schadstoffannahme nur freitags.']),
  hof('huesby', 'Husby', 'Keeleng 12, 24975 Husby', 'mo,di,do,fr 09:00-16:00; sa 09:00-13:00', 'mo,di,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00',
    ['Mittwochs geschlossen.', 'Schadstoffannahme nur dienstags und samstags.', 'Keine Gipsabfälle.']),
];
