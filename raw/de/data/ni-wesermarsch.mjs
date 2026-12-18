import { H, X, L, A } from '../lib.mjs';
// GIB Entsorgung Wesermarsch GmbH (for the Landkreis Wesermarsch): five Recyclinghöfe.
const src = 'https://gib-entsorgung.de/haushalte/recyclinghoefe/';
const freeAll = 'Altkleider, Altpapier/Pappe, Altmedikamente, Altglas, Haushaltsbatterien, CDs/DVDs, Druckerpatronen/Toner, Elektrogeräte, Energiesparlampen/Leuchtstoffröhren, Metallschrott, Speisefette';
const common = {
  kreis: '03461', operator: 'GIB Entsorgung Wesermarsch GmbH', appointment: 'none', phone: '04401 98 88 0',
  access: 'Für Abfälle aus privaten Haushalten; laut Broschüre Anlieferung nur für Privatkunden.',
  holidays: 'closed', checked_at: '2026-12-18',
  limits: 'Kleinmengen Haus- und Sperrmüll in Stufen bis 0,5 m³; Kunststofffenster max. 5 Stück (nur Brake).',
  payment: 'Kontaktlos mit EC- und Kreditkarte möglich.',
  hours_note: 'Geschlossen an Feiertagen sowie Karsamstag, Heiligabend und Silvester.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  fees_source_url: 'https://gib-entsorgung.de/wp-content/uploads/2026/07/Broschuere-ab-01.07.2026.pdf',
  source_url: src,
};
// Round 8: Broschüre ab 01.07.2026, Seite "Abfall und Wertstoffannahme auf den Recyclinghöfen".
const paid = [
  { item: 'Hausmüll, Sperrmüll/Holz: 125 l / 250 l / 0,5 m³', price: '€ 3,00 / € 6,00 / € 12,00' },
  { item: 'Gartenabfall', price: '€ 1,00 je 100 Liter' },
  { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '€ 5,00 / € 7,02' },
  { item: 'Lkw-Reifen ohne / mit Felge; Großreifen', price: '€ 19,99 / € 34,99; € 59,98' },
];
const free = { glas: 'kostenfrei', textiel: 'kostenfrei', papier: 'kostenfrei', batterijen: 'kostenfrei; E-Bike-Akkus nur in Brake, keine Weidezaunbatterien', cartridges: 'kostenfrei',
  elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei', lampen: 'kostenfrei', metaal: 'kostenfrei', cd: 'kostenfrei', frituurvet: 'Speisefette kostenfrei',
  tuinafval: '1,00 € je 100 l', banden: 'Pkw 5,00 € ohne, 7,02 € mit Felge' };
const rest = { restafval: '125 l 3,00 €, 250 l 6,00 €, 0,5 m³ 12,00 €', 'grof-restafval': '125 l 3,00 €, 250 l 6,00 €, 0,5 m³ 12,00 €', hout: 'wie Sperrmüll: bis 0,5 m³ 12,00 €' };
const std = H('di-fr 08:00-12:15,13:00-16:30; sa 08:00-12:30');
export default [
  L({ ...common, city: 'Brake (Unterweser)', site: 'alte-roennel', name: 'Recyclinghof Brake', address: 'Alte Rönnel 1 (an der B212), 26919 Brake',
    hours: std, hazardous: true,
    fees: [{ item: freeAll + ', Schadstoffe (außer Altöl)', price: 'kostenlos' }, ...paid, { item: 'Altöl', price: '€ 2,57 pro Liter' },
      { item: 'Kunststofffenster < 80 cm / 80–120 cm / Tür > 120 cm (max. 5 Stück)', price: '€ 6,00 / € 9,00 / € 12,00' },
      { item: 'Entsorgungszentrum: Restmüll/Sperrmüll', price: '€ 243,36 pro t brutto, Mindestentgelt bis 160 kg € 40,13' },
      { item: 'Bauschutt, Hartkunststoffe', price: 'kostenpflichtig' }],
    accepts: A({ ...free, ...rest, kca: 'kostenfrei', altolie: '2,57 € pro Liter', puin: '', 'harde-kunststof': '', mineralwolle: 'laut Preisliste Entsorgungszentrum',
      asbest: 'nur mit Entsorgungsnachweis' }),
    notes: ['Recyclinghof und Entsorgungszentrum.'], lat: 53.2967896, lng: 8.4732843 }),
  L({ ...common, city: 'Nordenham', site: 'martin-pauls-strasse', name: 'Recyclinghof Nordenham', address: 'Martin-Pauls-Straße 152, 26954 Nordenham',
    hours: std, hazardous: true,
    fees: [{ item: freeAll + ', Schadstoffe (außer Altöl)', price: 'kostenlos' }, ...paid, { item: 'Altöl', price: '€ 2,57 pro Liter' }],
    accepts: A({ ...free, ...rest, kca: 'kostenfrei', altolie: '2,57 € pro Liter' }), not_accepted: ['puin', 'asbest', 'mineralwolle'] }),
  L({ ...common, city: 'Lemwerder', site: 'am-leuchtturm', name: 'Recyclinghof Lemwerder', address: 'Am Leuchtturm 10, 27809 Lemwerder',
    hours: std,
    fees: [{ item: freeAll, price: 'kostenlos' }, ...paid, { item: 'Bauschutt, Hartkunststoffe', price: 'kostenpflichtig' }],
    accepts: A({ ...free, ...rest, puin: '', 'harde-kunststof': '' }), not_accepted: ['kca', 'asbest', 'mineralwolle'],
    lat: 53.1651822, lng: 8.6022665 }),
  L({ ...common, city: 'Stadland', district: 'Rodenkirchen', site: 'rodenkirchen', name: 'Recyclinghof/Kompostwerk Rodenkirchen', address: 'Im Gewerbepark 15, 26935 Stadland',
    hours: H('mi-fr 08:00-12:15,13:00-16:30; sa 08:00-12:30'),
    fees: [{ item: freeAll, price: 'kostenlos' }, ...paid.slice(1)],
    accepts: A(free), not_accepted: ['restafval', 'grof-restafval', 'kca', 'asbest', 'mineralwolle'],
    notes: ['Kein Sperrmüll und kein Hausmüll; Verkauf von Komposterde.'] }),
  L({ ...common, city: 'Jade', district: 'Jaderberg', site: 'jaderberg', name: 'Recyclinghof Jaderberg', address: 'An der Bahn 21-25, 26349 Jaderberg',
    hours: H('di 12:00-16:30; fr 12:00-16:30; sa 08:00-12:30'),
    fees: [{ item: freeAll, price: 'kostenlos' }, ...paid, { item: 'Bauschutt', price: 'kostenpflichtig' }],
    accepts: A({ ...free, ...rest, puin: '' }), not_accepted: ['kca', 'asbest', 'mineralwolle'] }),
];
