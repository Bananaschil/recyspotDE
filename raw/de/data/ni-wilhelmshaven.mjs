import { H, X, L, A } from '../lib.mjs';
// Round 8: WEL-Preisliste Stand 01.01.2027 (verwogene Anlieferungen) und Kleinmengentarif auf wel-whv.de.
const price27 = 'https://www.wel-whv.de/downloads/datei/MzcyNGMwYzBhYWExMjA0OWdJQjkxM3VWOHVLUkY4cE1HYlZ6bHpsaDEyUUtJcndYYzBQbU5DM2dBanU2b0FraWJIbFluakZBQlZCWDdUaERtY1M5clcyTm0vSlYxWW5uTGhpcXJ1WUpNR2Q5aVI4Q00xZFZQNUtOVGRaTUVBWGN0TDZLUTdGQUcvUnBHd0xpOEpqc0Vya295RXd6WnlWczVJSGxzZz09';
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
      { item: 'Private Kleinmengen (Wilhelmshaven) bis 0,5 m³ / bis 1 m³ / bis 2 m³', price: '€ 5 / € 10 / € 20' },
      { item: 'Altreifen mit oder ohne Felge (Kleinanlieferer)', price: '€ 5,00 pro Stück' },
      { item: 'Fenster und Türen (Kunststoff, oder Holz mit Glas)', price: '€ 5,95 pro Stück' },
      { item: 'Papier/Pappe, Metallschrott, Elektroaltgeräte, Schadstoffe, Batterien, Toner, CDs/DVDs, Korken (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Verwogen (über 2 m³ oder Gewerbe) ab 01.01.2027: Restabfall', price: '€ 155,00 pro t, mindestens € 37,20' },
      { item: 'Verwogen ab 01.01.2027: Sperrmüll / Park- und Gartenabfälle', price: '€ 120,00 / € 65,00 pro t' },
      { item: 'Verwogen ab 01.01.2027: Asbesthaltige Baustoffe, Gips / Dämmmaterial', price: '€ 118,00 / € 129,00 pro t' },
      { item: 'Verwogen ab 01.01.2027: Altholz A I–A III / Bodenaushub', price: '€ 50,00 / € 50,00 pro t (netto)' },
      { item: 'Verwogen ab 01.01.2027: gemischte Bau- und Abbruchabfälle', price: '€ 215,00 pro t (netto)' },
    ],
    fees_year: 2027,
    fees_source_url: price27,
    accepts: A({ restafval: 'Kleinmengen bis 2 m³ 5–20 €', 'grof-restafval': 'Kleinmengen bis 2 m³ 5–20 €', tapijt: 'Bodenbeläge, Auslegeware, Laminat', tuinafval: '',
      elektrisch: 'kostenfrei', pmd: 'Gelber Wertstoffsack', 'harde-kunststof': 'PE und PP aus Privathaushalten', metaal: 'kostenfrei', vlakglas: '', banden: '5,00 € pro Stück',
      asbest: 'nur in Folie verpackt', hout: '', puin: '', mineralwolle: 'Dämmwolle in reißfesten, staubdichten Säcken', dakleer: 'Bitumenabfälle', gips: '',
      papier: 'kostenfrei', kca: 'Schadstoffe aus Privathaushalten kostenfrei', batterijen: 'kostenfrei', cartridges: 'kostenfrei', cd: 'kostenfrei', kurk: 'kostenfrei', grond: 'Bodenaushub (verwogen)' }),
    accepts_source_url: src,
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    limits: 'Asbesthaltige Baustoffe nur in Folie verpackt; Dämmwolle in reißfesten, staubdichten Säcken.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: 'https://www.tbw-whv.de/', // Startseite 18.12.2026: EZW am 24.12., 31.12.2026 und 02.01.2027 geschlossen.
    notes: ['Annahme in der überdachten Halle 1, getrennt nach Abfallarten.', 'Auch Sperrmüll, Restabfall, Gartenabfälle, Bodenbeläge, Hartkunststoffe, Flachglas, Altreifen, Altholz, Bauschutt, Gips, Fenster und Türen.'],
    source_url: src }),
];
