import { H, X, L, A } from '../lib.mjs';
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
    { item: 'Altreifen LKW (Durchmesser 1,4 m)', price: '€ 15,00 pro Stück' },
    { item: 'Altreifen LKW / Traktor', price: '€ 65,00 pro Stück' },
    { item: 'Dämmmaterial (verpackt)', price: '€ 5,00 je 100 Liter' },
    { item: 'Asbesthaltige Bauabfälle (nur in Big Bags, nur Schleswig und Kappeln)', price: '€ 20,00 je angef. 100 Liter (mind. 50 Liter)' },
    { item: 'Bitumenpappe', price: '€ 30,00 je angef. 100 Liter (mind. 50 Liter)' },
    { item: 'Innentür mit Zarge', price: '€ 3,00 pro Stück' },
    { item: 'Außentür mit Zarge', price: '€ 10,00 pro Stück' },
    { item: 'Grünabfall GREENcard (10 × 100 Liter)', price: '€ 12,50' },
    { item: 'Baumstubben (ab 10 cm Durchmesser)', price: '€ 65,00 je m³' },
  ],
  fees_year: 2026,
  fees_source_url: overview,
  limits: 'Nur haushaltsübliche Mengen; Schadstoffe einzeln verpackt, max. Gebinde 20 Liter.',
  payment: 'Nur bargeldlos (EC-/Kreditkarte, Smartphone/Smartwatch)',
  hazardous: true, holidays: 'closed', phone: '04621 857222',
  access: 'Für Haushalte und Gewerbe im Kreis Schleswig-Flensburg. Bei Fahrzeug mit auswärtigem Kennzeichen Personalausweis als Wohnortnachweis mitbringen. Abfälle selbst in die Container entladen.',
  accepts_source_url: overview, checked_at: '2026-12-18',
  hours_note: 'An gesetzlichen Feiertagen, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: page('schleswig'),
};
const acc = {
  'grof-restafval': 'bis 9 m³ pro Jahr und Haushalt kostenlos', restafval: '€ 5,80 je angef. 100 Liter (mind. 50 Liter)',
  elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos',
  hout: 'A I–A III € 3,00 je angef. 100 Liter', 'c-hout': 'A IV € 5,00 je angef. 100 Liter',
  puin: 'verwertbar € 5,00 je 100 Liter; nicht verwertbar € 15,00 je angef. 100 Liter (mind. 50 Liter)', gips: '€ 12,00 je angef. 100 Liter (mind. 50 Liter)',
  mineralwolle: 'verpackt, € 5,00 je 100 Liter', dakleer: 'Bitumenpappe € 30,00 je angef. 100 Liter',
  vlakglas: '€ 3,00 je m²', tuinafval: '€ 1,50 je 100 Liter; € 12,00 je m³', boomstronken: '€ 65,00 je m³',
  banden: 'Pkw € 5,00 ohne Felge, € 6,00 mit Felge; Lkw € 15,00 bzw. € 65,00', kca: 'einzeln verpackt, max. Gebinde 20 Liter', batterijen: 'unbeschädigt über die Schadstoffannahme', altolie: 'kostenpflichtig, nur in geschlossenen Behältern',
};
const asbAcc = { asbest: 'nur in Big Bags, € 20,00 je angef. 100 Liter (mind. 50 Liter)' };
const summer = (h) => [{ label: 'Sommer (März bis Oktober)', hours: H(h), period: { from: '03-01', to: '10-31' } }];
const hof = (s, city, address, winter, sum, notes, extra = {}) => L({
  ...common, accepts: A({ ...acc, ...(['schleswig', 'kappeln'].includes(s) ? asbAcc : {}) }), not_accepted: ['schleswig', 'kappeln'].includes(s) ? [] : ['asbest'],
  site: s === 'huesby' ? 'husby' : s, city, name: `Recyclinghof ${city}`, address, hours: H(winter), alt_hours: summer(sum), notes, source_url: page(s), ...extra,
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
    ['Mittwochs geschlossen.', 'Schadstoffannahme nur dienstags und samstags.', 'Keine Gipsabfälle.'], { accepts: A(Object.fromEntries(Object.entries(acc).filter(([k]) => k !== 'gips'))), not_accepted: ['asbest', 'gips'] }),
];
