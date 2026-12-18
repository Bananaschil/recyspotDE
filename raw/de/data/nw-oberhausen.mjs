import { H, L, A } from '../lib.mjs';
const src = 'https://www.wbo-online.de/abfallentsorgung/wertstoffhof-und-gabelstrasse-zum-ravenhorst/';
const common = {
  kreis: '05119', city: 'Oberhausen', operator: 'WBO Wirtschaftsbetriebe Oberhausen GmbH', appointment: 'none',
  hours: H('mo-fr 09:00-16:30; sa 08:00-15:00'), hours_note: 'Das Gelände muss bis zur Schließzeit verlassen sein.',
  access: 'Nur für Bürgerinnen und Bürger aus Oberhausen.', fees_source_url: 'https://www.wbo-online.de/preisliste/', source_url: src, accepts_source_url: 'https://www.wbo-online.de/preisliste/',
  phone: '0208 857830', checked_at: '2026-12-18', none: ['exceptions', 'holidays'],
  limits: 'Kostenfreie Annahme nur in haushaltsüblichen Mengen; Grünschnitt: Äste bis 15 cm Durchmesser, keine Grasnarben mit Erde und keine großen Wurzeln.',
};
const fees = [
  { item: 'Sperrmüll, Bauschutt, Grünschnitt, Folien/Styropor (haushaltsübliche Mengen), Elektroschrott, Papier, Schrott, viele Haushaltsschadstoffe (Oberhausener)', price: 'kostenlos' },
  { item: 'Hausmüll: bis 60 l / Sack 120 l / Pkw / Kombi / Anhänger', price: '€ 2,00 / € 5,00 / € 10,00 / € 25,00 / € 145,00' },
  { item: 'Altholz A2/A3: Kleinmenge / Pkw / Kombi / Anhänger / Transporter', price: '€ 5,00 / € 20,00 / € 33,00 / € 42,00 / € 82,00' },
  { item: 'Altholz A4: Kleinmenge / Pkw / Kombi / Anhänger', price: '€ 21,00 / € 37,00 / € 73,00 / € 173,00' },
  { item: 'Baumischabfälle: Kleinmenge / Pkw / Kombi / Anhänger / Transporter', price: '€ 18,00 / € 52,00 / € 105,00 / € 250,00 / € 365,00' },
  { item: 'Boden und Steine: Kleinmenge / Pkw / Kombi / Anhänger / Transporter', price: '€ 4,00 / € 11,00 / € 28,00 / € 43,00 / € 72,00' },
  { item: 'Dämmmaterial (luftdicht in durchsichtigen Säcken): 120-l-Sack / Pkw / Kombi', price: '€ 30,00 / € 69,00 / € 154,00' },
  { item: 'Asbest (luftdicht verpackt): Kleinmenge / Pkw / Kombi', price: '€ 25,00 / € 79,00 / € 187,00' },
  { item: 'Teerhaltige Abfälle, Teerpappe: Kleinmenge / Pkw / Kombi', price: '€ 20,00 / € 47,00 / € 87,00' },
  { item: 'Reifen Pkw ohne / mit Felge; Lkw ohne / mit Felge; Roller', price: '€ 5,50 / € 9,00; € 14,50 / € 27,50; € 3,50' },
  { item: 'Altakten: Kleinmenge / Pkw / Kombi', price: '€ 4,00 / € 31,00 / € 64,00' },
];
export default [
  L({ ...common, site: 'wertstoffhof', name: 'WBO-Wertstoffhof', address: 'Buschhausener Straße 142, Oberhausen', payment: 'Nur Kartenzahlung (EC-Karte), keine Barzahlung', hazardous: true, fees,
    accepts: A({ 'grof-restafval': 'kostenlos für Oberhausener', matrassen: 'als Sperrmüll, kostenlos', tapijt: 'als Sperrmüll, kostenlos', puin: 'haushaltsübliche Mengen kostenlos', tuinafval: 'haushaltsübliche Mengen kostenlos', folie: 'haushaltsübliche Mengen kostenlos', piepschuim: 'Verpackungsstyropor kostenlos', pmd: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', papier: 'kostenlos', metaal: 'kostenlos',
      restafval: 'ab € 2,00 (bis 60 l)', hout: 'A2/A3 ab € 5,00', 'c-hout': 'A4 ab € 21,00', 'bouw-sloopafval': 'Baumischabfälle ab € 18,00', gips: 'im Baumischabfall, ab € 18,00', grond: 'ab € 4,00', mineralwolle: 'luftdicht verpackt, € 30,00 je 120-l-Sack', asbest: 'luftdicht verpackt, ab € 25,00', dakleer: 'teerhaltig, ab € 20,00', banden: 'Pkw € 5,50 ohne / € 9,00 mit Felge', kca: 'haushaltsübliche Mengen, meist kostenlos', batterijen: 'kostenlos, auch Lithium-Batterien über 500 g', altolie: 'kostenlos' }),
    notes: ['Es werden alle Abfallarten angenommen, z. B. Sperrmüll, Farben und Lacke, Kühlgeräte; auch Lithium-Batterien über 500 g.', 'Stoßzeit 9-11 Uhr möglichst meiden.', 'Kostenpflichtige Entsorgung laut Preisliste.'] }),
  L({ ...common, site: 'gabelstrasse', name: 'Annahmestelle Gabelstraße / Zum Ravenhorst', address: 'Gabelstraße / Zum Ravenhorst, Oberhausen', hazardous: false,
    fees: [{ item: 'Sperrmüll, Bauschutt, Grünschnitt (haushaltsübliche Mengen), Papier, Altkleider, Metallschrott, Glas (Oberhausener)', price: 'kostenlos' }], none: ['exceptions', 'holidays', 'payment'],
    accepts: A({ 'grof-restafval': 'kostenlos', puin: 'kostenlos', tuinafval: 'kostenlos', papier: 'kostenlos', textiel: 'kostenlos', metaal: 'kostenlos', glas: 'kostenlos' }),
    not_accepted: ['restafval', 'kca', 'elektrisch', 'hout'],
    notes: ['Nur Sperrmüll, Bauschutt, Grünschnitt (Äste bis 15 cm Ø), Papier, Altkleider, Metallschrott und Glas.'] }),
];
