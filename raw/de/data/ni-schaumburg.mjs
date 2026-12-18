import { H, L, R, A } from '../lib.mjs';
// aws Abfallwirtschaftsgesellschaft Landkreis Schaumburg mbH.
const src = 'https://aws-shg.de/recyclinghoefe.html';
const common = { kreis: '03257', operator: 'aws Abfallwirtschaftsgesellschaft Landkreis Schaumburg', appointment: 'none', phone: '05721 9705-5000', source_url: src, fees_source_url: 'https://aws-shg.de/uebersicht-entgelte-entsorgungsanlagen.html.1.html' };
// Round 8: Preisliste Privathaushalte (Stand 01.01.2025) für Dauerannahmestellen bzw. EZS; Zahlung, Feiertage und Weihnachten 2026 auf aws-shg.de nicht veröffentlicht.
const dauer = 'https://aws-shg.de/entgelte-dauerannahmestellen.html';
const ezsUrl = 'https://aws-shg.de/entgelte-ezs.html';
const fees = [
  { item: 'Restabfälle und Sperrmüll bis 200 l / 200 l bis 0,5 m³', price: '€ 5,00 / € 12,50 pro Anlieferung und Tag' },
  { item: 'Restabfälle 0,5 bis 2 m³', price: '€ 45,00 je angefangenen m³' },
  { item: 'Sperrmüll 0,5 bis 2 m³', price: '€ 25,00 je angefangenen m³' },
  { item: 'Bauschutt bis 0,5 m³', price: '€ 20,00' },
  { item: 'Altmetall, Altpapier, Elektroaltgeräte', price: 'kostenlos' },
  { item: 'Problemabfälle bis 30 kg pro Anlieferung und Monat', price: 'kostenlos' },
  { item: 'Nachtspeicheröfen (Handlingspauschale)', price: '€ 30,00 je Gerät' },
  { item: 'Kühlgeräte ab 3 Geräten / Leuchtstoffröhren ab 30 Stück', price: '€ 5,95 je Gerät / je 30 Stück' },
];
const acc = { restafval: 'bis 200 l 5,00 €, bis 0,5 m³ 12,50 €, bis 2 m³ 45,00 € je m³', 'grof-restafval': 'bis 200 l 5,00 €, bis 0,5 m³ 12,50 €, bis 2 m³ 25,00 € je m³',
  puin: 'bis 0,5 m³ 20,00 €', metaal: 'sortenrein kostenlos', papier: 'sortenrein und sauber kostenlos', elektrisch: 'haushaltsübliche Mengen kostenlos' };
const extra = {
  limits: 'Rest- und Sperrmüll bis 2 m³ pro Anlieferung und Tag; Problemabfälle bis 30 kg pro Anlieferung und Monat kostenlos.',
  access: 'Preise gelten für Privathaushalte; Elektrogeräte von Gewerbe und Händlern nur in Nienstädt nach Anfrage.',
  fees, fees_source_url: dauer, none: ['payment', 'exceptions', 'holidays'], checked_at: '2026-12-18',
};
const klein = { ...extra, accepts: A(acc), not_accepted: ['koel-vries', 'asbest', 'mineralwolle', 'banden', 'altolie', 'batterijen'] };
const voll = H('mo-mi 09:00-17:00; do 09:00-18:00; fr 09:00-17:00; sa 09:00-13:00');
const kuehl = 'Kühl- und Gefriergeräte, Ölradiatoren und Klimageräte nur in Nienstädt und im Entsorgungszentrum Sachsenhagen.';
export default [
  L({ ...common, city: 'Nienstädt', site: 'hohes-feld', name: 'Recyclinghof Nienstädt', address: 'Hohes Feld 16, Nienstädt', hours: voll,
    hours_note: 'Problemabfallannahme nur montags bis freitags.', hazardous: true, notes: [kuehl], ...extra,
    accepts: A({ ...acc, 'koel-vries': 'ab 3 Geräten 5,95 € je Gerät', lampen: 'ab 30 Stück 5,95 € je 30 Stück', kca: 'Mo–Fr, bis 30 kg pro Monat kostenlos, flüssige Abfälle in geschlossenen Behältern' }),
    not_accepted: ['asbest', 'mineralwolle', 'banden', 'altolie', 'batterijen'] }),
  L({ ...common, city: 'Sachsenhagen', site: 'entsorgungszentrum', name: 'Recyclinghof Sachsenhagen (Entsorgungszentrum Schaumburg)', address: 'Holztrift 16, Sachsenhagen', hours: voll,
    hours_note: 'Problemabfallannahme nur freitags.', hazardous: true, notes: [kuehl], ...extra, fees_source_url: ezsUrl,
    fees: [...fees, { item: 'Asbest/Asbestzement bis 0,1 m³ in fester Folie', price: '€ 10,00' }, { item: 'Grünabfälle bis 2 m³', price: '€ 4,00 je angefangene 0,5 m³' }, { item: 'Altöl (Handlingspauschale)', price: '€ 1,00 je angefangenes kg' }],
    accepts: A({ ...acc, puin: 'Boden und Bauschutt bis 0,5 m³ 20,00 €', grond: 'bis 0,5 m³ 20,00 €', tuinafval: 'bis 2 m³, 4,00 € je angefangene 0,5 m³', 'koel-vries': 'ab 3 Geräten 5,95 € je Gerät',
      asbest: 'bis 0,1 m³ in fester Folie 10,00 €', mineralwolle: 'KMF bis 2 m³ 80,00 € je m³ (gewerbliche Preisliste)', banden: 'Pkw 8,00 € pro Stück (gewerbliche Preisliste)',
      altolie: '1,00 € je angefangenes kg', kca: 'nur freitags, bis 30 kg pro Monat kostenlos' }) }),
  L({ ...common, city: 'Rinteln', site: 'doktorseeweg', name: 'Recyclinghof Rinteln', address: 'Doktorseeweg 10, Rinteln', hours: H('mi 12:00-18:00'), notes: [kuehl.replace('nur', 'hier nicht, nur')], ...klein }),
  L({ ...common, city: 'Bückeburg', site: 'kreuzbreite', name: 'Recyclinghof Bückeburg', address: 'Kreuzbreite 57, Bückeburg', hours: H(''), rules: [R('di 12:00-18:00', { nth: [1, 3] })],
    hours_note: 'Jeden 1. und 3. Dienstag im Monat 12:00-18:00.', notes: [kuehl.replace('nur', 'hier nicht, nur')], ...klein }),
  L({ ...common, city: 'Bad Nenndorf', site: 'osterkamp', name: 'Recyclinghof Bad Nenndorf', address: 'Osterkamp 6, Bad Nenndorf', hours: H(''), rules: [R('di 12:00-18:00', { nth: [2, 4] })],
    hours_note: 'Jeden 2. und 4. Dienstag im Monat 12:00-18:00.', notes: [kuehl.replace('nur', 'hier nicht, nur')], ...klein }),
];
