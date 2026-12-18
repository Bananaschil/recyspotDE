import { H, L } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Ilm-Kreis (AIK): two Wertstoffhöfe + public small-delivery area at the Müllumladestation Wolfsberg.
const base = 'https://aik.ilm-kreis.de/Service/Entsorgungsanlagen/';
const common = { kreis: '16070', operator: 'Abfallwirtschaftsbetrieb Ilm-Kreis (AIK)', appointment: 'none', hours_note: 'Annahme- und Ladeschluss jeweils 10 Minuten vor Ende der Öffnungszeit.' };
const whf = {
  ...common,
  access: 'Für alle Bürgerinnen und Bürger des Ilm-Kreises; bitte beim Personal melden, selbst abladen. Gewerbeabfälle nur in haushaltsüblichen Mengen.',
  fees: [{ item: 'Schrott, Elektroschrott, Alttextilien, PU-Schaumdosen, Kunststoff (PP/PE), Altbatterien, Speiseöl, Papier/Pappe, Leichtverpackungen, Behälterglas', price: 'kostenlos' }],
  notes: ['Keine Annahme von Grünschnitt, Sperrmüll, Bauabfällen, Sonderabfällen und Restabfall.', 'Keine Autobatterien, Industriebatterien oder E-Bike-Akkus.'],
};
export default [
  L({ ...whf, city: 'Arnstadt', site: 'kesselbrunn', name: 'Wertstoffhof Arnstadt', address: 'Am Kesselbrunn 46 b, 99310 Arnstadt', phone: '03628 61140',
    hours: H('mo-fr 09:00-17:00; sa 09:00-12:00'), source_url: base + 'Wertstoffhof-Arnstadt/' }),
  L({ ...whf, city: 'Ilmenau', site: 'ratsteichstrasse', name: 'Wertstoffhof Ilmenau', address: 'Ratsteichstraße 2, 98693 Ilmenau', phone: '03677 202340',
    hours: H('mo-fr 09:00-12:30,13:00-17:00; sa 09:00-12:00'), source_url: base + 'Wertstoffhof-Ilmenau/' }),
  L({ ...common, city: 'Ilmenau', district: 'Bücheloh', site: 'muellumladestation-wolfsberg', name: 'Müllumladestation Ilm-Kreis (Deponie Wolfsberg)', address: 'Am Grummbach 1, 98693 Ilmenau OT Bücheloh', phone: '03677 202161',
    hours: H('mo-fr 08:00-12:00,13:00-16:30; sa 09:00-11:30'),
    access: 'Kleinannahmebereich für Privatpersonen sowie Gewerbe und Einrichtungen.',
    fees: [
      { item: 'Altmetalle, Elektroschrott, Papier/Pappe, Leichtverpackungen, Behälterglas, PU-Schaumdosen, Kunststoff (PP/PE), Batterien, Alttextilien, Sperrmüll mit Sperrmüllantrag', price: 'kostenlos' },
      { item: 'Sperrmüll ohne Antrag, Abfälle zur thermischen Verwertung, inerte Abfälle, Altholz A IV, Autoreifen', price: 'gebührenpflichtig nach Gebührensatzung' },
    ],
    fees_source_url: base + 'M%C3%BCllumladestation-Ilm-Kreis/',
    limits: 'Inerte Abfälle bis 2,5 m³ pro Anlieferung (nur privat); Altholz A IV bis 500 kg (privat); Abfälle zur thermischen Verwertung max. 1 x 1 m Kantenlänge.',
    hazardous: true,
    notes: ['Sonderabfallkleinmengen (inkl. Bleibatterien) nur samstags 09:00-11:00 Uhr von Privatpersonen.', 'Keine Annahme von Asbest, teerhaltigen Produkten, Gipsbaustoffen und Mineralwolle.'],
    source_url: base + 'M%C3%BCllumladestation-Ilm-Kreis/' }),
];
