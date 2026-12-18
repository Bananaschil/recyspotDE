import { H, X, L, R } from '../lib.mjs';
// Landkreis Leipzig: 10 kommunale Wertstoffhöfe of the KELL Kommunalentsorgung Landkreis Leipzig GmbH (Wertstoffhof-Finder).
const src = 'https://kell-gmbh.de/wertstoffhof-finder/';
const common = {
  kreis: '14729', operator: 'KELL Kommunalentsorgung Landkreis Leipzig GmbH', appointment: 'none', phone: '034299 7060 10',
  fees: [
    { item: 'Sperrmüll (Privathaushalte) bis 2 m³', price: 'kostenlos' },
    { item: 'Sperrmüll (Privathaushalte) über 2 m³', price: '€ 35,00' },
    { item: 'Elektroaltgeräte, Batterien/Akkus, Metallschrott, Leuchtstofflampen', price: 'kostenlos' },
    { item: 'Garten- und Grünabfälle bis 1 m³', price: '€ 2,00 je 200 Liter' },
    { item: 'Garten- und Grünabfälle, jeder weitere m³', price: '€ 10,00' },
    { item: 'Mineralischer Bauschutt bis 100 kg / ab 100 kg', price: '€ 10,00 / € 28,00' },
    { item: 'Altreifen (Pkw/Motorrad-Komplettrad)', price: '€ 12,50 pro Stück' },
  ],
  fees_source_url: src,
  limits: 'Sperrmüll max. 5 m³ pro Anlieferung; Schadstoffe max. 30 Liter pro Anlieferung. Kein gewerblicher Grünschnitt, kein Starkholz über 10 cm.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  source_url: src,
};
const sat = (n, schad) => ({
  rules: [R('sa 08:00-13:00', { nth: [n] })],
  hours_note: `Samstag nur am ${n}. Samstag im Monat (08:00-13:00). Am 24.12., 31.12. und an gesetzlichen Feiertagen geschlossen.`,
  ...(schad ? { hazardous: true, notes: [`Schadstoffannahme am ${n}. Samstag im Monat, 08:00-13:00 Uhr.`] } : {}),
});
export default [
  L({ ...common, ...sat(2), city: 'Bad Lausick', site: 'an-den-angerwiesen', name: 'Wertstoffhof Bad Lausick', address: 'An den Angerwiesen 21, 04651 Bad Lausick',
    hours: H('mo 14:00-17:00; do 14:00-17:00; fr 09:00-12:00') }),
  L({ ...common, ...sat(4, true), city: 'Borna', site: 'deutzener-strasse', name: 'Wertstoffhof Borna', address: 'Deutzener Str. 73, 04552 Borna',
    hours: H('di-fr 09:00-17:00'), notes: ['Schadstoffannahme am 4. Samstag im Monat, 08:00-13:00 Uhr.', 'Gipskarton wird nur hier angenommen (€ 16,00 je Anlieferung).'] }),
  L({ ...common, ...sat(3), city: 'Brandis', district: 'Beucha', site: 'beucha', name: 'Wertstoffhof Brandis OT Beucha', address: 'Gebrüder-Helfmann-Straße 17, Gewerbegebiet Brandis-West, 04824 Brandis',
    hours: H('di 10:00-17:00; mi 14:00-17:00; fr 09:00-12:00') }),
  L({ ...common, ...sat(3), city: 'Frohburg', site: 'ringstrasse', name: 'Wertstoffhof Frohburg', address: 'Ringstraße 4, 04654 Frohburg',
    hours: H('mi 09:00-12:00; fr 14:00-17:00') }),
  L({ ...common, ...sat(3, true), city: 'Grimma', site: 'bahnhofstrasse', name: 'Wertstoffhof Grimma', address: 'Bahnhofstraße 5, 04668 Grimma',
    hours: H('di-fr 09:00-17:00') }),
  L({ ...common, ...sat(4), city: 'Groitzsch', district: 'Wischstauden', site: 'wischstauden', name: 'Wertstoffhof Groitzsch-Wischstauden', address: 'Ehemalige Deponie, 04539 Groitzsch',
    hours: H('di-mi 14:00-17:00; do 09:00-12:00') }),
  L({ ...common, ...sat(1, true), city: 'Großpösna', district: 'Störmthal', site: 'stoermthal', name: 'Wertstoffhof Großpösna OT Störmthal', address: 'Am Westufer 3, 04463 Großpösna',
    hours: H('mi-do 09:00-12:00'), notes: ['Schadstoffannahme am 1. Samstag im Monat, 08:00-13:00 Uhr.', 'Nachtspeicheröfen und Photovoltaikmodule nur hier (Zentraldeponie Cröbern).'] }),
  L({ ...common, ...sat(1), city: 'Markkleeberg', site: 'hauptstrasse', name: 'Wertstoffhof Markkleeberg', address: 'Hauptstraße 321, 04416 Markkleeberg',
    hours: H('di-fr 09:00-17:00') }),
  L({ ...common, ...sat(1), city: 'Markranstädt', district: 'Großlehna', site: 'grosslehna', name: 'Wertstoffhof Markranstädt OT Großlehna', address: 'Am Gläschen 9, 04420 Markranstädt',
    hours: H('di 09:00-12:00; do-fr 14:00-17:00') }),
  L({ ...common, ...sat(2, true), city: 'Wurzen', site: 'baesslerstrasse', name: 'Wertstoffhof Wurzen', address: 'Bäßlerstraße 9, Gewerbegebiet Nord, 04808 Wurzen',
    hours: H('di-fr 09:00-17:00') }),
];
