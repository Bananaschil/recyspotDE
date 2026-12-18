import { H, X, L, A } from '../lib.mjs';
// APM Abfallwirtschaft Potsdam-Mittelmark GmbH: 3 Wertstoffhöfe (Landkreis Potsdam-Mittelmark).
// Hours: Standorte page + Wertstoffhof-Flyer 2026 (closures, fees).
const flyer = 'https://www.apm-niemegk.de/wp-content/uploads/2026/11/Wertstoffhof-2026_Korrektur1.pdf';
const common = {
  kreis: '12069',
  operator: 'APM Abfallwirtschaft Potsdam-Mittelmark GmbH',
  hours: H('di-fr 08:30-17:00; sa 08:30-12:00'),
  appointment: 'none',
  access: 'Haushaltsübliche Kleinmengen aus dem Landkreis Potsdam-Mittelmark; bei jeder Anlieferung das Steuerzeichen (aus dem Abfallgebührenbescheid) angeben, sonst kann die Annahme verweigert werden.',
  hazardous: true,
  fees: [
    { item: 'Schadstoffe, Elektroaltgeräte, Leuchtstoffröhren, Papier/Pappe, Metallschrott, Altkleider, CDs, Tonerkartuschen', price: 'kostenlos' },
    { item: 'Sperrmüll', price: 'für Haushalte kostenlos, sonst 269,09 € pro t' },
    { item: 'Altholz A I bis A III', price: '112,36 € pro t' },
    { item: 'Altholz A IV', price: '172,48 € pro t' },
    { item: 'Asbest', price: '349,38 € pro t' },
    { item: 'Sortierter Bauschutt', price: '89,62 € pro t' },
    { item: 'Baustoffe auf Gipsbasis', price: '192,59 € pro t' },
    { item: 'Bitumengemische, teerhaltige Produkte', price: '550,66 € pro t' },
    { item: 'Mineralische Dämmmaterialien', price: '307,35 € pro t' },
    { item: 'Baumischabfall', price: '309,92 € pro t' },
    { item: 'Grünabfälle', price: '152,92 € pro t' },
    { item: 'Altreifen', price: '272,39 € pro t' },
    { item: 'Kleinmengen (Altreifen, Altholz A1-A3, Bauschutt bis 40 kg; Baumischabfall, Grünabfall, Gips bis 20 kg)', price: '4,00 € pro Stück' },
  ],
  fees_source_url: flyer,
  payment: 'Bar oder Karte (Gebühren unter 100 € sofort; ab 100 € per Gebührenbescheid)',
  limits: 'Nur haushaltsübliche Kleinmengen; keine Fahrzeuge über 3,5 t; Schadstoffe in verschlossenen Gebinden bis 60 Liter.',
  hours_note: 'Bei großem Andrang keine Annahme mehr ab 15 Minuten vor Schließung.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: flyer,
  source_url: 'https://www.apm-niemegk.de/ihre-apm/unsere-standorte/',
  accepts_source_url: flyer,
  none: ['holidays'],
  checked_at: '2026-12-18',
};
const acc = {
  kca: 'Schadstoffe in haushaltsüblichen Mengen kostenlos, verschlossene Gebinde bis 60 l', lampen: 'Leuchtstoffröhren und Energiesparlampen kostenlos',
  batterijen: 'Geräte- und Starterbatterien kostenlos', elektrisch: 'haushaltstypische Geräte kostenlos', cd: 'CDs/DVDs ohne Hülle kostenlos',
  papier: 'kostenlos', cartridges: 'kostenlos', metaal: 'Metallschrott kostenlos, frei von Fremdstoffen', textiel: 'Altkleider kostenlos',
  'grof-restafval': 'für Haushalte kostenlos, sonst 269,09 € pro t',
  hout: 'Altholz A I bis A III 112,36 € pro t; bis 40 kg 4,00 € pro Stück', 'c-hout': 'Altholz A IV 172,48 € pro t',
  asbest: '349,38 € pro t; nur staubdicht in reißfester Folie verpackt', puin: 'sortierter Bauschutt 89,62 € pro t; bis 40 kg 4,00 € pro Stück; Selbstauskunft nötig',
  gips: '192,59 € pro t; bis 20 kg 4,00 €', dakleer: 'Bitumengemische und teerhaltige Produkte 550,66 € pro t',
  mineralwolle: '307,35 € pro t; nur staubdicht in Foliensäcken', 'bouw-sloopafval': 'Baumischabfall 309,92 € pro t; bis 20 kg 4,00 €',
  tuinafval: '152,92 € pro t; bis 20 kg 4,00 €; gefüllte Grünabfallsäcke des Landkreises noch bis 28.02.2027', banden: '272,39 € pro t; bis 40 kg 4,00 € pro Stück',
};
const notAcc = ['restafval', 'pmd'];
const notes = ['Keine Annahme von Restabfall und Gelben Säcken.', 'Bauschutt nur mit ausgefüllter Selbstauskunft (Baujahr, Zusammensetzung).', 'Asbest und Mineralwolle nur staubdicht in reißfester Folie verpackt.'];
export default [
  L({ ...common, city: 'Niemegk', site: 'wertstoffhof', name: 'Wertstoffhof Niemegk', address: 'Bahnhofstraße 18, 14823 Niemegk', location_hint: 'Zufahrt über Altdorfer Weg (Gewerbegebiet).', phone: '033843 30 665', notes, accepts: A(acc), not_accepted: [...notAcc, 'piepschuim', 'zonnepanelen'] }),
  L({ ...common, city: 'Teltow', site: 'wertstoffhof', name: 'Wertstoffhof Teltow', address: 'Ruhlsdorfer Straße 100, 14513 Teltow', phone: '03328 336 862', accepts: A({ ...acc, zonnepanelen: 'Photovoltaikmodule nur hier' }), not_accepted: [...notAcc, 'piepschuim'], notes: [...notes, 'Photovoltaikmodule werden nur hier angenommen.'] }),
  L({ ...common, city: 'Werder (Havel)', site: 'wertstoffhof', name: 'Wertstoffhof Werder/Havel', address: 'Hans-Grade-Straße 1, 14542 Werder/Havel', phone: '03327 571 450', accepts: A({ ...acc, piepschuim: 'HBCD-haltiges oder -freies Baustyropor/Dämmmaterial nur hier, verpackt; HBCD-haltig 7.392,73 € pro t; XPS/Styrodur ausgeschlossen' }), not_accepted: [...notAcc, 'zonnepanelen'], notes: [...notes, 'Baustyropor/Dämmmaterial (HBCD) wird nur hier angenommen, verpackt.'] }),
];
