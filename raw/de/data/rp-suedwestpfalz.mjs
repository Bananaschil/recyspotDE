import { H, X, L } from '../lib.mjs';
// Landkreis Südwestpfalz: ten Recyclinghöfe run by the Kreisverwaltung (hours valid from 01.01.2025).
const SRC = 'https://www.lksuedwestpfalz.de/buergerservice/abteilungen/bauen-und-umwelt/umwelt/recyclinghoefe/';
const BO = (s, cid) => `${SRC}betriebsordnung-${s}.pdf?cid=${cid}`;
const closed = {};
for (const d of ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01']) closed[d] = 0;
const hof = (city, site, address, hours, phone, bo, extra = {}) => L({
  kreis: '07340', city, site, name: `Recyclinghof ${city}`, operator: 'Kreisverwaltung Südwestpfalz', address, hours, phone,
  appointment: 'none',
  access: 'Nur für Wertstoffe und Abfälle aus dem Landkreis Südwestpfalz (angeschlossene Grundstücke; Gewerbe nur Grünschnitt). Beim Aufsichtspersonal anmelden.',
  limits: 'Nur haushaltsübliche Kleinmengen mit Pkw oder Pkw mit Anhänger; Grünschnitt auch in größeren Mengen.',
  payment: 'Gebühren grundsätzlich bar.',
  exceptions: X(closed), exceptions_source_url: SRC,
  notes: ['Vom 24.12.2026 bis 1.1.2027 geschlossen, ab Samstag 2.1.2027 wieder geöffnet.'],
  source_url: SRC, checked_at: '2026-12-16', ...extra,
});
const STD = H('mo 13:00-16:30; di-fr 08:15-12:00,13:00-16:30; sa 08:30-12:00');
export default [
  hof('Dahn', 'reichenbach', 'Industriestraße 32, 66994 Dahn-Reichenbach', STD, '06391 3803', BO('dahn-reichenbach', 'qrm'), { district: 'Reichenbach', name: 'Recyclinghof Dahn-Reichenbach' }),
  hof('Donsieders', 'recyclinghof', 'Flurstraße 100, 66978 Donsieders', STD, '06333 5510', BO('donsieders', 'qrp')),
  hof('Heltersberg', 'recyclinghof', 'Richtung Johanniskreuz/Scheideller Weg, 67716 Heltersberg',
    H('mo,do 13:00-16:30; mi,fr 08:15-12:00,13:00-16:30; sa 08:30-12:00'), '06333 65935', BO('heltersberg', 'qry')),
  hof('Lemberg', 'recyclinghof', 'Dahner Straße 14, 66969 Lemberg',
    H('mo 13:00-16:30; mi,fr 08:15-12:00,13:00-16:30; sa 08:30-12:00'), '06331 40552', BO('lemberg', 'qs1')),
  hof('Contwig', 'recyclinghof', 'Schwarzbachstraße, 66497 Contwig', STD, '06332 50496', BO('contwig', 'qrj')),
  hof('Hauenstein', 'recyclinghof', 'Weißenburger Straße 98, 76846 Hauenstein',
    H('mo,di 13:00-16:30; mi,fr 08:15-12:00,13:00-16:30; sa 08:30-12:00'), '06392 800', BO('hauenstein', 'qrv')),
  hof('Fischbach bei Dahn', 'recyclinghof', 'Gewerbegebiet, 66996 Fischbach bei Dahn',
    H('mi 13:00-16:30; sa 08:30-12:00'), '06393 993012', BO('fischbach-bei-dahn', 'qrs')),
  hof('Rodalben', 'recyclinghof', 'In den Stockwiesen, 66976 Rodalben',
    H('di,do 08:15-12:00,13:00-16:30; fr 13:00-16:30; sa 08:30-12:00'), '06331 16559', BO('rodalben', 'qs4')),
  hof('Waldfischbach-Burgalben', 'recyclinghof', 'Bahnhofstraße 3, 67714 Waldfischbach-Burgalben',
    H('di,do 08:15-12:00,13:00-16:30; sa 08:30-12:00'), '06333 2937', BO('waldfischbach-burgalben', 'qs7')),
  hof('Wallhalben', 'recyclinghof', 'Adi-Dassler-Straße 10, 66917 Wallhalben',
    H('di,do 08:15-12:00,13:00-16:30; sa 08:30-12:00'), '06375 282', BO('wallhalben', 'qsa')),
];
