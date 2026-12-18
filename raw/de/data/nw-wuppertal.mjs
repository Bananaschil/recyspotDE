import { H, L } from '../lib.mjs';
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
  ],
  fees_source_url: src,
  limits: 'Pkw oder Einachsanhänger bis 750 kg: max. 1,5 m³ Sperrmüll, Bauschutt oder Grünschnitt.',
  source_url: src,
};
const plus = ['Schadstoffannahme; Altreifen (max. 8, 2,50 Euro pro Stück), Altöl (max. 10 l) und Autobatterien (2 Stück) nur hier und am anderen Hof mit Schadstoffannahme.'];
export default [
  L({ ...common, site: 'bornberg', name: 'AWG Recyclinghof Bornberg', address: 'Bornberg 22, 42109 Wuppertal', phone: '0202 4042-375', hazardous: true, notes: plus }),
  L({ ...common, site: 'giebel', name: 'AWG Recyclinghof Giebel', address: 'Giebel 30, 42327 Wuppertal', phone: '0202 4042-365' }),
  L({ ...common, site: 'korzerter-strasse', name: 'AWG Recyclinghof Korzerter Straße', address: 'Korzerter Straße 75, 42349 Wuppertal', phone: '+49 202 4042-360' }),
  L({ ...common, site: 'widukindstrasse', name: 'AWG Recyclinghof Widukindstraße', address: 'Widukindstraße 39, 42289 Wuppertal', phone: '0202 4042-730', hazardous: true, notes: plus }),
];
