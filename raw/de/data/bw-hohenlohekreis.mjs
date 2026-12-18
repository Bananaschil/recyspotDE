import { H, X, L } from '../lib.mjs';
// Hohenlohekreis (Abfallwirtschaft Hohenlohekreis, AWH): Wertstoffhof Stäffelesrain + 6 Recyclinghöfe
// (Mulfingen small; Bretzfeld-Schwabbach and Dörzbach "groß"; Öhringen, Niedernhall, Schöntal-Bieringen "groß mit erweiterter Abgabe").
const SRC = 'https://abfallwirtschaft-hohenlohekreis.de/abfall-entsorgen/recyclinghoefe';
const WSH = 'https://abfallwirtschaft-hohenlohekreis.de/abfall-entsorgen/wertstoffhof';
const JW = 'https://abfallwirtschaft-hohenlohekreis.de/news/oeffnungszeiten-der-entsorgungsanlagen-der-abfallwirtschaft-hohenlohekreis-ueber-den-jahreswechsel';
const OP = 'Abfallwirtschaft Hohenlohekreis (AWH)';
const EXC = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 });
const BASIC = 'Kostenlos in haushaltsüblichen Mengen: Altkleider, Batterien, CDs, Gasentladungslampen, Glas, Grüngut, Papier/Kartonage, kleine Elektrogeräte, Metallschrott, Speisefett, Toner.';
const BIG = 'Zusätzlich: große Elektrogeräte/Weiße Ware und Hartkunststoffe kostenlos; Altholz (A1–A3) und Bauschutt gegen Wertmarken.';
const EXT = 'Zusätzlich gegen Wertmarken oder Kartenzahlung: Sperrmüll (max. 2 m³), Altholz, Bauschutt bis 0,5 m³, Flachglas und Altholz A4 (nicht in Schöntal), Feuerlöscher.';
const hof = (city, site, name, address, hours, notes, o = {}) => L({
  kreis: '08126', city, site, name, operator: OP, address, hours: H(hours),
  appointment: 'none', phone: '07940 18-555',
  access: 'Nur Pkw bis Sprinter-Größe, Anhänger bis 2,5 m Länge.',
  limits: 'Max. 3 m³ Gesamtmenge je Annahmetag.',
  exceptions: EXC, exceptions_source_url: JW,
  notes, source_url: SRC,
  ...(o.district ? { district: o.district } : {}),
});
export default [
  L({
    kreis: '08126', city: 'Kupferzell', district: 'Beltersrot', site: 'staeffelesrain',
    name: 'Wertstoffhof Stäffelesrain', operator: OP,
    address: 'Stäffelesrain 1, 74635 Kupferzell-Beltersrot', phone: '07940 18-555',
    hours: H('di 08:00-12:00,13:30-17:00; mi 13:00-18:00; fr,sa 08:00-12:00,13:30-16:00'),
    appointment: 'none',
    hours_note: 'Letzter Einlass 15 Minuten vor Ende der Öffnungszeit.',
    limits: 'Max. 3 m³ je Anlieferung; Di und Mi bis 10 m³ nach vorheriger Anfrage per E-Mail.',
    appointment_note: 'Mengen über 3 m³ vorher per E-Mail anfragen.',
    exceptions: EXC, exceptions_source_url: JW,
    notes: [
      'Zentrale Anlage für größere Mengen und weitere Abfallarten; auch für große Fahrzeuge (Traktor, Lkw).',
      'Abfälle vorsortiert und einsehbar anliefern. PV-Module (max. 30 lose) nur hier.',
    ],
    source_url: WSH,
  }),
  hof('Mulfingen', 'unterer-bach', 'Recyclinghof Mulfingen', 'Unterer Bach, 74673 Mulfingen', 'mi,sa 10:00-12:00', [BASIC]),
  hof('Bretzfeld', 'schwabbach', 'Recyclinghof Bretzfeld-Schwabbach', 'Otto-Lilienthal-Straße (neues Industriegebiet), 74626 Bretzfeld-Schwabbach', 'mo 16:00-19:00; mi,sa 09:30-12:30', [BASIC, BIG], { district: 'Schwabbach' }),
  hof('Dörzbach', 'sonnenhalde', 'Recyclinghof Dörzbach', 'Sonnenhalde (beim Kocher-Jagst-Beton-Gelände), 74677 Dörzbach', 'di,do 16:00-19:00; sa 09:30-12:30', [BASIC, BIG]),
  hof('Öhringen', 'ziegeleistrasse', 'Recyclinghof Öhringen', 'Ziegeleistraße / Westallee, 74613 Öhringen', 'di 09:30-16:00; mi 13:00-18:00; fr,sa 09:30-16:00', [BASIC, BIG, EXT]),
  hof('Niedernhall', 'warrwiesenweg', 'Recyclinghof Niedernhall', 'Warrwiesenweg (neben dem Bauhof), 74676 Niedernhall', 'di,do 15:00-18:00; sa 09:30-15:00', [BASIC, BIG, EXT]),
  hof('Schöntal', 'bieringen', 'Recyclinghof Schöntal-Bieringen', 'Aussiedlerhof Stahl, 74214 Schöntal-Bieringen', 'mi 13:00-17:00; fr 09:00-12:00; sa 12:00-16:00', [BASIC, BIG, EXT], { district: 'Bieringen' }),
];
