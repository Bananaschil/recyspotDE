import { H, L } from '../lib.mjs';
const src = 'https://www.heb-hagen.de/rund-um-den-muell/standorte/abgabe-und-sammelstellen.html';
const common = {
  kreis: '05914', city: 'Hagen', operator: 'HEB GmbH Hagener Entsorgungsbetrieb', appointment: 'none',
  hours: H('mo,di 07:30-16:00; mi 07:30-17:00; do,fr 07:30-16:00; sa 08:30-12:30'),
  source_url: src,
};
export default [
  L({ ...common, site: 'muellverbrennungsanlage', name: 'Wertstoffhof Müllverbrennungsanlage', address: 'Am Pfannenofen 39, 58097 Hagen', phone: '02331 3544 3868', hazardous: true,
    fees: [{ item: 'Altpapier, Altglas, Metall, Elektroschrott, Schadstoffe, Verpackungen, Altkleider, Batterien', price: 'kostenlos' }, { item: 'Sperrmüll, Restmüll', price: 'kostenpflichtig' }], fees_source_url: src,
    notes: ['Größte Abgabestelle des HEB.'] }),
  L({ ...common, site: 'obernahmer', name: 'Wertstoffhof Obernahmer', address: 'Obernahmer Straße 10, 58119 Hagen', phone: '02334 92955',
    notes: ['Altpapier, Altglas, Verpackungen, Elektrogeräte, Altmetall, Küchen- und Gartenabfälle, Altkleider, Batterien.'] }),
  L({ ...common, site: 'haspe', district: 'Haspe', name: 'Wertstoffhof Haspe', address: 'Tückingstraße 2z, 58135 Hagen',
    notes: ['Altpapier, Altglas, Verpackungen, Altmetall, Küchen- und Gartenabfälle, Batterien, Altkleider.'] }),
  L({ ...common, site: 'fuhrpark', name: 'Abgabestelle HEB Fuhrpark', address: 'Fuhrparkstraße 14-20, 58089 Hagen', hours: H('mo-sa 09:00-20:00'), phone: '02331 3544 4444',
    fees: [{ item: 'Papier und Kartonagen, Altglas, Verpackungen, Batterien, CDs', price: 'kostenlos' }], fees_source_url: src,
    notes: ['Nur Papier, Glas, Verpackungen, Batterien, CDs und Korken.'] }),
];
