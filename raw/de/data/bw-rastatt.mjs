import { H, X, L, A } from '../lib.mjs';
const base = 'https://www.awb-landkreis-rastatt.de/de/Annahmestellen/';
// "an Feiertagen sowie am 24.12.2026, 30.12.2026, 31.12.2026 und 02.01.2027 geschlossen" (both pages)
const ex = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 });
// Fee tables "Abfallarten und Gebühren ... 2026" on both pages (no 2027 table online on 2026-12-18).
const fees = [
  { item: 'Elektro- und Elektronik-Altgeräte, Metallschrott, Altkleider, Altpapier', price: 'gebührenfrei' },
  { item: 'Altholz A I–A III', price: 'bis 0,5 m³ 10,00 Euro pauschal; unter 200 kg 15,00 Euro pauschal; ab 200 kg 85,00 Euro je Tonne' },
  { item: 'Altholz A IV', price: 'bis 0,5 m³ 20,00 Euro pauschal; unter 200 kg 30,00 Euro pauschal; ab 200 kg 175,00 Euro je Tonne' },
  { item: 'PKW-Reifen mit oder ohne Felge (max. 20 Zoll, max. 10 Stück)', price: '5,00 Euro je Stück' },
  { item: 'Altreifen Großanlieferung (max. 20 Zoll)', price: 'unter 200 kg 77,00 Euro pauschal; ab 200 kg 385,00 Euro je Tonne' },
  { item: 'Sperrmüllkleinmengen bis 0,5 / 1 / 2 m³', price: '18,00 / 30,00 / 45,00 Euro pauschal' },
  { item: 'Sperrmüll ab 2 m³', price: '280,00 Euro je Tonne (unter 200 kg 45,00 Euro pauschal)' },
  { item: 'Gewerbeabfälle, Baustellenabfälle (thermisch behandelbar)', price: '280,00 Euro je Tonne (unter 200 kg 30,00 Euro pauschal); Kleinmengen im PKW bis 0,5 m³ 18,00 Euro' },
  { item: 'Gemischte Baustellenabfälle mit Metall, Papier oder Altholz (wird beim Abladen sortiert)', price: '185,00 Euro je Tonne (unter 200 kg 30,00 Euro pauschal); Kleinmengen im PKW bis 0,5 m³ 18,00 Euro' },
  { item: 'Bauschutt DK I und DK II', price: '270,00 Euro je Tonne ab 400 kg; unter 400 kg 65,00 Euro pauschal; bis 50 Liter 12,50 Euro' },
  { item: 'Mineralwolle (KMF)', price: 'bis 0,5 / 1 / 2 m³ 25,00 / 50,00 / 100,00 Euro pauschal; unter 200 kg 110,00 Euro; ab 200 kg 750,00 Euro je Tonne' },
  { item: 'Verpackungssack Asbest klein / mittel / groß', price: '2,50 / 9,00 / 11,00 Euro je Stück' },
  { item: 'Verpackungssack KMF klein / mittel / groß', price: '2,50 / 8,00 / 11,50 Euro je Stück' },
];
const acc = {
  elektrisch: 'gebührenfrei', metaal: 'gebührenfrei', textiel: 'gebührenfrei', papier: 'gebührenfrei',
  hout: 'A I–A III: bis 0,5 m³ 10,00 Euro pauschal, ab 200 kg 85,00 Euro je Tonne',
  'c-hout': 'A IV: bis 0,5 m³ 20,00 Euro pauschal, ab 200 kg 175,00 Euro je Tonne',
  banden: 'PKW-Reifen bis 20 Zoll 5,00 Euro je Stück (max. 10 Stück)',
  'grof-restafval': 'bis 0,5 / 1 / 2 m³ 18,00 / 30,00 / 45,00 Euro pauschal; ab 2 m³ 280,00 Euro je Tonne',
  'bouw-sloopafval': '280,00 Euro je Tonne (unter 200 kg 30,00 Euro); Kleinmengen bis 0,5 m³ 18,00 Euro',
  puin: 'bis 50 Liter 12,50 Euro; unter 400 kg 65,00 Euro; ab 400 kg 270,00 Euro je Tonne',
  mineralwolle: 'bis 0,5 m³ 25,00 Euro, bis 1 m³ 50,00 Euro, bis 2 m³ 100,00 Euro pauschal',
};
const common = {
  kreis: '08216', operator: 'Abfallwirtschaftsbetrieb des Landkreises Rastatt (AWB)', appointment: 'none',
  hours_note: 'Abladezeit einplanen: Die Anlage soll noch innerhalb der Öffnungszeiten verlassen werden.',
  exceptions: ex, holidays: 'closed', fees_year: 2026, checked_at: '2026-12-18',
};
export default [
  L({
    ...common, city: 'Gaggenau', district: 'Oberweier', site: 'hintere-dollert', name: 'Entsorgungsanlage Hintere Dollert',
    address: 'Hintere Dollert, 76571 Gaggenau-Oberweier', phone: '07222 48424',
    hours: H('mo-fr 08:00-12:30,13:00-16:00; sa 08:00-14:00'),
    access: 'Zentrale Annahmestelle für Privathaushalte und Gewerbe. Gewerbeabfälle nur getrennt anliefern; unsortierte Anlieferungen werden abgewiesen. Monatliche Abrechnung nur mit SEPA-Lastschriftmandat.',
    payment: 'Bar, EC-Karte oder Kreditkarte',
    accepts: A({
      ...acc,
      tuinafval: 'bis 2 m³ aus Privathaushalten gebührenfrei; sonst unter 400 kg 15,00 Euro pauschal, ab 400 kg 75,00 Euro je Tonne',
      boomstronken: 'Stammdurchmesser unter 30 cm, ohne Erde, bis 2 m³ aus Privathaushalten gebührenfrei',
      grond: 'nur nach Anmeldung beim AWB; unter 200 kg 45,00 Euro, ab 200 kg 380,00 Euro je Tonne',
      asbest: 'bis 100 Liter 20,00 Euro; unter 200 kg 45,00 Euro; ab 200 kg 380,00 Euro je Tonne',
    }),
    fees: [...fees,
      { item: 'Grünabfälle und Wurzelstöcke bis 2 m³ aus Privathaushalten', price: 'gebührenfrei' },
      { item: 'Grünabfälle, Wurzelstöcke (sonst)', price: 'unter 400 kg 15,00 Euro pauschal; ab 400 kg 75,00 Euro je Tonne' },
      { item: 'Bodenaushub DK I / DK II (nur nach Anmeldung)', price: '380,00 Euro je Tonne (unter 200 kg 45,00 Euro pauschal)' },
      { item: 'Gewerbeabfälle DK I / DK II (thermisch nicht behandelbar)', price: '380,00 Euro je Tonne (unter 200 kg 45,00 Euro pauschal)' },
      { item: 'Asbesthaltige mineralische Abfälle', price: '380,00 Euro je Tonne (unter 200 kg 45,00 Euro pauschal); bis 100 Liter 20,00 Euro' },
    ],
    fees_source_url: base + 'Entsorgungsanlage-Hintere-Dollert',
    limits: 'PKW-Reifen max. 20 Zoll und max. 10 Stück; Grün- und Wurzelabfälle nur bis 2 m³ gebührenfrei; Bodenaushub nur nach Anmeldung.',
    notes: ['Zentrale Annahmestelle für Wertstoffe und Abfälle im Landkreis Rastatt.', 'Dienstag und Mittwoch 13:30–15:30 Uhr Hilfe beim Abladen von Nachtspeicherheizgeräten und Asbestplatten (Radlader).',
      'Gemischte Anlieferungen werden nach der teuersten Einzelfraktion berechnet.'],
    lat: 48.856206, lng: 8.305843,
    source_url: base + 'Entsorgungsanlage-Hintere-Dollert', exceptions_source_url: base + 'Entsorgungsanlage-Hintere-Dollert',
  }),
  L({
    ...common, city: 'Bühl', district: 'Vimbuch', site: 'vimbuch', name: 'Wertstoffhof Bühl-Vimbuch',
    address: 'Hurststraße 20, 77815 Bühl-Vimbuch', phone: '07223 8012769',
    hours: H('mo 08:00-12:00; di-fr 08:00-12:30,13:00-16:00; sa 08:00-13:00'),
    access: 'Für private Haushalte und Kleinanlieferungen aus anderen Herkunftsbereichen.',
    payment: 'Bar oder EC-Karte, keine Kreditkarte',
    accepts: A({ ...acc, glas: 'Verpackungsglas, gebührenfrei', puin: 'nur Kleinmengen bis 2,5 t; bis 50 Liter 12,50 Euro, unter 400 kg 65,00 Euro, ab 400 kg 270,00 Euro je Tonne',
      mineralwolle: 'nur Kleinmengen mit besonderen Anlieferbedingungen; bis 0,5 m³ 25,00 Euro, bis 1 m³ 50,00 Euro, bis 2 m³ 100,00 Euro' }),
    fees: [...fees, { item: 'Verpackungsglas', price: 'gebührenfrei' }],
    fees_source_url: base + 'Wertstoffhof-Buehl-Vimbuch',
    limits: 'PKW-Reifen max. 20 Zoll und max. 10 Stück; Bauschutt nur Kleinmengen bis 2,5 t je Anlieferung; Mineralwolle nur Kleinmengen.',
    source_url: base + 'Wertstoffhof-Buehl-Vimbuch', exceptions_source_url: base + 'Wertstoffhof-Buehl-Vimbuch',
  }),
];
