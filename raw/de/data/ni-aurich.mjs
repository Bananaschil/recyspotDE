import { H, L } from '../lib.mjs';
// Landkreis Aurich: Entsorgungszentrum + Wertstoffhöfe run by MKW Materialkreislauf- und Kompostwirtschaft GmbH & Co. KG (one page).
const src = 'https://mkw-grossefehn.de/selbstanlieferung/wertstoffhoefe-selbstanlieferung.html';
const common = {
  kreis: '03452', operator: 'MKW Materialkreislauf- und Kompostwirtschaft GmbH & Co. KG (Abfallwirtschaft Landkreis Aurich)', appointment: 'none',
  source_url: src, fees_source_url: src, hazardous: true,
  fees: [
    { item: 'Altpapier, Gelbe Säcke, Altmetall, Altglas, Elektroaltgeräte, Batterien, Altkleider', price: 'kostenlos' },
    { item: 'Sperrmüll, Restmüll, Altholz, Grünabfälle u. a.', price: 'kostenpflichtig nach Volumen (bis 200 kg) bzw. Gewicht (ab 200 kg)' },
  ],
  payment: 'Kartenzahlung möglich (Girocard, Maestro, Mastercard, VISA, V Pay)',
};
export default [
  L({ ...common, city: 'Großefehn', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Großefehn', address: 'Holtmeedeweg 6, 26629 Großefehn', phone: '04941 167100',
    hours: H('mo-fr 09:00-12:00,13:00-16:00; sa 08:00-12:00'), hours_note: 'Schadstoffannahme samstags in ungeraden Kalenderwochen 09:00-12:00 Uhr.' }),
  L({ ...common, city: 'Südbrookmerland', district: 'Georgsheil', site: 'wertstoffhof-georgsheil', name: 'Wertstoffhof Georgsheil', address: 'Gewerbestraße 62, 26624 Südbrookmerland', phone: '04941 167084',
    hours: H('mo-fr 09:00-12:00,13:00-16:00; sa 08:00-12:00'), hours_note: 'Schadstoffannahme freitags in geraden Kalenderwochen 13:30-16:00 Uhr.', lat: 53.4632803, lng: 7.2894476 }),
  L({ ...common, city: 'Hage', site: 'wertstoffhof', name: 'Wertstoffhof Hage', address: 'Krumme Sieben 5, 26524 Hage', phone: '04941 167090',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), hours_note: 'Schadstoffannahme freitags in ungeraden Kalenderwochen 13:30-16:00 Uhr.', lat: 53.6187157, lng: 7.3012425 }),
  L({ ...common, city: 'Norderney', site: 'wertstoffhof', name: 'Wertstoffhof Norderney', address: 'Unnert Diek 3, 26548 Norderney', phone: '04932 81730',
    hours: H('mo,mi,fr 08:00-12:00,14:00-16:00; di,do 08:00-12:00'), hours_note: 'Schadstoffannahme am 1. Freitag im Monat 09:00-11:00 Uhr.' }),
  L({ ...common, city: 'Juist', site: 'wertstoffhof', name: 'Wertstoffhof Juist', address: 'Am Hafen, 26571 Juist', phone: '04935 1520',
    hours: H('mo,fr 09:00-12:00; di-do 14:00-16:00'), hazardous: undefined, notes: ['Schadstoffannahme nur an einzelnen Terminen.'] }),
  L({ ...common, city: 'Baltrum', site: 'wertstoffhof', name: 'Wertstoffhof Baltrum', address: 'Westdorf 276, 26579 Baltrum', phone: '04939 450',
    hours: H('di 14:00-17:00'), hazardous: undefined, notes: ['Schadstoffannahme nur an einzelnen Terminen.'] }),
];
