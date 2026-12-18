import { H, L, X, A } from '../lib.mjs';
// Stadt Schweinfurt: one Wertstoffhof (Oslostraße). Gartenabfall-Sammelplätze are out of scope.
const src = 'https://www.schweinfurt.de/umweltverkehr/abfall--entsorgung';
const brosch = 'https://www.schweinfurt.de/media/www.schweinfurt.de/org/med_6477/49999_2024-10-22_rz_infobroschure_mull_a5_web.pdf';
const cal26 = 'https://www.schweinfurt.de/media/www.schweinfurt.de/org/med_6477/55705_2025-10-13_rz_mullkalender2026_a4_web.pdf';
const cal27 = 'https://www.schweinfurt.de/media/www.schweinfurt.de/org/med_6477/60930_mullkalender_2027.pdf';
export default [
  L({
    kreis: '09662', city: 'Schweinfurt', site: 'oslostrasse', name: 'Wertstoffhof Schweinfurt',
    operator: 'Stadt Schweinfurt', address: 'Oslostraße 1, Schweinfurt',
    hours: H('mo-mi 08:00-16:00; do 08:00-17:00; fr 08:00-16:00; sa 08:00-13:00'),
    hours_note: 'Gewerbebetriebe und Großanlieferer: Mo–Do 08:00–15:00, Fr 08:00–13:00 Uhr.',
    appointment: 'none',
    access: 'Nur für Bürgerinnen und Bürger der Stadt Schweinfurt; Annahme nur mit gültigem Herkunftsnachweis (Formblatt kostenlos im Wertstoffhof).',
    notes: ['Bringgüter vorsortiert auf dem Fahrzeug anliefern.', 'Gartenabfall wird ganzjährig angenommen.', 'Restmüllsäcke erhältlich (65 l € 3,50; 110 l € 6,00).'],
    phone: '09721 51-5935',
    // Müllkalender 2026/2027: Wertstoffhof closed on Heiligabend, Silvester, Faschingsdienstag and Karsamstag.
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': 0, '2027-03-27': 0, '2027-12-24': 0, '2027-12-31': 0 }),
    exceptions_source_url: cal27,
    fees: [
      { item: 'Altkleider, Batterien, Glas, Elektrogeräte, Kühlgeräte, Metall, Kunststoffe, Papier, Gelber Sack, Styropor, Speiseöl/-fett, Kork', price: 'kostenlos' },
      { item: 'Bauschutt und Erde (Kleinstmengen bis 30 Liter)', price: 'kostenlos' },
      { item: 'Sperrmüll', price: 'erster m³ kostenlos, ab dem zweiten m³ € 5,00' },
      { item: 'Türen, Zargen, Fenster (je max. 2 Stück)', price: '€ 2,50 pro Stück' },
      { item: 'Fußbodenbeläge, Zäune, Gartenhaus-Abbruch (je max. 1 m³)', price: '€ 5,00 /m³' },
      { item: 'Restmüll', price: 'kostenpflichtig (Preis in der Broschüre nicht lesbar)' },
    ],
    fees_source_url: brosch, accepts_source_url: brosch,
    accepts: A({
      textiel: 'Altkleider, Schuhe paarweise', batterijen: '', puin: 'Kleinstmengen bis 30 Liter', grond: 'Kleinstmengen bis 30 Liter', glas: '', cd: '', elektrisch: 'inkl. Computer, Fernseher, Handys', lampen: 'Energiesparlampen',
      kurk: '', 'harde-kunststof': 'Wäschekörbe, Eimer u. ä.', 'koel-vries': '', metaal: 'auch Dosen', frituurvet: 'Öle und Fette aus dem Haushalt', papier: '', 'grof-restafval': 'erster m³ frei, danach € 5,00 /m³',
      pmd: 'Gelber Sack', piepschuim: 'sauberes Verpackungsstyropor', tuinafval: 'ganzjährig', restafval: 'kostenpflichtig', hout: 'Türen, Zäune, Gartenhausholz in Kleinstmengen, kostenpflichtig',
    }),
    limits: 'Bauschutt und Erde max. 30 Liter; Türen, Zargen, Fenster je max. 2 Stück; Bodenbeläge, Zäune und Gartenhausabbruch je max. 1 m³.',
    none: ['payment', 'holidays'],
    source_url: src,
    checked_at: '2026-12-18',
  }),
];
