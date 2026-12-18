import { H, X, L } from '../lib.mjs';
// KreisAbfallWirtschaft Landkreis Hameln-Pyrmont (KAW): ein zentraler Entsorgungspark.
const src = 'https://kaw.hameln-pyrmont.de/Standorte/Entsorgungspark/';
export default [
  L({ kreis: '03252', city: 'Hameln', site: 'entsorgungspark', name: 'Entsorgungspark Hameln', operator: 'KreisAbfallWirtschaft Landkreis Hameln-Pyrmont (KAW)',
    address: 'Zum Sachsengrund 15, 31789 Hameln', location_hint: 'An der Kreisstraße 60 zwischen Afferde und Hilligsfeld; Zufahrt ausgeschildert.',
    appointment: 'none', phone: '05151 9561-11',
    hours: H('mo-fr 14:00-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'Sommer (15. März bis 31. Oktober)', hours: H('mo-fr 14:00-17:00; sa 08:00-12:30'), period: { from: '03-15', to: '10-31' } }],
    hours_note: '2026 geschlossen an Karsamstag, 02.05., 24.12., 31.12. und an gesetzlichen Feiertagen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
    payment: 'Bargeldlose Zahlung (EC) am Wertstoffplatz möglich.',
    notes: ['Alle haushaltsüblichen Wertstoffe, Sperrmüll und Grünschnitt; keine Schadstoffe (dafür eigene Schadstoffsammelstellen).'],
    fees_source_url: 'https://kaw.hameln-pyrmont.de/Service/Geb%C3%BChren/Entsorgungspark/',
    source_url: src }),
];
