import { H, L } from '../lib.mjs';
const base = 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-mannheim/abfallwirtschaft/recyclinghoefe/';
const feesUrl = 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-mannheim/abfallwirtschaft/abfallgebuehren/gebuehren-auf-den-recyclinghoefen';
const fees = [
  { item: 'Wertstoffe, Elektrogeräte, Problemstoffe (haushaltsübliche Mengen)', price: 'kostenlos' },
  { item: 'Sperrmüll bis 0,5 m³', price: '7,60 € pauschal' },
  { item: 'Sperrmüll bis 4 m³ pro Tag', price: '15,20 € / m³' },
  { item: 'Brennbare Baureststoffe bis 0,5 m³', price: '7 € pauschal' },
  { item: 'Brennbare Baureststoffe bis 1 m³', price: '14 € / m³' },
  { item: 'Mineralische Baureststoffe bis 120 Liter', price: '7 € pauschal' },
  { item: 'Mineralische Baureststoffe bis 240 Liter', price: '15 € pauschal' },
  { item: 'Autoreifen (max. 10 Stück)', price: '6 € / Stück' },
];
const common = {
  kreis: '08222', city: 'Mannheim', appointment: 'none', hazardous: true, fees, fees_source_url: feesUrl,
  access: 'Bei der Anlieferung besteht Nachweispflicht (Herkunft aus Mannheim).',
  payment: 'Kartenzahlung möglich',
  hours_note: 'Letzte Einfahrt 15:45 Uhr.',
};
export default [
  L({
    ...common, site: 'morchhof', district: 'Neckarau', name: 'Recyclinghof Im Morchhof', operator: 'Stadt Mannheim, Stadtraumservice',
    address: 'Im Morchhof 37, 68199 Mannheim', hours: H('mo-sa 08:00-15:45'),
    limits: 'Sperrmüll max. 4 m³; größere Mengen nur am ABG-Recyclinghof. Grünschnitt bis 1 m³.',
    notes: [
      'Angenommen werden u. a. Altglas, Altholz, Altkleider, Papier, Altreifen, Batterien, kleine Mengen Baureststoffe, Elektrogeräte, Lampen, Kühlschränke, Leichtverpackungen, Medikamente, Metall, Problemstoffe und Sperrmüll.',
      'Grünschnitt von März bis November kostenlos an der ausgelagerten Annahmestelle Im Morchhof 47.',
    ],
    lat: 49.4557338, lng: 8.5092566,
    source_url: base + 'recyclinghof-im-morchhof',
  }),
  L({
    ...common, site: 'abg-friesenheimer-insel', district: 'Friesenheimer Insel', name: 'ABG-Recyclinghof Friesenheimer Insel', operator: 'ABG im Auftrag der Stadt Mannheim',
    address: 'Max-Born-Straße 28, 68169 Mannheim', hours: H('mo 13:00-15:45; di-sa 08:00-15:45'),
    appointment_note: 'Samstags Anlieferung größerer Mengen (über 4 m³ Abfall oder über 1 m³ brennbare Baureststoffe) nur mit Termin.',
    appointment_url: 'https://www.abg-terminbuchung.de/',
    notes: [
      'Angenommen werden u. a. Altglas, Altholz, Altkleider, Papier, Autoreifen, Batterien, Baureststoffe, Elektrogeräte, Lampen, Kühlschränke, Leichtverpackungen, Medikamente, Metall, Problemstoffe und Sperrmüll (auch größere Mengen, nach Verwiegung).',
      'Grünschnitt nicht hier, sondern am ABG-Kompostplatz (Ölhafenstraße).',
    ],
    source_url: 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-service-oeffentlicher-raum/abfallwirtschaft-abfallberatung/recyclinghoefe/abg-recyclinghof-friesenheimer-insel',
  }),
];
