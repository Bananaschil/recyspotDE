import { A, H, X, L } from '../lib.mjs';
// Landkreis Aichach-Friedberg: Wertstoffsammelstellen of the Kommunale Abfallwirtschaft (Landratsamt).
// List and hours from the AWIDO widget embedded on https://abfallwirtschaft.lra-aic-fdb.de/entsorgung/wertstoffsammelstellen.html
// Not included: Mering (Grüngut- und Bauschuttannahme only).
// Round 8: per-site "Angenommen wird" lists from the AWIDO detail popups (getRecyclingDetails), Benutzungsordnung (PDF on the
// Wertstoffsammelstellen page: Feiertage geschlossen, max. 2 m³ Altholz/Sperrmüll), fee PDF on the Bauschutt/Grüngut page.
const SRC = 'https://awido.cubefour.de/Customer/aic-fdb/v3/Recycling.aspx?category=00000000-0000-0000-0000-000000000001';
const XMAS = 'https://www.lra-aic-fdb.de/aktuelle-ereignisse/wertstoffsammelstellen-schliesstage-rund-um-weihnachten-und-den-jahreswechsel/';
const FEES_SRC = 'https://abfallwirtschaft.lra-aic-fdb.de/entsorgung/bauschutt-gruengut.html';
const BASE_X = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
// Gebührenübersicht Bauschutt, Grüngut, Altholz A IV (Landkreis, bargeldlos).
const FEES = [
  { item: 'Grüngut holzarm (Rasen, Laub)', price: '€ 2,50 je 100 Liter; € 12,50 je 0,5 m³; € 25,00 je m³' },
  { item: 'Grüngut holzig (Strauchschnitt)', price: '€ 2,00 je 100 Liter; € 10,00 je 0,5 m³; € 20,00 je m³' },
  { item: 'Christbaum', price: '€ 4,00 pro Stück' },
  { item: 'Bauschutt mineralisch gemischt', price: '€ 5,00 je 50 Liter; € 10,00 je 100 Liter; € 50,00 je 0,5 m³; € 100,00 je m³' },
  { item: 'Rigips / Ytong', price: '€ 5,00 je 50 Liter; € 10,00 je 100 Liter; € 50,00 je 0,5 m³; € 100,00 je m³' },
  { item: 'Altholz A IV (Außenbereich)', price: '€ 10,00 je 0,1 m³; € 25,00 je 0,25 m³; € 50,00 je 0,5 m³; € 100,00 je m³' },
];
const PAID = {
  'c-hout': 'gebührenpflichtig, ab € 10,00 je 0,1 m³', puin: 'gebührenpflichtig, ab € 5,00 je 50 Liter; max. 2 m³',
  gips: 'Gipskarton/Porenbeton gebührenpflichtig, ab € 5,00 je 50 Liter', tuinafval: 'gebührenpflichtig, ab € 2,00 je 100 Liter',
};
const BASE = {
  hout: 'Altholz A I–A III (Innenbereich)', 'grof-restafval': 'max. 2 m³ je Anlieferung (mit Altholz)', papier: '', metaal: '', 'harde-kunststof': '',
  elektrisch: '', batterijen: '', textiel: '', frituurvet: '', cd: '', cartridges: '', kurk: '',
};
const NOTE_FT = 'Fällt eine Öffnungszeit auf einen Feiertag, entfällt sie in der Regel ersatzlos (Benutzungsordnung).';
const W = (o, acc, paid = []) => L({
  kreis: '09771', operator: 'Landratsamt Aichach-Friedberg, Kommunale Abfallwirtschaft', appointment: 'none', checked_at: '2026-12-18',
  phone: '08251 92-2050', source_url: SRC,
  access: 'Für Privathaushalte und Kleingewerbe aus dem Landkreis Aichach-Friedberg; nur Abfälle, die im Landkreis angefallen sind. Das Personal kann einen Herkunftsnachweis verlangen.',
  limits: 'Haushaltsübliche Mengen; Altholz und Sperrmüll zusammen max. 2 m³ je Anlieferung.' + (paid.includes('puin') ? ' Bauschutt max. 2 m³; aus Gebäuden bis Baujahr 1993 nur mit Nachweis der Asbestfreiheit.' : ''),
  accepts: A({ ...BASE, ...acc, ...Object.fromEntries(paid.map((k) => [k, PAID[k]])) }),
  ...(paid.length ? { fees: FEES, fees_source_url: FEES_SRC, payment: 'Gebührenpflichtige Abfälle nur bargeldlos.' } : { none: ['fees', 'payment'] }),
  holidays: 'closed',
  exceptions: X(BASE_X),
  exceptions_source_url: XMAS,
  notes: [NOTE_FT],
  ...o,
});
const WINTER = (h) => [{ label: 'Oktober bis März', hours: H(h), period: { from: '10-01', to: '03-31' } }];
const KUEHL = { 'koel-vries': '' };
const LAMP = { lampen: '' };
export default [
  W({ city: 'Affing', site: 'affing', name: 'Wertstoffsammelstelle Affing', address: 'Mühlweg 24, Affing',
    hours: H('do 17:00-19:00; sa 09:00-12:00'), notes: ['Auf dem gemeindlichen Bauhof.', NOTE_FT] }, { ...KUEHL, ...LAMP }),
  W({ city: 'Aichach', district: 'Ecknach', site: 'aichach-ecknach', name: 'Wertstoffsammelstelle Aichach-Ecknach', address: 'Augsburger Straße, Aichach',
    hours: H('mo 15:00-18:00; di 14:00-17:00; mi 09:00-12:00,13:00-17:00; do 14:00-17:00; fr 09:00-12:00,13:00-18:00; sa 08:00-14:00'),
    exceptions: X({ ...BASE_X, '2027-02-09': 0 }), hours_note: 'Faschingsdienstag geschlossen.' },
  { ...KUEHL, ...LAMP, pmd: 'Verkaufsverpackungen' }, ['c-hout', 'puin', 'gips', 'tuinafval']),
  W({ city: 'Aindling', site: 'aindling-todtenweis', name: 'Wertstoffsammelstelle Aindling/Todtenweis', address: 'Am Bachanger, Aindling',
    hours: H('mi 15:00-18:00; fr 14:00-18:00; sa 08:00-13:00') }, { ...KUEHL, ...LAMP }, ['c-hout', 'puin', 'gips', 'tuinafval']),
  W({ city: 'Dasing', site: 'dasing', name: 'Wertstoffsammelstelle Dasing', address: 'Laichwiesenweg 5, Dasing',
    hours: H('di 09:00-13:00,14:00-17:00; fr 14:00-17:00; sa 08:00-12:00'),
    exceptions: X({ ...BASE_X, '2027-02-09': '13:00' }), hours_note: 'Faschingsdienstag nachmittags geschlossen.' },
  { ...KUEHL, kringloop: 'Wiederverwendung in Kooperation mit dem Sozialkaufhaus der Caritas Aichach' }, ['c-hout', 'puin', 'tuinafval']),
  W({ city: 'Friedberg', site: 'friedberg', name: 'Wertstoffsammelstelle Friedberg', address: 'Münchener Straße (auf der Bauschuttdeponie), Friedberg',
    hours: H('di-do 08:00-12:00,13:00-16:00; fr 08:00-12:00,13:00-18:00; sa 08:00-14:00'),
    exceptions: X({ ...BASE_X, '2027-02-09': '12:00' }), hours_note: 'Faschingsdienstag nachmittags geschlossen.',
    notes: ['Bauschutt und Grüngut nimmt die Firma Käßmeyer auf dem Nachbargelände gegen Gebühr an (bargeldlos).', NOTE_FT] },
  { ...KUEHL, pmd: 'Verkaufsverpackungen' }, ['c-hout']),
  W({ city: 'Kissing', site: 'kissing', name: 'Wertstoffsammelstelle Kissing', address: 'Am Moosstaudenweg, Kissing',
    hours: H('mo,fr 15:00-18:30; sa 09:00-13:30'), alt_hours: WINTER('mo,fr 12:30-16:00; sa 09:00-13:30'),
    hours_note: 'Montags keine Abgabe von Grüngut, Bauschutt und A-IV-Holz.' }, {}, ['c-hout', 'puin', 'gips', 'tuinafval']),
  W({ city: 'Kühbach', site: 'kuehbach', name: 'Wertstoffsammelstelle Kühbach', address: 'Daimlerstraße 7, Kühbach',
    hours: H('fr 14:00-17:00; sa 10:00-13:00') }, { hout: 'Altholz', ...LAMP }),
  W({ city: 'Merching', site: 'merching', name: 'Wertstoffsammelstelle Merching', address: 'Steindorfer Str. 28, Merching',
    hours: H('di 17:00-19:00; sa 09:00-12:00'), notes: ['Am Bauhof.', NOTE_FT],
    exceptions: X({ ...BASE_X, '2027-02-09': 0 }), hours_note: 'Faschingsdienstag geschlossen.' }, { hout: 'Altholz', ...KUEHL, ...LAMP }),
  W({ city: 'Obergriesbach', site: 'obergriesbach', name: 'Wertstoffsammelstelle Obergriesbach', address: 'Zum Gemeinschaftshaus, Obergriesbach',
    hours: H('sa 09:00-12:00') }, { hout: 'Altholz', ...KUEHL }),
  W({ city: 'Pöttmes', site: 'poettmes', name: 'Wertstoffsammelstelle Pöttmes', address: 'Rudolf-Diesel-Str. 4, Pöttmes',
    hours: H('mi 16:00-18:00; fr 14:00-17:00; sa 10:00-14:00') }, { hout: 'Altholz', ...KUEHL, ...LAMP, glas: '' }, ['c-hout', 'tuinafval']),
  W({ city: 'Rehling', site: 'rehling', name: 'Wertstoffsammelstelle Rehling', address: 'Rudolf-Diesel-Str. 2, Rehling',
    hours: H('mi 17:00-19:00; sa 09:30-12:30'), alt_hours: WINTER('mi 16:00-18:00; sa 09:30-12:30'),
    notes: ['Am neuen Bauhof.', NOTE_FT] }, { hout: 'Altholz', ...LAMP }),
];
