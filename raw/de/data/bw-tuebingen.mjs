import { H, X, L } from '../lib.mjs';
// Landkreis Tübingen: Entsorgungszentrum Dußlingen (ZAV), also used by Landkreis Reutlingen.
export default [
  L({
    kreis: '08416', city: 'Dußlingen', site: 'entsorgungszentrum',
    name: 'Entsorgungszentrum Dußlingen',
    operator: 'Zweckverband Abfallverwertung Reutlingen/Tübingen (ZAV)',
    address: 'Im Steinig 61, 72144 Dußlingen',
    phone: '07072 9188-50',
    hours: H('mo-fr 07:00-16:45; sa 08:00-11:45'),
    appointment: 'none',
    serves: ['08415'],
    access: 'Für Wertstoffe und Abfälle aus den Landkreisen Tübingen und Reutlingen. Mit Wertmarke/Berechtigungscode des Landkreises Tübingen (Holzmöbel oder Sperrmüll) bis zu 2 m³ pro Marke ohne Zusatzkosten (keine Renovierungsabfälle).',
    limits: 'Elektrogeräte ab 20 Stück 3 Tage vorher anmelden. Auch größere Mengen und Asbest, Mineralwolle, Bauschutt (Kleinmengen) möglich.',
    notes: [
      'Abfälle müssen schon auf dem Fahrzeug nach Sorten getrennt sein; selbst in die Container abladen.',
      'Elektrogeräte und Metallschrott aus Privathaushalten kostenlos.',
    ],
    fees: [
      { item: 'Kleinanlieferung bis 0,5 m³ (Restmüll, Sperrmüll, Holz, Kunststoffe, Bauschutt, Grüngut), 1x pro Tag', price: '€ 20,00' },
      { item: 'Papier/Pappe bis 0,5 m³', price: '€ 11,00' },
      { item: 'Häckselgut bis 0,5 m³', price: '€ 9,00' },
      { item: 'Sperrmüll/Restmüll über 0,5 m³ und unter 200 kg', price: '€ 39,00' },
      { item: 'Sperrmüll/Restmüll ab 200 kg', price: '€ 394,00 pro Tonne' },
      { item: 'Elektrogeräte, Metallschrott, Problemstoffe', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.zav-rt-tue.de/?page_id=45',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.zav-rt-tue.de/',
    source_url: 'https://www.abfall-kreis-tuebingen.de/entsorgen/wohin-mit-den-abfaellen/entsorgungszentrum-dusslingen/',
  }),
];
