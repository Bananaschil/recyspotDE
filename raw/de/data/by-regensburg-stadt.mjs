import { H, L, X } from '../lib.mjs';
const src = 'https://www.regensburg.de/leben/umwelt/abfall-und-recycling/recyclinghof';
export default [
  L({
    kreis: '09362', city: 'Regensburg', site: 'recyclinghof', name: 'Städtischer Recyclinghof Regensburg',
    operator: 'Stadt Regensburg, Amt für Kreislaufwirtschaft, Stadtreinigung und Flottenmanagement',
    address: 'Markomannenstraße 3, 93053 Regensburg',
    hours: H('di-fr 08:00-12:00,13:00-17:30; sa 09:00-13:00'),
    hours_note: 'Einfahrt nur bis 11:45 und 17:15 Uhr (Samstag bis 12:45 Uhr); danach schließt der Entladebereich und das Gelände muss verlassen werden.',
    access: 'Für Bürgerinnen und Bürger der Stadt Regensburg.',
    phone: '0941 507-1702',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll, Problemmüll, Wertstoffe (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Restmüll', price: '5,50 € pro 100 l' },
      { item: 'Bauschutt (bis ca. 250 l)', price: '5,00 € pro Anlieferung' },
      { item: 'Gipskartonplatten, Leichtbetonsteine (bis ca. 250 l)', price: '9,00 € pro Anlieferung' },
    ],
    fees_source_url: src,
    limits: 'Bauschutt und Gipskarton nur in Kleinmengen bis ca. 250 l (Pkw-Kofferraum); Problemmüll nur in haushaltsüblichen Mengen.',
    exceptions: X({ '2026-12-11': '12:00', '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: src,
    notes: ['Flohmarkt des Recyclinghofs: Mittwoch bis Freitag 9:00–11:30 und 13:30–15:00 Uhr.'],
    source_url: src,
  }),
];
