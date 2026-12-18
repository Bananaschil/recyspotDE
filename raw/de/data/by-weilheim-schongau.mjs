import { H, X, L } from '../lib.mjs';
// Landkreis Weilheim-Schongau: the 4 Wertstoffhöfe of EVA GmbH (company of the Landkreis).
const SRC = 'https://www.eva-abfallentsorgung.de/Abfallentsorgung/Abfallentsorgung/Wertstoffh%C3%B6fe';
const PRICES = 'https://www.eva-abfallentsorgung.de/Service-Center/Abfallentsorgung/Entsorgungspreise';
const CLOSED = { '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:00', '2027-03-27': 0 };
const W = (o) => L({
  kreis: '09190', operator: 'EVA Erbenschwanger Verwertungs- und Abfallentsorgungsgesellschaft mbH', appointment: 'none', checked_at: '2026-12-16',
  source_url: SRC, fees_source_url: PRICES,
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
    hours_note: 'Samstags nur der Wertstoffhof geöffnet. Faschingsdienstag nachmittags, Karsamstag, Heiligabend und Silvester geschlossen.',
    notes: ['Annahme u. a. Gartenabfälle, Papier/Kartons, Sperrmüll, Altholz, Metalle, Kunststoffe, Elektrogeräte, Lampen, Gerätebatterien, Bauschutt, Flachglas, Baustellenabfälle, Mineralfasern (in Spezialsäcken), Gelber Sack, Altglas, Altkleider. Einige Abfälle kostenpflichtig.',
      'Nur hier: E-Bike-Akkus (auch Weilheim), PV-Module, Nachtspeicherheizgeräte, Asbestzementplatten (vorher Anlieferbedingungen erfragen), außerdem Haus- und Biomüll.'] }),
  W({ city: 'Peißenberg', site: 'peissenberg', name: 'Wertstoffhof Peißenberg', address: 'Am Holzgarten 16, 82380 Peißenberg',
    phone: '08803 5926',
    hours: H('mo,di,do 08:30-12:00,13:00-16:00; fr 08:30-12:00,13:00-18:00; sa 08:00-13:00') }),
  W({ city: 'Weilheim i. OB', site: 'weilheim', name: 'Wertstoffhof Weilheim', address: 'Leprosenweg 14b, 82362 Weilheim',
    phone: '0881 5255', hazardous: true,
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
