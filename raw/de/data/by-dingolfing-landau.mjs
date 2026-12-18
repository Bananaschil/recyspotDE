import { H, L, X } from '../lib.mjs';
// AWV Isar-Inn, Landkreis Dingolfing-Landau part. Hours from the AWV's AWIDO app embedded on the Anlagen page.
const src = 'https://www.awv-isar-inn.de/informationen/anlagen-oeffnungszeiten/';
const common = {
  kreis: '09279', operator: 'Abfallwirtschaftsverband Isar-Inn (AWV Isar-Inn)', source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
};
const w = (city, site, address, hours, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours), ...extra });
const alt = (label, from, to, h) => ({ alt_hours: [{ label, hours: H(h), period: { from, to } }] });
const komp = { notes: ['Wertstoffhof mit Kompostplatz.'] };
export default [
  w('Dingolfing', 'bauhofstrasse', 'Bauhofstr. 4, 84130 Dingolfing', 'di 08:00-12:00,13:00-17:00; mi-do 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
  w('Landau an der Isar', 'klaerwerkstrasse', 'Klärwerkstr. 4, 94405 Landau an der Isar', 'mo 09:00-12:00; di-mi 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
  w('Marklkofen', 'reisbacher-strasse', 'Reisbacherstr. 50, 84163 Marklkofen', 'di 13:00-17:00; fr 14:00-17:00; sa 09:00-12:00'),
  w('Pilsting', 'landshuter-strasse', 'Landshuter Str. 24, 94431 Pilsting', 'mi 16:30-18:30; fr 14:00-17:00; sa 08:00-12:00'),
  w('Reisbach', 'schreinerstrasse', 'Schreinerstraße 9, 94419 Reisbach', 'mo 09:00-12:00; mi 15:00-18:00; fr 14:00-18:00; sa 09:00-12:00'),
  w('Eichendorf', 'uferweg', 'Uferweg 12, 94428 Eichendorf', 'mo 16:00-18:00; do 09:00-12:00; fr 13:00-17:00; sa 09:00-12:00', komp),
  w('Loiching', 'isarstrasse', 'Isarstraße 20, 84180 Loiching', 'mi 09:00-12:00; fr 14:00-17:00; sa 09:00-12:00',
    { ...komp, ...alt('1. April bis 31. Oktober', '04-01', '10-31', 'mi 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00') }),
  w('Mamming', 'rosenauer-strasse', 'Rosenauerstr. 21, 94437 Mamming', 'mo 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00',
    { ...komp, alt_hours: [{ label: '1. Dezember bis Ende Februar', hours: H('fr 14:00-17:00; sa 09:00-12:00'), period: { from: '12-01', to: '02-28' } }] }),
  w('Mengkofen', 'esterthaler-strasse', 'Esterthaler Str. 20, 84152 Mengkofen', 'mi 09:00-12:00; fr 13:00-17:00; sa 08:00-12:00', komp),
  w('Moosthenning', 'auenweg', 'Auenweg 22, 84164 Moosthenning', 'fr 14:00-17:00; sa 09:00-12:00',
    { ...komp, ...alt('1. April bis 31. Oktober', '04-01', '10-31', 'di 16:00-19:00; fr 14:00-17:00; sa 09:00-12:00') }),
  w('Niederviehbach', 'gummeringer-strasse', 'Gummeringer Str. 26, 84183 Niederviehbach', 'fr 14:00-17:00; sa 09:00-12:00', komp),
  w('Simbach bei Landau', 'bach', 'Bach 29 1/2, 94436 Simbach bei Landau', 'di,fr 14:00-17:00; sa 09:00-12:00',
    { ...komp, ...alt('1. April bis 31. Oktober', '04-01', '10-31', 'di 15:00-18:00; fr 14:00-17:00; sa 09:00-12:00') }),
  w('Wallersdorf', 'auf-der-oed', 'Auf der Oed 42, 94522 Wallersdorf', 'mo 16:00-18:00; mi 09:00-12:00; fr 14:00-17:30; sa 09:00-12:00', komp),
];
