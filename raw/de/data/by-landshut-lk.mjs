import { H, L } from '../lib.mjs';
// Landkreis Landshut: Altstoffsammelstellen (overview PDF "Öffnungszeiten der Altstoffsammelstellen", gültig ab 01.04.2026).
const src = 'https://www.landkreis-landshut.de/media/4264/oeffnungszeiten-altstoffsammelstellen_ab_01_04_2026.pdf';
const UHR = { wintertime: true, offset_days: 0 };
const AO = { from: '10-01', to: '03-31' };
const a = (city, site, address, summer, winter, period, extra = {}) => L({
  kreis: '09274', city, site, name: `Altstoffsammelstelle ${city}`, operator: 'Landkreis Landshut',
  address, hours: H(summer),
  ...(winter ? { alt_hours: [{ label: period === UHR ? 'Winterzeit (mit der Zeitumstellung)' : 'Winteröffnungszeit', hours: H(winter), period }] } : {}),
  source_url: src, ...extra,
});
export default [
  a('Adlkofen', 'adlkofen', 'Frauenberger Str. 20 (im Bauhofgelände), Adlkofen', 'do 15:00-18:00; sa 09:00-13:00', 'do 14:30-16:30; sa 09:00-12:00', UHR),
  a('Aham', 'aham', 'Hauptstraße 78 (Loizenkirchen), Aham', 'mi 13:00-17:00; sa 09:00-12:00', 'mi 12:30-16:30; sa 09:00-12:00', UHR, { district: 'Loizenkirchen' }),
  a('Altdorf', 'altdorf', 'Rottenburger Straße 36, Altdorf', 'di,fr 15:00-18:00; sa 10:00-16:00', 'di,fr 14:00-17:00; sa 10:00-16:00', UHR),
  a('Altfraunhofen', 'altfraunhofen', 'Obergangkofener Straße 6, Altfraunhofen', 'mi 15:00-19:00; sa 09:00-13:00', 'mi 13:00-16:00; sa 09:00-12:00', AO),
  a('Baierbach', 'baierbach', 'Hauptstraße 13 a, Baierbach', 'mi 16:00-19:00; sa 09:00-12:00', 'mi 14:00-16:00; sa 09:00-12:00', AO),
  a('Bayerbach b. Ergoldsbach', 'bayerbach', 'Penk 30 (neben der Kläranlage), Bayerbach b. E.', 'mi 13:30-16:30; sa 12:00-16:00', null, null),
  a('Bodenkirchen', 'bonbruck', 'Ortsteil Bonbruck, Neuhofer Straße 5, Bodenkirchen', 'mi,fr 14:00-17:00; sa 09:00-12:00', 'mi 13:00-16:00; sa 09:00-12:00', UHR, { district: 'Bonbruck' }),
  a('Bruckberg', 'bruckberg', 'Bergstraße 4a, Bruckberg', 'di 17:00-19:00; fr 13:00-17:00; sa 09:00-12:00', 'fr 12:30-16:30; sa 09:00-12:00', AO),
  a('Buch am Erlbach', 'niedererlbach', 'Am Schulfang 1 (Ortsteil Niedererlbach), Buch a. Erlbach', 'mi 14:00-18:00; sa 09:00-12:00', 'mi 13:30-16:30; sa 09:00-12:00', UHR, { district: 'Niedererlbach' }),
  a('Eching', 'eching', 'Ebenau 6 (gegenüber Ortsteil Haunwang), Eching', 'mi 14:00-18:00; sa 09:00-13:00', 'mi 14:00-17:00; sa 09:00-12:00', UHR),
  a('Ergolding', 'ergolding', 'Sportplatzstraße 19, Ergolding', 'di,fr 15:00-18:00; sa 10:00-15:00', 'di,fr 14:00-16:00; sa 10:00-13:00', UHR),
  a('Ergoldsbach', 'neufahrn', 'Regensburger Straße 86, Ergoldsbach-Neufahrn', 'mi,fr 14:00-16:30; sa 09:30-13:30', null, null, { name: 'Altstoffsammelstelle Ergoldsbach-Neufahrn', notes: ['Öffnungszeiten gelten ganzjährig.'] }),
  a('Essenbach', 'essenbach', 'Ahrainer Straße 73, Essenbach', 'mi,fr 15:00-18:00; sa 09:00-12:00', 'mi,fr 14:00-16:30; sa 09:30-12:00', UHR),
  a('Furth', 'furth', 'Schatzhofener Straße 20, Furth', 'mi 14:00-18:00; sa 10:00-14:00', 'mi 12:00-16:00; sa 10:00-14:00', UHR),
  a('Geisenhausen', 'geisenhausen', 'Vilsbiburger Straße 33, Geisenhausen', 'mi 14:00-18:00; sa 09:00-13:00', 'mi 13:00-17:00; sa 09:00-12:00', UHR),
  a('Gerzen', 'gerzen', 'Mitterau 1, Gerzen', 'mi 13:00-17:00; sa 09:00-12:00', 'mi 13:00-16:00; sa 09:00-12:00', UHR),
  a('Hohenthann', 'hohenthann', 'Auhof 4, Hohenthann', 'mi 14:00-17:00; sa 09:00-13:00', 'mi 14:00-16:30; sa 09:00-13:00', { from: '11-01', to: '01-31' }),
  a('Kröning', 'kirchberg', 'Kirchensteig (Ortsteil Kirchberg, beim Bauhof), Kröning', 'mi 16:00-18:00; sa 09:00-12:00', 'mi 14:00-16:00; sa 09:00-12:00', UHR, { district: 'Kirchberg' }),
  a('Kumhausen', 'kumhausen', 'Rosenheimer Straße 58, Kumhausen', 'mi,fr 15:00-18:00; sa 09:00-12:00', 'fr 14:00-16:00; sa 10:00-13:00', UHR),
  a('Niederaichbach', 'niederaichbach', 'Flurweg 10, Niederaichbach', 'mi,fr 15:00-18:00; sa 09:00-12:00', 'fr 14:00-16:00; sa 09:00-12:00', UHR),
  a('Obersüßbach', 'obersuessbach', 'Höhenweg 25, Obersüßbach', 'mi 15:00-18:00; sa 10:00-13:00', 'sa 10:00-13:00', { from: '11-01', to: '02-28' }),
  a('Pfeffenhausen', 'pfeffenhausen', 'Rottenburger Straße 75, Pfeffenhausen', 'mi 14:00-18:00; sa 09:00-12:00', 'mi 14:00-16:30; sa 09:00-12:00', UHR),
  a('Postau', 'postau', 'Zwischen Hagmühle und Oberköllnbach, in der Kläranlage, Postau', 'mi 13:00-16:00; sa 10:00-13:00', null, null),
  a('Rottenburg a.d. Laaber', 'rottenburg', 'Am Klärwerk 3, Rottenburg/L.', 'fr 13:00-17:00; sa 09:00-11:30', 'fr 13:00-16:30; sa 09:00-11:30', { from: '11-01', to: '01-31' }),
  a('Tiefenbach', 'tiefenbach', 'Bauhofstraße 1, Tiefenbach', 'mi 17:00-19:00; fr 14:00-18:00; sa 09:00-12:00', 'fr 14:00-17:00; sa 09:00-13:00', UHR),
  a('Velden', 'velden', 'Ziegeleistraße 21, Velden', 'mi 14:00-18:00; fr 13:00-17:00; sa 09:00-12:00', null, null),
  a('Vilsbiburg', 'vilsbiburg', 'Mühlen 90 1/2 (neben der Kläranlage), Vilsbiburg', 'mi,fr 13:00-17:00; sa 09:00-13:00', 'mi,fr 13:00-16:00; sa 09:00-12:00', UHR),
  a('Vilsheim', 'vilsheim', 'Froschauer Weg 3, Vilsheim', 'mi 16:00-19:00; sa 09:00-12:00', 'mi 14:00-16:00; sa 09:00-12:00', AO),
  a('Weihmichl', 'weihmichl', 'Stollnrieder Straße 6b, Weihmichl', 'mi 15:00-18:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', UHR),
  a('Weng', 'weng', 'Friedhofstraße 25 (neben der Kläranlage), Weng', 'mi 16:00-18:00; sa 09:00-12:00', 'sa 09:00-12:00', UHR),
  a('Wörth a.d. Isar', 'woerth', 'Siemensstraße 50 a (im Gewerbegebiet, hinter der Müllumladestation), Wörth', 'mi,fr 16:00-18:00; sa 09:00-12:00', 'fr 15:00-16:30; sa 09:00-12:00', UHR),
  a('Wurmsham', 'wurmsham', 'Weihprechtinger Straße 5, Wurmsham', 'mi 15:00-17:00; sa 09:00-11:00', 'mi 14:00-16:00; sa 09:00-11:00', UHR),
];
