import { H, L, A } from '../lib.mjs';
// Landkreis Stade, Abfallwirtschaft: 2 Abfallwirtschaftszentren + 3 Wertstoffhöfe (Kompostierplätze/Grüngutsammelstellen nur Grün: not included).
const src = 'https://abfall.landkreis-stade.de/leistungen/annahmestellen/';
const feesUrl = 'https://abfall.landkreis-stade.de/fileadmin/media/dokumente/UEbersicht_Abfallannahmegebuehren_2025_2026.pdf';
const season = (h) => ({ alt_hours: [{ label: 'März bis Oktober', hours: H(h), period: { from: '03-01', to: '10-31' } }] });
const common = {
  kreis: '03359', operator: 'Landkreis Stade, Abfallwirtschaft', appointment: 'none', source_url: src, fees_source_url: feesUrl,
  phone: '04141 / 12-8012',
  access: 'Private und gewerbliche Anlieferungen (Restabfall, Gewerbe- und Bauabfälle); Gewerbe-Grünabfälle max. 2 m³ pro Woche.',
  // Round 8: Weihnachts-News vom 10.12.2026 nennt nur die Abfuhr; zu Schließtagen der Annahmestellen keine Angabe.
  none: ['exceptions', 'holidays'], checked_at: '2026-12-18',
  payment: 'Bar, EC-Karte oder Kreditkarte',
  fees: [
    { item: 'Grün- und Gehölzabfälle', price: 'gebührenfrei' },
    { item: 'Sperrmüll bis 2 m³ pro Anlieferer und Woche', price: 'gebührenfrei (darüber € 60,00 pro m³ / € 205,00 pro t)' },
    { item: 'Restabfall, Baustellenabfälle, nicht verwertbare Abfälle', price: '€ 60,00 pro m³ / € 205,00 pro t' },
    { item: 'Bauschutt', price: '€ 75,00 pro m³ / € 60,00 pro t' },
    { item: 'Boden', price: '€ 20,00 pro m³ / € 11,00 pro t' },
    { item: 'Stubben', price: '€ 15,00 pro m³ / € 30,00 pro t' },
    { item: 'Altholz A I–A III', price: '€ 57,50 pro m³ / € 115,00 pro t' },
    { item: 'Altmetall, Elektro-/Elektronikgeräte und Kühlgeräte', price: 'gebührenfrei' },
    { item: 'Sonderabfälle bis 25 kg', price: 'gebührenfrei (Feuerlöscher € 2,75/kg, Altöl € 1,44/kg)' },
  ],
  limits: 'Boden max. 0,5 m³ pro Woche. Gewerbliche Anlieferungen nur in haushaltsüblicher Art und Menge; Grün- und Gehölzabfälle max. 2 m³ pro Woche. Abrechnung in 100-Liter-Schritten; Verwiegung nur auf den Abfallwirtschaftszentren ab 400 kg.',
};
const awzFees = [...common.fees,
  { item: 'Altholz A IV', price: '€ 100,00 pro m³ / € 200,00 pro t' }, { item: 'Asbesthaltige Abfälle', price: '€ 300,00 pro m³ / € 300,00 pro t' },
  { item: 'Künstliche Mineralfasern', price: '€ 40,00 pro m³ / € 400,00 pro t' }, { item: 'HBCD-Abfälle', price: '€ 48,00 pro m³ / € 1200,00 pro t' },
  { item: 'Altreifen (Pkw/Krad)', price: '€ 5,00 pro Stück' }];
const accWh = { restafval: '60,00 €/m³', 'bouw-sloopafval': '60,00 €/m³', 'grof-restafval': 'bis 2 m³ pro Woche gebührenfrei, darüber 60,00 €/m³', hout: 'A I–A III 57,50 €/m³',
  metaal: 'gebührenfrei', puin: '75,00 €/m³', grond: 'max. 0,5 m³ pro Woche, 20,00 €/m³', textiel: '', glas: '', papier: '' };
const accAwz = ({ ...accWh, elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', tuinafval: 'gebührenfrei', boomstronken: '15,00 €/m³', 'c-hout': 'A IV 100,00 €/m³',
  banden: 'Pkw/Krad 5,00 € pro Stück', asbest: '300,00 €/m³', mineralwolle: '40,00 €/m³', piepschuim: 'HBCD-Abfälle 48,00 €/m³', lampen: '', batterijen: 'Trockenbatterien und -akkus' });
