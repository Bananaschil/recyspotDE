import { H, X, L, A } from '../lib.mjs';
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
      { item: 'Restmüll mit Pkw / Zweirad oder zu Fuß', price: '€ 20,00 / € 7,00 pro Anlieferung' },
      { item: 'Asbestzement mit Pkw / Zweirad', price: '€ 20,00 / € 7,00 pro Anlieferung; Big Bag klein € 14,00, groß € 20,00' },
      { item: 'Altholz mit Pkw / Zweirad', price: '€ 8,00 / € 3,00 pro Anlieferung' },
      { item: 'Bauschutt mit Pkw / Zweirad', price: '€ 12,00 / € 5,00 pro Anlieferung' },
      { item: 'Erdaushub mit Pkw / Zweirad', price: '€ 5,00 / € 2,00 pro Anlieferung' },
      { item: 'Baumwurzeln mit Pkw', price: '€ 12,00 pro Anlieferung' },
      { item: 'Lkw, Kleinbus, Kombi mit Kleinbusaufbau, Pkw-Anhänger: Restmüll bis 200 kg / darüber', price: '€ 26,00 pro Anlieferung / € 235,00 pro t' },
      { item: 'dito: Asbestzement, Altholz, Bauschutt, Erdaushub, Baumwurzeln über 200 kg', price: '€ 220 / € 65 / € 100 / € 15 / € 120 pro t' },
    ],
    fees_source_url: 'https://www.bee-emden.de/abfall/gebuehren/',
    access: 'Grünabfall per Pkw/Zweirad gebührenfrei nur für Emder Bürger; Bauschutt nur von Emder Privathaushalten, nicht von Gewerbebetrieben.',
    accepts: A({
      elektrisch: 'gebührenfrei', lampen: 'Energiesparlampen, Leuchtstoffröhren gebührenfrei', kca: 'Farben, Lacke, Lösemittel, PU-Schaumdosen, Säuren, Pestizide gebührenfrei', batterijen: 'gebührenfrei',
      papier: 'gebührenfrei', metaal: 'gebührenfrei', pmd: 'Gelbe Säcke gebührenfrei', glas: 'Behälterglas gebührenfrei',
      'grof-restafval': 'gegen Gebühr', restafval: 'Pkw € 20,00 pro Anlieferung', hout: 'nicht kontaminiert, max. 1,50 m Kantenlänge; Pkw € 8,00', vlakglas: 'Fensterglas, Fensterrahmen gegen Gebühr',
      asbest: 'nur in Big Bags; Pkw € 20,00', mineralwolle: 'in Big Bags, haushaltsübliche Mengen bis 1 m³', piepschuim: 'gegen Gebühr', folie: 'Siloplane gegen Gebühr',
      tuinafval: 'mit Pkw oder Zweirad für Emder Bürger gebührenfrei', grond: 'Bodenaushub ohne Verunreinigungen; Pkw € 5,00', puin: 'nur Emder Privathaushalte; Pkw € 12,00', boomstronken: 'Baumwurzeln € 12,00',
    }),
    accepts_source_url: src,
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    limits: 'Holz bis max. 1,50 m Kantenlänge; Glas-/Steinwolle nur haushaltsübliche Kleinmengen bis 1 m³; Bauschutt nur von Emder Privathaushalten (Pkw, auch mit Anhänger).',
    exceptions: X({ '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.bee-emden.de/aktuelles/kuechenabfallannahme-barenburg-1712-311226-geschlossen-entsorgungszentrum-und-gruenschnittannahme-4-polderweg-2-januar-2027-geschlossen/',
    notes: ['Asbestzement und Mineralwolle staubdicht in Big Bags (vor Ort erhältlich).'],
    source_url: src }),
];
