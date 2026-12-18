import { H, X, L, R } from '../lib.mjs';
// ZAH Zweckverband Abfallwirtschaft Hildesheim (Stadt und Landkreis Hildesheim). Alle Standorte von der Kontaktseite.
const src = 'https://zah-hildesheim.de/kontakt/';
const common = { kreis: '03254', operator: 'Zweckverband Abfallwirtschaft Hildesheim (ZAH)', appointment: 'none', phone: '05064 9395-0', source_url: src, exceptions_source_url: src };
const xmas = X({ '2026-12-24': 0, '2026-12-31': 0 });
export default [
  L({ ...common, city: 'Hildesheim', site: 'mastbergstrasse', name: 'Wertstoffhof Hildesheim', address: 'Mastbergstraße 11a, 31137 Hildesheim', location_hint: 'Neben dem Tierheim.',
    hours: H('mo-fr 08:30-16:30; sa 08:00-13:00'), hours_note: 'Ostersamstag, Heiligabend und Silvester geschlossen.', exceptions: xmas }),
  L({ ...common, city: 'Bad Salzdetfurth', district: 'Heinde', site: 'heinde', name: 'Entsorgungszentrum Heinde', address: 'Alte Ziegelei 1, 31162 Heinde', phone: '05064 939-50',
    hours: H('mo 07:00-18:00; di-fr 07:00-16:00; sa 08:00-13:00'),
    hours_note: 'Ostersamstag, Heiligabend und Neujahr geschlossen. Schadstoffsammelhalle Mo-Fr 10:00-14:00 (Heiligabend und Silvester geschlossen); größere und gewerbliche Schadstoffmengen nur mit Termin (05064 9395-25).',
    hazardous: true, exceptions: X({ '2026-12-24': 0, '2027-01-01': 0 }),
    checked_at: '2026-12-18' }),
  L({ ...common, city: 'Sarstedt', site: 'im-kirchenfelde', name: 'Wertstoffhof Sarstedt', address: 'Im Kirchenfelde / Ecke Käthe-Paulus-Straße, Sarstedt',
    hours: H('mo,do 08:30-16:30'), rules: [R('sa 08:00-13:00', { nth: [1] })], hours_note: 'Zusätzlich am ersten Samstag im Monat 08:00-13:00. Heiligabend und Silvester geschlossen.', exceptions: xmas }),
  L({ ...common, city: 'Elze', site: 'bahnhofstrasse', name: 'Wertstoffhof Elze', address: 'Bahnhofstraße 71, Elze',
    hours: H('mo,mi 08:30-16:30'), rules: [R('sa 08:00-13:00', { nth: [2] })], hours_note: 'Zusätzlich am 2. Samstag im Monat 08:00-13:00. Ostersamstag, Heiligabend und Silvester geschlossen.' }),
  L({ ...common, city: 'Alfeld (Leine)', site: 'neue-wiese', name: 'Wertstoffhof Alfeld', address: 'Neue Wiese 22, Alfeld',
    hours: H('di,fr 08:30-16:30'), rules: [R('sa 08:00-13:00', { nth: [3] })], hours_note: 'Zusätzlich am dritten Samstag im Monat 08:00-13:00. Ostersamstag, Heiligabend und Silvester geschlossen.' }),
  L({ ...common, city: 'Lamspringe', site: 'an-der-pferdewiese', name: 'Wertstoffhof "Lammetalwerkstätten" Lamspringe', phone: '05183 940-70',
    address: 'An der Pferdewiese 1, Lamspringe',
    hours: H('mo,do 08:30-16:30'), rules: [R('sa 08:00-13:00', { nth: [4] })], hours_note: 'Zusätzlich am vierten Samstag im Monat 08:00-13:00. Heiligabend und Silvester geschlossen.', exceptions: xmas,
    notes: ['Einer der fünf Wertstoffhöfe des ZAH (Abfallbilanz 2025); Standort bei den Lammetalwerkstätten.'], checked_at: '2026-12-18' }),
];
