import { H, X, L } from '../lib.mjs';
// Kreis Paderborn: Stadt Paderborn (ASP) runs 2 Recyclinghöfe for Paderborn + Bad Lippspringe; the Kreis (A.V.E.) runs Entsorgungszentrum Alte Schanze for everyone.
// Other Städte/Gemeinden only have Bauhof drop-offs for Grünschnitt / Elektro-Kleingeräte (out of scope).
const k = '05774';
const asp = 'https://www.paderborn.de/microsite/asp/abfallentsorgung/Recyclinghoefe_Paderborn.php';
const common = { kreis: k, city: 'Paderborn', operator: 'Abfallentsorgungs- und Stadtreinigungsbetrieb Paderborn (ASP)', appointment: 'none', checked_at: '2026-12-16',
  access: 'Nur Abfälle aus Paderborner und Bad Lippspringer Privathaushalten sowie von Paderborner Kleingewerbe mit ASP-Behältern.',
  limits: 'Max. eine Kofferraumladung (1 m³) pro Tag; bei Überschreitung keine Teilentladung. Pkw-Anhänger erlaubt.',
  fees: [
    { item: 'Altpapier, Grünschnitt, Altglas, Altholz (ohne Schadstoffe), Altkleider, Altmetall, Elektroaltgeräte, Batterien, Lampen, Wertstoffe', price: 'kostenlos' },
    { item: 'Restabfall Einzelteil (max. 70x70x100 cm) bzw. Sack', price: '€ 5,00' },
    { item: 'Kofferraumladung Restabfall Limousine / Kombi / Transporter 2,8 t', price: '€ 14,00 / € 21,00 / € 44,00' },
    { item: 'Matratze', price: '€ 10,00 pro Stück' },
    { item: 'Pkw-Reifen mit oder ohne Felge (max. 4)', price: '€ 3,00 pro Stück' },
  ],
  fees_source_url: asp, phone: '05251 88-11710', source_url: asp };
export default [
  L({ ...common, district: 'Talle', site: 'an-der-talle', name: 'ASP Recyclinghof An der Talle', address: 'An der Talle 21, 33102 Paderborn',
    hours: H('mo-fr 07:00-18:30; sa 08:00-15:00'), hazardous: true,
    hours_note: 'Samstags letzte Einfahrt 14:50 Uhr.',
    payment: 'Seit 01.12.2026 nur bargeldlos (Kennzeichenerkennung).',
    exceptions: X({ '2026-12-24': '13:00', '2026-12-31': '13:00' }), exceptions_source_url: asp,
    notes: ['Schadstoffsammelstelle: schadstoffhaltige Abfälle in haushaltsüblichen Mengen und Altfette nur hier.', 'Buchsbaum und größere Mengen Fallobst nur am Entsorgungszentrum Alte Schanze.'],
    lat: 51.7495908, lng: 8.7505346 }),
  L({ ...common, site: 'driburger-strasse', name: 'ASP Recyclinghof Driburger Straße', address: 'Driburger Straße 310, 33100 Paderborn',
    hours: H('mo-fr 12:30-18:30; sa 08:00-15:00'),
    hours_note: 'Samstags letzte Einfahrt 14:50 Uhr.',
    exceptions: X({ '2026-12-21': 0, '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: asp,
    lat: 51.7179565, lng: 8.8168579 }),
  L({ kreis: k, city: 'Paderborn', district: 'Elsen', site: 'alte-schanze', name: 'Entsorgungszentrum „Alte Schanze“', operator: 'A.V.E. Abfallverwertungs- und Entsorgungsbetrieb Kreis Paderborn (Eigenbetrieb)',
    address: 'Entsorgungszentrum „Alte Schanze“, 33106 Paderborn',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), appointment: 'none', hazardous: true, checked_at: '2026-12-16',
    hours_note: 'Sonderabfälle (Gefahrstoffe) nur Mo–Fr 08:00–16:00 und Sa 08:00–12:00. An Brückentagen geöffnet.',
    payment: 'Bar- und Kartenzahlung.', phone: '05251 1812-0',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://www.ave-kreis-paderborn.de/anfahrtsweg-oeffnungszeiten-2/',
    notes: ['Annahme aller Arten häuslicher Abfälle (Rest-, Sperrmüll, Grünabfall, Papier, Altholz, Metall, Elektrogeräte, Schadstoffkleinmengen) für Bürger aus dem ganzen Kreis.', 'Samstags keine Lkw-Anlieferungen über 3,5 t für Bodenaushub und Bauschutt.'],
    source_url: 'https://www.ave-kreis-paderborn.de/anfahrtsweg-oeffnungszeiten-2/' }),
];
