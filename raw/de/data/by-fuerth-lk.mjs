import { H, X, L } from '../lib.mjs';
// Landkreis Fürth: two Wertstoffhöfe of the Landkreis (Zirndorf-Leichendorf, Langenzenn-Horbach). Hours valid from 1 April 2026.
const src = 'https://www.landkreis-fuerth.de/mein-landratsamt/umwelt-bauen-wohnen/abfallwirtschaft';
const bo = 'https://www.landkreis-fuerth.de/fileadmin/user_upload/landkreis_fuerth/dokumente/Mein_Landratsamt/Umwelt__Bauen___Wohnen/Abfallwirtschaft/Brosch%C3%BCren_und_Satzungen/Betriebsordnung_Wertstoffhof_Zirndorf-Leichendorf.pdf';
const common = {
  kreis: '09573', operator: 'Landkreis Fürth', hours: H('mo,di,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00'),
  access: 'Nur Abfälle aus Privathaushalten (und haushaltsähnliches Kleingewerbe) aus dem Landkreis Fürth; Ausweis mit aktuellem Wohnort auf Verlangen vorzeigen.',
  hours_note: 'Mittwochs geschlossen.', source_url: src,
};
export default [
  L({ ...common, city: 'Zirndorf', district: 'Leichendorf', site: 'leichendorf', name: 'Wertstoffhof Zirndorf-Leichendorf', address: 'Rangaustr. 60, Zirndorf',
    hours_note: 'Mittwochs geschlossen. Am Faschingsdienstag nur bis 12:00 Uhr; an gesetzlichen Feiertagen, Karsamstag, 24. und 31. Dezember geschlossen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: bo }),
  L({ ...common, city: 'Langenzenn', district: 'Horbach', site: 'horbach', name: 'Wertstoffhof Langenzenn-Horbach', address: 'Im Kessel, Langenzenn' }),
];
