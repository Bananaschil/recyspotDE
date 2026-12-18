import { H, L } from '../lib.mjs';
// awb Abfallwirtschaftsbetrieb Landkreis Uelzen: Wertstoffhof Oldenstadt and Entsorgungszentrum Borg.
const common = { kreis: '03360', operator: 'awb Abfallwirtschaftsbetrieb Uelzen', appointment: 'none', hazardous: true, payment: 'Bar oder mit EC-Karte.' };
export default [
  L({ ...common, city: 'Uelzen', district: 'Oldenstadt', site: 'oldenstadt', name: 'Wertstoffhof Oldenstadt', address: 'Wendlandstr. 8, 29525 Uelzen OT Oldenstadt',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    hours_note: 'Am Donnerstag, 17.12.2026 öffnet der Wertstoffhof erst um 10:00 Uhr.',
    access: 'Haushalte und Kleingewerbetreibende.',
    limits: 'Max. 3 m³ pro Anlieferung; nur Fahrzeuge/Gespanne bis 3,5 t Gesamtgewicht. Größere Mengen im Entsorgungszentrum Borg.',
    fees: [
      { item: 'Bau- und Abbruchabfälle, gemischte Siedlungsabfälle, Restmüll, Sperrmüll', price: '€ 6,00 je 0,25 m³' },
      { item: 'Bauschutt/Bodenaushub', price: '€ 10,00 je 0,25 m³' },
      { item: 'Grünabfälle', price: '€ 2,00 je 0,25 m³' },
      { item: 'Holz unbelastet', price: '€ 3,00 je 0,25 m³' },
      { item: 'Sonderabfälle aus Haushalten (ohne Rücknahmesystem)', price: 'kostenlos' },
      { item: 'Altöl', price: '€ 0,50 je angefangener Liter' },
    ],
    fees_source_url: 'https://awb.uelzen.de/standort-oldenstadt/#gebuehren_ol',
    source_url: 'https://awb.uelzen.de/standort-oldenstadt/' }),
  L({ ...common, city: 'Rosche', district: 'Borg', site: 'borg', name: 'Entsorgungszentrum Borg', address: 'Deponiestr. 10, 29571 Rosche', phone: '0581 / 82-881',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    hours_note: 'Annahmeschluss für Selbstanlieferer 30 Minuten vor Ende der Öffnungszeit. Am Donnerstag, 17.12.2026 öffnet die Anlage erst um 10:00 Uhr.',
    fees: [
      { item: 'Rest- und Sperrmüll, Baustellenabfälle', price: '€ 19,00 pauschal unter 200 kg; ab 200 kg € 190,00/t' },
      { item: 'Pflanzliche Abfälle', price: '€ 4,00 pauschal unter 200 kg; ab 200 kg € 40,00/t' },
      { item: 'Altholz unbelastet', price: '€ 7,00 pauschal unter 200 kg; ab 200 kg € 70,00/t' },
      { item: 'Boden und Steine (unbelastet), Bauschutt', price: '€ 2,50 pauschal unter 200 kg; ab 200 kg € 25,00/t' },
      { item: 'Altpapier, Alttextilien, Altmetall, Altglas, Batterien, Elektrogeräte, die meisten Sonderabfälle aus Haushalten', price: 'kostenlos' },
    ],
    fees_source_url: 'https://awb.uelzen.de/entsorgungszentrum-borg/#gebuehren',
    notes: ['Vor dem Entladen am Eingang anmelden; alle Anlieferungen werden gewogen.', 'Altöl, Ölfilter, leere Ölkanister und Bleiakkus sind gebührenpflichtig.'],
    source_url: 'https://awb.uelzen.de/entsorgungszentrum-borg/' }),
];
