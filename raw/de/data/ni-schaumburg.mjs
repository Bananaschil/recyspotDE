import { H, L, R } from '../lib.mjs';
// aws Abfallwirtschaftsgesellschaft Landkreis Schaumburg mbH.
const src = 'https://aws-shg.de/recyclinghoefe.html';
const common = { kreis: '03257', operator: 'aws Abfallwirtschaftsgesellschaft Landkreis Schaumburg', appointment: 'none', phone: '05721 9705-5000', source_url: src, fees_source_url: 'https://aws-shg.de/uebersicht-entgelte-entsorgungsanlagen.html.1.html' };
const voll = H('mo-mi 09:00-17:00; do 09:00-18:00; fr 09:00-17:00; sa 09:00-13:00');
const kuehl = 'Kühl- und Gefriergeräte, Ölradiatoren und Klimageräte nur in Nienstädt und im Entsorgungszentrum Sachsenhagen.';
export default [
  L({ ...common, city: 'Nienstädt', site: 'hohes-feld', name: 'Recyclinghof Nienstädt', address: 'Hohes Feld 16, Nienstädt', hours: voll,
    hours_note: 'Problemabfallannahme nur montags bis freitags.', hazardous: true, notes: [kuehl] }),
  L({ ...common, city: 'Sachsenhagen', site: 'entsorgungszentrum', name: 'Recyclinghof Sachsenhagen (Entsorgungszentrum Schaumburg)', address: 'Holztrift 16, Sachsenhagen', hours: voll,
    hours_note: 'Problemabfallannahme nur freitags.', hazardous: true, notes: [kuehl] }),
  L({ ...common, city: 'Rinteln', site: 'doktorseeweg', name: 'Recyclinghof Rinteln', address: 'Doktorseeweg 10, Rinteln', hours: H('mi 12:00-18:00'), notes: [kuehl.replace('nur', 'hier nicht, nur')] }),
  L({ ...common, city: 'Bückeburg', site: 'kreuzbreite', name: 'Recyclinghof Bückeburg', address: 'Kreuzbreite 57, Bückeburg', hours: H(''), rules: [R('di 12:00-18:00', { nth: [1, 3] })],
    hours_note: 'Jeden 1. und 3. Dienstag im Monat 12:00-18:00.', notes: [kuehl.replace('nur', 'hier nicht, nur')] }),
  L({ ...common, city: 'Bad Nenndorf', site: 'osterkamp', name: 'Recyclinghof Bad Nenndorf', address: 'Osterkamp 6, Bad Nenndorf', hours: H(''), rules: [R('di 12:00-18:00', { nth: [2, 4] })],
    hours_note: 'Jeden 2. und 4. Dienstag im Monat 12:00-18:00.', notes: [kuehl.replace('nur', 'hier nicht, nur')] }),
];
