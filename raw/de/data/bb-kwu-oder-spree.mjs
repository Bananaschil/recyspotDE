import { H, X, L, R } from '../lib.mjs';
// KWU-Entsorgung (Landkreis Oder-Spree): 4 Wertstoffhöfe. All data from the Wertstoffhöfe page.
const src = 'https://www.kwu-entsorgung.de/?page_id=126';
const summer = { from: '03-01', to: '10-31' };
const allX = { '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 };
const common = {
  kreis: '12067',
  operator: 'KWU-Entsorgung (Landkreis Oder-Spree)',
  appointment: 'none',
  access: 'Für Bürger und Kleingewerbetreibende; Gebühren sind bei Anlieferung sofort zu zahlen (keine 200- oder 500-Euro-Scheine).',
  exceptions: X(allX),
  exceptions_source_url: src,
  source_url: src,
  fees_source_url: src,
};
const base = [
  { item: 'Papier/Pappe, Leichtverpackungen, Altkleider, CDs, Tonerkartuschen, PU-Schaumdosen, Kühlschränke, Elektroaltgeräte, Schrott', price: 'kostenlos' },
  { item: 'Sperrmüll aus privaten Haushalten', price: 'kostenlos' },
  { item: 'Restabfall', price: '6,00 € je 0,25 m³ (24,00 € pro m³)' },
  { item: 'Sperrmüll aus Gewerbe', price: '7,50 € je 0,25 m³ (30,00 € pro m³)' },
  { item: 'Grünabfälle', price: '4,00 € je 0,25 m³ (16,00 € pro m³)' },
  { item: 'Gemischte Bau- und Abbruchabfälle', price: '12,00 € je 0,25 m³ (48,00 € pro m³)' },
  { item: 'Baustoffe auf Gipsbasis', price: '7,50 € je 0,25 m³ (30,00 € pro m³)' },
  { item: 'Bauschutt (je nach Kantenlänge)', price: '16,00 € bzw. 17,50 € je 0,25 m³' },
  { item: 'Altreifen Pkw', price: '2,00 € ohne Felge, 4,00 € mit Felge pro Stück' },
];
const extra = [
  { item: 'Dämmmaterial (künstliche Mineralfasern)', price: '9,50 € je 0,25 m³ (38,00 € pro m³)' },
  { item: 'Styropor', price: '23,50 € je 0,25 m³ (94,00 € pro m³)' },
  { item: 'Belastetes Altholz', price: '2,50 € je angefangene 0,25 m³' },
  { item: 'Teerhaltige Produkte', price: '83,00 € je angefangene 0,25 m³' },
  { item: 'Asbest (Mo-Fr 09:00-15:00)', price: '29,50 € je angefangene 0,25 m³' },
];
const weighNote = 'Ab 200 kg wird nach Gewicht abgerechnet (Preise je 1.000 kg laut Annahmekatalog).';
const elNote = 'Mehr als 20 Elektrogeräte vorher anmelden.';
export default [
  L({ ...common, city: 'Beeskow', site: 'wertstoffhof', name: 'Wertstoffhof Beeskow', address: 'Charlottenhof 19, 15848 Beeskow',
    hours: H('mo,di,fr 09:00-12:00,13:00-16:00'),
    alt_hours: [{ label: '1. März bis 31. Oktober', hours: H('mo,fr 09:00-12:00,13:00-16:00; di 09:00-12:00,13:00-17:00'), period: summer }],
    exceptions: X({ '2026-12-23': 0, '2026-12-25': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, ...allX }),
    fees: base, payment: 'Nur Barzahlung', notes: [elNote],
    hours_note: 'Vormittags 09:00-12:00 Uhr ganzjährig, nachmittags je nach Saison. Vom 23. bis 31.12.2026 geschlossen.', checked_at: '2026-12-18' }),
  L({ ...common, city: 'Rietz-Neuendorf', district: 'Alt Golm', site: 'alte-ziegelei', name: 'Wertstoffhof „Alte Ziegelei“ Alt Golm', address: 'Alt Golmer Chaussee 1, 15848 Rietz-Neuendorf OT Alt Golm',
    location_hint: 'An der B168.',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
    hazardous: true, fees: [...base, ...extra], payment: 'Bar oder Karte (bevorzugt Kartenzahlung)',
    notes: ['Stationäre Schadstoffannahme nur Mi 09:00-12:00 und jeden 2. und 4. Samstag im Monat 09:00-12:00.', 'Asbest nur Mo-Fr 09:00-15:00.', weighNote, elNote] }),
  L({ ...common, city: 'Eisenhüttenstadt', site: 'wertstoffhof', name: 'Wertstoffhof Eisenhüttenstadt', address: 'Oderlandstraße 14, 15890 Eisenhüttenstadt',
    hours: H('mo-fr 09:00-16:00'),
    alt_hours: [{ label: '1. März bis 31. Oktober', hours: H('mo,mi-fr 09:00-16:00; di 09:00-17:00'), period: summer }],
    rules: [R('sa 09:00-12:00', { weeks: 'odd' })],
    hours_note: 'Zusätzlich samstags 09:00-12:00 in ungeraden Kalenderwochen.',
    fees: [...base, { item: 'Asbest (Mo-Fr 09:00-15:00)', price: '29,50 € je angefangene 0,25 m³' }], payment: 'Nur Barzahlung',
    notes: ['Asbest nur Mo-Fr 09:00-15:00.', weighNote, elNote] }),
  L({ ...common, city: 'Grünheide (Mark)', district: 'Freienbrink', site: 'freienbrink', name: 'Wertstoffhof Freienbrink', address: 'Heidestraße 4, 15537 Grünheide (Mark) GT Freienbrink',
    hours: H('mo-fr 09:00-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: '1. März bis 31. Oktober', hours: H('mo,mi 09:00-16:00; di,do,fr 09:00-17:00; sa 09:00-12:00'), period: summer }],
    hazardous: true, fees: [...base, ...extra], payment: 'Nur Kartenzahlung',
    notes: ['Stationäre Schadstoffannahme nur Do 09:00-12:00 und jeden 1. und 3. Samstag im Monat 09:00-12:00.', 'Asbest nur Mo-Fr 09:00-15:00.', weighNote, elNote] }),
];
