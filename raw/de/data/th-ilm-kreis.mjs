import { A, H, L, X } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Ilm-Kreis (AIK): two Wertstoffhöfe + public small-delivery area at the Müllumladestation Wolfsberg.
const base = 'https://aik.ilm-kreis.de/Service/Entsorgungsanlagen/';
const common = { kreis: '16070', operator: 'Abfallwirtschaftsbetrieb Ilm-Kreis (AIK)', appointment: 'none', hours_note: 'Annahme- und Ladeschluss jeweils 10 Minuten vor Ende der Öffnungszeit.' };
// Round 8: lists from the AIK pages; Gebührensatzung vom 11.11.2025 (§ 5); holiday news of 17.12.2026.
const XMAS = 'https://aik.ilm-kreis.de/Service/Aktuelles/Abfallentsorgungstermine-und-%C3%96ffnungszeiten-w%C3%A4hrend-der-Feiertage.php?ModID=255&FID=3053.523.1';
const GEB = 'https://aik.ilm-kreis.de/media/custom/3053_285_1.PDF?1764687115';
const WHF_ACC = { metaal: 'Schrott', elektrisch: 'Elektroschrott', textiel: '', 'harde-kunststof': 'stoffgleiche Nichtverpackungen, nur PP/PE',
  batterijen: 'keine Autobatterien, Industriebatterien oder E-Bike-Akkus', frituurvet: 'Speiseöl', papier: 'auch Pappe', pmd: 'gelber Sack/gelbe Tonne', glas: 'Behälterglas' };
const whf = {
  accepts: A(WHF_ACC), not_accepted: ['tuinafval', 'grof-restafval', 'puin', 'bouw-sloopafval', 'kca', 'restafval'],
  limits: 'Nur haushaltsübliche Mengen (auch für Gewerbe).', hazardous: false, none: ['payment', 'holidays'], checked_at: '2026-12-18',
  ...common,
  access: 'Für alle Bürgerinnen und Bürger des Ilm-Kreises; bitte beim Personal melden, selbst abladen. Gewerbeabfälle nur in haushaltsüblichen Mengen.',
  fees: [{ item: 'Schrott, Elektroschrott, Alttextilien, PU-Schaumdosen, Kunststoff (PP/PE), Altbatterien, Speiseöl, Papier/Pappe, Leichtverpackungen, Behälterglas', price: 'kostenlos' }],
  notes: ['Keine Annahme von Grünschnitt, Sperrmüll, Bauabfällen, Sonderabfällen und Restabfall.', 'Keine Autobatterien, Industriebatterien oder E-Bike-Akkus.'],
};
export default [
  L({ ...whf, city: 'Arnstadt', site: 'kesselbrunn', name: 'Wertstoffhof Arnstadt', address: 'Am Kesselbrunn 46 b, 99310 Arnstadt', phone: '03628 61140',
    hours: H('mo-fr 09:00-17:00; sa 09:00-12:00'), source_url: base + 'Wertstoffhof-Arnstadt/',
    operator: 'Marienstift Arnstadt (im Auftrag des AIK)', exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: XMAS }),
  L({ ...whf, city: 'Ilmenau', site: 'ratsteichstrasse', name: 'Wertstoffhof Ilmenau', address: 'Ratsteichstraße 2, 98693 Ilmenau', phone: '03677 202340',
    hours: H('mo-fr 09:00-12:30,13:00-17:00; sa 09:00-12:00'), source_url: base + 'Wertstoffhof-Ilmenau/',
    operator: 'Ilmenauer Umweltdienst GmbH (im Auftrag des AIK)', exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: XMAS }),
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
    accepts: A({ metaal: 'gebührenfrei', elektrisch: 'gebührenfrei', papier: 'auch Pappe, gebührenfrei', pmd: 'gebührenfrei', glas: 'Behälterglas, gebührenfrei',
      'harde-kunststof': 'nur PP/PE, gebührenfrei', batterijen: 'auch Akkus, gebührenfrei; keine Industriebatterien oder E-Bike-Akkus', textiel: 'gebührenfrei',
      kca: 'ausgewählte Sonderabfallkleinmengen inkl. Bleibatterien, nur samstags 09:00–11:00 Uhr von Privatpersonen',
      'grof-restafval': 'mit Sperrmüllantrag gebührenfrei, sonst 250,04 €/t', restafval: 'Abfälle zur thermischen Verwertung, max. 1 x 1 m; 250,04 €/t',
      puin: 'inerte Abfälle bis 2,5 m³, nur privat; gebührenpflichtig', 'c-hout': 'Altholz A IV bis 500 kg (privat); 275,00 €/t',
      banden: 'auch mit Felge; Pkw bis 19 Zoll 6,20 €, mit Felge doppelt' }),
    not_accepted: ['asbest', 'dakleer', 'gips', 'mineralwolle'],
    fees: [
      { item: 'Altmetalle, Elektroschrott, Papier/Pappe, Leichtverpackungen, Behälterglas, PU-Schaumdosen, Kunststoff (PP/PE), Batterien, Alttextilien, Sperrmüll mit Sperrmüllantrag', price: 'gebührenfrei' },
      { item: 'Abfälle zur Behandlung (thermisch, auch Sperrmüll ohne Antrag)', price: '250,04 €/t' },
      { item: 'Glas, Kunststoff und Holz mit gefährlichen Stoffen (z. B. Altholz A IV)', price: '275,00 €/t; unter 200 kg pauschal 27,50 €' },
      { item: 'HBCD-haltiges Dämmmaterial (Styropor, Styrodur, max. 1,5 m³)', price: '2.860,00 €/t; unter 200 kg pauschal 85,80 €' },
      { item: 'Fahrrad-/Mopedreifen ohne Felge', price: '0,80 €' }, { item: 'Motorradreifen ohne Felge', price: '2,55 €' },
      { item: 'Pkw-Reifen bis 19 Zoll ohne Felge', price: '6,20 €' }, { item: 'Reifen bis 22,5 Zoll (nur ohne Felge)', price: '13,60 €' },
      { item: 'Reifen mit Felge', price: 'doppelte Gebühr' },
    ],
    fees_source_url: GEB,
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: XMAS,
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    notes: ['Sonderabfallkleinmengen (inkl. Bleibatterien) nur samstags 09:00-11:00 Uhr von Privatpersonen.', 'Keine Annahme von Asbest, teerhaltigen Produkten, Gipsbaustoffen und Mineralwolle.'],
    source_url: base + 'M%C3%BCllumladestation-Ilm-Kreis/' }),
];
