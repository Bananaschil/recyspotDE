import { H, X, L, R, A } from '../lib.mjs';
// Eigenbetrieb WertstoffWirtschaft (EWW) Landkreis Südliche Weinstraße: WertstoffWirtschaftszentren Nord (Edesheim) and Süd (Billigheim-Ingenheim).
// Grünabfall-Annahmestellen (Offenbach, Annweiler, Kirrweiler, Steinfeld, Rohrbach) are green-only and out of scope.
const SRC = 'https://www.suedliche-weinstrasse.de/einrichtungen/eww/wertstoffwirtschaftszentren/';
const PDF = 'https://www.suedliche-weinstrasse.de/einrichtungen/eww/wertstoffkalender/suew-werstoffwegweiser2026.pdf?cid=ggm';
const hof = (city, site, name, address, hours, satDates, extra = {}) => L({
  kreis: '07337', city, site, name, operator: 'Eigenbetrieb WertstoffWirtschaft des Landkreises Südliche Weinstraße', address, hours,
  rules: [R('08:00-12:00', { dates: satDates })],
  hours_note: 'Annahmeschluss jeweils eine halbe Stunde vor Schließung. Samstags nur an einzelnen Terminen (etwa alle zwei Wochen) von 8 bis 12 Uhr geöffnet; Termine bis Dezember 2027 auf der Seite der Kreisverwaltung und im SÜW-WertstoffWegweiser.',
  appointment: 'none',
  fees: [
    { item: 'Abfälle zur Beseitigung', price: '285,79 € pro t bzw. 85,74 € pro m³' },
    { item: 'Bioabfälle', price: '110,52 € pro t' },
    { item: 'Bauschutt unbelastet', price: '68 € pro t bzw. 98 € pro m³' },
    { item: 'Gipskartonplatten', price: '245 € pro t' },
    { item: 'Holz A3 / A4', price: '80 € / 115 € pro t' },
    { item: 'Altreifen bis 80 cm', price: '4 € pro Stück' },
  ],
  fees_year: 2027,
  accepts: A({ restafval: '285,79 € pro t', 'grof-restafval': '285,79 € pro t', tuinafval: 'privat bis 3 m³ ohne Entgelt, sonst 25 € pro m³', puin: '68 € pro t bzw. 98 € pro m³', gips: '245 € pro t', hout: 'A3 80 € pro t', 'c-hout': 'A4 115 € pro t',
    boomstronken: '55 € pro t', banden: '4 € (bis 80 cm)', altolie: '0,20 € pro l', piepschuim: 'nur Verpackung, 7,50 € pro m³', elektrisch: '', metaal: '' }),
  not_accepted: ['grond'], checked_at: '2026-12-18',
  fees_source_url: 'https://www.suedliche-weinstrasse.de/einrichtungen/eww/gebuehren-privatr-entgelte/',
  notes: ['Nimmt fast alle Wertstoff- und Abfallarten an, z. B. Grünabfälle, Elektrogeräte, Aluminium und Weißblech.', 'Bei Unklarheit vorher anrufen: 06341 940-440.'],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: SRC,
  phone: '06341 940-440', source_url: SRC, ...extra,
});
export default [
  hof('Edesheim', 'wwz-nord', 'WertstoffWirtschaftszentrum Nord', 'In den Wiesen 1, 67483 Edesheim', H('mo-fr 07:00-17:00'),
    ['2026-12-19', '2027-01-02', '2027-01-16', '2027-02-06', '2027-02-20', '2027-03-06', '2027-03-20', '2027-04-03', '2027-04-17', '2027-05-15', '2027-06-05', '2027-06-19', '2027-07-03', '2027-07-17', '2027-08-07', '2027-08-21', '2027-09-04', '2027-09-18', '2027-10-02', '2027-10-16', '2027-11-06', '2027-11-20', '2027-12-04', '2027-12-18'], { notes: ['Liegt an der L 516 zwischen Edesheim und Landau, ausgeschildert.', 'Nimmt fast alle Wertstoff- und Abfallarten an, z. B. Grünabfälle, Elektrogeräte, Aluminium und Weißblech.', 'Bei Unklarheit vorher anrufen: 06341 940-440.'] }),
  hof('Billigheim-Ingenheim', 'wwz-sued', 'WertstoffWirtschaftszentrum Süd', 'Am Wertstoffzentrum Süd 1, 76831 Billigheim-Ingenheim', H('mo-fr 08:00-16:00'),
    ['2027-01-09', '2027-01-23', '2027-02-13', '2027-02-27', '2027-03-13', '2027-04-10', '2027-04-24', '2027-05-08', '2027-05-22', '2027-06-12', '2027-06-26', '2027-07-10', '2027-07-24', '2027-08-14', '2027-08-28', '2027-09-11', '2027-09-25', '2027-10-09', '2027-10-23', '2027-11-13', '2027-11-27', '2027-12-11'], { notes: ['Liegt direkt an der B 38 zwischen Ingenheim und Niederhorbach, ausgeschildert.', 'Nimmt fast alle Wertstoff- und Abfallarten an, z. B. Grünabfälle, Elektrogeräte, Aluminium und Weißblech.', 'Bei Unklarheit vorher anrufen: 06341 940-440.'] }),
];
