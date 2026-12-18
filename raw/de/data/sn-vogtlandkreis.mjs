import { H, X, L, R } from '../lib.mjs';
// Vogtlandkreis (14523): four kommunale Wertstoffhöfe run by Kreisentsorgungs GmbH Vogtland (KEV).
// Winter hours (Nov-Mar) from kreisentsorgung.de; summer hours (Apr-Oct) from the Abfallwegweiser ab 2025 (Landkreis).
const kev = 'https://www.kreisentsorgung.de/Wertstoffh%C3%B6fe/';
const aww = 'https://www.vogtlandkreis.de/media/custom/3434_921_1.PDF?1755503942';
const base = {
  kreis: '14523', operator: 'Kreisentsorgungs GmbH Vogtland (KEV)', appointment: 'none', hazardous: true,
  access: 'Gebührenfreie Annahme nur für das Satzungsgebiet des Vogtlandkreises und nur mit gültigem Personalausweis.',
  fees: [
    { item: 'Elektroschrott, Papier/Pappe, Schrott, Problemabfälle (Kleinstmengen), kommunaler Sperrmüll, Weihnachtsbäume', price: 'gebühren-/kostenfrei laut Abfallgebührensatzung' },
    { item: 'Grüngut, Sack bis 100 Liter', price: '0,40 EUR' },
    { item: 'Grüngut, Fahrzeugladung bis 700 Liter', price: '1,90 EUR' },
    { item: 'Sperrmüll/Siedlungsabfall aus Haushalten (über Satzung hinaus), Fenster und Türen, Reifen', price: 'laut Preisliste des Wertstoffhofs' },
  ],
  fees_source_url: aww,
  limits: 'Problemabfälle nur in haushaltsüblichen Mengen: max. 20 kg pro Quartal und Nutzungseinheit, Gebinde max. 20 l.',
  alt_hours: [{ label: 'Sommer (April bis Oktober)', hours: H('mo-mi 07:30-17:00; do 07:30-18:00; fr 07:30-17:00; sa 08:00-12:00'), period: { from: '04-01', to: '10-31' } }],
  hours: H('mo-fr 07:30-16:00'),
  notes: ['Weihnachtsbäume bis 31. Januar kostenlos.', 'Verkauf von Kompost und kommunalen Restabfallsäcken.'],
};
const sat = (wk) => `Winter (November bis März): zusätzlich samstags 08:00-12:00 Uhr nur in ${wk} Kalenderwochen. Im Sommer jeden Samstag.`;
const satR = (weeks) => [R('sa 08:00-12:00', { weeks, period: { from: '11-01', to: '03-31' } })];
export default [
  L({ ...base, city: 'Falkenstein/Vogtl.', site: 'plauensche-strasse', name: 'Wertstoffhof Falkenstein', address: 'Plauensche Straße 94, 08223 Falkenstein', phone: '037421 123345',
    rules: satR('even'), hours_note: sat('geraden'), source_url: kev + 'Wertstoffhof-Falkenstein/' }),
  L({ ...base, city: 'Oelsnitz/Vogtl.', site: 'alte-reichenbacher-strasse', name: 'Wertstoffhof Oelsnitz', address: 'Alte Reichenbacher Straße 76, 08606 Oelsnitz', phone: '037421 123325',
    rules: satR('odd'), hours_note: sat('ungeraden'), payment: 'Kostenpflichtige Anlieferungen bar oder mit Karte beim Mitarbeiter.',
    notes: [...base.notes, 'Seit 01.11.2026 keine Annahme von gewerblichem Siedlungsabfall und gewerblichem Sperrmüll.'], source_url: kev + 'Wertstoffhof-Oelsnitz/' }),
  L({ ...base, city: 'Plauen', site: 'klopstockstrasse', name: 'Wertstoffhof Plauen', address: 'Klopstockstraße 15, 08523 Plauen', phone: '037421 123335',
    rules: satR('even'), hours_note: sat('geraden'), source_url: kev + 'Wertstoffhof-Plauen/',
    verify: '[quelle] PLZ: KEV-Seiten nennen 08523, Abfallwegweiser des Landkreises 08525.' }),
  L({ ...base, city: 'Reichenbach im Vogtland', district: 'Schneidenbach', site: 'schneidenbach', name: 'Wertstoffhof Schneidenbach', address: 'Weißensander Weg 8, 08468 Reichenbach OT Schneidenbach', phone: '037421 123355',
    rules: satR('odd'), hours_note: sat('ungeraden'), source_url: kev + 'Wertstoffhof-Schneidenbach/',
    notes: [...base.notes, 'Auf dem Betriebsgelände der Glitzner Entsorgung GmbH; dort auch größere Mengen Problemabfälle kostenpflichtig (privatrechtlich).'] }),
];
