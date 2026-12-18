import { H, L, A } from '../lib.mjs';
// Kreis Olpe: Zweckverband Abfallwirtschaft im Kreis Olpe (ZAKO) – the Städte/Gemeinden name the REMONDIS Olpe Wertstoffhöfe as Annahmestellen
// for free delivery of Restsperrgut, Altholz, Elektrogeräte and Metallschrott (hours below = these Annahmezeiten).
// Browser check 2026-12-18: https://www.remondis-rheinland.de/olpe/ now redirects to the REMONDIS Rheinland overview
// (remondis-entsorgung.de/wir-in-ihrer-naehe/remondis-im-rheinland/), which lists only addresses and phone numbers (Olpe 02761 9230),
// no Wertstoffhof hours, payment or holidays; Meggen and Altenhundem are not listed there.
const k = '05966';
const olpe = 'https://olpe.de/Leben-Wohnen/B%C3%BCrgerservice-Was-erledige-ich-wo-/Abfallentsorgung/';
const wenden = 'https://www.wenden.de/rathaus-service/haushalt-finanzen/abfallentsorgung';
const common = { kreis: k, operator: 'REMONDIS Olpe GmbH (Annahmestelle für die Kommunen im Kreis Olpe)', appointment: 'none', checked_at: '2026-12-18', phone: '02761 923-345', hazardous: false,
  none: ['payment', 'exceptions', 'holidays'],
  hours_note: 'Zeiten der kostenfreien Annahme für Bürger; außerhalb dieser Zeiten ist die Anlieferung kostenpflichtig.' };
export default [
  L({ ...common, city: 'Olpe', site: 'raiffeisenstrasse', name: 'Wertstoffhof REMONDIS Olpe', address: 'Raiffeisenstraße 39, 57462 Olpe',
    hours: H('mo-fr 14:00-17:00; sa 09:00-12:00'),
    limits: 'Bis 4 m³ je Fraktion kostenfrei.',
    access: 'Wohnort wird stichprobenartig kontrolliert.',
    fees: [
      { item: 'Restsperrgut, Altholz, schadstoffhaltiges Altholz, Elektroaltgeräte, Metallschrott, Altkleider (in durchsichtigen Säcken)', price: 'kostenfrei bis 4 m³ je Fraktion' },
      { item: 'Andere Abfälle oder Anlieferung außerhalb der Annahmezeiten', price: 'kostenpflichtig' },
    ],
    fees_source_url: wenden, accepts_source_url: wenden,
    accepts: A({ 'grof-restafval': 'Restsperrgut, bis 4 m³ kostenfrei', hout: 'bis 4 m³ kostenfrei', 'c-hout': 'schadstoffhaltiges Altholz, bis 4 m³ kostenfrei', elektrisch: 'bis 4 m³ kostenfrei', 'koel-vries': 'kostenfrei', metaal: 'bis 4 m³ kostenfrei', textiel: 'in durchsichtigen Säcken, kostenfrei' }),
    notes: ['Bau- und Renovierungsabfälle sind von der kostenfreien Annahme ausgeschlossen.'],
    source_url: olpe }),
  L({ ...common, city: 'Lennestadt', district: 'Meggen', site: 'meggen', name: 'Wertstoffhof REMONDIS Lennestadt-Meggen', address: 'Zur Christinenhütte 23, 57368 Lennestadt-Meggen',
    hours: H('mo,mi 14:00-17:00; sa 09:00-12:00'),
    limits: 'Max. 4 m³ je Anlieferung kostenfrei.',
    fees: [{ item: 'Restsperrgut, Altholz, schadstoffhaltiges Altholz (A IV), Elektroaltgeräte, Metallschrott', price: 'kostenlos' }],
    fees_source_url: 'https://www.lennestadt.de/PDF/Hinweise_zur_Abfallsortierung_Lennestadt_2026.PDF?ObjSvrID=3905&ObjID=761&ObjLa=1&Ext=PDF&WTR=1&_ts=1765536490',
    access: 'Für Bürger der Kommunen im Kreis Olpe (kostenfreie Annahme).',
    accepts: A({ 'grof-restafval': 'Restsperrgut, max. 4 m³ kostenlos', hout: 'kostenlos', 'c-hout': 'A IV, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', metaal: 'kostenlos', textiel: 'Altkleider', tuinafval: 'Ast- und Strauchschnitt laut Preisliste', restafval: 'laut Preisliste', puin: 'laut Preisliste', 'bouw-sloopafval': 'Baustellenmischabfälle laut Preisliste' }),
    notes: ['Weitere Abfallarten laut Preisliste gegen Entgelt.', 'Altkleider können ebenfalls abgegeben werden.'],
    source_url: 'https://www.finnentrop.de/Umwelt-Klimaschutz/Natur-Umwelt/Abfallentsorgung/' }),
  L({ ...common, city: 'Lennestadt', district: 'Altenhundem', site: 'altenhundem', name: 'Wertstoffhof REMONDIS Lennestadt-Altenhundem', address: 'Bahnbetriebswerk 10, 57368 Lennestadt-Altenhundem',
    hours: H('mi 12:00-18:00; sa 09:00-13:00'), hours_note: undefined,
    access: 'Für Bürger der Kommunen im Kreis Olpe (kostenfreie Annahme).', limits: 'Kostenlose Annahme nur für Elektro-Altgeräte, Metallschrott und A-IV-Holz; übrige Abfälle laut Preisliste.',
    accepts: A({ elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', metaal: 'kostenlos', 'c-hout': 'A IV, kostenlos', papier: 'laut Preisliste', 'grof-restafval': 'laut Preisliste', hout: 'laut Preisliste', restafval: 'laut Preisliste', tuinafval: 'Ast- und Strauchwerk laut Preisliste', puin: 'laut Preisliste', 'bouw-sloopafval': 'Baustellenmischabfälle laut Preisliste' }),
    fees: [{ item: 'Elektro-Altgeräte, Metallschrott, schadstoffhaltiges Altholz (A IV)', price: 'kostenlos' }],
    fees_source_url: 'https://www.kirchhundem.de/PDF/Abfallsortierung_Kirchhundem.PDF?ObjSvrID=4085&ObjID=434&ObjLa=1&Ext=PDF&WTR=1&_ts=1756275711',
    source_url: 'https://www.kirchhundem.de/PDF/Abfallsortierung_Kirchhundem.PDF?ObjSvrID=4085&ObjID=434&ObjLa=1&Ext=PDF&WTR=1&_ts=1756275711',
    verify: '[quelle] Nur im Abfallsortierungsblatt der Gemeinde Kirchhundem (Stand 2025) genannt; Stadt Lennestadt (Hinweise 2026) und Finnentrop nennen nur Meggen; Kirchhundem 2027 nicht online.' }),
];
