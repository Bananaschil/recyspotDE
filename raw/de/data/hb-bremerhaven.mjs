import { H, L, A } from '../lib.mjs';
// Bremerhaven: Entsorgungsbetriebe Bremerhaven (EBB) is the authority; the BEG runs the only Wertstoffhof ("Containerplatz") at the Müll-Heiz-Kraftwerk.
// Deponie Grauer Wall and Richard Bauer (Weißenstein 2) take only Gartenabfall -> not in scope.
const page = 'https://beg-bhv.de/privatpersonen/abfall/wertstoffhof';
export default [
  L({
    kreis: '04012', city: 'Bremerhaven', site: 'containerplatz',
    name: 'Wertstoffhof „Containerplatz“', operator: 'Bremerhavener Entsorgungsgesellschaft (BEG) im Auftrag der Entsorgungsbetriebe Bremerhaven',
    address: 'Zur Hexenbrücke 16, 27570 Bremerhaven',
    hours: H('mo-fr 07:00-18:00; sa 07:00-14:00'),
    appointment: 'none',
    appointment_note: 'Sperrabfall aus Bremerhaven vorher online anmelden; Bewohner des Landkreises Cuxhaven melden Sperrabfall an der Waage des Müll-Heiz-Kraftwerks an.',
    appointment_url: 'https://beg-bhv.de/privatpersonen/abfall/sperrabfall',
    access: 'Für Privatpersonen aus der Stadt Bremerhaven und dem Landkreis Cuxhaven. Keine Fußgänger und Radfahrer.',
    serves: ['03352'],
    fees: [
      { item: 'Sperrabfall, Gelbe Säcke, Papier, Elektroaltgeräte, Lampen, Batterien, Schrott', price: 'kostenlos' },
      { item: 'Restabfall (Bremerhaven)', price: '€ 5,00 pauschal bis 1 m³' },
      { item: 'Restabfall (Landkreis Cuxhaven)', price: '€ 10,00 bis 0,5 m³' },
    ],
    fees_source_url: page,
    limits: 'Bis eine Kofferraumladung. Größere Mengen, Anhänger und Gewerbeabfälle: Bedingungen an der Waage des Müll-Heiz-Kraftwerks erfragen.',
    phone: '0471 186-560',
    accepts: A({ restafval: 'Bremerhaven: € 5,00 pauschal bis 1 m³; Landkreis Cuxhaven: € 10,00 bis 0,5 m³', 'grof-restafval': 'kostenlos, vorher anmelden', pmd: 'Gelbe Säcke, kostenlos', papier: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', batterijen: 'Haushaltsbatterien, kostenlos', cd: 'kostenlos', metaal: 'Schrott, kostenlos' }),
    accepts_source_url: page,
    not_accepted: ['kca', 'banden'], hazardous: false,
    none: ['payment', 'exceptions', 'holidays'],
    checked_at: '2026-12-18',
    notes: ['Keine Schadstoffe (Schadstoffmobil), keine Flüssigkeiten, keine Altreifen.'],
    source_url: 'https://beg-bhv.de/kontakt',
  }),
];
