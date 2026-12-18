import { H, X, L } from '../lib.mjs';
// Landkreis Oldenburg, Amt für Bodenschutz und Abfallwirtschaft: Wertstoffhöfe Bargloy, Ganderkesee, Neerstedt (Umschlagstation), Wardenburg, Hude.
// Pure Grünabfall-Sammelstellen (Sage, Hatten, Harpstedt) are not included.
const src = 'https://www.oldenburg-kreis.de/portal/seiten/standorte-und-anlagen-der-abfallwirtschaft-900003462-21700.html';
const common = {
  kreis: '03458', operator: 'Landkreis Oldenburg, Amt für Bodenschutz und Abfallwirtschaft', appointment: 'none',
  access: 'Nur für private Haushalte.',
  limits: 'Max. 1 m³ je Anlieferung; Restmüll max. 0,5 m³.',
  fees: [
    { item: 'Altpapier, Pappe, Altglas, Metallschrott, Haushaltsgroß-, Kühl- und Elektrogeräte, Korken, CDs/DVDs, Wertstoffsäcke', price: 'kostenlos' },
    { item: 'Sperrmüll bis 1 m³ einmal im Jahr mit ausgefüllter Sperrmüllkarte', price: 'kostenlos' },
    { item: 'Sperrmüll, Restmüll, Bauschutt, Altreifen, Altholz, Grünabfall', price: 'gebührenpflichtig' },
  ],
  fees_source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src, source_url: src,
};
const problem = 'Problemstoffannahme (haushaltsübliche Mengen, kostenlos): z. B. Farben, Lacke, Lösemittel, Batterien, Medikamente, Pflanzenschutzmittel; keine Feuerlöscher, kein Altöl.';
export default [
  L({ ...common, city: 'Wildeshausen', district: 'Bargloy', site: 'wertstoffhof-bargloy', name: 'Wertstoffhof Bargloy', address: 'Bauerschaft Bargloy 35A, Wildeshausen',
    hours: H('di,fr 14:00-18:00; sa 09:00-13:00'), hours_note: 'Geschlossen am Samstag vor Ostern und am Dienstag nach Pfingsten (Gildefest).',
    notes: ['Adresse laut Abfall-ABC des Landkreises (Stand Sept. 2024).'], checked_at: '2026-12-18' }),
  L({ ...common, city: 'Ganderkesee', site: 'weststrasse', name: 'Wertstoffhof Ganderkesee', address: 'Weststr. 10, 27777 Ganderkesee', phone: '04222 47513',
    hours: H('mo-fr 07:30-18:00; sa 07:30-14:00'), hazardous: true, hours_note: 'Auch am Samstag vor Ostern geöffnet.',
    fees: [
      { item: 'Altpapier, Pappe, Metallschrott, Haushaltsgroß-, Kühl- und Elektrogeräte, Korken, CDs/DVDs, Wertstoffsäcke', price: 'kostenlos' },
      common.fees[1],
      { item: 'Sperrmüll, Restmüll, Bauschutt, Altreifen, Altholz', price: 'gebührenpflichtig' },
    ],
    notes: [problem, 'Kompostwerk (Fa. K-Nord) für Grünabfälle am Standort, entgeltpflichtig.'] }),
  L({ ...common, city: 'Dötlingen', district: 'Neerstedt', site: 'umschlagstation-neerstedt', name: 'Wertstoffhof an der Umschlagstation Neerstedt', address: 'Kirchhatter Straße 8, 27801 Dötlingen', phone: '04432 912848',
    hours: H('mo-fr 07:30-16:30; sa 07:30-13:00'),
    alt_hours: [{ label: '1. April bis 30. September', hours: H('mo-do 07:30-16:30; fr 07:30-18:00; sa 07:30-13:00'), period: { from: '04-01', to: '09-30' } }],
    hazardous: true, hours_note: 'Geschlossen am Samstag vor Ostern.',
    limits: 'Wertstoffhof max. 1 m³ je Anlieferung (Restmüll 0,5 m³); größere Mengen werden an der Umschlagstation verwogen.',
    fees: common.fees.map((f) => (f.item.startsWith('Sperrmüll bis') ? { item: 'Sperrmüll bis 3 m³ einmal im Jahr mit ausgefüllter Sperrmüllkarte', price: 'kostenlos' } : f)),
    notes: [problem, 'Umschlagstation nimmt auch Haushalts- und hausmüllähnliche Gewerbeabfälle an.'] }),
  L({ ...common, city: 'Wardenburg', district: 'Rothenschlatt', site: 'wertstoffhof-wardenburg', name: 'Wertstoffhof Wardenburg', address: 'Rothenschlatt 35, 26203 Wardenburg', phone: '04407 717100',
    hours: H('di-fr 14:00-18:00; sa 09:00-13:00'), hazardous: true,
    hours_note: 'Problemstoffannahme nur fr 14:00-17:00 und sa 10:00-12:00. Geschlossen am Samstag vor Ostern.',
    notes: [problem] }),
  L({ ...common, city: 'Hude', site: 'leckerhoerne', name: 'Wertstoffhof Hude', address: 'Leckerhörne, 27798 Hude',
    hours: H(''), alt_hours: [{ label: '1. März bis 30. November', hours: H('di,fr 14:00-18:00; sa 09:00-13:00'), period: { from: '03-01', to: '11-30' } }],
    hours_note: 'Nur vom 1. März bis 30. November geöffnet. Geschlossen am Samstag vor Ostern.' }),
];
