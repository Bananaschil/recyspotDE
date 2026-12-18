import { H, L } from '../lib.mjs';
// Abfallwirtschaft Landkreis Neuwied AöR: three Wertstoffhöfe with identical hours.
const SRC = 'https://www.abfall-nr.de/richtig-entsorgen/wertstoffhoefe/standorte-und-oeffnungszeiten';
const fee = (s) => `https://www.abfall-nr.de/images/downloads/wertstoffhoefe/gebührenaushang-2022-_-${s}-_-05.2022.pdf`;
const hof = (city, site, address, extra = {}) => L({
  kreis: '07138', city, site, name: `Wertstoffhof ${city}`, operator: 'Abfallwirtschaft Landkreis Neuwied AöR', address, appointment: 'none',
  hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
  hours_note: 'Annahmeschluss 15 Minuten vor Betriebsende. Abweichungen werden im Abfuhrkalender und unter "News" bekanntgegeben.',
  limits: 'Kleinmengen von max. 2 m³ an Sperrmüll, Grünabfall, Schrott und Bauabfall; Batterien, Altkleider, Korken und CDs in haushaltsüblichen Mengen.',
  fees: [{ item: 'Bauabfall', price: 'kostenpflichtig (siehe Gebührenaushang)' }], fees_source_url: fee(site),
  notes: ['Annahme von Sperrmüll, Grünabfall, Schrott, Bauabfall, Elektronikschrott, Papier und Kartonagen.', 'Problemabfälle nur am Schadstoffmobil zu festen Terminen.'],
  phone: '02631 444111', source_url: SRC, ...extra,
});
export default [
  hof('Neuwied', 'neuwied', 'Stettiner Straße 22, 56564 Neuwied'),
  hof('Linz am Rhein', 'linz', 'Im Dickert, 53545 Linz', { name: 'Wertstoffhof Linz' }),
  hof('Linkenbach', 'linkenbach', 'Deponiestraße (früher Steinstraße), 56317 Linkenbach'),
];
