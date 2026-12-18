import { H, X, L, R } from '../lib.mjs';
// Donnersbergkreis: Kreismülldeponie Eisenberg with Wertstoff containers (Kreisverwaltung, Ref. 65 Abfallwirtschaft).
// Residents may also use the ZAK Wertstoffhof Kapiteltal (record in rp-kaiserslautern.mjs, serves 07333).
const SRC = 'https://www.donnersberg.de/buergerservice-1/leistungen/RLP:entry:208371/deponie/';
const closed = {};
for (const d of ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01']) closed[d] = 0;
export default [
  L({
    kreis: '07333', city: 'Eisenberg (Pfalz)', site: 'deponie', name: 'Kreismülldeponie Eisenberg',
    operator: 'Kreisverwaltung Donnersbergkreis', address: 'An der B 47 zwischen Eisenberg und Hettenleidelheim',
    hours: H('mo-do 08:00-16:30; fr 08:00-15:00'), rules: [R('sa 08:00-11:30', { nth: [2, 4] })],
    hours_note: 'Zusätzlich an jedem 2. und 4. Samstag im Monat 8:00-11:30 Uhr. Letzte Anlieferung eine halbe Stunde vor Schließung.',
    appointment: 'none',
    fees: [
      { item: 'Haus- und Sperrmüll, hausmüllähnlicher Gewerbeabfall, Baustellenabfälle', price: '€ 230,08 je Tonne' },
      { item: 'Belasteter Bauschutt (z. B. Gips, Fensterglas)', price: '€ 153,50 je Tonne' },
      { item: 'Altholz', price: '€ 176,00 je Tonne' },
      { item: 'Pauschale je Anlieferung unter 100 kg', price: '€ 11,65' },
      { item: 'Pkw-Reifen ohne Felge (bis 80 cm)', price: '€ 6,25 je Stück' },
      { item: 'Altöl (bis 10 Liter)', price: '€ 2,50 je angefangene 5 Liter' },
      { item: 'Glas, Papier, Metallschrott, Altkleider, Elektroschrott; Bauschutt bis 200 Liter pro Haushalt und Jahr', price: 'kostenlos (nur Haushalte)' },
    ],
    fees_source_url: SRC,
    payment: 'Gebühren sofort in bar.',
    exceptions: X(closed), exceptions_source_url: SRC,
    notes: [
      'Zufahrt direkt nach dem Vereinshäuschen des Fischervereins (rechte Seite).',
      'Keine Kühl- und Gefriergeräte (kostenlose Abholung über die ZAK); keine Lkw-Reifen.',
      'Möbel nur zerlegt; beim Abladen hilft das Personal nicht.',
      'Vom 24.12. bis 31.12.2026 geschlossen, ab 4.1.2027 wieder geöffnet.',
    ],
    phone: '06351 3599', source_url: SRC, checked_at: '2026-12-16',
  }),
];
