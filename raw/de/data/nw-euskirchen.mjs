import { H, X, L } from '../lib.mjs';
// Kreis Euskirchen: the Kreis runs one Wertstoffhof, at the Abfallwirtschaftszentrum (AWZ) Mechernich-Strempt (Abfallwirtschaftskonzept 2026).
const k = '05366';
const src = 'https://www.kreis-euskirchen.de/serviceportal/einrichtungen/detail/abfallwirtschaftszentrum-mechernich-83/';
const fees = 'https://www.kreis-euskirchen.de/fileadmin/user_upload/1508.pdf';
export default [
  L({ kreis: k, city: 'Mechernich', district: 'Strempt', site: 'awz-strempt', name: 'Abfallwirtschaftszentrum (AWZ) Mechernich mit Wertstoffhof', operator: 'Kreis Euskirchen',
    address: 'Strempter Heide 1, 53894 Mechernich', appointment: 'none', checked_at: '2026-12-16',
    hours: H('mo-fr 08:00-16:30; sa 08:00-12:00'),
    access: 'Nur Abfälle aus dem Kreis Euskirchen; Herkunft z. B. mit Personalausweis nachweisen.',
    payment: 'Möglichst kontaktlos mit EC-Karte.', phone: '02443 9802-0', hazardous: true,
    fees: [
      { item: 'Altpapier, Altglasverpackungen, Altmetall, Verpackungsabfälle ("gelbe Tonne") bis 1 m³ pro Tag', price: 'gebührenfrei (Haushalte)' },
      { item: 'Elektro- und Elektronikgeräte, Leuchtstoffröhren, Energiesparlampen, LED-Lampen, Batterien', price: 'gebührenfrei' },
      { item: 'Altholz Kat. I–III', price: '€ 41,00 pro t; Kleinmengen unter 200 kg € 5,00' },
      { item: 'Altholz Kat. IV', price: '€ 95,00 pro t; Kleinmengen unter 200 kg € 15,00' },
      { item: 'Altreifen Pkw/Kraftrad ohne / mit Felge', price: '€ 2,70 / € 5,40 pro Stück' },
      { item: 'Sonderabfälle aus Privathaushalten bis 125 kg pro Quartal', price: 'gebührenfrei' },
      { item: 'Asbesthaltige Baustoffe', price: '€ 430,00 pro t; Kleinmengen unter 200 kg € 30,00' },
    ],
    fees_source_url: fees,
    limits: 'Sonderabfälle: Einzelgebinde max. 20 kg und 60 Liter.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0 }),
    exceptions_source_url: src,
    notes: ['Asbest nur in gekennzeichneten Säcken (am AWZ erhältlich).', 'Weitere Gebühren (Restabfall, Sperrmüll, Grünabfall, Bauschutt) laut Gebührenflyer 2026.'],
    source_url: src }),
];
