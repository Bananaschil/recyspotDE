import { H, L, A } from '../lib.mjs';
const src = 'https://www.awg-wuppertal.de/privatkunden/recyclinghoefe.html';
const common = {
  kreis: '05124', city: 'Wuppertal', operator: 'AWG Abfallwirtschaftsgesellschaft mbH Wuppertal', appointment: 'none',
  hours: H('di-fr 10:00-18:00; sa 07:30-16:00'), hours_note: 'Montags geschlossen.',
  access: 'Für Wuppertaler Privathaushalte; keine gewerblichen Abfälle (keine Abfälle aus Haussanierungen, Entrümpelungen, größeren Bauvorhaben oder Rodungen). Transporter bis 3,5 t und Tandemanhänger bis 2 t nur 1x pro Quartal; keine Lkw, Traktoren oder 2-Achs-Anhänger.',
  fees: [
    { item: 'Papier, Glas, Metall, Elektrogeräte, Styropor-Formteile, Dispersionsfarben, Altkleider u. a.', price: 'kostenlos' },
    { item: 'Bagatellmenge bis 15 l (max. 1x wöchentlich)', price: 'kostenlos' },
    { item: 'Sperrmüll/Bauschutt, kleine Menge (max. 4 Eimer à 20 l bzw. 4 Säcke à 120 l), Pkw', price: '5,00 €' },
    { item: 'Sperrmüll/Bauschutt, große Menge (bis 1,5 m³), Pkw', price: '10,00 €' },
    { item: 'Grünschnitt, kleine / große Menge, Pkw', price: '2,50 € / 5,00 €' },
    { item: 'Sperrmüll/Bauschutt mit Transporter bis 3,5 t: halbvoll / voll', price: '20,00 € / 40,00 €' },
    { item: 'Grünschnitt mit Transporter bis 3,5 t: halbvoll / voll', price: '10,00 € / 20,00 €' },
    { item: 'Altreifen Pkw (max. 8, nur Bornberg und Widukindstraße)', price: '2,50 € pro Stück' },
  ],
  fees_source_url: src,
  limits: 'Pkw oder Einachsanhänger bis 750 kg: max. 1,5 m³ Sperrmüll, Bauschutt oder Grünschnitt.',
  source_url: src, accepts_source_url: src, checked_at: '2026-12-18', none: ['payment', 'exceptions', 'holidays'],
};
const accBase = { 'grof-restafval': 'Pkw: kleine Menge € 5,00, bis 1,5 m³ € 10,00; Transporter € 20,00/€ 40,00', puin: 'Pkw: kleine Menge € 5,00, bis 1,5 m³ € 10,00; Transporter € 20,00/€ 40,00', tuinafval: 'Pkw: kleine Menge € 2,50, bis 1,5 m³ € 5,00; Transporter € 10,00/€ 20,00',
  papier: 'kostenlos', glas: 'kostenlos', metaal: 'kostenlos', piepschuim: 'Formteile/Chips, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', batterijen: 'kostenlos, auch Lithium', lampen: 'Energiesparlampen/LED, kostenlos', textiel: 'kostenlos', kurk: 'kostenlos', cd: 'kostenlos', pmd: 'Verkaufsverpackungen, kostenlos', frituurvet: 'Einzelmengen bis 5-Liter-Gebinde', kringloop: 'gebrauchtes Spielzeug' };
const accPlus = A({ ...accBase, banden: 'Pkw, max. 8, € 2,50 pro Stück', altolie: 'max. 10 Liter', kca: 'Schadstoffannahme', batterijen: 'kostenlos, auch Autobatterien (2 pro Anlieferung)' });
const accSmall = { accepts: A(accBase), not_accepted: ['banden', 'altolie', 'kca'], hazardous: false };
const plus = ['Schadstoffannahme; Altreifen (max. 8, 2,50 Euro pro Stück), Altöl (max. 10 l) und Autobatterien (2 Stück) nur hier und am anderen Hof mit Schadstoffannahme.'];
export default [
  L({ ...common, site: 'bornberg', name: 'AWG Recyclinghof Bornberg', address: 'Bornberg 22, 42109 Wuppertal', phone: '0202 4042-375', hazardous: true, accepts: accPlus, notes: plus }),
  L({ ...common, site: 'giebel', name: 'AWG Recyclinghof Giebel', address: 'Giebel 30, 42327 Wuppertal', phone: '0202 4042-365', ...accSmall }),
  L({ ...common, site: 'korzerter-strasse', name: 'AWG Recyclinghof Korzerter Straße', address: 'Korzerter Straße 75, 42349 Wuppertal', phone: '+49 202 4042-360', ...accSmall }),
  L({ ...common, site: 'widukindstrasse', name: 'AWG Recyclinghof Widukindstraße', address: 'Widukindstraße 39, 42289 Wuppertal', phone: '0202 4042-730', hazardous: true, accepts: accPlus, notes: plus }),
];
