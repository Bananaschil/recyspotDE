import { H, X, L } from '../lib.mjs';
// Kreis Viersen: Abfallbetrieb des Kreises runs 3 Höfe for all residents; Brüggen, Grefrath, Kempen, Tönisvorst, Willich have own Höfe.
const k = '05166';
const src = 'https://www.abfallbetrieb-kreis-viersen.de/entsorgungsstandorte/wertstoffhoefe';
const kreisX = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const holX = X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 });
const kreis = { kreis: k, operator: 'Abfallbetrieb des Kreises Viersen', appointment: 'none', source_url: src, checked_at: '2026-12-08',
  access: 'Für alle Einwohner des Kreises Viersen; nur Abfälle aus Privathaushalten in haushaltsüblichen Mengen.',
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Geschlossen an Feiertagen, Rosenmontag, 24.12. und 31.12.',
  exceptions: kreisX, exceptions_source_url: src, fees_source_url: src };
const gem = { kreis: k, appointment: 'none', source_url: src, checked_at: '2026-12-08',
  access: 'Wertstoffhof der Kommune für die eigenen Einwohner; nur Abfälle aus Privathaushalten.',
  exceptions: holX, exceptions_source_url: src };
export default [
  L({ ...kreis, city: 'Nettetal', site: 'zillessen-allee', name: 'Wertstoffhof Nettetal im WLZ', address: 'Zillessen-Allee 5, 41334 Nettetal', phone: '02162 39-1212',
    hours: H('di-fr 09:00-17:00; sa 07:30-13:00'), payment: 'Keine Barzahlung möglich',
    limits: 'Maximal eine Anlieferung pro Tag (außer Papier und Metalle); Sperrmüll und Grünschnitt bis 3 m³.',
    fees: [
      { item: 'Sperrmüll bis 3 m³', price: 'kostenfrei' },
      { item: 'Grünschnitt bis 3 m³', price: 'kostenfrei' },
      { item: 'Restabfall bis 0,5 m³', price: '€ 10' },
      { item: 'Altholz A IV bis 0,5 m³', price: '€ 10' },
      { item: 'Bauholz A I-III bis 0,5 m³', price: '€ 10' },
      { item: 'Altreifen (max. 4 Stück)', price: 'kostenfrei' },
      { item: 'Papier, Glas, Altkleider', price: 'kostenfrei' },
    ],
    notes: ['Schadstoffabgabe nur an festen Terminen.'] }),
  L({ ...kreis, city: 'Schwalmtal', district: 'Waldniel', site: 'huehnerkamp', name: 'Wertstoffhof Schwalmtal', address: 'Hühnerkamp 5, 41366 Schwalmtal-Waldniel', phone: '02163 9873451',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00') }),
  L({ ...kreis, city: 'Viersen', district: 'Süchteln', site: 'hindenburgstrasse', name: 'Wertstoffhof Viersen', address: 'Hindenburgstraße 160, 41749 Viersen-Süchteln', phone: '02162 10324-15',
    hours: H('mo-fr 07:00-17:00; sa 07:30-13:00') }),
  L({ ...gem, city: 'Brüggen', district: 'Bracht', site: 'stiegstrasse', name: 'Wertstoffhof Brüggen', operator: 'Burggemeinde Brüggen', address: 'Stiegstraße 72, 41379 Brüggen-Bracht',
    hours: H('mo-fr 08:30-17:00; sa 09:00-13:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.' }),
  L({ ...gem, city: 'Grefrath', site: 'an-der-plueschweberei', name: 'Bauhof Grefrath', operator: 'Gemeinde Grefrath', address: 'An der Plüschweberei 17, 47929 Grefrath',
    hours: H('mo-do 08:00-12:00,13:00-16:00; fr 08:00-11:30'), hours_note: 'An gesetzlichen Feiertagen geschlossen.' }),
  L({ ...gem, city: 'Kempen', site: 'am-selder', name: 'Wertstoffhof Kempen', operator: 'Stadt Kempen', address: 'Am Selder 9, 47906 Kempen',
    hours: H('mo-fr 09:30-18:00; sa 08:00-13:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.' }),
  L({ ...gem, city: 'Tönisvorst', site: 'lenenweg', name: 'Wertstoffhof Tönisvorst', operator: 'Stadt Tönisvorst', address: 'Lenenweg 39, 47918 Tönisvorst',
    hours: H('mo-fr 07:00-17:00; sa 08:00-13:00'), hours_note: 'An Rosenmontag und gesetzlichen Feiertagen geschlossen.' }),
  L({ ...gem, city: 'Willich', site: 'hanns-martin-schleyer-strasse', name: 'Wertstoffhof Willich', operator: 'Stadt Willich', address: 'Hanns-Martin-Schleyer-Straße 1, 47877 Willich',
    hours: H('di-fr 09:00-17:00; sa 09:00-14:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.' }),
];
