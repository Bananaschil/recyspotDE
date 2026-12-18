import { A, H, L, R } from '../lib.mjs';
// Vogtlandkreis (14523): four kommunale Wertstoffhöfe run by Kreisentsorgungs GmbH Vogtland (KEV).
// Winter hours (Nov-Mar) from kreisentsorgung.de; summer hours (Apr-Oct) from the Abfallwegweiser ab 2025 (Landkreis).
const kev = 'https://www.kreisentsorgung.de/Wertstoffh%C3%B6fe/';
const aww = 'https://www.vogtlandkreis.de/media/custom/3434_921_1.PDF?1755503942';
// Round 8: municipal fees and acceptance from the per-Hof price lists (Preisliste, Stand 01.11.2025–01.11.2026, linked on each KEV page).
const AM = { 'grof-restafval': 'Haushalte bis 2 m³ zweimal im Jahr gebührenfrei, darüber 214,92 EUR/t', restafval: 'Siedlungsabfall aus Haushalten, 146,56 EUR/t',
    elektrisch: 'gebührenfrei, nur komplett und unberaubt', papier: 'gebührenfrei, haushaltsübliche Menge', metaal: 'unentgeltlich',
    kca: 'Problemabfälle bis 20 kg pro Quartal und Haushalt gebührenfrei', tuinafval: 'Sack bis 100 l 0,40 EUR, Fahrzeugladung bis 700 l 1,90 EUR',
    banden: 'bis Pkw-Größe, 1,00 EUR ohne / 2,10 EUR mit Felge' };
