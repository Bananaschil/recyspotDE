import { H, L } from '../lib.mjs';
// Stadt Delmenhorst: two Abfall-Annahmestellen run for the city by Abfallwirtschaft Delmenhorst GmbH (ADG).
const src = 'https://www.delmenhorst.de/leben/umwelt/abfallentsorgung/haushalte/annahmestellen.php';
const common = {
  kreis: '03401', city: 'Delmenhorst', operator: 'Abfallwirtschaft Delmenhorst GmbH (ADG)', appointment: 'none', phone: '(04221) 1276-4000',
  access: 'Nur für private Haushalte; keine gewerblichen Anlieferungen (Ausnahme: haushaltsübliche Elektroaltgeräte aus Betrieben).',
  hazardous: true,
  fees: [{ item: 'Gartenabfall, gemischter Baustellenabfall, Restabfall, Sperrmüll', price: 'gebührenpflichtig' }],
  fees_source_url: src,
  limits: 'Gartenabfall max. 6 m³; gemischter Baustellenabfall max. 4 m³.',
  source_url: src,
};
const notes = ['Angenommen werden u. a. Altfarben/-lacke, Spraydosen, Altglas, Altpapier, Altmetall, Altöl, Altmedikamente, Batterien, CDs/DVDs, Korken, Pkw-Altreifen ohne Felgen, PU-Schaumdosen, Textilien.', 'Sperrmüll-Anforderungskarten, Qualitätskompost und Sägespäne erhältlich.'];
export default [
  L({ ...common, site: 'lemwerderstrasse', name: 'Abfall-Annahmestelle Lemwerderstraße', address: 'Lemwerderstraße 26, Delmenhorst',
    location_hint: 'Einmündung Höhe Nordenhamer Straße.',
    hours: H('mo-fr 12:00-18:00; sa 09:00-16:00'),
    notes: [...notes, 'Elektrogeräte, Lampen und mineralischer Bauschutt nur an der Steller Straße.'] }),
  L({ ...common, site: 'steller-strasse', name: 'Abfall-Annahmestelle Steller Straße (Rückkonsumzentrum)', address: 'Steller Straße 36, Delmenhorst',
    hours: H('mo-fr 09:00-18:00; sa 09:00-16:00'),
    notes: [...notes, 'Nur hier: Elektro-Groß- und Kleingeräte, Energiesparlampen/Leuchtstoffröhren, mineralischer Baustellenabfall (max. 4 m³, gebührenpflichtig), Ölradiatoren, Brandschutztüren, Asbest/KMF, Nachtspeicheröfen, E-Bike-/E-Scooter-Akkus.'] }),
];
