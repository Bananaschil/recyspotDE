import { A, H, X, L } from '../lib.mjs';
// Erzgebirgskreis: Wertstoffhöfe of the Zweckverband Abfallwirtschaft Südwestsachsen (ZAS). One page per Hof
// (za-sws.de/wertstoffhoefe.cfm?auswahl=N) with address, map link (coordinates), hours and the 2026/27 holiday closures.
const page = (n) => `https://www.za-sws.de/wertstoffhoefe.cfm?auswahl=${n}`;
const feesUrl = 'https://www.za-sws.de/gebuehren.cfm';
const range = (from, to) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = 0; return o; };
const winterClose = X(range('2026-12-21', '2027-01-02'));
const winterClose01 = X(range('2026-12-21', '2027-01-01'));
const bigClose = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const common = {
  kreis: '14521', operator: 'Zweckverband Abfallwirtschaft Südwestsachsen (ZAS)', appointment: 'none',
  limits: 'Anlieferung mit Pkw oder Pkw mit Anhänger ohne Aufbau; Mengenbegrenzungen je Anlieferung nach § 15 Abs. 2 Abfallwirtschaftssatzung Erzgebirgskreis.',
  fees: [
    { item: 'Metalle, Elektrogeräte (inkl. Kühlgeräte), Leuchtstoffröhren/Energiesparlampen, Papier/Pappe, Altkleider', price: 'kostenlos' },
    { item: 'Sperrabfall und Kunststoffe', price: '€ 2,00 je angefangene 0,5 m³' },
    { item: 'Grünschnitt', price: '€ 1,00 je Sack bis 120 Liter; € 4,00 je angefangene 0,5 m³ lose' },
    { item: 'Gemischte Bauabfälle', price: '€ 2,00 je Eimer bis 15 Liter; € 12,50 je Sack bis 120 Liter; € 25,00 je angefangene 0,25 m³ lose' },
    { item: 'Bauschutt', price: '€ 1,00 je Eimer bis 15 Liter; € 10,00 je angefangene 0,25 m³ lose' },
    { item: 'Altholz (unbelastet)', price: '€ 15,00 je angefangene 0,25 m³' },
    { item: 'Pkw-Reifen bis 18 Zoll', price: '€ 3,00 ohne Felge; € 6,00 mit Felge' },
  ],
  fees_source_url: feesUrl,
  // Round 8: "An allen Wertstoffhöfen werden folgende Abfallarten angenommen" (each Hof page).
  accepts: A({ 'grof-restafval': '€ 2,00 je angefangene 0,5 m³', metaal: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos',
    papier: 'kostenlos', textiel: 'noch tragbar, kostenlos', tuinafval: 'Gras- und Strauchschnitt; € 1,00 je Sack bis 120 l, € 4,00 je 0,5 m³ lose',
    'bouw-sloopafval': 'gemischte Bauabfälle; ab € 2,00 je Eimer', puin: 'ab € 1,00 je Eimer bis 15 l; € 10,00 je 0,25 m³', hout: 'unbelastet; € 15,00 je 0,25 m³',
    banden: 'Fahrrad-, Krad- und Pkw-Reifen; Pkw bis 18 Zoll € 3,00 ohne / € 6,00 mit Felge', 'harde-kunststof': '€ 2,00 je angefangene 0,5 m³' }),
  accepts_source_url: page(1), none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
const big = {
  hazardous: true,
  accepts: [...common.accepts, ...A({ kca: 'nur an den Terminen des Schadstoffmobils', asbest: '', dakleer: 'Teerpappe', mineralwolle: 'Dämmmaterial', 'c-hout': 'belastetes Altholz' })],
  notes: ['Zusätzlich Annahme von Asbest, Teerpappe, Dämmmaterial und belastetem Altholz.', 'Schadstoffe nur an den Terminen des Schadstoffmobils (siehe Seite des Wertstoffhofs).'],
};
const hof = (n, r) => L({ ...common, ...r, source_url: page(n), exceptions_source_url: page(n) });
// Seasonal helpers: main `hours` = März bis Oktober (or April bis Oktober where stated).
const per = (label, from, to, spec) => ({ label, hours: H(spec), period: { from, to } });
export default [
  hof(1, { ...big, city: 'Aue-Bad Schlema', district: 'Aue', site: 'lumpicht', name: 'Wertstoffhof Aue "Lumpicht"', address: 'Schwarzenberger Straße 118, 08280 Aue', phone: '03771 24905',
    hours: H('mo-fr 08:30-17:00; sa 08:00-12:00'), exceptions: bigClose, lat: 50.572822, lng: 12.720049 }),
  hof(2, { city: 'Schwarzenberg', site: 'lke', name: 'Wertstoffhof Schwarzenberg (Gelände LKE)', address: 'Straße der Einheit 90, 08340 Schwarzenberg', phone: '03774 15060',
    hours: H('di 08:00-12:00; do 14:00-18:00; sa 08:00-12:00'),
    alt_hours: [per('November', '11-01', '11-30', 'di 08:00-12:00; do 13:00-17:00; sa 08:00-12:00'), per('Dezember bis Februar', '12-01', '02-28', 'do 13:00-17:00; sa 08:00-12:00')],
    exceptions: winterClose, lat: 50.55081, lng: 12.76878 }),
  hof(4, { city: 'Eibenstock', site: 'schneeberger-strasse', name: 'Wertstoffhof Eibenstock', address: 'Schneeberger Straße 23, 08309 Eibenstock', phone: '03771 290011',
    hours: H('di 14:00-18:00; do 08:00-12:00; sa 08:00-12:00'),
    alt_hours: [per('November', '11-01', '11-30', 'di 13:00-17:00; do 08:00-12:00; sa 08:00-12:00'), per('Dezember bis Februar', '12-01', '02-28', 'di 13:00-17:00; sa 08:00-12:00')],
    exceptions: winterClose, lat: 50.496395, lng: 12.599945 }),
  hof(5, { city: 'Crottendorf', site: 'naturfreude', name: 'Wertstoffhof Crottendorf', address: 'An der Kleingartenanlage zur Naturfreude, 09471 Crottendorf', phone: '03735 91450',
    hours: H('di 14:00-18:00; sa 08:00-12:00'), exceptions: winterClose, lat: 50.5152, lng: 12.933805 }),
  hof(6, { city: 'Neukirchen/Erzgeb.', site: 'suedstrasse', name: 'Wertstoffhof Neukirchen', address: 'Südstraße 22 A, 09221 Neukirchen', phone: '037296 66215',
    hours: H('di 08:00-11:30; do 14:00-18:00; sa 08:00-12:00'),
    alt_hours: [per('Dezember bis Februar', '12-01', '02-28', 'do 14:00-18:00; sa 08:00-12:00')],
    exceptions: winterClose, lat: 50.772931, lng: 12.865548 }),
  hof(7, { city: 'Oelsnitz/Erzgeb.', site: 'am-bergbaumuseum', name: 'Wertstoffhof Oelsnitz', address: 'Am Bergbaumuseum 6, 09376 Oelsnitz', phone: '037296 66215',
    hours: H('di 13:00-18:00; do 08:00-12:00; sa 08:00-12:00'), exceptions: winterClose, lat: 50.72722, lng: 12.727693 }),
  hof(8, { city: 'Zwönitz', site: 'turnhallenweg', name: 'Wertstoffhof Zwönitz', address: 'Turnhallenweg 9b, 08297 Zwönitz', phone: '037296 66215',
    hours: H('mi 14:00-18:00; fr 08:00-12:00; sa 08:00-12:00'),
    alt_hours: [per('Dezember bis Februar', '12-01', '02-28', 'mi 14:00-18:00; sa 08:00-12:00')],
    exceptions: winterClose, lat: 50.636915, lng: 12.812226 }),
  hof(9, { city: 'Thum', site: 'herolder-strasse', name: 'Wertstoffhof Thum', address: 'Herolder Straße 18, 09419 Thum', phone: '037296 66215',
    hours: H('mo 14:00-18:00; mi 08:00-12:00; sa 08:00-12:00'), exceptions: winterClose, lat: 50.669144, lng: 12.964919 }),
  hof(11, { city: 'Pockau-Lengefeld', district: 'Lengefeld', site: 'lengefeld', name: 'Wertstoffhof Lengefeld', address: 'August-Bebel-Weg 32, 09514 Pockau-Lengefeld', phone: '03735 91450',
    hours: H('mi 14:00-18:00; sa 08:00-12:00'), exceptions: winterClose, lat: 50.726667, lng: 13.187224 }),
  hof(12, { city: 'Zschopau', site: 'krumhermersdorfer-strasse', name: 'Wertstoffhof Zschopau', address: 'Krumhermersdorfer Straße 1b, 09405 Zschopau', phone: '03735 91450',
    hours: H('di 08:00-12:00; do 13:00-18:00; sa 08:00-12:00'),
    alt_hours: [per('März', '03-01', '03-31', 'di 08:00-12:00; do 14:00-18:00; sa 08:00-12:00'), per('November', '11-01', '11-30', 'di 08:00-12:00; do 14:00-18:00; sa 08:00-12:00'),
      per('Dezember bis Februar', '12-01', '02-28', 'do 14:00-18:00; sa 08:00-12:00')],
    exceptions: winterClose01, lat: 50.745446, lng: 13.082002 }),
  hof(13, { ...big, city: 'Annaberg-Buchholz', site: 'himmlisch-heer', name: 'Wertstoffhof Annaberg-Buchholz "Himmlisch Heer"', address: 'Cunersdorfer Marktsteig 1 (an B 95), 09456 Annaberg-Buchholz', phone: '03733 23623',
    hours: H('mo-fr 08:30-17:00; sa 08:00-12:00'), exceptions: bigClose, lat: 50.556613, lng: 13.014185 }),
  hof(15, { ...big, city: 'Marienberg', site: 'aeussere-annaberger-strasse', name: 'Wertstoffhof Marienberg', address: 'Äußere Annaberger Straße 12, 09496 Marienberg', phone: '03735 91450',
    hours: H('mo 08:00-12:00; mi 13:00-18:00; sa 08:00-12:00'),
    alt_hours: [per('März', '03-01', '03-31', 'mo 08:00-12:00; mi 14:00-18:00; sa 08:00-12:00'), per('November', '11-01', '11-30', 'mo 08:00-12:00; mi 14:00-18:00; sa 08:00-12:00'),
      per('Dezember bis Februar', '12-01', '02-28', 'mi 14:00-18:00; sa 08:00-12:00')],
    exceptions: winterClose01, lat: 50.643042, lng: 13.150391 }),
  hof(16, { city: 'Deutschneudorf', district: 'Deutschkatharinenberg', site: 'deutschkatharinenberg', name: 'Wertstoffhof Deutschkatharinenberg', address: 'OT Deutschkatharinenberg, 09548 Deutschneudorf', phone: '03735 91450',
    hours: H('mi 14:00-18:00; sa 08:00-12:00'), exceptions: winterClose, lat: 50.610945, lng: 13.442174 }),
  hof(17, { city: 'Olbernhau', site: 'wernsdorfer-strasse', name: 'Wertstoffhof Olbernhau', address: 'Wernsdorfer Straße 21, 09526 Olbernhau', phone: '03735 91450',
    hours: H('di 14:00-18:00; do 08:00-12:00; sa 08:00-12:00'),
    alt_hours: [per('Dezember bis Februar', '12-01', '02-28', 'di 14:00-18:00; sa 08:00-12:00')],
    exceptions: winterClose, lat: 50.684044, lng: 13.281419 }),
  hof(18, { ...big, city: 'Niederdorf', site: 'chemnitzer-strasse', name: 'Wertstoffhof Niederdorf', address: 'Chemnitzer Straße 2e, 09366 Niederdorf', phone: '037296 66123',
    hours: H('mo-fr 08:30-17:00; sa 08:00-12:00'), exceptions: bigClose, lat: 50.729503, lng: 12.80148 }),
];
