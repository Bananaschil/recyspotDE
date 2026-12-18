import { H, X, L } from '../lib.mjs';
// Stadt Emden: Entsorgungszentrum Eichstraße (with Sondermüllannahmestelle), BEE Bau- und Entsorgungsbetrieb Emden.
// Grünschnittannahme 4. Polderweg / Klärwerk Larrelt (Grüngut only) not listed.
const src = 'https://www.bee-emden.de/abfall/privatanlieferung/';
export default [
  L({ kreis: '03402', city: 'Emden', site: 'eichstrasse', name: 'Entsorgungszentrum Eichstraße', operator: 'BEE Bau- und Entsorgungsbetrieb Emden',
    address: 'Eichstraße, Emden', phone: '04921 - 87-5016',
    hours: H('mo-fr 08:00-12:30,13:00-17:00; sa 08:00-12:30'), appointment: 'none', hazardous: true,
    fees: [
      { item: 'Elektrogeräte, Sonderabfälle (Farben, Lacke, Lösemittel, PU-Schaumdosen, Laugen, Säuren, Pestizide, Batterien), Altpapier, Metalle, Gelbe Säcke, Behälterglas', price: 'kostenlos' },
      { item: 'Laub-, Gras- und Grünschnitt mit Pkw, Zweirad oder zu Fuß', price: '€ 0,00 pro Anlieferung' },
      { item: 'Grünschnitt mit sonstigen Fahrzeugen bis 200 kg / über 200 kg', price: '€ 9,00 pro Anlieferung / € 85,00 pro t' },
      { item: 'Sperrmüll, Restabfall, Bauholz, Fenster, Asbestzement und Mineralwolle (in Big Bags), Styropor, Siloplane, Bodenaushub, Holz, Bauschutt', price: 'gebührenpflichtig' },
    ],
    fees_source_url: src,
    limits: 'Holz bis max. 1,50 m Kantenlänge; Glas-/Steinwolle nur haushaltsübliche Kleinmengen bis 1 m³; Bauschutt nur von Emder Privathaushalten (Pkw, auch mit Anhänger).',
    exceptions: X({ '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.bee-emden.de/aktuelles/kuechenabfallannahme-barenburg-1712-311226-geschlossen-entsorgungszentrum-und-gruenschnittannahme-4-polderweg-2-januar-2027-geschlossen/',
    notes: ['Asbestzement und Mineralwolle staubdicht in Big Bags (vor Ort erhältlich).'],
    source_url: src }),
];
