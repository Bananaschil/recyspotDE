import { A, H, X, L } from '../lib.mjs';
// SWE Stadtwirtschaft GmbH (Stadtwerke Erfurt), Wertstoffhöfe page + "Entsorgung aktuell" (holiday closures 2026/27).
const src = 'https://www.stadtwerke-erfurt.de/pb/swe/produkte+_+leistungen/entsorgung/wertstoffhoefe';
const xsrc = 'https://www.stadtwerke-erfurt.de/pb/swe/produkte+_+leistungen/entsorgung/entsorgung+aktuell';
// Round 8: "Kostenfreie Annahme von" / "Gegen Entgelt" lists from the Wertstoffhöfe page (shown once, read as valid for all three Höfe).
// No regular holiday rule published; the dated closures stay in exceptions.
const common = {
  accepts: A({ 'koel-vries': 'kostenlos', elektrisch: 'Groß- und Kleingeräte, kostenlos', tuinafval: 'Grünabfälle und Weihnachtsbäume aus Haushalten, kostenlos',
    papier: 'auch Pappe und Kartonagen, kostenlos', kca: 'Sonderabfälle, kostenlos (Kleinmengen)', metaal: 'Schrott, kostenlos', cd: 'CDs, DVDs, kostenlos',
    'grof-restafval': 'kostenlos', vlakglas: 'Flach-, Problem- und Autoglas, gegen Entgelt', banden: 'Altreifen und Alträder, gegen Entgelt' }),
  limits: 'Haushaltsübliche Mengen; Schadstoffkleinmengen bis 5 kg bzw. 5 l kostenlos (Farben, Lacke, Altöl, Trockenbatterien bis 30 kg/30 l).',
  none: ['holidays'],
  kreis: '16051', city: 'Erfurt', operator: 'SWE Stadtwirtschaft GmbH (Stadtwerke Erfurt)', appointment: 'none',
  access: 'Für Erfurter Haushalte und Gewerbetreibende der Stadt; Abgabe in haushaltsüblichen Mengen.',
  fees: [
    { item: 'Die meisten Wertstoffe', price: 'kostenlos' },
    { item: 'Kühl-/Gefriergeräte, Elektrogroßgeräte (z. B. Fernseher, Computer, Drucker)', price: 'kostenlos' },
    { item: 'Akten, Altfenster, Flach-/Auto-/Problemglas, Altreifen, Alträder', price: 'kostenpflichtig' },
  ],
  fees_source_url: src,
  hazardous: true,
  notes: ['Schadstoffkleinmengen aus Haushalten bis 5 kg bzw. 5 l kostenlos (Farben, Lacke, Altöl, Trockenbatterien bis 30 kg/30 l).', 'Verkauf von Kompost, Erde und Rindenmulch sowie Erfurter Abfallsäcken.'],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: xsrc,
  checked_at: '2026-12-18',
  source_url: src,
};
export default [
  L({ ...common, site: 'lobensteiner-strasse', district: 'Nord', name: 'Wertstoffhof Lobensteiner Straße', address: 'Lobensteiner Straße 1, 99091 Erfurt', phone: '0361 564-4134',
    hours: H('mo-fr 10:00-18:00; sa 08:00-12:30'), payment: 'Karten- und Barzahlung',
    hours_note: 'Während der mobilen Schadstoffsammlung keine Sonderabfallannahme.' }),
  L({ ...common, site: 'eugen-richter-strasse', name: 'Wertstoffhof Eugen-Richter-Straße', address: 'Eugen-Richter-Straße 26, 99085 Erfurt', phone: '0361 564-4545',
    hours: H('mo-fr 09:00-19:00; sa 09:00-16:00'), payment: 'Karten- und Barzahlung' }),
  L({ ...common, site: 'urbicher-kreuz', name: 'Wertstoffhof Am Urbicher Kreuz', address: 'Am Urbicher Kreuz 36, 99099 Erfurt', phone: '0361 564-4550',
    hours: H('di-fr 10:00-18:00; sa 08:00-15:00'), payment: 'Nur Kartenzahlung' }),
];
