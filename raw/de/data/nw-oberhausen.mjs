import { H, L } from '../lib.mjs';
const src = 'https://www.wbo-online.de/abfallentsorgung/wertstoffhof-und-gabelstrasse-zum-ravenhorst/';
const common = {
  kreis: '05119', city: 'Oberhausen', operator: 'WBO Wirtschaftsbetriebe Oberhausen GmbH', appointment: 'none',
  hours: H('mo-fr 09:00-16:30; sa 08:00-15:00'), hours_note: 'Das Gelände muss bis zur Schließzeit verlassen sein.',
  access: 'Nur für Bürgerinnen und Bürger aus Oberhausen.', fees_source_url: 'https://www.wbo-online.de/preisliste/', source_url: src,
};
export default [
  L({ ...common, site: 'wertstoffhof', name: 'WBO-Wertstoffhof', address: 'Buschhausener Straße 142, Oberhausen', payment: 'Nur Kartenzahlung (EC-Karte)', hazardous: true,
    notes: ['Es werden alle Abfallarten angenommen, z. B. Sperrmüll, Farben und Lacke, Kühlgeräte; auch Lithium-Batterien über 500 g.', 'Stoßzeit 9-11 Uhr möglichst meiden.', 'Kostenpflichtige Entsorgung laut Preisliste.'] }),
  L({ ...common, site: 'gabelstrasse', name: 'Annahmestelle Gabelstraße / Zum Ravenhorst', address: 'Gabelstraße / Zum Ravenhorst, Oberhausen',
    notes: ['Nur Sperrmüll, Bauschutt, Grünschnitt (Äste bis 15 cm Ø), Papier, Altkleider, Metallschrott und Glas.'] }),
];
