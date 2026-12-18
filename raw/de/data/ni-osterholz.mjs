import { H, L, A } from '../lib.mjs';
// Abfall-Service Osterholz GmbH (ASO), Landkreis Osterholz.
const hoursUrl = 'https://www.aso-ohz.de/portal/seiten/Seite-901001915-21000.html?naviID=reset1';
// Round 8: Gebühren Selbstanlieferung Privathaushalte (Abfallgebührensatzung § 4, ab 01.01.2025) und ASO-Entgeltliste (Stand 01.03.2026).
const gebUrl = 'https://www.landkreis-osterholz.de/medien/dokumente/gebuehrenliste_kaw_2025_privat_.pdf';
const entUrl = 'https://www.landkreis-osterholz.de/medien/dokumente/entgeltliste_01.03.2026.pdf';
const common = { kreis: '03356', operator: 'Abfall-Service Osterholz GmbH (ASO)', appointment: 'none', phone: '04791 / 96 44-0',
  limits: 'Sperrmüll nach Anmeldung einmal pro Jahr bis 5 m³ gebührenfrei, wenn der Haushalt im Jahr noch keine kostenlose Sperrmüllabfuhr genutzt hat.',
  none: ['exceptions', 'holidays'], checked_at: '2026-12-18' };
const privFees = [
  { item: 'Grün- und Gartenabfall', price: '1,00 € je angefangene 100 Liter' },
  { item: 'Restabfall', price: '4,80 € je angefangene 100 Liter' },
  { item: 'Sperrmüll', price: '26,00 € je angefangener m³ (einmal jährlich bis 5 m³ frei nach Anmeldung)' },
  { item: 'Elektro- und Elektronikaltgeräte', price: 'kostenlos' },
];
const whAcc = {
  tuinafval: '1,00 € je angefangene 100 l', restafval: '4,80 € je angefangene 100 l', 'grof-restafval': '26,00 € je m³; nach Anmeldung einmal jährlich bis 5 m³ frei',
  elektrisch: 'große und kleine Geräte kostenlos', 'koel-vries': 'kostenlos', metaal: 'kostenlos', frituurvet: 'pflanzliche Speisefette und -öle kostenlos',
  papier: 'kostenlos', glas: 'kostenlos', pmd: 'kostenlos', textiel: 'kostenlos', cd: 'kostenlos', kurk: 'kostenlos',
};
const whNotes = ['Baustellenabfälle nur im Entsorgungszentrum Pennigbüttel.', 'Tauschbörse für gut erhaltene Hausratgegenstände.'];
export default [
  L({ ...common, city: 'Osterholz-Scharmbeck', district: 'Pennigbüttel', site: 'pennigbuettel', name: 'Entsorgungszentrum Pennigbüttel',
    address: 'Siemensstraße 4b, 27711 Osterholz-Scharmbeck', phone: '04791 / 96 44-0',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), hazardous: true,
    access: 'Annahme von privaten und gewerblichen Abfällen.',
    fees: [...privFees, { item: 'Asbestabfälle (nur in geschlossenen BigBags, Annahmeerklärung)', price: '309,40 €/t' }, { item: 'Mineralwolle (nur in geschlossenen BigBags)', price: '952,00 €/t' },
      { item: 'Bodenaushub sortenrein', price: '28,56 €/t' }, { item: 'Altreifen (Pkw/Lkw)', price: '373,07 €/t' }, { item: 'Baustellenabfälle, Bauschutt, Altholz, Baumstubben', price: 'nach Gewicht laut Entgeltliste' }],
    fees_source_url: entUrl,
    accepts: A({ ...whAcc, kca: 'Problemabfälle aus Privathaushalten Di und Mi 9–16 Uhr, 2. und 4./5. Samstag 8–12:30 Uhr', 'bouw-sloopafval': 'nach Gewicht (Entgeltliste)',
      puin: 'nach Gewicht (Entgeltliste)', grond: 'sortenrein 28,56 €/t', hout: 'nach Gewicht (Entgeltliste)', 'c-hout': 'A IV nach Gewicht (Entgeltliste)',
      boomstronken: 'nach Gewicht (Entgeltliste)', asbest: '309,40 €/t, nur in geschlossenen BigBags', mineralwolle: '952,00 €/t, nur in geschlossenen BigBags',
      banden: '373,07 €/t', folie: 'Silo- und Stretchfolie auf Anfrage' }),
    accepts_source_url: gebUrl,
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Problemabfälle aus Privathaushalten: Di und Mi 9:00-16:00 Uhr sowie jeden 2. und 4. bzw. 5. Samstag im Monat 8:00-12:30 Uhr; Kleingewerbe Di und Mi 9:00-16:00 Uhr.',
    source_url: 'https://www.aso-ohz.de/unternehmen/standorte/entsorgungszentrum/' }),
  L({ ...common, city: 'Lilienthal', site: 'hilligenwarf', name: 'Wertstoffhof Lilienthal', address: 'Hilligenwarf 16, 28865 Lilienthal',
    hours: H('mo 08:00-17:00; do-fr 08:00-17:00; sa 08:00-13:00'), access: 'Für Privathaushalte.',
    fees: privFees, accepts: A(whAcc), not_accepted: ['bouw-sloopafval'],
    fees_source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-lilienthal/',
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Jeden 3. Samstag im Monat 9-13 Uhr Schadstoffmobil auf dem Wertstoffhof (Problemabfälle).',
    notes: whNotes, source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-lilienthal/' }),
  L({ ...common, city: 'Schwanewede', site: 'zur-alten-klaeranlage', name: 'Wertstoffhof Schwanewede', address: 'Zur alten Kläranlage 2 (Molkereiweg), 28790 Schwanewede',
    hours: H('mo 08:00-17:00; do-fr 08:00-17:00; sa 08:00-13:00'), access: 'Für Privathaushalte.',
    fees: privFees, accepts: A(whAcc), not_accepted: ['bouw-sloopafval'], fees_source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-schwanewede/',
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Jeden 1. Samstag im Monat 9-13 Uhr Schadstoffmobil auf dem Wertstoffhof (Problemabfälle).',
    notes: whNotes, source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-schwanewede/' }),
];
