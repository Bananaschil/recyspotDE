import { H, X, L, A } from '../lib.mjs';
// Entsorgungsbetriebe Lübeck (EBL): 3 Wertstoffhöfe, read 2026-12-08.
const base = 'https://www.entsorgung.luebeck.de/privatkunden/wertstoffhoefe/';
const common = {
  kreis: '01003', city: 'Lübeck', operator: 'Entsorgungsbetriebe Lübeck', appointment: 'none',
  access: 'Für Abfälle aus Lübecker Privathaushalten und anderen Lübecker Herkunftsbereichen.',
  hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
  alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), period: { from: '04-01', to: '10-31' } }],
  fees: [
    { item: 'Sperrmüll', price: '2 Anlieferungen pro Haushalt und Jahr kostenlos (Anrechnung auf Abholung); sonst € 6,50 je angef. 0,5 m³' },
    { item: 'Altglas, Altkleider, Metall, Papier/Pappe, Elektrogeräte, Verpackungen (Gelber Sack)', price: 'kostenlos' },
    { item: 'Sonderabfälle (bis 10 Liter)', price: 'kostenlos' },
    { item: 'Baum- und Strauchschnitt', price: 'kostenlos' },
    { item: 'Gartenabfälle (Rasen, Laub)', price: '€ 2,80 je angef. 0,5 m³' },
    { item: 'Altholz mit Holzschutzmitteln', price: '€ 6,50 je angef. 0,5 m³' },
    { item: 'Bauschutt und Baumischabfälle', price: '€ 6,50 je angef. 0,5 m³' },
    { item: 'Trockener Restabfall', price: '€ 5,50 je angef. 60 Liter' },
  ],
  fees_source_url: base + 'index.html',
  limits: 'Sperrmüll und Gartenabfälle max. 3 m³ pro Anlieferung; Bauschutt und behandeltes Altholz max. 1 m³ pro Anlieferung; Sonderabfälle bis 10 Liter.',
  phone: '0451 707600', hazardous: true,
  accepts: A({
    glas: 'Hohlglas, kostenlos', textiel: 'kostenlos', 'c-hout': 'behandelt: € 6,50 je angef. 0,5 m³ (max. 1 m³)', metaal: 'kostenlos', papier: 'kostenlos',
    puin: '€ 6,50 je angef. 0,5 m³ (max. 1 m³)', 'bouw-sloopafval': '€ 6,50 je angef. 0,5 m³ (max. 1 m³)', cd: 'kostenlos', cartridges: 'kostenlos',
    elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', tuinafval: 'Baum- und Strauchschnitt kostenlos; Rasen, Laub € 2,80 je angef. 0,5 m³',
    restafval: 'trocken: € 5,50 je angef. 60 Liter', kca: 'bis 10 Liter kostenlos', altolie: 'als Sonderabfall bis 10 Liter',
    'grof-restafval': '2-mal im Jahr kostenlos, sonst € 6,50 je angef. 0,5 m³ (max. 3 m³)', pmd: 'Gelber Sack, kostenlos',
  }),
  accepts_source_url: base + 'index.html',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: base + 'index.html',
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
};
const hof = (site, name, address, district, extra = {}) => L({ ...common, site, name, address, ...(district ? { district } : {}), source_url: base + `wertstoffhof_${site}.html`, ...extra });
export default [
  hof('mitte', 'Wertstoffhof Mitte', 'Posener Straße 25, 23554 Lübeck'),
  hof('herrenwyk', 'Wertstoffhof Herrenwyk', 'Möllerung 8, 23569 Lübeck', 'Herrenwyk'),
  hof('niemark', 'Wertstoffhof Niemark', 'Raabrede, 23560 Lübeck', 'Niemark', { notes: ['Mehr als 3 Elektro-Großgeräte nur hier.'] }),
];
