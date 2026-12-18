import { H, X, L, A } from '../lib.mjs';
// Landkreis Fürth: two Wertstoffhöfe of the Landkreis (Zirndorf-Leichendorf, Langenzenn-Horbach). Hours valid from 1 April 2026.
const src = 'https://www.landkreis-fuerth.de/mein-landratsamt/umwelt-bauen-wohnen/abfallwirtschaft';
const bo = 'https://www.landkreis-fuerth.de/fileadmin/user_upload/landkreis_fuerth/dokumente/Mein_Landratsamt/Umwelt__Bauen___Wohnen/Abfallwirtschaft/Brosch%C3%BCren_und_Satzungen/Betriebsordnung_Wertstoffhof_Zirndorf-Leichendorf.pdf';
const boH = 'https://www.landkreis-fuerth.de/fileadmin/user_upload/landkreis_fuerth/dokumente/Mein_Landratsamt/Umwelt__Bauen___Wohnen/Abfallwirtschaft/Brosch%C3%BCren_und_Satzungen/Betriebsordnung_Wertstoffhof_Langenzenn-Horbach.pdf';
const ags = 'https://www.landkreis-fuerth.de/fileadmin/user_upload/landkreis_fuerth/dokumente/Mein_Landratsamt/Umwelt__Bauen___Wohnen/Abfallwirtschaft/Brosch%C3%BCren_und_Satzungen/Abfallgeb%C3%BChrensatzung.pdf';
const xmas = 'https://www.landkreis-fuerth.de/mein-landratsamt/umwelt-bauen-wohnen/abfallwirtschaft/details/oeffnungszeiten-ueber-die-feiertage';
// Abfallgebührensatzung § 8 (Selbstanlieferung) and Entgelte in the Anhang of the Betriebsordnungen.
const fees = [
  { item: 'Restmüll, Bau- und Renovierungsabfälle (Abfälle zur Beseitigung)', price: '€ 10,00 unter 100 kg; sonst € 170,00 /t' },
  { item: 'Sperrmüll', price: 'bis 150 kg je Anlieferung kostenlos; darüber € 170,00 /t' },
  { item: 'Bauschutt / Erdaushub', price: 'bis 100 kg kostenlos; € 50,00 /t Bauschutt, € 30,00 /t Erdaushub' },
  { item: 'Grüngut', price: 'bis 150 kg kostenlos; darüber € 72,00 /t' },
  { item: 'Holz', price: '€ 7,00 unter 100 kg; sonst € 100,00 /t' },
  { item: 'Flachglas', price: 'unter 100 kg kostenlos; sonst € 100,00 /t' },
  { item: 'Gipskarton / Porenbeton (nur Zirndorf-Leichendorf)', price: '€ 15,00 unter 100 kg; sonst € 180,00 /t bzw. € 190,00 /t' },
  { item: 'Künstliche Mineralfasern (nur Zirndorf-Leichendorf, amtlicher 200-Liter-Sack, max. 1 Sack)', price: '€ 20,00 pro Sack' },
  { item: 'Motoröl (max. 5 Liter)', price: '€ 4,80 je angefangenem Liter' },
  { item: 'Pkw-Reifen (max. 4, mit oder ohne Felge)', price: '€ 10,00 pro Stück' },
  { item: 'Papier, Metall, Elektrogeräte und andere Wertstoffe aus Privathaushalten', price: 'kostenlos' },
];
const acc = (o = {}) => A({
  restafval: '€ 10,00 unter 100 kg', 'grof-restafval': 'bis 150 kg kostenlos', 'bouw-sloopafval': 'Bau- und Renovierungsabfälle, € 10,00 unter 100 kg', kca: 'nur Wand- und Dispersionsfarben',
  puin: 'bis 100 kg kostenlos, dann € 50,00 /t', grond: 'bis 100 kg kostenlos, dann € 30,00 /t; kein Mutterboden', cd: '', cartridges: 'leer', kurk: 'echter Kork',
  elektrisch: '', 'koel-vries': '', lampen: '', vlakglas: '', tuinafval: 'bis 150 kg kostenlos', hout: '€ 7,00 unter 100 kg', batterijen: 'Kfz- und Trockenbatterien',
  metaal: '', altolie: 'max. 5 Liter, € 4,80 je Liter', papier: 'Papier, Pappe, Kartonagen', banden: 'Pkw und Motorrad, max. 4, € 10,00 pro Stück', frituurvet: '', tapijt: '',
  pmd: 'Verkaufsverpackungen', ...o,
});
const common = {
  fees, fees_source_url: ags, payment: 'Bar oder EC-Karte', phone: '0911 9773-3037', appointment: 'none', holidays: 'closed', checked_at: '2026-12-18',
  limits: 'Nur haushaltsübliche Mengen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: xmas,
  kreis: '09573', operator: 'Landkreis Fürth', hours: H('mo,di,do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00'),
  access: 'Nur Abfälle aus Privathaushalten (und haushaltsähnliches Kleingewerbe) aus dem Landkreis Fürth; Ausweis mit aktuellem Wohnort auf Verlangen vorzeigen.',
  hours_note: 'Mittwochs geschlossen.', source_url: src,
};
export default [
  L({ ...common, city: 'Zirndorf', district: 'Leichendorf', site: 'leichendorf', name: 'Wertstoffhof Zirndorf-Leichendorf', address: 'Rangaustr. 60, Zirndorf',
    hours_note: 'Mittwochs geschlossen. Am Faschingsdienstag nur bis 12:00 Uhr; an gesetzlichen Feiertagen, Karsamstag, 24. und 31. Dezember geschlossen.',
    accepts: acc({ gips: 'Gipskarton und Porenbeton, € 15,00 unter 100 kg', mineralwolle: 'nur im amtlichen 200-Liter-Sack, € 20,00' }), accepts_source_url: bo,
    not_accepted: ['asbest'] }),
  L({ ...common, city: 'Langenzenn', district: 'Horbach', site: 'horbach', name: 'Wertstoffhof Langenzenn-Horbach', address: 'Im Kessel, Langenzenn',
    hours_note: 'Mittwochs geschlossen. An gesetzlichen Feiertagen, Karsamstag, 24. und 31. Dezember geschlossen.',
    accepts: acc(), accepts_source_url: boH, not_accepted: ['asbest', 'mineralwolle', 'gips'] }),
];
