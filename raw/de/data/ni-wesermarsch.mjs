import { H, X, L } from '../lib.mjs';
// GIB Entsorgung Wesermarsch GmbH (for the Landkreis Wesermarsch): five Recyclinghöfe.
const src = 'https://gib-entsorgung.de/haushalte/recyclinghoefe/';
const freeAll = 'Altkleider, Altpapier/Pappe, Altmedikamente, Altglas, Haushaltsbatterien, CDs/DVDs, Druckerpatronen/Toner, Elektrogeräte, Energiesparlampen/Leuchtstoffröhren, Metallschrott, Speisefette';
const common = {
  kreis: '03461', operator: 'GIB Entsorgung Wesermarsch GmbH', appointment: 'none', phone: '04401 98 88 0',
  access: 'Für Abfälle aus privaten Haushalten.',
  payment: 'Kontaktlos mit EC- und Kreditkarte möglich.',
  hours_note: 'Geschlossen an Feiertagen sowie Karsamstag, Heiligabend und Silvester.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  fees_source_url: 'https://gib-entsorgung.de/wp-content/uploads/2026/07/Broschuere-ab-01.07.2026.pdf',
  source_url: src,
};
const std = H('di-fr 08:00-12:15,13:00-16:30; sa 08:00-12:30');
export default [
  L({ ...common, city: 'Brake (Unterweser)', site: 'alte-roennel', name: 'Recyclinghof Brake', address: 'Alte Rönnel 1 (an der B212), 26919 Brake',
    hours: std, hazardous: true,
    fees: [{ item: freeAll + ', Schadstoffe', price: 'kostenlos' }, { item: 'Altreifen, Gartenabfälle, Hausmüll, Sperrmüll, Altholz, Bauschutt, Altöl, Hartkunststoffe', price: 'kostenpflichtig' }],
    notes: ['Recyclinghof und Entsorgungszentrum.'], lat: 53.2967896, lng: 8.4732843 }),
  L({ ...common, city: 'Nordenham', site: 'martin-pauls-strasse', name: 'Recyclinghof Nordenham', address: 'Martin-Pauls-Straße 152, 26954 Nordenham',
    hours: std, hazardous: true,
    fees: [{ item: freeAll + ', Schadstoffe', price: 'kostenlos' }, { item: 'Altreifen, Gartenabfälle, Hausmüll, Sperrmüll, Altholz, Altöl', price: 'kostenpflichtig' }] }),
  L({ ...common, city: 'Lemwerder', site: 'am-leuchtturm', name: 'Recyclinghof Lemwerder', address: 'Am Leuchtturm 10, 27809 Lemwerder',
    hours: std,
    fees: [{ item: freeAll, price: 'kostenlos' }, { item: 'Altreifen, Gartenabfälle, Hausmüll, Sperrmüll, Altholz, Bauschutt, Hartkunststoffe', price: 'kostenpflichtig' }],
    lat: 53.1651822, lng: 8.6022665 }),
  L({ ...common, city: 'Stadland', district: 'Rodenkirchen', site: 'rodenkirchen', name: 'Recyclinghof/Kompostwerk Rodenkirchen', address: 'Im Gewerbepark 15, 26935 Stadland',
    hours: H('mi-fr 08:00-12:15,13:00-16:30; sa 08:00-12:30'),
    fees: [{ item: freeAll, price: 'kostenlos' }, { item: 'Altreifen, Gartenabfälle', price: 'kostenpflichtig' }],
    notes: ['Kein Sperrmüll und kein Hausmüll; Verkauf von Komposterde.'] }),
  L({ ...common, city: 'Jade', district: 'Jaderberg', site: 'jaderberg', name: 'Recyclinghof Jaderberg', address: 'An der Bahn 21-25, 26349 Jaderberg',
    hours: H('di 12:00-16:30; fr 12:00-16:30; sa 08:00-12:30'),
    fees: [{ item: freeAll, price: 'kostenlos' }, { item: 'Altreifen, Gartenabfälle, Hausmüll, Sperrmüll, Altholz, Bauschutt', price: 'kostenpflichtig' }] }),
];
