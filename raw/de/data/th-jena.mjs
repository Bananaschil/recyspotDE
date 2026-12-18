import { H, X, L } from '../lib.mjs';
// Kommunalservice Jena (KSJ), Eigenbetrieb der Stadt Jena.
const src = 'https://ksj.jena.de/wertstoffhoefe';
const common = {
  kreis: '16053', city: 'Jena', operator: 'Kommunalservice Jena (KSJ)', appointment: 'none', phone: '03641 4989-500',
  access: 'Kostenfreie Annahme für Jenaer Haushalte in haushaltsüblichen Mengen. Anmeldung an der Waage, Abrechnung nach Volumen oder Gewicht. Beauftragte Firmen nur mit anwesendem Auftraggeber; Betreuer mit Vollmacht und Ausweiskopie.',
  fees: [
    { item: 'Sperrmüll, Elektrogeräte, Kühlgeräte, Metallschrott, Verpackungen, Kunststoffe, Grünschnitt, Schadstoffe (Jenaer Haushalte)', price: 'kostenlos' },
    { item: 'Bauschutt, Baustellenabfälle, Flachglas, Altholz, Reifen, Asbestzement, Dämmstoffe u. a.', price: 'kostenpflichtig laut Preisliste' },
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
    hours: H('mo 08:00-19:00; di-fr 08:00-18:00; sa 08:00-17:00'),
    alt_hours: [{ label: 'Winterzeit (26.10.2026 bis 27.03.2027)', hours: H('mo-fr 08:00-18:00; sa 09:00-16:00'), period: { wintertime: true, offset_days: 0 } }],
    hours_note: 'An Heiligabend und Feiertagen geschlossen; Ostersamstag und Silvester 08:00-14:00 Uhr.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '14:00', '2027-01-01': 0 }) }),
  L({ ...common, site: 'lobeda-west', district: 'Lobeda-West', name: 'Wertstoffhof Lobeda-West', address: 'Emil-Wölk-Straße 13 a, 07747 Jena', lat: 50.881185, lng: 11.613068,
    hours: H('mo-fr 10:00-18:00; sa 09:00-14:00'),
    hours_note: 'An Heiligabend und Feiertagen geschlossen; Ostersamstag und Silvester 10:00-14:00 Uhr.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '14:00', '2027-01-01': 0 }),
    notes: ['Keine Annahme von Asbestzement, Bodenaushub, Altholz A IV und Mineralfaserabfällen.', 'Schadstoffe und kostenpflichtige Abfälle nur in Kleinstmengen.'] }),
];
