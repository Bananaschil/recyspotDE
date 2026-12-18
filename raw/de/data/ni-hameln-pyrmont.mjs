import { H, X, L, A } from '../lib.mjs';
// KreisAbfallWirtschaft Landkreis Hameln-Pyrmont (KAW): ein zentraler Entsorgungspark.
const src = 'https://kaw.hameln-pyrmont.de/Standorte/Entsorgungspark/';
export default [
  L({ kreis: '03252', city: 'Hameln', site: 'entsorgungspark', name: 'Entsorgungspark Hameln', operator: 'KreisAbfallWirtschaft Landkreis Hameln-Pyrmont (KAW)',
    address: 'Zum Sachsengrund 15, 31789 Hameln', location_hint: 'An der Kreisstraße 60 zwischen Afferde und Hilligsfeld; Zufahrt ausgeschildert.',
    appointment: 'none', phone: '05151 9561-11',
    hours: H('mo-fr 14:00-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'Sommer (15. März bis 31. Oktober)', hours: H('mo-fr 14:00-17:00; sa 08:00-12:30'), period: { from: '03-15', to: '10-31' } }],
    hours_note: '2026 geschlossen an Karsamstag, 02.05., 24.12., 31.12. und an gesetzlichen Feiertagen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
    payment: 'Bargeldlose Zahlung (EC) am Wertstoffplatz möglich.',
    notes: ['Alle haushaltsüblichen Wertstoffe, Sperrmüll und Grünschnitt; keine Schadstoffe (dafür eigene Schadstoffsammelstellen).'],
    fees_source_url: 'https://kaw.hameln-pyrmont.de/Service/Geb%C3%BChren/Entsorgungspark/',
    // Round 8: private fees valid from 01.01.2027 (KAW fee page).
    fees_year: 2027,
    fees: [
      { item: 'Abfall zur Beseitigung (Hausmüll, Sperrmüll, sonstiger brennbarer Abfall)', price: '7,00 € je angefangene 100 l' },
      { item: 'Bauabfall auf Gipsbasis', price: '12,00 € je angefangene 50 l' },
      { item: 'Bauschutt (rein mineralisch)', price: '7,00 € je angefangene 50 l' },
      { item: 'Flach- und Spezialglas', price: '12,00 € je angefangene 50 l' },
      { item: 'Holz A I-A III', price: '4,00 € je angefangene 100 l' },
      { item: 'Baumwurzeln/Stammholz über 15 cm Durchmesser', price: '35,00 € je angefangene 500 l' },
      { item: 'Grünabfälle, Altkleider, CDs, Elektrogeräte, Lampen, Glas, Kühlgeräte, Gelber Sack, Metalle, Papier, Trockenbatterien (max. 3 kg)', price: 'kostenfrei' },
    ],
    accepts: A({
      restafval: '7,00 € je 100 l', 'grof-restafval': '7,00 € je 100 l', gips: '12,00 € je 50 l', puin: 'rein mineralisch, 7,00 € je 50 l', vlakglas: '12,00 € je 50 l', hout: 'A I-A III, 4,00 € je 100 l',
      boomstronken: 'über 15 cm Durchmesser 35,00 € je 500 l', tuinafval: 'haushaltsübliche Mengen kostenfrei (Kompostplatz)', textiel: 'sauber, kostenfrei', cd: 'kostenfrei', elektrisch: 'kostenfrei',
      lampen: 'kostenfrei', glas: 'kostenfrei', 'koel-vries': 'auch Radiatoren, kostenfrei', pmd: 'Gelber Sack kostenfrei', metaal: 'kostenfrei', papier: 'kostenfrei', batterijen: 'Trockenbatterien bis 3 kg kostenfrei',
    }),
    not_accepted: ['kca'], accepts_source_url: src,
    limits: 'Abrechnung je angefangene Einheit; Trockenbatterien max. 3 kg; Grünschnitt in haushaltsüblichen Mengen.',
    access: 'Private Anlieferer; Gewerbe nur Grünabfall am Kompostplatz (eigene Gebühren). Großanlieferer nach Absprache mit der Abfallberatung.',
    holidays: 'closed', checked_at: '2026-12-18',
    source_url: src }),
];
