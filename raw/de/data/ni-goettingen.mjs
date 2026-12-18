import { H, L, R } from '../lib.mjs';
// Landkreis Göttingen (Abfallwirtschaftsbetrieb des Landkreises) + Stadt Göttingen (Göttinger Entsorgungsbetriebe, eigener Recyclinghof).
const lk = 'https://www.landkreisgoettingen.de/Themen-Leistungen/Abfall-Entsorgung/Abfallwirtschaftsbetrieb/Recyclingh%C3%B6fe-Deponien-und-Kompostanlagen/';
const sommer = (sa) => [{ label: 'März bis Oktober', hours: H(`mo-fr ${sa[0]}; sa ${sa[1]}`), period: { from: '03-01', to: '10-31' } }];
const satA = [R('08:30-11:30', { dates: ['2026-12-19', '2027-01-16', '2027-01-30', '2027-02-13', '2027-02-27'], label: 'Samstag (Winter, alle 2 Wochen)' })];
const satB = [R('08:30-11:30', { dates: ['2027-01-09', '2027-01-23', '2027-02-06', '2027-02-20'], label: 'Samstag (Winter, alle 2 Wochen)' })];
const lkCommon = { kreis: '03159', operator: 'Landkreis Göttingen, Abfallwirtschaftsbetrieb', appointment: 'none', phone: '0551 525-1414' };
const klein = 'Haus- und Sperrmüll, Altholz und Metalle nur bis max. 200 kg (kleine Einzelcontainer). Größere Mengen nach Hattorf am Harz oder Deiderode.';
export default [
  L({ ...lkCommon, city: 'Friedland', district: 'Deiderode', site: 'deiderode', name: 'Recyclinghof Entsorgungsanlage Deiderode (EAZD)', address: 'Auf dem Mittelberge 1, 37133 Friedland',
    hours: H('mo-fr 07:30-16:00'), alt_hours: sommer(['07:30-16:00', '08:30-11:30']), rules: satA,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 05. und 19.12.2026, 16. und 30.01.2027, 13. und 27.02.2027. Schadstoffannahme Mi 08:00-15:00, Sa 08:30-11:30.',
    limits: 'Samstags nur Kleinmengen bis max. 200 kg.', hazardous: true, source_url: lk + 'Deiderode-EAZD-/' }),
  L({ ...lkCommon, city: 'Hattorf am Harz', site: 'entsorgungsanlage', name: 'Recyclinghof Entsorgungsanlage Hattorf am Harz (EAH)', address: 'Mitteldorfstraße 100, 37197 Hattorf am Harz',
    location_hint: 'Abzweig von der K406 zwischen Hattorf am Harz und Wulften am Harz.',
    hours: H('mo-fr 07:30-16:00; sa 08:30-11:30'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Schadstoffannahme Di 08:00-15:00, Sa 08:30-11:30. Asbest und Dämmmaterial nur Mo-Do 08:00-14:00.',
    hazardous: true, source_url: lk + 'Hattorf-am-Harz/' }),
  L({ ...lkCommon, city: 'Duderstadt', site: 'breitenberg', name: 'Recyclinghof Entsorgungsanlage Breitenberg (EAB)', address: 'Herzberger Straße 999, 37115 Duderstadt',
    hours: H('mo-fr 08:00-15:45'), alt_hours: sommer(['08:00-15:45', '08:30-11:30']), rules: satA,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 05. und 19.12.2026, 16. und 30.01.2027, 13. und 27.02.2027.',
    limits: klein, notes: ['Keine Kühlgeräte.'], source_url: lk + 'Breitenberg/' }),
  L({ ...lkCommon, city: 'Dransfeld', site: 'imbser-weg', name: 'Recyclinghof Entsorgungsanlage Dransfeld (EAD)', address: 'Imbser Weg 999, 37127 Dransfeld',
    hours: H('mo-fr 08:00-15:45'), alt_hours: sommer(['08:00-15:45', '08:30-11:30']), rules: satB,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 12.12.2026, 09. und 23.01.2027, 06. und 20.02.2027.',
    limits: klein, notes: ['Keine Kühlgeräte.'], source_url: lk + 'Dransfeld/' }),
  L({ kreis: '03159', city: 'Göttingen', site: 'rudolf-wissell-str', name: 'Recyclinghof der Göttinger Entsorgungsbetriebe', operator: 'Göttinger Entsorgungsbetriebe (GEB)',
    address: 'Rudolf-Wissell-Str. 5, 37079 Göttingen', appointment: 'none',
    hours: H('mo-do 08:00-12:00,12:45-17:00; fr 08:00-14:00'),
    access: 'Nur für Bürgerinnen und Bürger der Stadt Göttingen; Herkunftsnachweis kann verlangt werden. Schadstoffe auch kostenlos aus dem Landkreis Göttingen.',
    fees: [
      { item: 'Sperrige Abfälle (privat)', price: 'bis 2 m³ (unverpresst) kostenfrei' },
      { item: 'Altholz A I - A III (privat)', price: 'bis 2 m³ (unverpresst) kostenfrei' },
      { item: 'Baum- und Strauchschnitt', price: '€ 15,00 pro m³; in Säcken € 3,40 pro Sack' },
      { item: 'Abfall zur Beseitigung im Sack (ca. 80 l)', price: '€ 5,60 pro Sack' },
      { item: 'Bauschutt-Kleinmengen (bis 1 m³)', price: '€ 15,00 pro 100 l' },
      { item: 'Glas, Papier, Kartonagen, Schrott, Verkaufsverpackungen, Elektrogeräte (haushaltsüblich)', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.geb-goettingen.de/abfall/recyclinghof/informationen/',
    hazardous: true, notes: ['Gebrauchtwarenbörse Mo-Fr 08:00-14:00.', 'Verkauf von Kompost in Kleinmengen (bis 0,5 m³).'],
    source_url: 'https://www.geb-goettingen.de/abfall/recyclinghof/informationen/' }),
];
