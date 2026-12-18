import { H, X, L, R, A } from '../lib.mjs';
// ZAH Zweckverband Abfallwirtschaft Hildesheim (Stadt und Landkreis Hildesheim). Alle Standorte von der Kontaktseite.
const src = 'https://zah-hildesheim.de/kontakt/';
const common = { kreis: '03254', operator: 'Zweckverband Abfallwirtschaft Hildesheim (ZAH)', appointment: 'none', phone: '05064 9395-0', source_url: src, exceptions_source_url: src };
const xmas = X({ '2026-12-24': 0, '2026-12-31': 0 });
// Round 8: Gebühren und Entgelte, Stand 01.01.2027; Abfallkalender 2027 (Zahlung, Heiligabend/Silvester); FAQ (Wertstoffhof wiegt, Abrechnung nach Gewicht).
const feeUrl = 'https://zah-hildesheim.de/wp-content/uploads/2026/12/Gebuehren-und-Entgelte_2027_.pdf';
const kal = 'https://zah-hildesheim.de/wp-content/uploads/2026/11/2027KALENDER_web.pdf';
const fees = [
  { item: 'Abfälle zur Vorbehandlung/Verwertung (mit Wiegung)', price: '151,50 € je t' },
  { item: 'Abfälle zur Deponierung (mit Wiegung)', price: '115,00 € je t' },
  { item: 'Mineralfasern, Dämmmaterialien, Nachtspeicheröfen (mit Wiegung)', price: '195,00 € je t' },
  { item: 'Lose Abfälle zur Vorbehandlung/Verwertung, wenn Wiegung nicht möglich oder unter 200 kg', price: '6,30 € je 125 l, 12,60 € je 250 l, 25,20 € je 500 l' },
  { item: 'Lose Abfälle zur Deponierung, wenn Wiegung nicht möglich oder unter 200 kg', price: '14,40 € je 125 l, 28,80 € je 250 l, 57,60 € je 500 l' },
  { item: 'Mineralfaserabfälle/Dämmwolle unter 200 kg', price: '7,50 € je 125 l, 15,00 € je 250 l, 30,00 € je 500 l' },
  { item: 'Fenster und Türen (Holz / Metall-Kunststoff), je Stück nach Fläche', price: '4,40–10,20 € / 8,20–19,50 €' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '3,55 € / 5,30 € je Stück' },
  { item: 'Elektroaltgeräte', price: 'kostenlos' },
];
const base = { elektrisch: 'kostenlos', 'grof-restafval': 'Selbstanlieferung als Alternative zur Sperrgutabholung', restafval: 'nach Gewicht, unter 200 kg nach Volumen (ab 6,30 € je 125 l)',
  'bouw-sloopafval': 'z. B. Laminat: nach Gewicht' };
const common2 = { fees, fees_year: 2027, fees_source_url: feeUrl, accepts_source_url: feeUrl, payment: 'girocard (EC-Karte) oder Debitkarte erwünscht, keine Kreditkarten', payment_source_url: kal,
  none: ['access', 'limits', 'holidays'], checked_at: '2026-12-18' };
const post = (r) => {
  if (r.site === 'heinde') return { ...r, ...common2, limits: 'Schadstoffe aus Privathaushalten bis zur haushaltsüblichen Menge kostenlos; wird sie überschritten, ist die ganze Anlieferung gebührenpflichtig.', none: ['access', 'holidays'],
    accepts: A({ ...base, kca: 'haushaltsübliche Mengen kostenlos (z. B. Farben 10 kg, Altöl 10 kg)', altolie: 'haushaltsübliche Menge kostenlos', mineralwolle: '195,00 € je t', banden: 'Pkw 3,55 € ohne / 5,30 € mit Felge',
      puin: 'Abfälle zur Deponierung 115,00 € je t' }) };
  if (r.site === 'an-der-pferdewiese') return { ...r, ...common2, payment: 'Keine Kartenzahlung am Wertstoffhof Lamspringe', accepts: A(base) };
  return { ...r, ...common2, accepts: A(base), exceptions: xmas, exceptions_source_url: kal };
};
export default [
  L({ ...common, city: 'Hildesheim', site: 'mastbergstrasse', name: 'Wertstoffhof Hildesheim', address: 'Mastbergstraße 11a, 31137 Hildesheim', location_hint: 'Neben dem Tierheim.',
    hours: H('mo-fr 08:30-16:30; sa 08:00-13:00'), hours_note: 'Ostersamstag, Heiligabend und Silvester geschlossen.', exceptions: xmas }),
  L({ ...common, city: 'Bad Salzdetfurth', district: 'Heinde', site: 'heinde', name: 'Entsorgungszentrum Heinde', address: 'Alte Ziegelei 1, 31162 Heinde', phone: '05064 939-50',
    hours: H('mo 07:00-18:00; di-fr 07:00-16:00; sa 08:00-13:00'),
    hours_note: 'Ostersamstag, Heiligabend und Neujahr geschlossen. Schadstoffsammelhalle Mo-Fr 10:00-14:00 (Heiligabend und Silvester geschlossen); größere und gewerbliche Schadstoffmengen nur mit Termin (05064 9395-25).',
    hazardous: true, exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    verify: '[quelle] Kontaktseite: Heiligabend und Neujahr geschlossen; Abfallkalender 2027: Heiligabend und Silvester geschlossen. Beides übernommen.',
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
].map(post);
