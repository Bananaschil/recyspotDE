import { H, X, L, A } from '../lib.mjs';
// Rhein-Lahn-Kreis Abfallwirtschaft (Eigenbetrieb): AWZ Singhofen and UKEA Dachsenhausen.
// Data from rlk-abfall.de (official interim site of the Kreis-Abfallwirtschaft; hours from its data bundle, sourced from the RLK Excel list of 28.10.2026).
const SRC = 'https://rlk-abfall.de/awz/';
const SRC2 = 'https://rlk-abfall.de/ukea/';
const V = '[quelle] Annahmeliste/Gebühren der UKEA laut rlk-abfall.de nur aus der alten Website, Stand 2021 (Webarchiv); Öffnungszeiten aus der aktuellen RLK-Liste vom 28.10.2026 bestätigt.';
// UKEA Betriebsferien 21.12.2026 - 31.01.2027
const ferien = {};
for (let d = new Date(Date.UTC(2026, 11, 21)); d <= new Date(Date.UTC(2027, 0, 31)); d.setUTCDate(d.getUTCDate() + 1)) ferien[d.toISOString().slice(0, 10)] = 0;
export default [
  L({
    kreis: '07141', city: 'Singhofen', site: 'awz', name: 'Abfallwirtschaftszentrum Rhein-Lahn (AWZ Singhofen)',
    operator: 'Rhein-Lahn-Kreis Abfallwirtschaft', address: 'An der B260, 56379 Singhofen',
    hours: H('mo-do 08:00-16:00; fr 08:00-17:00; sa 08:00-12:00'),
    hours_note: 'Annahmeschluss 15 Minuten vor Ende der Öffnungszeit.',
    appointment: 'none', appointment_note: 'Samstags nur mit Termin; Terminvergabe Mo-Fr telefonisch unter 02604 9606-10.',
    limits: 'Bis 3 m³ je Anlieferung; Reifen max. 4 Stück (keine Traktorreifen).',
    fees: [
      { item: 'Sperrmüll, Grünabfall bis 3 m³, Elektrogeräte, Schrott', price: 'mit Wertscheck' },
      { item: 'Kleinmengen Papier, Hohlglas, Batterien, Elektrokleingeräte, Problemabfälle', price: 'kostenlos' },
      { item: 'Bauschutt, Baustellen- und Renovierungsabfälle, Holz A I-A IV, Reifen, Sperrmüll über 3 m³', price: 'gebührenpflichtig' },
    ],
    fees_source_url: SRC, hazardous: true,
    notes: ['Problemabfälle, Asbest (nur in Big Bags) und Dämmmaterial nur Mo-Fr, samstags keine Annahme.', 'Nachtspeicheröfen (max. 3 Stück, unzerlegt) aus Privathaushalten kostenlos, ggf. Handling-Gebühr.'],
    accepts: A({ 'grof-restafval': 'mit Wertscheck (über 3 m³ gebührenpflichtig)', tuinafval: 'mit Wertscheck bis 3 m³', elektrisch: 'mit Wertscheck; Kleingeräte kostenlos', metaal: 'mit Wertscheck', papier: 'kostenlos (Kleinmengen)', glas: 'kostenlos (Kleinmengen)',
      batterijen: 'kostenlos', kca: 'kostenlos, nur Mo-Fr', puin: 'gebührenpflichtig', 'bouw-sloopafval': 'gebührenpflichtig', hout: 'A I-A III gebührenpflichtig', 'c-hout': 'A IV gebührenpflichtig', banden: 'gebührenpflichtig, max. 4', asbest: 'nur in Big Bags, nur Mo-Fr', mineralwolle: 'nur Mo-Fr' }),
    phone: '02604 9606-0', source_url: SRC, checked_at: '2026-12-18',
  }),
  L({
    kreis: '07141', city: 'Dachsenhausen', site: 'ukea', name: 'UKEA Dachsenhausen',
    operator: 'Rhein-Lahn-Kreis Abfallwirtschaft', address: 'Am Dinkholder, 56340 Dachsenhausen',
    hours: H('mo-mi,fr 08:00-12:30,13:00-16:00'),
    appointment: 'none',
    fees: [
      { item: 'Grünschnitt bis 3 m³', price: 'mit Wertscheck' },
      { item: 'Schrott; Kleinmengen Papier, Batterien, Elektrokleingeräte', price: 'kostenlos' },
      { item: 'Altreifen, Bauschutt (Kleinmengen), Holz A I-A III, Grünschnitt über 3 m³', price: 'gebührenpflichtig' },
    ],
    fees_source_url: SRC2,
    exceptions: X(ferien), exceptions_source_url: SRC2,
    accepts: A({ tuinafval: 'mit Wertscheck bis 3 m³, darüber gebührenpflichtig', metaal: 'kostenlos', papier: 'kostenlos (Kleinmengen)', batterijen: 'kostenlos', elektrisch: 'kostenlos (Kleingeräte)', banden: 'gebührenpflichtig', puin: 'Kleinmengen, gebührenpflichtig', hout: 'A I-A III gebührenpflichtig' }),
    notes: ['Umschlagplatz für Kompost, Erdaushub und Altbaustoffe; Richtung Dahlheim.', 'Betriebsferien 21.12.2026 bis 31.01.2027; letzte Abgabe Freitag, 18.12.2026.'],
    phone: '06776 1848', source_url: SRC2, verify: V, checked_at: '2026-12-18',
  }),
];
