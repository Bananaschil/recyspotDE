import { H, L } from '../lib.mjs';
// Landkreis Coburg: Wertstoffhöfe from the Landkreis's official AWIDO Abfall-App (linked on landkreis-coburg.de).
const src = 'https://awido.cubefour.de/Customer/coburg/v3/Recycling.aspx';
// Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026: seasonal Wednesday hours for Ebersdorf and Untersiemau.
const AMTSBLATT = 'https://ol.wittich.de/titel/2181/ausgabe/7/2026/artikel/00000000000052670526-OL-2181-2026-14-7-0';
const common = {
  kreis: '09473', operator: 'Landkreis Coburg', source_url: src, appointment: 'none',
  notes: ['Die Nutzung der Wertstoffhöfe ist über die Grundgebühr der Müllabfuhr abgedeckt.'],
  fees_source_url: 'https://www.landkreis-coburg.de/leben/bauen-wohnen-umwelt-klima-natur/abfallwirtschaft',
};
const w = (city, site, address, hours, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours), ...extra });
export default [
  w('Ahorn', 'bauhof', 'Bauhof, Ahorn', 'mi 16:00-18:00; sa 10:00-12:30'),
  w('Bad Rodach', 'elsaer-strasse', 'Elsaer Straße 7, Bad Rodach', 'mi 16:00-18:00; sa 10:00-12:00'),
  w('Dörfles-Esbach', 'bauhof', 'Bauhof, Dörfles-Esbach', 'di 15:00-17:00; sa 10:00-12:00'),
  w('Ebersdorf b. Coburg', 'alte-klaeranlage', 'Alte Kläranlage, Ebersdorf b. Coburg', 'mi 16:00-18:30; sa 09:00-12:00',
    { alt_hours: [{ label: 'Winterzeit', hours: H('mi 15:30-18:00; sa 09:00-12:00'), period: { wintertime: true, offset_days: 0 } }],
      hours_note: 'Mittwochs Sommerzeit 16:00–18:30, Winterzeit 15:30–18:00 Uhr (Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026).',
      source_url: AMTSBLATT, checked_at: '2026-12-18' }),
  w('Grub am Forst', 'alter-bauhof', 'Alter Bauhof, Grub am Forst', 'mi 15:30-17:00; sa 10:00-11:30'),
  w('Itzgrund', 'kaltenbrunn', 'Bahnhofstr., Itzgrund-Kaltenbrunn', 'mi 16:00-18:00; sa 10:00-12:00', { district: 'Kaltenbrunn' }),
  w('Lautertal', 'unterlauter', 'Kläranlage, Lautertal-Unterlauter', 'mi 16:00-18:00; sa 10:00-12:00',
    { district: 'Unterlauter', alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('mi 16:00-18:00; sa 13:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
  w('Meeder', 'am-bahnhof', 'Am Bahnhof, Meeder', 'mi 16:00-18:00; sa 10:00-12:00'),
  w('Neustadt b. Coburg', 'kompostplatz', 'Am Kompostplatz, Neustadt b. Coburg', 'mo 16:00-18:00; mi 15:00-17:00; sa 09:00-13:00'),
  w('Rödental', 'moenchroedener-strasse', 'Mönchrödener Straße 4, Rödental', 'mo,mi,fr 14:00-18:00'),
  w('Seßlach', 'bauhof', 'Bauhof, Seßlach', 'mi 16:00-18:00; sa 10:00-12:00'),
  w('Sonnefeld', 'weidhaeuser-strasse', 'Weidhäuser Str. 58, Sonnefeld', 'mi 16:00-18:00; sa 09:30-12:00'),
  w('Untersiemau', 'am-bauhof', 'Am Bauhof, Untersiemau', 'mi 15:30-18:00; sa 09:30-12:00',
    { alt_hours: [{ label: 'Winterzeit', hours: H('mi 15:30-17:00; sa 09:30-12:00'), period: { wintertime: true, offset_days: 0 } }],
      hours_note: 'Mittwochs Sommerzeit 15:30–18:00, Winterzeit 15:30–17:00 Uhr (Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026).',
      source_url: AMTSBLATT, checked_at: '2026-12-18' }),
  w('Weitramsdorf', 'weidach', 'Weidach, geg. Bauhof, Weitramsdorf', 'mi 16:00-18:00; sa 09:30-12:30', { district: 'Weidach' }),
];
