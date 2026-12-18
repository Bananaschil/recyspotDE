import { H, X, L } from '../lib.mjs';
// Rhein-Kreis Neuss: the Kreis runs Kleinanlieferstellen at the Deponien Neuss-Grefrath and Grevenbroich-Neuenhausen
// (plus a garden-waste-only one at the Kompostanlage Korschenbroich, out of scope). Some Städte run their own Wertstoffhof.
const k = '05162';
const rkn = 'https://www.rhein-kreis-neuss.de/de/verwaltung-politik/aemterliste/umweltamt/dienstleistungen/oeffnungszeiten-der-entsorgungseinrichtungen-des-rhein-kreises-neuss/';
const rknFee = 'https://www.rhein-kreis-neuss.de/de/verwaltung-politik/nachrichten/pressemeldungen-aus-dem-jahr-2026/schadstoffe-sicher-entsorgen-mobile-sammlung-und-annahmestellen-im-kreisgebiet/';
const kreisCommon = {
  kreis: k, operator: 'Rhein-Kreis Neuss', appointment: 'none',
  access: 'Private und gewerbliche Anlieferer aus dem Rhein-Kreis Neuss.',
  limits: 'Kleinanlieferung max. 1 m³ und 200 kg pro Tag.',
  fees: [{ item: 'Kleinanlieferung bis 1 m³ bzw. 200 kg', price: '12,00 Euro pauschal pro Anlieferung' },
    { item: 'Grünschnitt, Papier, Metalle, Elektroschrott', price: 'kostenfrei' }],
  fees_source_url: rknFee, hazardous: true,
  hours_note: 'An gesetzlichen Feiertagen und Rosenmontag geschlossen; am 24.12. und 31.12. (an Werktagen) wie samstags geöffnet.',
  exceptions: X({ '2026-12-24': '13:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '13:00', '2027-01-01': 0 }),
  exceptions_source_url: rkn, source_url: rkn, checked_at: '2026-12-16',
};
export default [
  L({ ...kreisCommon, city: 'Neuss', district: 'Grefrath', site: 'deponie-grefrath', name: 'Kleinanlieferstelle Deponie Neuss-Grefrath',
    address: 'Lövelinger Straße 101, 41472 Neuss-Grefrath', phone: '02131 984718',
    hours: H('mo-fr 07:00-19:00; sa 07:00-13:00'),
    notes: ['In der Pauschale sind pro Tag zusätzlich 5 Altreifen und 20 kg Sonderabfälle enthalten (AWL-Angabe).', 'Keine Kfz-Starterbatterien.', 'Stationäre Schadstoffannahme vor Ort.'] }),
  L({ ...kreisCommon, city: 'Grevenbroich', district: 'Neuenhausen', site: 'deponie-neuenhausen', name: 'Kleinanlieferstelle Deponie Grevenbroich-Neuenhausen',
    address: 'Am Sandwerk, 41517 Grevenbroich', phone: '02181 230729',
    hours: H('mo-fr 07:30-16:30; sa 07:00-13:00'),
    notes: ['Gegenüber dem ehemaligen Kraftwerk Frimmersdorf.', 'Stationäre Schadstoffannahme vor Ort.'] }),
  L({ kreis: k, city: 'Meerbusch', district: 'Strümp', site: 'berta-benz-strasse', name: 'Städtischer Wertstoffhof Meerbusch', operator: 'Stadt Meerbusch',
    address: 'Berta-Benz-Straße 10, 40670 Meerbusch', appointment: 'none', phone: '02150 916-191',
    hours: H('di-fr 09:30-18:00; sa 09:00-14:00'),
    hours_note: 'An gesetzlichen Feiertagen, Karsamstag, Heiligabend und Silvester geschlossen.',
    access: 'Nur Meerbuscher Privathaushalte und kleine Gewerbebetriebe in haushaltsüblichen Mengen; Ausweis oder Wertstoffpass mitbringen.',
    fees: [{ item: 'Flachglas, Korken, CDs/DVDs, Batterien, Altglas, Altkleider', price: 'kostenlos' }, { item: 'Sperrgut bis 1,5 m³ pro Tag', price: 'kostenlos' }],
    fees_source_url: 'https://meerbusch.de/fileadmin/Dateien/Buergerservice/Abfallberatung/Preisliste_Wertstoffhof_2026.pdf',
    limits: 'Sperrgut max. 1,5 m³ pro Tag, Mehrmengen nicht zugelassen.',
    notes: ['Problemstoffe nur zu den Standzeiten des Schadstoffmobils (je ein Freitag und Samstag pro Monat) auf dem Gelände.', 'Weitere Abfälle laut Preisliste Wertstoffhof 2026 gegen Entgelt.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://meerbusch.de/buergerservice/abfallberatung/annahmestellen',
    source_url: 'https://meerbusch.de/buergerservice/abfallberatung/annahmestellen', checked_at: '2026-12-16' }),
];
