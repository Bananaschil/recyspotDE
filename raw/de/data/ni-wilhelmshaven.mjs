import { H, X, L } from '../lib.mjs';
// Stadt Wilhelmshaven: Entsorgungszentrum Wilhelmshaven (EZW), run by Wilhelmshavener Entsorgungszentrum und Logistik GmbH (WEL).
const src = 'https://www.wel-whv.de/entsorgungszentrum-wilhelmshaven/anlieferung-von-abfall/';
export default [
  L({ kreis: '03405', city: 'Wilhelmshaven', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Wilhelmshaven (EZW)',
    operator: 'Wilhelmshavener Entsorgungszentrum und Logistik GmbH (WEL)', address: 'Zum Entsorgungszentrum 1, 26386 Wilhelmshaven', phone: '(04421) 16-4646',
    hours: H('mo-fr 07:00-16:00; sa 08:00-13:00'), appointment: 'none',
    hours_note: 'Winteröffnungszeiten vom 1. November 2026 bis 28. Februar 2027.',
    verify: '[saison] WEL-Meldung vom 05.11.2026 nennt nur Winterzeiten (01.11.2026-28.02.2027); Zeiten ab März 2027 nicht veröffentlicht.',
    access: 'Kleinmengen bis 2 m³ nur für private Haushalte aus Wilhelmshaven, die an die städtische Abfallentsorgung angeschlossen sind; größere Mengen und Gewerbe werden verwogen.',
    hazardous: true,
    fees: [
      { item: 'Private Anlieferung bis 0,5 m³ / bis 1 m³ / bis 2 m³', price: '€ 5 / € 10 / € 20' },
      { item: 'Papier/Pappe, Metallschrott, Elektroaltgeräte, Schadstoffe, Batterien, Toner, CDs/DVDs, Korken (haushaltsübliche Mengen)', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.tbw-whv.de/abfall/entsorgungszentrum-wilhelmshaven/',
    limits: 'Asbesthaltige Baustoffe nur in Folie verpackt; Dämmwolle in reißfesten, staubdichten Säcken.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: 'https://www.tbw-whv.de/',
    notes: ['Annahme in der überdachten Halle 1, getrennt nach Abfallarten.', 'Auch Sperrmüll, Restabfall, Gartenabfälle, Bodenbeläge, Hartkunststoffe, Flachglas, Altreifen, Altholz, Bauschutt, Gips, Fenster und Türen.'],
    source_url: src }),
];
