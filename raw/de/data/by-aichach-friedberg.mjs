import { H, X, L } from '../lib.mjs';
// Landkreis Aichach-Friedberg: Wertstoffsammelstellen of the Kommunale Abfallwirtschaft (Landratsamt).
// List and hours from the AWIDO widget embedded on https://abfallwirtschaft.lra-aic-fdb.de/entsorgung/wertstoffsammelstellen.html
// Not included: Mering (Grüngut- und Bauschuttannahme only).
const SRC = 'https://awido.cubefour.de/Customer/aic-fdb/v3/Recycling.aspx?category=00000000-0000-0000-0000-000000000001';
const XMAS = 'https://www.lra-aic-fdb.de/aktuelle-ereignisse/wertstoffsammelstellen-schliesstage-rund-um-weihnachten-und-den-jahreswechsel/';
const W = (o) => L({
  kreis: '09771', operator: 'Landratsamt Aichach-Friedberg, Kommunale Abfallwirtschaft', appointment: 'none', checked_at: '2026-12-16',
  phone: '08251 92-2050', source_url: SRC,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: XMAS,
  ...o,
});
const WINTER = (h) => [{ label: 'Oktober bis März', hours: H(h), period: { from: '10-01', to: '03-31' } }];
export default [
  W({ city: 'Affing', site: 'affing', name: 'Wertstoffsammelstelle Affing', address: 'Mühlweg 24, Affing',
    hours: H('do 17:00-19:00; sa 09:00-12:00'), notes: ['Auf dem gemeindlichen Bauhof.'] }),
  W({ city: 'Aichach', district: 'Ecknach', site: 'aichach-ecknach', name: 'Wertstoffsammelstelle Aichach-Ecknach', address: 'Augsburger Straße, Aichach',
    hours: H('mo 15:00-18:00; di 14:00-17:00; mi 09:00-12:00,13:00-17:00; do 14:00-17:00; fr 09:00-12:00,13:00-18:00; sa 08:00-14:00') }),
  W({ city: 'Aindling', site: 'aindling-todtenweis', name: 'Wertstoffsammelstelle Aindling/Todtenweis', address: 'Am Bachanger, Aindling',
    hours: H('mi 15:00-18:00; fr 14:00-18:00; sa 08:00-13:00') }),
  W({ city: 'Dasing', site: 'dasing', name: 'Wertstoffsammelstelle Dasing', address: 'Laichwiesenweg 5, Dasing',
    hours: H('di 09:00-13:00,14:00-17:00; fr 14:00-17:00; sa 08:00-12:00') }),
  W({ city: 'Friedberg', site: 'friedberg', name: 'Wertstoffsammelstelle Friedberg', address: 'Münchener Straße (auf der Bauschuttdeponie), Friedberg',
    hours: H('di-do 08:00-12:00,13:00-16:00; fr 08:00-12:00,13:00-18:00; sa 08:00-14:00') }),
  W({ city: 'Kissing', site: 'kissing', name: 'Wertstoffsammelstelle Kissing', address: 'Am Moosstaudenweg, Kissing',
    hours: H('mo,fr 15:00-18:30; sa 09:00-13:30'), alt_hours: WINTER('mo,fr 12:30-16:00; sa 09:00-13:30') }),
  W({ city: 'Kühbach', site: 'kuehbach', name: 'Wertstoffsammelstelle Kühbach', address: 'Daimlerstraße 7, Kühbach',
    hours: H('fr 14:00-17:00; sa 10:00-13:00') }),
  W({ city: 'Merching', site: 'merching', name: 'Wertstoffsammelstelle Merching', address: 'Steindorfer Str. 28, Merching',
    hours: H('di 17:00-19:00; sa 09:00-12:00'), notes: ['Am Bauhof.'] }),
  W({ city: 'Obergriesbach', site: 'obergriesbach', name: 'Wertstoffsammelstelle Obergriesbach', address: 'Zum Gemeinschaftshaus, Obergriesbach',
    hours: H('sa 09:00-12:00') }),
  W({ city: 'Pöttmes', site: 'poettmes', name: 'Wertstoffsammelstelle Pöttmes', address: 'Rudolf-Diesel-Str. 4, Pöttmes',
    hours: H('mi 16:00-18:00; fr 14:00-17:00; sa 10:00-14:00') }),
  W({ city: 'Rehling', site: 'rehling', name: 'Wertstoffsammelstelle Rehling', address: 'Rudolf-Diesel-Str. 2, Rehling',
    hours: H('mi 17:00-19:00; sa 09:30-12:30'), alt_hours: WINTER('mi 16:00-18:00; sa 09:30-12:30'), notes: ['Am neuen Bauhof.'] }),
];
