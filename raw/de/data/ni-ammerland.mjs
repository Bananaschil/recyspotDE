import { H, X, L, A } from '../lib.mjs';
// Landkreis Ammerland: Zentraldeponie Mansie (Abfallwirtschaftsbetrieb Landkreis Ammerland) plus five Recyclinghöfe run by the Gemeinden
// Apen, Bad Zwischenahn, Edewecht, Rastede, Wiefelstede. Westerstede has no Recyclinghof of its own (near Mansie), per the Landkreis page.
const page = 'https://www.ammerland.de/deponie';
const pdf = 'https://www.ammerland.de/media/custom/2843_1730_1.PDF';
const kontakt = (n, id) => `https://www.ammerland.de/Service/Kontakte/Recyclinghof-der-Gemeinde-${n}.php?ModID=9&FID=2843.${id}.1`;
// Round 8: Abfallgebührensatzung (in Kraft 01.01.2026), § 2 Abs. 4.
const geb = 'https://www.ammerland.de/media/custom/2843_1837_1.PDF';
const gruen = 'Ast- und Strauchschnitt aus Haushalten gebührenfrei; Laub, Hecken- und Rasenschnitt: bis 0,25 m³ 4,00 €, bis 0,5 m³ 8,00 €, bis 1 m³ 16,00 €, bis 2 m³ 32,00 €, bis 3 m³ 48,00 €';
const rc = {
  kreis: '03451', hours: H('fr 14:00-18:00; sa 08:00-12:00'), appointment: 'none',
  fees_year: 2026, payment: 'Gebühren bar beim Personal (laut Gebührensatzung).',
  access: 'Grünabfälle, Altmetall und Altpapier aus Privathaushalten.',
  accepts: A({ tuinafval: gruen + '; max. 3 m³ (Ast- und Strauchschnitt bis 5 m³)', metaal: 'gebührenfrei', papier: 'größere Mengen aus Privathaushalten gebührenfrei', glas: '', cd: '', kurk: '' }),
  accepts_source_url: 'https://www.ammerland.de/deponie', not_accepted: ['elektrisch'],
  none: ['exceptions', 'holidays'], checked_at: '2026-12-18',
  fees: [
    { item: 'Ast- und Strauchschnitt aus Privathaushalten bis 5 m³', price: 'kostenlos' },
    { item: 'Laub, Hecken- und Rasenschnitt (max. 3 m³)', price: 'bis 0,25 m³ 4,00 €; bis 0,5 m³ 8,00 €; bis 1 m³ 16,00 €; bis 2 m³ 32,00 €; bis 3 m³ 48,00 €' },
    { item: 'Altmetall, Altpapier/Kartonagen aus Privathaushalten', price: 'kostenlos' },
  ],
  fees_source_url: geb,
  limits: 'Ast- und Strauchschnitt max. 5 m³, andere Grünabfälle max. 3 m³.',
  notes: ['Angenommen: Ast- und Strauchschnitt, Grünabfälle, Altmetall, Altpapier/Kartonagen, Altglas, CDs/DVDs.', 'Keine Elektro- und Elektronikgeräte.'],
};
export default [
  L({ kreis: '03451', city: 'Westerstede', district: 'Mansie', site: 'deponie-mansie', name: 'Zentraldeponie Mansie',
    operator: 'Abfallwirtschaftsbetrieb Landkreis Ammerland', address: 'Westersteder Straße 43, 26655 Westerstede', phone: '04488 39 12',
    hours: H('mo-fr 07:30-12:30,13:00-16:30; sa 07:30-12:00'), appointment: 'none',
    appointment_note: 'Anlieferung nach Ankunft beim Deponiepersonal anmelden; es wird ein Container zugewiesen.',
    hazardous: true, payment: 'Bar oder mit (EC-)Karte.', fees_year: 2026, fees_source_url: geb,
    access: 'Private Haushalte; gewerbliche Abfälle und Sonderabfall-Kleinmengen aus Gewerbe (gefährliche Abfälle von Gewerbe nur nach telefonischer Terminvereinbarung). Asbest nicht samstags.',
    limits: 'Restabfall-Kleinmengen bis 1 m³ pauschal; größere Mengen werden verwogen. Abfallarten getrennt halten.',
    none: ['holidays'], checked_at: '2026-12-18',
    fees: [
      { item: 'Pkw-Kleinanlieferung bis 0,25 / 0,5 / 1 m³', price: '8,00 / 16,00 / 32,00 EURO' },
      { item: 'Siedlungsabfälle (Hausmüll, Gewerbe- und Bauabfälle) über 1 m³', price: '230,00 EURO je t' },
      { item: 'Direkt ablagerungsfähige Mineralfaserabfälle', price: '108,00 EURO je t' },
      { item: 'Mineralische Abfälle (Steinschutt, Böden)', price: '49,00 EURO je t' },
      { item: 'Sortenreines Altholz', price: '90,00 EURO je t' },
      { item: 'Grünabfälle (Laub, Rasen u. a.)', price: 'bis 3 m³ 4,00–48,00 EURO; darüber 48,00 EURO je t' },
      { item: 'Altreifen ohne / mit Felge', price: '4,00 / 6,00 EURO je Stück' },
      { item: 'Gasdruckbehälter', price: '7,00 (CO2-Zylinder) bis 95,00 EURO je Stück' },
      { item: 'Sperrmüll, Elektrogeräte, Altmetall, Altpapier, Schadstoffe aus Privathaushalten, Ast- und Strauchschnitt', price: 'gebührenfrei' },
    ],
    accepts: A({
      restafval: 'bis 0,25 m³ 8,00 €, bis 0,5 m³ 16,00 €, bis 1 m³ 32,00 €; darüber 230,00 € je t', 'grof-restafval': 'aus Privathaushalten gebührenfrei (Regelung § 10 Abfallsatzung)',
      'bouw-sloopafval': 'Kleinmenge pauschal, darüber 230,00 € je t', mineralwolle: '108,00 € je t', puin: 'Steinschutt 49,00 € je t', grond: 'Böden und Sande 49,00 € je t',
      asbest: 'nicht samstags', hout: 'sortenrein 90,00 € je t', tuinafval: gruen, glas: '', papier: 'aus Privathaushalten gebührenfrei', metaal: 'aus Privathaushalten gebührenfrei',
      elektrisch: 'gebührenfrei', textiel: '', cd: '', kurk: '', kca: 'aus Haushaltungen gebührenfrei', banden: 'ohne Felge 4,00 €, mit Felge 6,00 €',
      gasflessen: 'CO2-Zylinder 7,00 €; Gasdruckbehälter 45,00–95,00 € je Stück',
    }),
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: pdf,
    notes: ['Restabfall-Kleinmengen bis 1 m³ in Stufen (0,25 / 0,5 / 1,0 m³); außerdem Hausmüll, Sperrmüll, Baustellenabfälle.', 'Schadstoffe aus Privathaushalten und gewerbliche Sonderabfall-Kleinmengen werden angenommen.', 'Ersatz für einen Recyclinghof in Westerstede.'],
    source_url: page }),
  L({ ...rc, city: 'Apen', district: 'Hengstforde', site: 'burgstrasse', name: 'Recyclinghof der Gemeinde Apen',
    operator: 'Gemeinde Apen', address: 'Burgstraße 12, 26689 Hengstforde', phone: '04489 7344', hours_note: 'Beim Bauhof.',
    source_url: 'https://www.ammerland.de/Service/Kontakte/Recyclinghof-der-Gemeine-Apen.php?ModID=9&FID=2843.1195.1' }),
  L({ ...rc, city: 'Bad Zwischenahn', site: 'an-den-wiesen', name: 'Recyclinghof der Gemeinde Bad Zwischenahn',
    operator: 'Gemeinde Bad Zwischenahn', address: 'An den Wiesen 31, 26160 Bad Zwischenahn', phone: '04403 604-680', hours_note: 'Beim Bauhof.',
    source_url: kontakt('Bad-Zwischenahn', 1196) }),
  L({ ...rc, city: 'Edewecht', site: 'bachmannsweg', name: 'Recyclinghof der Gemeinde Edewecht',
    operator: 'Gemeinde Edewecht', address: 'Bachmannsweg, 26188 Edewecht', phone: '04405 4715', hours_note: 'Bei der Kläranlage.',
    source_url: kontakt('Edewecht', 1197) }),
  L({ ...rc, city: 'Rastede', site: 'roggenmoorweg', name: 'Recyclinghof der Gemeinde Rastede',
    operator: 'Gemeinde Rastede', address: 'Roggenmoorweg 11, 26180 Rastede', phone: '04402 83590', hours_note: 'Beim Bauhof.',
    source_url: kontakt('Rastede', 1198) }),
  L({ ...rc, city: 'Wiefelstede', site: 'stahlstrasse', name: 'Recyclinghof der Gemeinde Wiefelstede',
    operator: 'Gemeinde Wiefelstede', address: 'Stahlstraße 28, 26215 Wiefelstede', hours_note: 'Vor dem Bauhof.',
    none: ['phone', 'exceptions', 'holidays'], source_url: kontakt('Wiefelstede', 1199) }),
];
