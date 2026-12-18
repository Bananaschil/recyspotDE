import { H, L, R } from '../lib.mjs';
// Eigenbetrieb Abfallwirtschaft Mansfeld-Südharz (EAW): three Wertstoffhöfe.
const base = 'https://www.abfallwirtschaft-msh.de/index.php/wehoe-lk-msh/';
const common = {
  kreis: '15087', operator: 'Eigenbetrieb Abfallwirtschaft Mansfeld-Südharz (EAW)', appointment: 'none',
  fees: [
    { item: 'Elektroaltgeräte (ohne Abrufkarte)', price: 'gebührenfrei' },
    { item: 'Befüllte EAW-Grünabfallsäcke und -banderolen', price: 'gebührenfrei' },
    { item: '3,0 m³ Grünschnitt gegen eine Abrufkarte Sperrmüll', price: 'gebührenfrei' },
    { item: 'Batterien, Akkus, CDs, PU-Schaumdosen', price: 'gebührenfrei' },
    { item: 'Weitere Abfälle aus privaten Haushalten (z. B. Baumischabfälle)', price: 'gebührenpflichtig nach Anlage 4 der Abfallgebührensatzung' },
  ],
  fees_source_url: base + 'annahmeuebersicht',
  notes: ['Baumischabfälle mit HBCD-haltigen Dämmstoffen nur in haushaltsüblichen Mengen.'],
};
export default [
  L({ ...common, city: 'Hettstedt', site: 'gewerbering', name: 'Wertstoffhof Hettstedt', address: 'Gewerbering 18, 06333 Hettstedt', phone: '03476 5595028',
    location_hint: 'Einfahrt Tankstelle, Gewerbering hinter der Ritteröder Straße.',
    hours: H('mo,mi 13:00-16:30; di 13:00-18:00; do,fr 09:00-12:00'), rules: [R('sa 09:00-12:00', { nth: [2, 4] })],
    hours_note: 'Zusätzlich jeden 2. und 4. Sonnabend im Monat 09:00-12:00 Uhr.',
    lat: 51.6389817, lng: 11.4814563, source_url: base + 'wertstoffhof-hettstedt' }),
  L({ ...common, city: 'Sangerhausen', site: 'oststrasse', name: 'Wertstoffhof Sangerhausen', address: 'Oststraße 5, 06526 Sangerhausen', phone: '03464 2609136',
    hours: H('mo,di,do,fr 09:00-12:00,12:30-16:30; mi 09:00-12:00; sa 09:00-12:00'),
    lat: 51.481619, lng: 11.3155539, source_url: base + 'wertstoffhof-sangerhausen' }),
  L({ ...common, city: 'Lutherstadt Eisleben', district: 'Unterrißdorf', site: 'unterrissdorf', name: 'Wertstoffhof Unterrißdorf', address: 'Eingangsbereich der ehemaligen Kreismülldeponie, 06295 Unterrißdorf', phone: '03475 663601',
    hours: H('mo,mi,do 09:00-12:00,12:30-16:30; di 09:00-12:00,12:30-18:00; fr 09:00-12:00,12:30-14:30'), rules: [R('sa 09:00-12:00', { nth: [1, 3] })],
    hours_note: 'Zusätzlich jeden 1. und 3. Sonnabend im Monat 09:00-12:00 Uhr.',
    lat: 51.525178, lng: 11.588585, source_url: base + 'wertstoffhof-unterrissdorf' }),
];
