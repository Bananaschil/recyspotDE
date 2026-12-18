import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.gsak.de/de/services-fuer-krefeld/wertstoffhof';
export default [
  L({ kreis: '05114', city: 'Krefeld', district: 'Linn', site: 'bruchfeld', name: 'Wertstoffhof Krefeld', operator: 'GSAK Gesellschaft für Stadtreinigung und Abfallwirtschaft Krefeld mbH',
    address: 'Bruchfeld 33, 47809 Krefeld-Linn', location_hint: 'Zufahrt über die Idastraße.', appointment: 'none',
    hours: H('mo-fr 09:00-17:00; sa 09:00-16:00'),
    hours_note: 'Samstags ab 13 Uhr gewerbliche Anlieferungen nur nach vorheriger Anmeldung. An Feiertagen sowie Rosenmontag, Ostersamstag, Heiligabend und Silvester geschlossen.',
    hazardous: true, limits: 'Schadstoffe von Privatanlieferern kostenfrei in haushaltsüblichen Mengen bis ca. 25 kg.',
    fees: [{ item: 'Schadstoffe aus Haushalten (bis ca. 25 kg)', price: 'kostenlos' }],
    phone: '02151 582 180',
    accepts: A({ glas: 'Flaschenglas', kurk: 'Naturkorken', pmd: '', papier: '', textiel: '', metaal: '', elektrisch: '', tuinafval: 'bis 1 m³', 'bouw-sloopafval': '', 'grof-restafval': '', restafval: '', banden: '', hout: 'unbehandelt', puin: '', grond: 'Bodenaushub', kca: 'Privatanlieferer bis ca. 25 kg kostenlos' }),
    accepts_source_url: src, holidays: 'closed', none: ['payment', 'access'], checked_at: '2026-12-18',
    notes: ['Entgelt für kostenpflichtige Abfälle wird bei der Einfahrt je nach Menge genannt.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-02-08': 0, '2027-03-27': 0 }), exceptions_source_url: src,
    source_url: src }),
];
