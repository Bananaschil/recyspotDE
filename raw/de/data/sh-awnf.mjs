import { H, L, R } from '../lib.mjs';
// AWNF Abfallwirtschaftsgesellschaft Nordfriesland: 4 Abfallwirtschaftszentren (Sortierschleifen) + Umschlagstationen Amrum and Föhr, read 2026-12-08.
const src = 'https://www.awnf.de/service/annahmestellen/abfallwirtschaftszentren/';
const common = {
  kreis: '01054', operator: 'AWNF Abfallwirtschaftsgesellschaft Nordfriesland', appointment: 'none',
  fees: [{ item: 'Elektroaltgeräte aus Privathaushalten', price: 'kostenlos' }, { item: 'Sonstige Abfälle', price: 'nach Gewicht' }],
  fees_source_url: src,
  notes: ['Abrechnung nach tatsächlichem Gewicht; Abfälle selbst in die Container sortieren.'],
  source_url: src,
};
const sat = (t) => `Samstags nur am 1. Samstag im Monat (${t} Uhr), von April bis Oktober zusätzlich am 3. Samstag im Monat.`;
const satR = (t) => [R(`sa ${t}`, { nth: [1] }), R(`sa ${t}`, { nth: [3], period: { from: '04-01', to: '10-31' } })];
export default [
  L({ ...common, city: 'Ahrenshöft', site: 'awz', name: 'Abfallwirtschaftszentrum Ahrenshöft (Sortierschleife)', address: 'Borger Weg, 25853 Ahrenshöft', phone: '04846 20099-20',
    hours: H('mo-fr 08:00-16:30; sa 08:00-12:30') }),
  L({ ...common, city: 'Kirchspiel Garding', site: 'awz-eiderstedt', name: 'Abfallwirtschaftszentrum Eiderstedt (Sortierschleife)', address: 'Ovesweg 2, 25836 Kirchspiel Garding', phone: '04862 103260',
    hours: H('mo-fr 08:00-12:00,14:00-16:30'), rules: satR('08:00-12:30'), hours_note: sat('8:00–12:30') }),
  L({ ...common, city: 'Sylt', district: 'Westerland', site: 'awz', name: 'Abfallwirtschaftszentrum Sylt (Sortierschleife)', address: 'Am Rantum Becken, 25980 Westerland', phone: '04651 9227-0',
    hours: H('mo-do 07:30-16:00; fr 07:30-13:30'), rules: satR('09:00-12:00'), hours_note: sat('9:00–12:00') }),
  L({ ...common, city: 'Risum-Lindholm', site: 'awz-suedtondern', name: 'Abfallwirtschaftszentrum Südtondern (Sortierschleife)', address: 'An der B5 Nr. 16 (Peter-Schmidts-Weg), 25920 Risum-Lindholm', phone: '04661 4911',
    hours: H('mo-fr 08:00-16:30'), rules: satR('08:00-12:30'), hours_note: sat('8:00–12:30') }),
  L({ ...common, city: 'Süddorf', district: 'Amrum', site: 'umschlagstation-amrum', name: 'Umschlagstation Amrum', address: 'Gewerbegebiet, 25946 Süddorf', phone: '04682 2256',
    hours: H('mo,di 12:00-14:00'),
    hours_note: 'Mo und Di 12–14 Uhr: Restmüll, Baustellenabfälle, Elektroaltgeräte und Sperrmüll. Papier und Pappe nur donnerstags 10–12 Uhr in ungeraden Kalenderwochen.',
    notes: ['Keine Waage: Abrechnung über Umrechnung von Volumen bzw. Nutzlast in Gewicht.'] }),
  L({ ...common, city: 'Alkersum', district: 'Föhr', site: 'umschlagstation-foehr', name: 'Umschlagstation Föhr', address: '25938 Alkersum', phone: '04681 3555',
    hours: H('mo 07:00-12:00; di-fr 07:00-12:00,13:00-16:00'),
    notes: ['Keine Waage: Abrechnung über Umrechnung von Volumen bzw. Nutzlast in Gewicht.'] }),
];
