import { H, L } from '../lib.mjs';
// Landkreis Mühldorf a. Inn: Wertstoffhöfe der Kommunalen Abfallwirtschaft.
// Source: "Wertstoffhof Öffnungszeiten 2026" (Stand Januar 2026), linked from the LRA Wertstoffhöfe page.
const src = 'https://www.lra-mue.de/fileadmin/user_upload/umwelt_klimaschutz_und_energie/abfallwirtschaft/merkblaetter/oeffnungszeiten_wsh.pdf';
const SUMMER = { from: '03-01', to: '11-30' };
// winter = 1.12. bis Ende Februar; summer = 1.3. bis 30.11.
const w = (city, site, address, winter, summer, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09183', city, site, name: `Wertstoffhof ${city}`, operator: 'Landratsamt Mühldorf a. Inn (Kommunale Abfallwirtschaft)',
  address, hours: H(winter),
  ...(summer && summer !== winter ? { alt_hours: [{ label: '1. März bis 30. November', hours: H(summer), period: SUMMER }] } : {}),
  source_url: src, ...extra,
});
export default [
  w('Ampfing', 'sankt-christophorus-strasse', 'Sankt-Christophorus-Str. 39, 84539 Ampfing', 'di 17:00-19:00; fr 15:00-18:00; sa 09:00-12:00'),
  w('Aschau a. Inn', 'finkenweg', 'Finkenweg 8 a, 84544 Aschau a. Inn', 'mo 17:00-18:00; fr 16:00-18:00', 'mo 17:00-19:00; fr 16:00-18:00'),
  w('Buchbach', 'schulstrasse', 'Schulstr. 8, 84428 Buchbach', 'di 15:00-17:00; sa 10:00-12:00', 'di 15:00-18:00; do 16:00-18:00; sa 10:00-14:00'),
  w('Gars a. Inn', 'lengmooser-strasse', 'Lengmooser Str. 16, 83536 Gars a. Inn', 'mi 17:00-19:00; fr 15:00-18:00; sa 10:00-12:00'),
  w('Haag i. OB', 'heimgartenstrasse', 'Heimgartenstr. 14, 83527 Haag i. OB', 'do 17:00-19:00; fr 14:00-17:00; sa 09:00-12:00',
    'mo 17:00-19:00; do 16:00-19:00; fr 14:00-17:00; sa 09:00-13:00'),
  w('Heldenstein', 'harting', 'Harting, an der Kläranlage, 84431 Heldenstein', 'mi,fr 16:00-18:00; sa 14:00-16:00', null, { district: 'Harting' }),
  w('Kraiburg a. Inn', 'graf-engelbert-strasse', 'Graf-Engelbert-Str. 11, 84559 Kraiburg a. Inn', 'mi 16:00-18:00; sa 10:00-12:00',
    'mi 16:30-19:00; fr 16:00-18:00; sa 10:00-12:00'),
  w('Maitenbeth', 'seilbach', 'Seilbach 2, 83558 Maitenbeth', 'fr 16:00-18:00; sa 10:00-12:00', 'mi 17:00-19:00; fr 16:00-18:00; sa 10:00-12:00'),
  w('Mühldorf a. Inn', 'marie-curie-strasse', 'Marie-Curie-Str. 1, 84453 Mühldorf a. Inn',
    'mo 10:00-12:00; di 17:00-19:00; do 14:00-17:00; fr 16:00-19:00; sa 13:00-17:00',
    'mo 10:00-13:00; di 15:00-19:00; mi-do 14:00-19:00; fr 13:00-19:00; sa 10:00-18:00'),
  w('Neumarkt-Sankt Veit', 'hoerberinger-strasse', 'Hörberinger Str. 52, 84494 Neumarkt-Sankt Veit', 'fr 14:00-17:00; sa 10:00-12:00',
    'mo 16:00-18:00; mi 16:00-19:00; fr 15:00-18:00; sa 10:00-12:00', {
      hours_note: 'Nur für Grüngut zusätzlich: März bis August samstags 16:00–18:00 Uhr; September bis November dienstags 16:00–18:00 und samstags 15:00–18:00 Uhr.',
    }),
  w('Niedertaufkirchen', 'einfeldstrasse', 'Einfeldstr. 2, 84494 Niedertaufkirchen', 'mi 16:00-17:00; sa 10:00-12:00', 'mi 17:00-18:00; sa 10:00-12:00'),
  w('Oberbergkirchen', 'ziegelberg', 'Ziegelberg 14, 84564 Oberbergkirchen', 'fr 15:00-18:00', 'fr 15:00-18:00; sa 10:00-12:00'),
  w('Polling', 'aufeldstrasse', 'Aufeldstr. 2, 84570 Polling', 'mo 10:00-12:00; mi 10:00-12:00; sa 10:00-12:00',
    'mo 17:00-19:00; mi 10:00-12:00; fr 17:00-19:00; sa 10:00-12:00'),
  w('Rechtmehring', 'holzham', 'Holzham 5, 83562 Rechtmehring', 'mi 15:00-17:00; sa 09:00-11:00', 'mi 15:00-17:00; fr 16:00-18:00; sa 09:00-11:00'),
  w('Reichertsheim', 'schlichter-strasse', 'Schlichter Str. 1, 84437 Reichertsheim', 'sa 10:00-12:00', 'di 16:00-18:00; sa 10:00-12:00'),
  w('Schwindegg', 'wehrstrasse', 'Wehrstr. 15, 84419 Schwindegg', 'mi,fr 15:00-17:00; sa 10:00-12:00',
    'mo 17:00-19:00; mi 16:00-18:00; fr 15:00-18:00; sa 11:00-14:00', {
      notes: ['Digitaler Wertstoffhof (seit 16.11.2026): Grüngut, Altmetall, Altkleider und Altglas auch außerhalb der Öffnungszeiten mit gebuchtem 15-Minuten-Zeitfenster über die MAEX-App.'],
      appointment_url: 'https://www.lra-mue.de/fileadmin/user_upload/umwelt_klimaschutz_und_energie/abfallwirtschaft/merkblaetter/digitaler_wertstoffhof_schwindegg.pdf',
    }),
  w('Waldkraiburg', 'emil-lode-strasse', 'Emil-Lode-Str. 5, 84478 Waldkraiburg',
    'di 10:00-12:00; mi-do 14:00-17:00; fr 13:00-17:00; sa 10:00-12:00',
    'mo 14:00-19:00; di 10:00-13:00; mi-do 14:00-19:00; fr 13:00-19:00; sa 10:00-17:00'),
];
