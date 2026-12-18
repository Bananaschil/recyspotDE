import { H, X, L } from '../lib.mjs';
// Landkreis Reutlingen: one Wertstoffhof (Schinderteich), run by ZAV Reutlingen/Tübingen.
// The larger Entsorgungszentrum Dußlingen (also ZAV, serves Kreis Reutlingen too) is in bw-tuebingen.mjs.
export default [
  L({
    kreis: '08415', city: 'Reutlingen', site: 'schinderteich',
    name: 'Wertstoffhof Reutlingen-Schinderteich',
    operator: 'Zweckverband Abfallverwertung Reutlingen/Tübingen (ZAV)',
    address: 'Schinderteich 1, 72770 Reutlingen',
    phone: '07121 3559993',
    hours: H('mo-fr 07:00-16:45; sa 08:00-11:45'),
    appointment: 'none',
    limits: 'Max. 0,5 m³ Abfall zur Beseitigung und max. 2 m³ verwertbare Abfälle; größere Mengen nur im Entsorgungszentrum Dußlingen. Elektrogeräte bis 20 Stück (ab 20 Stück 3 Tage vorher anmelden). Altöl max. 5 Liter.',
    notes: [
      'Abfälle müssen schon auf dem Fahrzeug nach Sorten getrennt sein; selbst in die Container abladen.',
      'Nicht angenommen: Asbest, Mineralwolle, Nachtspeicheröfen, Bio- und Grüngut, Reifen, Kfz-Teile, Verpackungen.',
      'Photovoltaikmodule nur in Dußlingen.',
    ],
    hazardous: true,
    fees: [
      { item: 'Kleinanlieferung bis 0,5 m³ (Restmüll, Sperrmüll, Holz, Kunststoffe, Flachglas), 1x pro Tag', price: '€ 20,00' },
      { item: 'Papier/Pappe bis 0,5 m³', price: '€ 11,00' },
      { item: 'Sperrmüll/Restmüll über 0,5 m³ und unter 200 kg', price: '€ 39,00' },
      { item: 'Holz über 0,5 m³ und unter 200 kg', price: '€ 26,00' },
      { item: 'Elektrogeräte, Metallschrott, Problemstoffe', price: 'kostenlos' },
      { item: 'Altöl (nicht verunreinigt)', price: '€ 1,00 pro Liter' },
    ],
    fees_source_url: 'https://www.zav-rt-tue.de/?page_id=45',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.zav-rt-tue.de/',
    source_url: 'https://www.zav-rt-tue.de/',
  }),
];
