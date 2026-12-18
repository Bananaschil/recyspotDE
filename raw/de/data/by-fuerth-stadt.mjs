import { H, L } from '../lib.mjs';
// Stadt Fürth, Amt für Abfallwirtschaft: two Recyclinghöfe.
const base = 'https://www.fuerth.de/service-fuerther-rathaus/aemter-von-a-bis-z/detail/';
const common = { kreis: '09563', city: 'Fürth', operator: 'Stadt Fürth, Amt für Abfallwirtschaft', appointment: 'none', access: 'Für Personen, die in Fürth wohnen.' };
export default [
  L({ ...common, site: 'sued', name: 'Recyclinghof Süd', address: 'Karolinenstraße 148, 90763 Fürth', phone: '(0911) 7066-66',
    hours: H('mo-fr 10:00-18:00; sa 09:00-15:00'), lat: 49.465397, lng: 11.006597,
    limits: 'Gartenabfälle nur in kleinen Mengen bis 100 Liter.',
    notes: ['Kein Sonderabfall.', 'Keine Annahme von Kork.'], source_url: base + 'recyclinghof-sued-314729/' }),
  L({ ...common, site: 'atzenhof', district: 'Atzenhof', name: 'Recyclinghof Atzenhof', address: 'Vacher Straße 333, 90768 Fürth', phone: '(0911) 9741260',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-13:00'), lat: 49.509142, lng: 10.965032, hazardous: true,
    payment: 'Bar und EC-Karte',
    limits: 'Keine Fahrzeuge über 3,5 t zulässiges Gesamtgewicht oder über 8 m Gesamtlänge.',
    notes: ['Sonderabfall nur Montag bis Freitag, nicht samstags.', 'Keine Altkleider und CDs.'], source_url: base + 'recyclinghof-atzenhof-314728/' }),
];
