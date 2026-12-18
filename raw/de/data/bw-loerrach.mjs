import { H, X, L } from '../lib.mjs';
// Location data and hours from the Standorte module embedded on the Einrichtungen page
// (service.abfall-loerrach-landkreis.de WasteManagementServlet, category Recyclingzentren/-höfe; read in a browser 2026-12-16).
// The module only shows a two-week plan, but each site's OPENINGHOURS rule (re-read 2026-12-18) has no seasonal parts:
// the weekly hours apply all year; closures after holidays from the Sonderschließtage 2027 PDF.
const src = 'https://www.abfallwirtschaft-loerrach-landkreis.de/einrichtungen';
const closures = 'https://www.abfallwirtschaft-loerrach-landkreis.de/ceasy/resource/?id=15792&download=1';
const op = 'Eigenbetrieb Abfallwirtschaft Landkreis Lörrach';
const weekNote = 'Ganzjährig gleiche Öffnungszeiten laut Standorte-Modul. An Feiertagen und teils am Tag danach geschlossen (Containerwechsel).';
const xmas = X({
  '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-01-07': 0,
  '2027-03-26': 0, '2027-03-27': 0, '2027-03-29': 0, '2027-03-30': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0,
  '2027-05-18': 0, '2027-05-27': 0, '2027-11-01': 0, '2027-11-02': 0, '2027-12-24': 0, '2027-12-25': 0, '2027-12-31': 0,
});
const zentrum = {
  kreis: '08336', operator: op, appointment: 'none', exceptions: xmas, exceptions_source_url: closures, source_url: src,
  hours_note: weekNote, checked_at: '2026-12-18',
  notes: ['Recyclingzentrum mit umfangreichem Annahmespektrum (u. a. auch Elektrogeräte, Lampen, Batterien).'],
};
const hof = {
  kreis: '08336', operator: op, appointment: 'none', exceptions: xmas, exceptions_source_url: closures, source_url: src,
  hours_note: weekNote, checked_at: '2026-12-18',
  notes: [
    'Recyclinghof mit reduziertem Annahmespektrum: seit 2025 keine Annahme von Elektroschrott, Lampen/Leuchtstoffröhren und Batterien (nur auf den Recyclingzentren).',
  ],
};
export default [
  L({
    kreis: '08336', city: 'Steinen', site: 'bahnhofstrasse', name: 'Recyclinghof Steinen', operator: op,
    address: 'Bahnhofstraße, 79585 Steinen', appointment: 'none',
    hours: H('fr 15:00-18:00; sa 09:00-14:00'),
    notes: [
      'Angenommen werden u. a. Altglas, Altholz, Altmetall, Papier und Kartonage, Alttextilien, Flachglas, Hartkunststoff, Keramik, Speiseöle und Sperrmüll.',
      'Seit 2025 keine Annahme von Elektroschrott, Lampen, Batterien, CDs/DVDs und Toner (nur auf den Recyclingzentren).',
    ],
    exceptions: xmas,
    exceptions_source_url: closures,
    source_url: src,
  }),
  L({ ...zentrum, city: 'Kandern', site: 'papierweg', name: 'Recyclingzentrum Kandern', address: 'Papierweg 17/1, 79400 Kandern',
    hours: H('di 09:00-12:00; do 14:00-17:00; sa 09:00-12:00'),
    notes: [...zentrum.notes, 'Mittel- bis langfristig ist ein Ausbau zum großen Recyclingzentrum geplant.'] }),
  L({ ...zentrum, city: 'Lörrach', district: 'Haagen', site: 'haagen', name: 'Recyclingzentrum Lörrach-Haagen',
    address: 'Querspange zw. B317 und Lörracherstraße, 79539 Lörrach',
    hours: H('mo-do 09:00-12:00,13:00-16:00; fr 09:00-12:00,13:00-18:00; sa 08:00-15:00'),
    notes: [...zentrum.notes, 'Mittel- bis langfristig ist ein Ausbau geplant.'] }),
  L({ ...zentrum, city: 'Rheinfelden (Baden)', district: 'Herten', site: 'herten', name: 'Recyclingzentrum Rheinfelden-Herten',
    address: 'Bundesstraße 34, 79618 Rheinfelden',
    hours: H('mo,di 13:00-17:00; do 09:00-12:00; fr 13:00-18:00; sa 08:00-13:00'),
    notes: [...zentrum.notes, 'Auf der ehemaligen Deponie an der B34 zwischen Grenzach-Wyhlen und Rheinfelden-Herten; bereits ausgebautes Recyclingzentrum.'] }),
  L({ ...zentrum, city: 'Schönau im Schwarzwald', site: 'schoenenbuchen', name: 'Recyclingzentrum Schönau im Schwarzwald',
    address: 'Schönenbuchen 4-6, 79677 Schönau im Schwarzwald',
    hours: H('di 09:00-12:00; do 14:00-17:00; sa 08:00-14:00'),
    notes: [...zentrum.notes, 'Mittel- bis langfristig ist ein Ausbau zum großen Recyclingzentrum geplant.'] }),
  L({ ...zentrum, city: 'Schopfheim', site: 'lusring', name: 'Recyclingzentrum Schopfheim', address: 'Lusring 10, 79650 Schopfheim',
    hours: H('di 08:00-12:00; mi,do 14:00-17:00; sa 08:00-15:00'),
    notes: [...zentrum.notes, 'Mittel- bis langfristig ist ein Ausbau zum großen Recyclingzentrum geplant.'] }),
  L({ ...zentrum, city: 'Weil am Rhein', site: 'weidstrasse', name: 'Übergangsrecyclinghof Weil am Rhein',
    address: 'Lofo-Gewerbepark, Weidstraße 9, 79576 Weil am Rhein',
    hours: H('mo 14:00-17:00; di 12:00-17:00; mi 14:00-17:00; do 12:00-17:00; fr 14:00-17:00; sa 08:00-14:00'),
    notes: [
      'Übergangsstandort nach Schließung des Recyclingzentrums Weil am Rhein-Märkt zum 01.07.2026; ein neues Recyclingzentrum ist geplant.',
      'Am Übergangsstandort keine Annahme von Elektrogeräten, Lampen, Leuchtstoffröhren, Batterien und Toner-/Tintenkartuschen.',
    ] }),
  L({ ...hof, city: 'Rheinfelden (Baden)', site: 'werderstrasse', name: 'Recyclinghof Rheinfelden-Stadt', address: 'Werderstrasse 39 a, 79618 Rheinfelden',
    hours: H('fr 15:00-18:00; sa 09:00-14:00') }),
  L({ ...hof, city: 'Rümmingen', site: 'gewerbestrasse', name: 'Recyclinghof Rümmingen', address: 'Gewerbestrasse 2 (beim Bauhof), 79595 Rümmingen',
    hours: H('fr 16:00-18:00; sa 09:00-12:00') }),
  L({ ...hof, city: 'Zell im Wiesental', site: 'riedicherstrasse', name: 'Recyclinghof Zell im Wiesental',
    address: 'Riedicherstraße 17 (Bauunternehmung Kiefer), 79669 Zell im Wiesental',
    hours: H('fr 15:00-18:00; sa 09:00-14:00'),
    notes: [...hof.notes, 'Pachtvertrag vom Betreiber gekündigt; der Standort bleibt bis Mitte 2027 als Übergangslösung bestehen, ein neuer Standort in Hausen im Wiesental wird geprüft.'] }),
];
