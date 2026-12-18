import { H, L } from '../lib.mjs';
// Neckar-Odenwald-Kreis (KWiN Kreislaufwirtschaft Neckar-Odenwald AöR): Wertstoffhöfe Buchen (Z.E.U.S.), Mosbach (by INAST)
// and the DRK Wertstoff-Annahmestelle Hardheim. Grüngut has separate municipal Annahmestellen (out of scope).
const SRC = 'https://www.awn-online.de/entsorgungsstandorte/oeffnungszeiten.html';
const LIST = 'https://www.awn-online.de/entsorgungsstandorte/wertstoffhoefe.html';
const FEES = 'https://www.kwin-online.de/images/download/01_privathaushalte/02_gebuehren/02_gebuehrenliste_anlieferung-wertstoffhof.pdf';
export default [
  L({
    kreis: '08225', city: 'Buchen (Odenwald)', site: 'sansenhecken',
    name: 'Wertstoffhof Buchen (Entsorgungszentrum Sansenhecken / Z.E.U.S.)',
    operator: 'KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Sansenhecken 1, 74722 Buchen',
    phone: '06281 906-0',
    hours: H('mo-mi 07:30-16:00; do 07:30-17:30; fr 07:30-16:00; sa 08:00-12:00'),
    appointment: 'none',
    hazardous: true,
    hours_note: 'Zeiten für Kleinanlieferungen; gewerbliche Anlieferungen Mo–Fr 7:30–16:00. Schadstoff-Annahmestelle nur in ungeraden Kalenderwochen: Mi 13:00–16:00, Sa 8:30–11:30. Änderungen (z. B. Feiertage) unter Aktuelles.',
    fees: [
      { item: 'Wertstoff-Kleinmengen (Papier, Metall, Elektro- und Kühlgeräte, Altholz A I–A III, Glas, Altkleider u. a.)', price: 'unentgeltlich' },
      { item: 'Pkw-Kleinstmenge Rest-/Sperrmüll bis 300 l', price: '10,00 € pauschal' },
      { item: 'Pkw-Kleinmenge Rest-/Sperrmüll 300–600 l', price: '20,00 € pauschal' },
      { item: 'Sperrmüll (bis max. 3 m³ und unter 200 kg)', price: '13,00 € pro m³' },
      { item: 'Bauschutt (mineralisch)', price: '15,00 € pauschal' },
      { item: 'Garten- und Parkabfälle', price: '20,00 € pauschal' },
      { item: 'Altholz A IV', price: '20,00 € pauschal' },
      { item: 'Pkw-Reifen ohne Felge / mit Felge (bis 0,80 m)', price: '3,00 € / 8,00 € pro Stück' },
    ],
    fees_source_url: FEES,
    notes: ['Abfälle bereits im Fahrzeug vorsortieren.', 'Schadstoffe nur in verschlossenen Behältern bis 30 l.'],
    source_url: SRC,
  }),
  L({
    kreis: '08225', city: 'Mosbach', site: 'luttenbachtal',
    name: 'Wertstoffhof Mosbach',
    operator: 'INAST im Auftrag der KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Luttenbachtalstraße 30 (ehem. Neckartalkaserne, bei Fa. INAST), 74821 Mosbach',
    phone: '06261 9244-0',
    hours: H('mo-mi 08:30-12:00,14:00-16:30; do 08:30-12:00,14:00-17:30; fr 08:30-12:00,14:00-16:30; sa 08:30-12:00'),
    appointment: 'none',
    notes: ['Preise beim Betreiber INAST erfragen.'],
    source_url: SRC,
  }),
  L({
    kreis: '08225', city: 'Hardheim', site: 'drk',
    name: 'Wertstoff-Annahmestelle Hardheim (DRK)',
    operator: 'DRK Hardheim im Auftrag der KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Querspange 6 (Neue Unterkunft des DRK, am DRK-Vereinsheim), 74736 Hardheim',
    hours: H('do 18:00-19:30; sa 10:00-11:30'),
    appointment: 'none',
    hours_note: 'Nicht an Feiertagen.',
    notes: ['Nur Papier, Pappe, Kartonagen, Altholz, Schrott, Altkleider und gebündelte Schuhe.'],
    source_url: SRC,
  }),
];
