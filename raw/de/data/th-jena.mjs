import { A, H, X, L } from '../lib.mjs';
// Kommunalservice Jena (KSJ), Eigenbetrieb der Stadt Jena.
const src = 'https://ksj.jena.de/wertstoffhoefe';
// Round 8: accepts from the KSJ list "Gebühren und Preise, Stand 01.01.2027" (Wertstoffhof). Page 1 of that PDF has misaligned
// price columns, so only the page-2 prices (clearly aligned) are taken over; the rest stays "laut Preisliste".
const ACC = { 'grof-restafval': 'Haushalte kostenlos', tuinafval: 'Haushalte kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos',
  metaal: 'kostenlos', papier: 'kostenlos', pmd: 'kostenlos', 'harde-kunststof': 'kostenlos', lampen: 'kostenlos', batterijen: 'auch Kfz-Batterien',
  kca: 'Schadstoffe aus Haushalten kostenlos', puin: 'kostenpflichtig laut Preisliste', 'bouw-sloopafval': 'sortierfähig, kostenpflichtig laut Preisliste',
  vlakglas: 'kostenpflichtig laut Preisliste', piepschuim: 'Baustyropor/Dämmplatten, kostenpflichtig', dakleer: 'Bitumengemische, kostenpflichtig',
  grond: 'unbelasteter Bodenaushub, kostenpflichtig', asbest: 'Asbestzementplatten, kostenpflichtig', mineralwolle: 'in Foliensäcken, 486,00 €/t',
  gips: 'Gipskarton, 88,06 €/t', hout: 'A I 35,70 €/t; A II/A III 62,00 €/t', 'c-hout': 'A IV 162,60 €/t', boomstronken: 'über 25 cm Durchmesser, 105,60 €/t',
  banden: 'Pkw/Krad 4,00 €/Stück' };
const common = {
  holidays: 'closed', limits: 'Haushaltsübliche Mengen; Anlieferungen über 1 m³ je Abfallart werden verwogen.',
  fees_year: 2027, checked_at: '2026-12-18',
  kreis: '16053', city: 'Jena', operator: 'Kommunalservice Jena (KSJ)', appointment: 'none', phone: '03641 4989-500',
  access: 'Kostenfreie Annahme für Jenaer Haushalte in haushaltsüblichen Mengen. Anmeldung an der Waage, Abrechnung nach Volumen oder Gewicht. Beauftragte Firmen nur mit anwesendem Auftraggeber; Betreuer mit Vollmacht und Ausweiskopie.',
  fees: [
    { item: 'Sperrmüll, Elektrogeräte, Kühlgeräte, Metallschrott, Verpackungen, Kunststoffe, Grünschnitt, Schadstoffe (Jenaer Haushalte)', price: 'kostenlos' },
    { item: 'Bauschutt, Baustellenabfälle, Flachglas, Asbestzement, Dämmstoffe, Bodenaushub u. a.', price: 'kostenpflichtig laut Preisliste' },
    { item: 'Gipskarton', price: '88,06 €/t bzw. 166,72 €/m³ (brutto)' },
    { item: 'Altholz A I / A II–A III / A IV', price: '35,70 € / 62,00 € / 162,60 € je t (brutto)' },
    { item: 'Baumstubben über 25 cm Durchmesser', price: '105,60 €/t' },
    { item: 'Mineralfaserabfälle (in Foliensäcken)', price: '486,00 €/t bzw. 97,15 €/m³' },
    { item: 'Reifen Schubkarre / Pkw, Krad / Kleintransporter / Lkw', price: '2,00 € / 4,00 € / 6,00 € / 10,00 € je Stück' },
    { item: 'Öfen mit Schamotteauskleidung', price: '9,20 € je Stück' },
    { item: 'Sperrmüll aus Gewerbe/Einrichtungen', price: '178,30 €/t bzw. 54,20 €/m³' },
  ],
  fees_source_url: 'https://ksj.jena.de/system/files/2026-12/gebuehren_und_preise_2027_ksj_wertstoffhof.pdf',
  payment: 'Bar oder EC-/Kreditkarte',
  hazardous: true,
  exceptions_source_url: src,
  notes: ['Gefährliche Abfälle aus Gewerbe nur nach Terminvereinbarung und kostenpflichtig.'],
  source_url: src,
};
export default [
  L({ ...common, site: 'nord', district: 'Löbstedt', name: 'Wertstoffhof Jena-Nord', address: 'Löbstedter Straße 56, 07749 Jena', lat: 50.942038, lng: 11.599587,
    accepts: A(ACC),
    hours: H('mo 08:00-19:00; di-fr 08:00-18:00; sa 08:00-17:00'),
    alt_hours: [{ label: 'Winterzeit (26.10.2026 bis 27.03.2027)', hours: H('mo-fr 08:00-18:00; sa 09:00-16:00'), period: { wintertime: true, offset_days: 0 } }],
    hours_note: 'An Heiligabend und Feiertagen geschlossen; Ostersamstag und Silvester 08:00-14:00 Uhr.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '14:00', '2027-01-01': 0 }) }),
  L({ ...common, site: 'lobeda-west', district: 'Lobeda-West', name: 'Wertstoffhof Lobeda-West', address: 'Emil-Wölk-Straße 13 a, 07747 Jena', lat: 50.881185, lng: 11.613068,
    accepts: A(Object.fromEntries(Object.entries(ACC).filter(([k]) => !['asbest', 'grond', 'c-hout', 'mineralwolle'].includes(k)))),
    not_accepted: ['asbest', 'grond', 'c-hout', 'mineralwolle'],
    hours: H('mo-fr 10:00-18:00; sa 09:00-14:00'),
    hours_note: 'An Heiligabend und Feiertagen geschlossen; Ostersamstag und Silvester 10:00-14:00 Uhr.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '14:00', '2027-01-01': 0 }),
    notes: ['Keine Annahme von Asbestzement, Bodenaushub, Altholz A IV und Mineralfaserabfällen.', 'Schadstoffe und kostenpflichtige Abfälle nur in Kleinstmengen.'] }),
];