const whNotes = ['Nur Elektro-Kleingeräte und Bildschirme; Großgeräte nur bei den Abfallwirtschaftszentren.', 'Altholz A IV (z. B. behandelte Gartenmöbel) nur bei den Abfallwirtschaftszentren.'];
export default [
  L({ ...common, city: 'Stade', site: 'awz-stade-sued', name: 'Abfallwirtschaftszentrum Stade-Süd', address: 'Klarenstrecker Damm 50, 21684 Stade',
    hours: H('mo-do 08:00-16:00; fr 08:00-16:45; sa 08:00-12:45'), hazardous: true,
    hours_note: 'Zeiten ab 01.01.2027 (bis 31.12.2026 Mo-Fr 08:00-16:00, Sa 08:00-14:00). Sonderabfallannahme ab 2027 Mo-Fr 08:00-16:00, Sa 08:00-12:45 Uhr; an Donnerstagen mit Schadstoffmobil-Tour (Februar bis November) geschlossen.',
    fees: awzFees, accepts: A({ ...accAwz, kca: 'Sonderabfallannahmestelle; bis 25 kg gebührenfrei', altolie: '1,44 €/kg', batterijen: 'Trockenbatterien, Akkus und Autobatterien' }),
    notes: ['Nimmt auch Altholz A IV, Altreifen, Asbest, künstliche Mineralfasern, HBCD-Abfälle und Autobatterien an.'] }),
  L({ ...common, city: 'Neu Wulmstorf', district: 'Ardestorf', site: 'awz-buxtehude-ardestorf', name: 'Abfallwirtschaftszentrum Buxtehude-Ardestorf', address: 'Ardestorf 15a, 21629 Neu Wulmstorf',
    hours: H('mo-do 08:00-16:00; fr 08:00-16:45; sa 08:00-12:45'),
    hours_note: 'Zeiten ab 01.01.2027 (bis 31.12.2026 Mo-Fr 08:00-16:00, Sa 08:00-14:00).',
    fees: awzFees, accepts: A(accAwz), not_accepted: ['kca'],
    notes: ['Nimmt auch Altholz A IV, Altreifen, Asbest, künstliche Mineralfasern und HBCD-Abfälle an.'] }),
  L({ ...common, city: 'Oldendorf', site: 'wertstoffhof', name: 'Wertstoffhof Oldendorf', address: 'Timmerlade 2a, 21726 Oldendorf',
    hours: H('di 10:00-16:30; sa 08:00-12:00'), ...season('di 10:00-17:30; sa 08:00-12:00'), notes: whNotes, accepts: A({ ...accWh, elektrisch: 'nur Kleingeräte, Bildschirme und TV-Geräte', tuinafval: 'gebührenfrei' }), not_accepted: ['c-hout', 'koel-vries', 'asbest', 'mineralwolle', 'banden'] }),
  L({ ...common, city: 'Fredenbeck', district: 'Wedel', site: 'wertstoffhof-wedel', name: 'Wertstoffhof Wedel', address: 'Mulsumer Weg 50, 21717 Fredenbeck',
    hours: H('mi 10:00-16:30; sa 08:00-12:00'), ...season('mi 10:00-17:30; sa 08:00-12:00'), notes: whNotes, accepts: A({ ...accWh, elektrisch: 'nur Kleingeräte, Bildschirme und TV-Geräte', tuinafval: 'gebührenfrei' }), not_accepted: ['c-hout', 'koel-vries', 'asbest', 'mineralwolle', 'banden'] }),
  L({ ...common, city: 'Wischhafen', site: 'wertstoffhof', name: 'Wertstoffhof Wischhafen', address: 'Stader Str. 63a, 21737 Wischhafen',
    hours: H('fr 10:00-12:00,12:30-17:00'), accepts: A({ ...accWh, elektrisch: 'nur Kleingeräte, Bildschirme und TV-Geräte' }), not_accepted: ['tuinafval', 'c-hout', 'koel-vries', 'asbest', 'mineralwolle', 'banden'],
    notes: [...whNotes, 'Keine Annahme von Grün- und Gehölzabfällen.'],
    fees: common.fees.filter((f) => !f.item.startsWith('Grün')) }),
];
