import { H, L } from '../lib.mjs';
// Stadt Oldenburg (Oldb): Abfallwirtschaftsbetrieb (AWB), two Wertstoffannahmestellen.
const base = 'https://www.oldenburg.de/startseite/stadtraum/umwelt/abfall-entsorgung/awb-von-a-bis-z/';
const fees = [
  { item: 'Altkleider, Elektrogeräte, Flaschenglas, Metall, Papier/Pappe, Schadstoffe', price: 'kostenlos' },
  { item: 'Sperrmüll bis 1 m³ / 1 bis 2 m³', price: '€ 8,00 / € 16,00' },
  { item: 'Gartenabfälle bis 0,5 m³ / bis 1 m³ / 1 bis 2 m³', price: '€ 3,00 / € 6,00 / € 12,00' },
  { item: 'Holzabfälle bis 1 m³ / 1 bis 2 m³', price: '€ 8,00 / € 16,00' },
  { item: 'Bauschutt bis 0,2 m³ / bis 1 m³ / 1 bis 2 m³', price: '€ 6,00 / € 30,00 / € 60,00' },
  { item: 'Baustellenabfälle bis 1 m³ / 1 bis 2 m³', price: '€ 30,00 / € 60,00' },
  { item: 'Verpackungsabfälle bis 1 m³ / 1 bis 2 m³', price: '€ 10,00 / € 20,00' },
  { item: 'Erdaushub bis 1 m³ / 1 bis 2 m³', price: '€ 10,00 / € 20,00' },
  { item: 'Pkw-/Motorradreifen / Lkw-Reifen', price: '€ 2,50 / € 5,00 pro Stück' },
];
const common = {
  kreis: '03403', city: 'Oldenburg', operator: 'Stadt Oldenburg, Abfallwirtschaftsbetrieb (AWB)', appointment: 'none', phone: '0441 235-4444',
  hours: H('mo-fr 08:30-12:45,13:30-16:30; sa 08:30-14:00'),
  limits: 'Nur Anlieferungen bis 2 m³; Abfälle getrennt anliefern.',
  payment: 'Bargeldlose Zahlung möglich und bevorzugt.',
  fees_source_url: base + 'wertstoffannahmestelle-neuenwege.html',
};
export default [
  L({ ...common, district: 'Neuenwege', site: 'neuenwege', name: 'Wertstoffannahmestelle Neuenwege', address: 'Barkenweg 6, 26135 Oldenburg',
    hazardous: true, fees,
    notes: ['Gebühren je angefangene Menge der Preisstaffel.', 'Keine Annahme von Asbest.', 'Samstags längere Wartezeiten; Warteampel in der Abfall App OL.'],
    source_url: base + 'wertstoffannahmestelle-neuenwege.html' }),
  L({ ...common, district: 'Langenweg', site: 'langenweg', name: 'Wertstoffannahmestelle Langenweg', address: 'Felix-Wankel-Straße 7, 26125 Oldenburg',
    access: 'Nur Anlieferungen aus dem Stadtgebiet Oldenburg.',
    limits: 'Nur Anlieferungen bis 2 m³; Sperrmüll max. 1 m³ pro Tag und Haushalt.',
    hazardous: true, hours_note: 'Schadstoffe (haushaltsübliche Mengen) nur jeden ersten Mittwoch im Monat.',
    fees: fees.map((f) => (f.item.startsWith('Sperrmüll') ? { item: 'Sperrmüll bis 1 m³ (pro Tag und Haushalt)', price: '€ 8,00' } : f)),
    fees_source_url: base + 'wertstoffannahmestelle-langenweg.html',
    notes: ['Gebühren je angefangene Menge der Preisstaffel.', 'Keine Annahme von Asbest.'],
    source_url: base + 'wertstoffannahmestelle-langenweg.html' }),
];