const base = {
  kreis: '14523', operator: 'Kreisentsorgungs GmbH Vogtland (KEV)', appointment: 'none', hazardous: true,
  access: 'Gebührenfreie Annahme nur für das Satzungsgebiet des Vogtlandkreises und nur mit gültigem Personalausweis.',
  fees: [
    { item: 'Elektroschrott, Papier/Pappe, Schrott, Problemabfälle (Kleinstmengen), kommunaler Sperrmüll, Weihnachtsbäume', price: 'gebühren-/kostenfrei laut Abfallgebührensatzung' },
    { item: 'Grüngut, Sack bis 100 Liter', price: '0,40 EUR' },
    { item: 'Grüngut, Fahrzeugladung bis 700 Liter', price: '1,90 EUR' },
    { item: 'Grüngut, Fahrzeugladung 701 bis 1.400 l / bis 2.100 l / bis 2.800 l', price: '4,90 / 8,10 / 11,40 EUR' },
    { item: 'Sperrmüll aus Haushalten (über die 2 m³ gebührenfrei hinaus)', price: '214,92 EUR/t, unter 200 kg 42,98 EUR; ohne Wägung 32,27 EUR/m³' },
    { item: 'Siedlungsabfall aus Haushalten', price: '146,56 EUR/t, unter 200 kg 29,31 EUR; ohne Wägung 22,00 EUR/m³' },
    { item: 'Fenster kleiner / größer 1 m²', price: '4,50 / 5,50 EUR pro Stück' },
    { item: 'Innentüren / Außentüren', price: '4,50 / 10,00 EUR pro Stück' },
    { item: 'Altreifen bis Pkw-Größe ohne / mit Felge', price: '1,00 / 2,10 EUR pro Stück' },
  ],
  fees_source_url: aww,
  accepts: A(AM),
  none: ['payment', 'exceptions', 'holidays'], checked_at: '2026-12-18',
  limits: 'Problemabfälle nur in haushaltsüblichen Mengen: max. 20 kg pro Quartal und Nutzungseinheit, Gebinde max. 20 l.',
  alt_hours: [{ label: 'Sommer (April bis Oktober)', hours: H('mo-mi 07:30-17:00; do 07:30-18:00; fr 07:30-17:00; sa 08:00-12:00'), period: { from: '04-01', to: '10-31' } }],
  hours: H('mo-fr 07:30-16:00'),
  notes: ['Weihnachtsbäume bis 31. Januar kostenlos.', 'Verkauf von Kompost und kommunalen Restabfallsäcken.'],
};
const sat = (wk) => `Winter (November bis März): zusätzlich samstags 08:00-12:00 Uhr nur in ${wk} Kalenderwochen. Im Sommer jeden Samstag.`;
const satR = (weeks) => [R('sa 08:00-12:00', { weeks, period: { from: '11-01', to: '03-31' } })];
export default [
  L({ ...base, city: 'Falkenstein/Vogtl.', site: 'plauensche-strasse', name: 'Wertstoffhof Falkenstein', address: 'Plauensche Straße 94, 08223 Falkenstein', phone: '037421 123345',
    rules: satR('even'), hours_note: sat('geraden'), source_url: kev + 'Wertstoffhof-Falkenstein/',
    fees_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_111_1.PDF', accepts_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_111_1.PDF',
    accepts: A({ ...AM, 'bouw-sloopafval': '98,00 EUR/m³, Kleinstmenge 10,00 EUR', puin: '69,00 EUR/m³, 20 l 2,00 EUR', hout: 'A I–A III 24,99 EUR/m³, Kleinstmenge 4,00 EUR', gips: '70,00 EUR/m³, 20 l 6,00 EUR', vlakglas: '65,45 EUR/m³, 20 l 2,00 EUR' }), }),
  L({ ...base, city: 'Oelsnitz/Vogtl.', site: 'alte-reichenbacher-strasse', name: 'Wertstoffhof Oelsnitz', address: 'Alte Reichenbacher Straße 76, 08606 Oelsnitz', phone: '037421 123325',
    rules: satR('odd'), hours_note: sat('ungeraden'), payment: 'Kostenpflichtige Anlieferungen bar oder mit Karte beim Mitarbeiter.', none: ['exceptions', 'holidays'],
    notes: [...base.notes, 'Seit 01.11.2026 keine Annahme von gewerblichem Siedlungsabfall und gewerblichem Sperrmüll.'], source_url: kev + 'Wertstoffhof-Oelsnitz/',
    fees_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_112_1.PDF', accepts_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_112_1.PDF',
    accepts: A({ ...AM, 'bouw-sloopafval': '357,00 EUR/t, Kleinstmenge 10,00 EUR', puin: '59,50 EUR/t, 20 l 2,00 EUR', hout: 'Bau- und Abbruchholz 124,95 EUR/t, 20 l 4,00 EUR', gips: '166,60 EUR/t, 20 l 6,00 EUR', vlakglas: '65,45 EUR/t, 20 l 2,00 EUR', boomstronken: '178,50 EUR/t, Mindermenge 35,70 EUR' }), }),
  L({ ...base, city: 'Plauen', site: 'klopstockstrasse', name: 'Wertstoffhof Plauen', address: 'Klopstockstraße 15, 08523 Plauen', phone: '037421 123335',
    rules: satR('even'), hours_note: sat('geraden'), source_url: kev + 'Wertstoffhof-Plauen/',
    fees_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_113_1.PDF', accepts_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_113_1.PDF',
    accepts: A({ ...AM, 'bouw-sloopafval': '98,00 EUR/m³, Kleinstmenge 10,00 EUR', puin: '69,00 EUR/m³, 20 l 2,00 EUR', gips: '70,00 EUR/m³, 20 l 6,00 EUR' }),
    verify: '[quelle] PLZ: KEV-Seiten nennen 08523, Abfallwegweiser des Landkreises 08525.' }),
  L({ ...base, city: 'Reichenbach im Vogtland', district: 'Schneidenbach', site: 'schneidenbach', name: 'Wertstoffhof Schneidenbach', address: 'Weißensander Weg 8, 08468 Reichenbach OT Schneidenbach', phone: '037421 123355',
    rules: satR('odd'), hours_note: sat('ungeraden'), source_url: kev + 'Wertstoffhof-Schneidenbach/',
    fees_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_114_1.PDF', accepts_source_url: 'https://www.kreisentsorgung.de/media/custom/3287_114_1.PDF',
    accepts: A({ ...AM, 'bouw-sloopafval': '357,00 EUR/t, Kleinstmenge 10,00 EUR', puin: '59,50 EUR/t, 20 l 2,00 EUR', hout: 'Altholz A I (Paletten, Kisten), auch Bau- und Abbruchholz: 124,95 EUR/t', gips: '166,60 EUR/t, 20 l 6,00 EUR', vlakglas: '65,45 EUR/t, 20 l 2,00 EUR' }),
    notes: [...base.notes, 'Auf dem Betriebsgelände der Glitzner Entsorgung GmbH; dort auch größere Mengen Problemabfälle kostenpflichtig (privatrechtlich).'] }),
];
