import { H, X, L } from '../lib.mjs';
const src = 'https://www.gsak.de/de/services-fuer-krefeld/wertstoffhof';
export default [
  L({ kreis: '05114', city: 'Krefeld', district: 'Linn', site: 'bruchfeld', name: 'Wertstoffhof Krefeld', operator: 'GSAK Gesellschaft für Stadtreinigung und Abfallwirtschaft Krefeld mbH',
    address: 'Bruchfeld 33, 47809 Krefeld-Linn', location_hint: 'Zufahrt über die Idastraße.', appointment: 'none',
    hours: H('mo-fr 09:00-17:00; sa 09:00-16:00'),
    hours_note: 'Samstags ab 13 Uhr gewerbliche Anlieferungen nur nach vorheriger Anmeldung. An Feiertagen sowie Rosenmontag, Ostersamstag, Heiligabend und Silvester geschlossen.',
    hazardous: true, limits: 'Schadstoffe von Privatanlieferern kostenfrei in haushaltsüblichen Mengen bis ca. 25 kg.',
    fees: [{ item: 'Schadstoffe aus Haushalten (bis ca. 25 kg)', price: 'kostenlos' }],
    phone: '02151 582 180',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-02-08': 0 }), exceptions_source_url: src,
    source_url: src }),
];
