import { H, X, L, A } from '../lib.mjs';
// Kreis Euskirchen: the Kreis runs one Wertstoffhof, at the Abfallwirtschaftszentrum (AWZ) Mechernich-Strempt (Abfallwirtschaftskonzept 2026).
const k = '05366';
const src = 'https://www.kreis-euskirchen.de/serviceportal/einrichtungen/detail/abfallwirtschaftszentrum-mechernich-83/';
const fees = 'https://www.kreis-euskirchen.de/fileadmin/user_upload/1508.pdf';
export default [
  L({ kreis: k, city: 'Mechernich', district: 'Strempt', site: 'awz-strempt', name: 'Abfallwirtschaftszentrum (AWZ) Mechernich mit Wertstoffhof', operator: 'Kreis Euskirchen',
    address: 'Strempter Heide 1, 53894 Mechernich', appointment: 'none', checked_at: '2026-12-18', holidays: 'closed', fees_year: 2026, accepts_source_url: fees,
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
      { item: 'Restabfall, gemischte Bau- und Abbruchabfälle (ohne Mineralik)', price: '€ 190,00 pro t; Kleinmengen unter 200 kg € 20,00' },
      { item: 'Sperrmüll', price: '€ 240,00 pro t' },
      { item: 'Hartkunststoffe', price: '€ 111,00 pro t; Kleinmengen unter 200 kg € 15,00' },
      { item: 'Grünabfälle ohne Erde (Rasen, Laub), Wurzelstöcke', price: '€ 90,00 pro t' },
      { item: 'Hecken-, Baum- und Strauchschnitt (unter 10 cm Ø, unter 2,50 m)', price: '€ 50,00 pro t; Kleinmengen unter 200 kg € 5,00' },
      { item: 'Kalksandstein, Beton, Betonziegel (bis 1 t pro Tag)', price: '€ 22,00 pro t; Kleinmengen unter 200 kg € 4,00' },
      { item: 'Ziegel, Keramik, Fliesen (bis 1 t pro Tag)', price: '€ 56,00 pro t; Kleinmengen unter 200 kg € 10,00' },
      { item: 'Sulfathaltige Baustoffe (z. B. Gasbeton, Gipsputz; ohne Gipskartonplatten)', price: '€ 137,00 pro t; Kleinmengen unter 200 kg € 25,00' },
      { item: 'Flachglas', price: '€ 72,00 pro t; Kleinmengen unter 200 kg € 10,00' },
      { item: 'Dämmmaterial (KMF)', price: '€ 890,00 pro t; Kleinmengen unter 200 kg € 40,00 pro Sack' },
      { item: 'Altreifen Lkw ohne / mit Felge', price: '€ 20,00 / € 30,00 pro Stück' },
    ],
    accepts: A({ restafval: '€ 190,00 pro t; unter 200 kg € 20,00', 'grof-restafval': '€ 240,00 pro t', 'bouw-sloopafval': '€ 190,00 pro t; unter 200 kg € 20,00', papier: 'bis 1 m³ pro Tag gebührenfrei', glas: 'gebührenfrei', metaal: 'gebührenfrei', pmd: 'bis 1 m³ pro Tag gebührenfrei',
      'harde-kunststof': '€ 111,00 pro t; unter 200 kg € 15,00', tuinafval: '€ 50–90 pro t; unter 200 kg € 5,00', boomstronken: '€ 90,00 pro t', puin: '€ 22–56 pro t; unter 200 kg € 4–10', gips: 'Gasbeton/Gipsputz € 137,00 pro t (keine Gipskartonplatten)',
      vlakglas: '€ 72,00 pro t; unter 200 kg € 10,00', hout: 'A I–III € 41,00 pro t; unter 200 kg € 5,00', 'c-hout': 'A IV € 95,00 pro t; unter 200 kg € 15,00', banden: 'Pkw ohne/mit Felge € 2,70 / € 5,40',
      kca: 'Privat bis 125 kg pro Quartal gebührenfrei', altolie: 'gebührenfrei (Privat)', frituurvet: 'gebührenfrei', batterijen: 'gebührenfrei', elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', lampen: 'gebührenfrei', zonnepanelen: 'gebührenfrei (ab 20 Stück nach Abstimmung)',
      asbest: '€ 430,00 pro t; unter 200 kg € 30,00, nur in Asbest-Säcken', mineralwolle: '€ 890,00 pro t; unter 200 kg € 40,00 pro Sack' }),
    fees_source_url: fees,
    limits: 'Sonderabfälle: Einzelgebinde max. 20 kg und 60 Liter, privat max. 125 kg pro Quartal gebührenfrei. Mineralischer Bauschutt bis 1 t pro Tag. Agrarfolien max. 2,50 × 2,50 m.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0 }),
    exceptions_source_url: src,
    notes: ['Asbest nur in gekennzeichneten Säcken (am AWZ erhältlich).', 'Bodenaushub nur aus der Bleibelastungszone Mechernich-Kall mit Analyse und vorheriger Abstimmung.'],
    source_url: src }),
];
