import { H, X, L, A } from '../lib.mjs';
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
  exceptions_source_url: rkn, source_url: rkn, checked_at: '2026-12-18', holidays: 'closed', none: ['payment'], accepts_source_url: rknFee,
};
const kreisAcc = { tuinafval: 'kostenfrei', papier: 'kostenfrei', metaal: 'kostenfrei', elektrisch: 'kostenfrei', kca: 'haushaltsübliche Mengen' };
const meer = 'https://meerbusch.de/buergerservice/abfallberatung/annahmestellen';
export default [
  L({ ...kreisCommon, city: 'Neuss', district: 'Grefrath', site: 'deponie-grefrath', name: 'Kleinanlieferstelle Deponie Neuss-Grefrath',
    address: 'Lövelinger Straße 101, 41472 Neuss-Grefrath', phone: '02131 984718',
    hours: H('mo-fr 07:00-19:00; sa 07:00-13:00'), accepts_source_url: meer,
    accepts: A({ ...kreisAcc, restafval: '12,00 Euro pauschal bis 1 m³/200 kg', 'grof-restafval': '12,00 Euro pauschal bis 1 m³/200 kg', 'bouw-sloopafval': 'Renovierungs- und Baustellenabfälle, Pauschale', puin: 'Pauschale', banden: 'bis 5 Pkw-Reifen, auch mit Felgen', kca: 'bis 20 kg', altolie: 'bis 5 Liter', tuinafval: 'nur per Pkw ohne Anhänger, kostenfrei' }),
    not_accepted: ['batterijen'],
    notes: ['Laut Stadt Meerbusch dürfen in der Kleinanlieferung bis 5 Pkw-Altreifen, 20 kg Problemstoffe und 5 Liter Altöl enthalten sein.', 'Keine Kfz-Starterbatterien.', 'Stationäre Schadstoffannahme vor Ort.'] }),
  L({ ...kreisCommon, city: 'Grevenbroich', district: 'Neuenhausen', site: 'deponie-neuenhausen', name: 'Kleinanlieferstelle Deponie Grevenbroich-Neuenhausen',
    address: 'Am Sandwerk, 41517 Grevenbroich', phone: '02181 230729',
    hours: H('mo-fr 07:00-16:30; sa 07:30-12:30'), accepts: A(kreisAcc),
    exceptions: X({ '2026-12-24': '12:30', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:30', '2027-01-01': 0 }),
    notes: ['Gegenüber dem ehemaligen Kraftwerk Frimmersdorf.', 'Stationäre Schadstoffannahme vor Ort.'] }),
  L({ kreis: k, city: 'Meerbusch', district: 'Strümp', site: 'berta-benz-strasse', name: 'Städtischer Wertstoffhof Meerbusch', operator: 'Schönmackers im Auftrag der Stadt Meerbusch',
    address: 'Berta-Benz-Straße 10, 40670 Meerbusch', appointment: 'none', phone: '02150 916-191',
    hours: H('di-fr 09:30-18:00; sa 09:00-14:00'),
    hours_note: 'An gesetzlichen Feiertagen, Karsamstag, Heiligabend und Silvester geschlossen.',
    access: 'Nur Meerbuscher Privathaushalte und kleine Gewerbebetriebe in haushaltsüblichen Mengen; Ausweis oder Wertstoffpass mitbringen.',
    fees: [{ item: 'Altpapier, Metallschrott, Elektrogeräte, Flachglas aus Sperrgut, Korken, CDs/DVDs, Batterien, Altglas, Altkleider', price: 'kostenlos' }, { item: 'Sperrgut und Grünabfall bis 1,5 m³ pro Tag', price: 'kostenlos' }, { item: 'Saubere Folien, Kabel', price: 'kostenlos' },
      { item: 'Kostenpflichtige Abfälle (z. B. Bauabfälle, schadstofffreies Holz): Kleinmengen je Anlieferung (z. B. 1 Eimer, 1 Tür, 1 Sack)', price: '10,00 € mit EC-Karte, 11,00 € bar' },
      { item: 'Altreifen mit oder ohne Felge', price: '7,50 € mit EC-Karte, 9,00 € bar je Stück' },
      { item: 'Pkw, Kofferraum voll beladen', price: '22,00 € mit EC-Karte, 25,00 € bar' },
      { item: 'Kombi, Kofferraum / Sitzbank umgeklappt', price: '30,00 € / 42,00 € mit EC-Karte, 33,00 € / 45,00 € bar' },
      { item: 'Van/Kleinbus/Pickup, bis Unterkante Fenster / voll beladen', price: '72,00 € / 96,00 € mit EC-Karte, 75,00 € / 99,00 € bar' },
      { item: '1-Achser-Anhänger, voll beladen', price: '36,00 € mit EC-Karte, 39,00 € bar' },
      { item: '2-Achser-Anhänger, voll beladen', price: '60,00 € mit EC-Karte, 63,00 € bar' },
      { item: 'Verkauf: Rindenmulch (70 l) / Blumenerde (40 l) / Komposterde (40 l)', price: '7,00 € / 4,20 € / 3,80 € je Sack' },
      { item: 'Verkauf: Restabfallsack', price: '4,00 €' }],
    fees_year: 2026, payment: 'EC-Karte oder bar (EC-Zahlung günstiger)',
    fees_source_url: 'https://meerbusch.de/fileadmin/Dateien/Buergerservice/Abfallberatung/Preisliste_Wertstoffhof_2026.pdf', // scanned PDF, read from a browser screenshot 2026-12-18 (Stand 10/2025)
    limits: 'Sperrgut und Grünabfall je max. 1,5 m³ pro Tag; Sperrgut-Mehrmengen nicht zugelassen, Grünabfall-Mehrmengen als gewerbliche Anlieferung kostenpflichtig.',
    accepts: A({ papier: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos (keine Kühl-/Klimageräte, Ölradiatoren)', vlakglas: 'Flachglas aus Sperrgut (z. B. Spiegel), kostenlos', kurk: 'kostenlos', cd: 'kostenlos', batterijen: 'kostenlos', glas: 'kostenlos', textiel: 'kostenlos',
      'grof-restafval': 'bis 1,5 m³ pro Tag kostenlos', tuinafval: 'bis 1,5 m³ pro Tag kostenlos', hout: 'schadstofffreies Holz, kostenpflichtig: Kleinmenge 10,00 € (EC) / 11,00 € (bar), Pkw-Kofferraum 22,00 € / 25,00 €, mehr je nach Fahrzeug', 'bouw-sloopafval': 'kostenpflichtig: Kleinmenge 10,00 € (EC) / 11,00 € (bar), Pkw-Kofferraum 22,00 € / 25,00 €, mehr je nach Fahrzeug', puin: 'kostenpflichtig: Kleinmenge 10,00 € (EC) / 11,00 € (bar), Pkw-Kofferraum 22,00 € / 25,00 €, mehr je nach Fahrzeug', banden: 'mit oder ohne Felge 7,50 € (EC) / 9,00 € (bar) je Stück', folie: 'nur saubere Folien, kostenlos', matrassen: 'als Sperrgut, bis 1,5 m³ pro Tag kostenlos', kca: 'nur zu den Standzeiten des Schadstoffmobils' }),
    not_accepted: ['koel-vries', 'mineralwolle'], hazardous: false, holidays: 'closed',
    notes: ['Problemstoffe nur zu den Standzeiten des Schadstoffmobils (je ein Freitag und Samstag pro Monat) auf dem Gelände.', 'Keine Annahme von Dämmstoffen.', 'Kabel (Elektrokabel) kostenlos.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://meerbusch.de/buergerservice/abfallberatung/annahmestellen',
    source_url: 'https://meerbusch.de/buergerservice/abfallberatung/annahmestellen', checked_at: '2026-12-18' }),
];
