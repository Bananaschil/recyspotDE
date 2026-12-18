import { H, X, L, R, A } from '../lib.mjs';
// AWU Abfallwirtschafts-Union Oberhavel GmbH (beauftragter Dritter des Landkreises Oberhavel): Recyclinghöfe Germendorf und Gransee.
const src = 'https://www.awu-oberhavel.de/fuer-gewerbe-privat/zusatzinfos/recyclinghoefe/';
const gs = 'https://www.oberhavel.de/media/custom/2244_112794_1.PDF?1765432847';
const common = {
  kreis: '12065',
  operator: 'AWU Abfallwirtschafts-Union Oberhavel GmbH im Auftrag des Landkreises Oberhavel',
  appointment: 'none',
  access: 'Nur Abfälle, die im Landkreis Oberhavel angefallen sind; Nachweis meist über das Kfz-Kennzeichen, sonst Gebührenbescheid mit Personalausweis oder Pacht-/Mietvertrag.',
  fees: [
    { item: 'Elektroaltgeräte, Schrott/Altmetalle, Batterien, Papier/Pappe, Leuchtmittel, PU-Schaumdosen, Alttextilien', price: 'kostenlos (haushaltsübliche Mengen)' },
    { item: 'Sperrmüll aus privaten Haushalten (Modellversuch bis 31.12.2027)', price: 'kostenlos bis 2 m³' },
    { item: 'Altreifen', price: 'unter 40 kg 6,90 €; ab 40 kg 0,23 € pro kg' },
    { item: 'Altholz A III', price: 'unter 40 kg 2,70 €; ab 40 kg 0,09 € pro kg' },
    { item: 'Altholz A IV', price: 'unter 40 kg 4,80 €; ab 40 kg 0,16 € pro kg' },
    { item: 'Asbesthaltige Baustoffe', price: 'unter 40 kg 5,30 €; ab 40 kg 0,18 € pro kg' },
    { item: 'Mineralische Bau- und Abbruchabfälle', price: 'unter 40 kg 1,70 €; ab 40 kg 0,06 € pro kg' },
    { item: 'Boden und Steine', price: 'unter 40 kg 1,80 €; ab 40 kg 0,06 € pro kg' },
    { item: 'Teerhaltige Produkte/Dachpappe', price: 'unter 40 kg 29,40 €; ab 40 kg 0,98 € pro kg' },
    { item: 'Gipskarton', price: 'unter 40 kg 4,20 €; ab 40 kg 0,14 € pro kg' },
    { item: 'Dämmstoffe (Mineralfasern)', price: 'unter 40 kg 7,50 €; ab 40 kg 0,25 € pro kg' },
    { item: 'Beseitigungsabfälle und gemischte Abfälle', price: 'unter 40 kg 5,40 €; ab 40 kg 0,18 € pro kg' },
    { item: 'Gartenabfälle', price: 'unter 40 kg 2,40 €; ab 40 kg 0,08 € pro kg' },
    { item: 'Styropor', price: '11,10 € je angefangene 0,1 m³' },
    { item: 'Styrodur', price: '21,70 € je angefangene 0,1 m³' },
  ],
  fees_source_url: gs,
  payment: 'Bar oder EC-Karte',
  limits: 'Sperrmüll bis 2 m³ pro Abgabe; Gartenabfälle bis 4 m³ je Anlieferung; Gewerbe max. 100 kg pro Anlieferung; nur Fahrzeuge bis 7,5 t zulässiges Gesamtgewicht.',
  notes: ['Dachpappe nur in Big-Bags oder bis 50 kg in Folie verpackt; Mineralwolle nur in Big-Bags oder bis 0,3 m³ in Folie verpackt.', 'Big-Bags vor Ort erhältlich (Dachpappe 10,00 €, Mineralwolle 12,00 €).'],
  phone: '03304 376-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-12-24': 0, '2027-12-31': 0 }),
  exceptions_source_url: 'https://www.awu-oberhavel.de/fileadmin/downloads/abfallkalender_2027.pdf',
  accepts: A({
    elektrisch: 'kostenlos', metaal: 'Schrott/Altmetalle kostenlos', batterijen: 'kostenlos', papier: 'kostenlos', lampen: 'kostenlos', textiel: 'kostenlos',
    'grof-restafval': 'aus privaten Haushalten bis 2 m³ kostenlos (Modellversuch bis 31.12.2027)',
    banden: 'unter 40 kg 6,90 €; ab 40 kg 0,23 € pro kg', hout: 'Altholz A III: unter 40 kg 2,70 €; ab 40 kg 0,09 € pro kg', 'c-hout': 'Altholz A IV: unter 40 kg 4,80 €; ab 40 kg 0,16 € pro kg',
    asbest: 'nur verpackt; unter 40 kg 5,30 €; ab 40 kg 0,18 € pro kg', puin: 'mineralische Bauabfälle: unter 40 kg 1,70 €; ab 40 kg 0,06 € pro kg',
    grond: 'Boden und Steine: unter 40 kg 1,80 €; ab 40 kg 0,06 € pro kg', dakleer: 'nur in Big-Bags oder bis 50 kg in Folie; unter 40 kg 29,40 €; ab 40 kg 0,98 € pro kg',
    gips: 'Gipskarton: unter 40 kg 4,20 €; ab 40 kg 0,14 € pro kg', mineralwolle: 'nur in Big-Bags oder bis 0,3 m³ in Folie; unter 40 kg 7,50 €; ab 40 kg 0,25 € pro kg',
    restafval: 'Beseitigungsabfälle: unter 40 kg 5,40 €; ab 40 kg 0,18 € pro kg', 'bouw-sloopafval': 'gemischte Abfälle: unter 40 kg 5,40 €; ab 40 kg 0,18 € pro kg',
    tuinafval: 'bis 4 m³; unter 40 kg 2,40 €; ab 40 kg 0,08 € pro kg', piepschuim: 'Styropor 11,10 €, Styrodur 21,70 € je angefangene 0,1 m³',
  }),
  accepts_source_url: gs,
  none: ['holidays'], checked_at: '2026-12-18',
  source_url: src,
};
export default [
  L({ ...common, city: 'Oranienburg', district: 'Germendorf', site: 'recyclinghof-germendorf', name: 'Recyclinghof Germendorf', address: 'Hohenbrucher Straße 32, 16515 Oranienburg OT Germendorf',
    location_hint: 'Auf dem Gelände der ehemaligen Deponie.', hours: H('mo,fr 09:00-16:30; mi 09:00-18:00; sa 09:00-15:00') }),
  L({ ...common, city: 'Gransee', site: 'recyclinghof', name: 'Recyclinghof Gransee', address: 'Am Gewerbepark 12, 16775 Gransee',
    location_hint: 'Auf dem Gelände der AWU Oberhavel GmbH.', hours: H('di,do 09:00-16:30'), rules: [R('sa 09:00-16:30', { nth: [2, 4] })], hours_note: 'Zusätzlich jeden 2. und 4. Samstag im Monat 09:00-16:30 geöffnet.' }),
];
