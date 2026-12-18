import { H, X, L, A } from '../lib.mjs';
// Landkreis Weilheim-Schongau: the 4 Wertstoffhöfe of EVA GmbH (company of the Landkreis).
const SRC = 'https://www.eva-abfallentsorgung.de/Abfallentsorgung/Abfallentsorgung/Wertstoffh%C3%B6fe';
const PRICES = 'https://www.eva-abfallentsorgung.de/Service-Center/Abfallentsorgung/Entsorgungspreise';
const CLOSED = { '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:00', '2027-03-27': 0 };
// Round 8 (2026-12-18): accepts and fees from the EVA Entsorgungspreise page (Anlieferpreise ab 1.7.2025).
const ACC = {
  'grof-restafval': '€ 255,00 pro t (Mindestbetrag € 25 unter 100 kg)', matrassen: 'als Sperrmüll', tapijt: 'als Sperrmüll', textiel: '',
  hout: 'A I–A III, nur Holzmöbel, Furnier, Spanplatten: € 50,00 pro t (€ 5 unter 100 kg)', 'c-hout': '€ 255,00 pro t (€ 25 unter 100 kg)',
  tuinafval: 'bis 200 kg 1x täglich kostenlos, sonst € 70,00 pro t', puin: '€ 130,00 pro t (€ 13 unter 100 kg); kein Ytong', vlakglas: '€ 95,00 pro t (€ 9 unter 100 kg)',
  'bouw-sloopafval': 'inerter Baustellenabfall: € 180,00 pro t (€ 18 unter 100 kg)', gips: 'Gipskarton als Baustellenabfall: € 180,00 pro t',
  mineralwolle: 'nur in Spezialsäcken: € 420,00 pro t (€ 40 unter 100 kg)', banden: 'Pkw-Reifen € 6,00 ohne Felge, € 8,00 mit Felge',
  papier: 'kostenlos', metaal: 'kostenlos', pmd: 'kostenlos', glas: 'kostenlos', piepschuim: 'Verpackungsstyropor kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos',
  batterijen: 'kleine Batterien', 'harde-kunststof': '', dakleer: 'kleine Mengen als Sperrmüll', kurk: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos',
};
const FEES = [
  { item: 'Sperrmüll (privat)', price: '€ 255,00 pro t; € 25 unter 100 kg' }, { item: 'Altholz A I–A III', price: '€ 50,00 pro t; € 5 unter 100 kg' },
  { item: 'Altholz A IV', price: '€ 255,00 pro t; € 25 unter 100 kg' }, { item: 'Gartenabfälle', price: 'bis 200 kg 1x täglich kostenlos; sonst € 70,00 pro t' },
  { item: 'Bauschutt', price: '€ 130,00 pro t; € 13 unter 100 kg' }, { item: 'Flachglas', price: '€ 95,00 pro t; € 9 unter 100 kg' },
  { item: 'Inerter Baustellenabfall (z. B. Gipskarton, Gasbeton)', price: '€ 180,00 pro t; € 18 unter 100 kg' }, { item: 'Mineralfaserabfall (KMF)', price: '€ 420,00 pro t; € 40 unter 100 kg' },
  { item: 'Asbestzement (nur AEZ)', price: '€ 210,00 pro t; € 20 unter 100 kg' }, { item: 'Restmüll (nur AEZ)', price: '€ 250,00 pro t; € 25 unter 100 kg' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 6,00 / € 8,00 pro Stück' }, { item: 'Altpapier, Metalle, Verkaufsverpackungen, Elektroaltgeräte', price: 'kostenlos' },
  { item: 'Säcke für Mineralfaserabfall', price: '€ 4,00 bzw. € 7,00 pro Stück' }, { item: 'Säcke für Asbestzement', price: '€ 9,00 bzw. € 13,00 pro Stück' },
];
const W = (o) => L({
  kreis: '09190', operator: 'EVA Erbenschwanger Verwertungs- und Abfallentsorgungsgesellschaft mbH', appointment: 'none', checked_at: '2026-12-18',
  source_url: SRC, fees_source_url: PRICES, accepts_source_url: PRICES, fees: FEES, accepts: A(ACC),
  access: 'Nur Abfälle aus dem Landkreis Weilheim-Schongau.',
  limits: 'Abrechnung nach Gewicht; unter 100 kg (Mindestlast der Waage) gilt ein Mindestbetrag. Gartenabfälle bis 200 kg einmal täglich kostenlos. Keine Lkw- und Schlepperreifen.',
  none: ['holidays'], not_accepted: ['asbest', 'restafval', 'gft'],
  payment: 'Bar oder Girocard; Anlieferung auf Rechnung möglich (unter 50 € Bearbeitungspauschale 5 €).',
  exceptions: X(CLOSED), exceptions_source_url: SRC,
  hours_note: 'Faschingsdienstag nachmittags, Karsamstag, Heiligabend und Silvester geschlossen.',
  notes: ['Annahme u. a. Gartenabfälle, Papier/Kartons, Sperrmüll, Altholz, Metalle, Kunststoffe, Elektrogeräte, Lampen, Gerätebatterien, Bauschutt, Flachglas, Baustellenabfälle, Mineralfasern (in Spezialsäcken), Gelber Sack, Altglas, Altkleider. Einige Abfälle kostenpflichtig.'],
  ...o,
});
export default [
  W({ city: 'Ingenried', district: 'Erbenschwang', site: 'erbenschwang', name: 'Abfallentsorgungszentrum AEZ Erbenschwang (Wertstoffhof)', address: 'An der Kreuzstr. 100, 86980 Ingenried',
    phone: '08868 1801-40',
    hours: H('mo-fr 08:30-12:00,13:00-17:00; sa 08:00-12:00'),
    accepts: A({ ...ACC, asbest: 'nur Mo–Do bis 15 Uhr, in Spezialsäcken: € 210,00 pro t', restafval: 'nur Mo–Fr: € 250,00 pro t', gft: 'nur Mo–Fr: € 127,33 pro t', zonnepanelen: 'nur Mo–Fr, auf Palette verzurrt' }), not_accepted: [],
    hours_note: 'Samstags nur der Wertstoffhof geöffnet. Faschingsdienstag nachmittags, Karsamstag, Heiligabend und Silvester geschlossen.',
    notes: ['Annahme u. a. Gartenabfälle, Papier/Kartons, Sperrmüll, Altholz, Metalle, Kunststoffe, Elektrogeräte, Lampen, Gerätebatterien, Bauschutt, Flachglas, Baustellenabfälle, Mineralfasern (in Spezialsäcken), Gelber Sack, Altglas, Altkleider. Einige Abfälle kostenpflichtig.',
      'Nur hier: E-Bike-Akkus (auch Weilheim), PV-Module, Nachtspeicherheizgeräte, Asbestzementplatten (vorher Anlieferbedingungen erfragen), außerdem Haus- und Biomüll.'] }),
  W({ city: 'Peißenberg', site: 'peissenberg', name: 'Wertstoffhof Peißenberg', address: 'Am Holzgarten 16, 82380 Peißenberg',
    phone: '08803 5926',
    hours: H('mo,di,do 08:30-12:00,13:00-16:00; fr 08:30-12:00,13:00-18:00; sa 08:00-13:00') }),
  W({ city: 'Weilheim i. OB', site: 'weilheim', name: 'Wertstoffhof Weilheim', address: 'Leprosenweg 14b, 82362 Weilheim',
    phone: '0881 5255', hazardous: true, accepts: A({ ...ACC, kca: 'Schadstoffannahme', altolie: '' }),
    hours: H('di 08:30-12:00,13:00-18:00; mi-fr 08:30-12:00,13:00-16:00; sa 08:00-13:00'),
    notes: ['Annahme u. a. Gartenabfälle, Papier/Kartons, Sperrmüll, Altholz, Metalle, Kunststoffe, Elektrogeräte, Lampen, Gerätebatterien, Bauschutt, Flachglas, Baustellenabfälle, Mineralfasern (in Spezialsäcken), Gelber Sack, Altglas, Altkleider. Einige Abfälle kostenpflichtig.',
      'Gewerbegebiet Paradeis, Zufahrt bei Peugeot Fenner. Hier auch E-Bike-Akkus, KFZ-Batterien, Altöl und ölhaltige Abfälle.'] }),
  W({ city: 'Penzberg', site: 'penzberg', name: 'Wertstoffhof Penzberg', address: 'Schönmühl 11, 82377 Penzberg',
    phone: '08856 7100',
    hours: H('mo,mi,fr 08:30-12:00,13:00-16:00; sa 08:00-13:00'),
    hours_note: 'Karsamstag, Heiligabend und Silvester geschlossen. Am 27. und 29.01.2027 wegen Waagentausch geschlossen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-27': 0, '2027-01-29': 0, '2027-03-27': 0 }),
    notes: ['Auf der alten Deponie Schönmühl. Annahme u. a. Gartenabfälle, Papier/Kartons, Sperrmüll, Altholz, Metalle, Kunststoffe, Elektrogeräte, Lampen, Gerätebatterien, Bauschutt, Flachglas, Baustellenabfälle, Mineralfasern (in Spezialsäcken), Gelber Sack, Altglas, Altkleider. Einige Abfälle kostenpflichtig.'] }),
];
