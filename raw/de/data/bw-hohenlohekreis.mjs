import { H, X, L, A } from '../lib.mjs';
// Hohenlohekreis (Abfallwirtschaft Hohenlohekreis, AWH): Wertstoffhof Stäffelesrain + 6 Recyclinghöfe
// (Mulfingen small; Bretzfeld-Schwabbach and Dörzbach "groß"; Öhringen, Niedernhall, Schöntal-Bieringen "groß mit erweiterter Abgabe").
const SRC = 'https://abfallwirtschaft-hohenlohekreis.de/abfall-entsorgen/recyclinghoefe';
const WSH = 'https://abfallwirtschaft-hohenlohekreis.de/abfall-entsorgen/wertstoffhof';
const JW = 'https://abfallwirtschaft-hohenlohekreis.de/news/oeffnungszeiten-der-entsorgungsanlagen-der-abfallwirtschaft-hohenlohekreis-ueber-den-jahreswechsel';
const GEB = 'https://abfallwirtschaft-hohenlohekreis.de/abfall-entsorgen/gebuehren/gebuehren-fuer-haushalte';
const PREIS = 'https://abfallwirtschaft-hohenlohekreis.de/images/dokumente/preisblaetter/preisliste-wertstoffhof-2026.pdf';
const OP = 'Abfallwirtschaft Hohenlohekreis (AWH)';
const EXC = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 });
const BASIC = 'Kostenlos in haushaltsüblichen Mengen: Altkleider, Batterien, CDs, Gasentladungslampen, Glas, Grüngut, Papier/Kartonage, kleine Elektrogeräte, Metallschrott, Speisefett, Toner.';
const BIG = 'Zusätzlich: große Elektrogeräte/Weiße Ware und Hartkunststoffe kostenlos; Altholz (A1–A3) und Bauschutt gegen Wertmarken.';
const EXT = 'Zusätzlich gegen Wertmarken oder Kartenzahlung: Sperrmüll (max. 2 m³), Altholz, Bauschutt bis 0,5 m³, Flachglas und Altholz A4 (nicht in Schöntal), Feuerlöscher.';
// Accepted waste (Recyclinghöfe page + Anliefermengen table).
const ACC_S = {
  textiel: 'max. 0,5 m³', batterijen: 'Batterien und Lithium-Akkus bis 25 kg Einzelgewicht', cd: '', lampen: 'max. 30 Stück', glas: '',
  tuinafval: 'max. 0,3 m³', papier: 'max. 2 m³', elektrisch: 'kleine Elektrogeräte, max. 30 Stück', metaal: 'max. 2 m³',
  frituurvet: 'max. 0,3 m³', cartridges: '',
};
const ACC_B = {
  ...ACC_S, elektrisch: 'kleine Geräte max. 30 Stück, große Geräte max. 5 Stück, kostenlos', 'koel-vries': 'als Weiße Ware, max. 5 Großgeräte',
  'harde-kunststof': 'aus Haushalten, max. 0,5 m³', hout: 'Altholz A1–A3 aus dem Innenbereich nur mit Wertmarke (50 kg je Marke, max. 2 Marken)',
  puin: 'nur mit Wertmarke (50 Liter je Marke, max. 2 Marken)',
};
const ACC_E = {
  ...ACC_B, hout: 'Altholz A1–A3 mit Wertmarke (50 kg je Marke, max. 2 Marken) oder gegen Bezahlung bis 2 m³',
  puin: 'mit Wertmarke (50 Liter je Marke, max. 2 Marken) oder gegen Bezahlung bis 0,5 m³',
  'grof-restafval': 'mit Sperrmüllmarke (1 m³ je Marke, max. 2) oder gegen Bezahlung bis 2 m³; max. 2 m breit, 80 cm tief, 45 cm hoch',
  'c-hout': 'gegen Bezahlung, max. 1 m³', vlakglas: 'gegen Bezahlung, max. 0,5 m³',
};
const FEES_RH = [
  { item: 'Wertstoffe in haushaltsüblichen Mengen (Papier, Glas, Metall, Elektrogeräte, Textilien, Grüngut u. a.)', price: 'kostenlos' },
  { item: 'Bauschutt, Altholz A1–A3 (große Recyclinghöfe), Sperrmüll (erweiterte Abgabe) mit Marken der AWH-Servicekarte', price: 'kostenlos (Freimengen über die Abfallgebühr)' },
];
const FEES_EXT = [...FEES_RH,
  { item: 'Mehrmengen Bauschutt (bis 0,5 m³), Sperrmüll und Altholz (bis 2 m³), Altholz A4, Flachglas, Feuerlöscher', price: 'gebührenpflichtig, Kartenzahlung (Betrag auf der Seite nicht genannt)' },
];
const hof = (city, site, name, address, hours, notes, o = {}) => L({
  kreis: '08126', city, site, name, operator: OP, address, hours: H(hours),
  appointment: 'none', phone: '07940 18-555',
  access: 'Nur Pkw bis Sprinter-Größe, Anhänger bis 2,5 m Länge. Für Bauschutt, Altholz und Sperrmüll AWH-Servicekarte mit Marken mitbringen (kommt mit dem Gebührenbescheid).',
  limits: 'Max. 3 m³ Gesamtmenge je Annahmetag.',
  exceptions: EXC, exceptions_source_url: JW,
  notes, source_url: SRC, fees_source_url: GEB, checked_at: '2026-12-18',
  ...o,
});
export default [
  L({
    kreis: '08126', city: 'Kupferzell', district: 'Beltersrot', site: 'staeffelesrain',
    name: 'Wertstoffhof Stäffelesrain', operator: OP,
    address: 'Stäffelesrain 1, 74635 Kupferzell-Beltersrot', phone: '07940 18-555',
    hours: H('di 08:00-12:00,13:30-17:00; mi 13:00-18:00; fr,sa 08:00-12:00,13:30-16:00'),
    appointment: 'none',
    hours_note: 'Letzter Einlass 15 Minuten vor Ende der Öffnungszeit; die Entladung muss bis zum Ende der Öffnungszeit erfolgt sein.',
    access: 'Für Einwohner und Gewerbebetriebe aus dem Hohenlohekreis; Auswärtige sind ausgeschlossen. Abfälle vorsortiert und einsehbar anliefern. Für Freimengen AWH-Servicekarte mit Marken mitbringen. Auch große Fahrzeuge (Traktor, Lkw).',
    limits: 'Max. 3 m³ je Anlieferung; Di und Mi bis 10 m³ nach vorheriger Anfrage per E-Mail. PV-Module max. 30 lose Stück.',
    appointment_note: 'Mengen über 3 m³ vorher per E-Mail anfragen.',
    fees_year: 2026, fees_source_url: PREIS,
    fees: [
      { item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' },
      { item: 'Bauschutt, Altholz A1–A3, Sperrmüll mit Marken der AWH-Servicekarte', price: 'kostenlos (Freimengen)' },
      { item: 'Mindestanlieferungspauschale (bis 0,1 m³)', price: '5,00 €' },
      { item: 'Mischmüll', price: '58,00 € je m³' },
      { item: 'Sperrmüll (Mehrmengen)', price: '100,00 € je m³' },
      { item: 'Altholz A I bis A III (Mehrmengen)', price: '31,00 € je m³' },
      { item: 'Altholz A IV', price: '57,00 € je m³' },
      { item: 'Altfenster / Kunststofffenster', price: '100,00 € je m³' },
      { item: 'Flachglas', price: '50,00 € je m³' },
      { item: 'Bauschutt (Mehrmengen)', price: '75,00 € je m³' },
      { item: 'Gips', price: '62,00 € je m³' },
      { item: 'Dispersionsfarbe', price: '5,00 € je Eimer' },
      { item: 'Mineralwolle-Sack voll 700 l / 250 l', price: '102,00 € / 36,00 €' },
      { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '4,00 € / 8,00 € je Stück' },
      { item: 'Lkw-/Traktorreifen ohne Felge (je nach Größe)', price: '8,00 € bis 43,00 € je Stück' },
      { item: 'Lkw-/Traktorreifen mit Felge (je nach Größe)', price: '14,00 € bis 84,00 € je Stück' },
      { item: 'Feuerlöscher 2 kg / 6 kg / 10 kg', price: '10,00 € / 15,00 € / 22,00 €' },
      { item: 'Entladung je Palette (z. B. PV-Module)', price: '10,00 €' },
    ],
    accepts: A({
      ...ACC_B, tuinafval: '', papier: '', metaal: '', textiel: '', frituurvet: '', lampen: '', elektrisch: 'kostenlos',
      zonnepanelen: 'als Elektrogeräte kostenlos, max. 30 lose Module; größere Mengen nach Anmeldung auf Paletten (10,00 € je Palette)',
      hout: 'mit Marke kostenlos; Mehrmengen 31,00 € je m³', puin: 'mit Marke kostenlos; Mehrmengen 75,00 € je m³',
      'grof-restafval': 'mit Marke bis 2 m³ kostenlos; Mehrmengen 100,00 € je m³', 'c-hout': '57,00 € je m³', vlakglas: '50,00 € je m³',
      banden: 'Pkw ohne Felge 4,00 €, mit Felge 8,00 € je Stück', mineralwolle: 'im Mineralwolle-Sack: 700 l 102,00 €, 250 l 36,00 €',
      restafval: 'Mischmüll 58,00 € je m³', gips: '62,00 € je m³',
    }),
    accepts_source_url: SRC,
    exceptions: EXC, exceptions_source_url: JW,
    notes: [
      'Zentrale Anlage für größere Mengen und weitere Abfallarten; auch für große Fahrzeuge (Traktor, Lkw).',
      'Abfälle vorsortiert und einsehbar anliefern. PV-Module (max. 30 lose) nur hier.',
      'Asbest und Mineralwolle nur staubdicht verpackt; dafür gelten gesonderte Anlieferzeiten.',
    ],
    none: ['payment', 'holidays'],
    source_url: WSH, checked_at: '2026-12-18',
  }),
  hof('Mulfingen', 'unterer-bach', 'Recyclinghof Mulfingen', 'Unterer Bach, 74673 Mulfingen', 'mi,sa 10:00-12:00', [BASIC],
    { access: 'Nur Pkw bis Sprinter-Größe, Anhänger bis 2,5 m Länge.', accepts: A(ACC_S), fees: [FEES_RH[0]], none: ['payment', 'holidays'] }),
  hof('Bretzfeld', 'schwabbach', 'Recyclinghof Bretzfeld-Schwabbach', 'Otto-Lilienthal-Straße (neues Industriegebiet), 74626 Bretzfeld-Schwabbach', 'mo 16:00-19:00; mi,sa 09:30-12:30', [BASIC, BIG],
    { district: 'Schwabbach', accepts: A(ACC_B), fees: FEES_RH, payment: 'Bauschutt und Altholz nur mit Wertmarken der AWH-Servicekarte; Bezahlung nur auf den Recyclinghöfen mit erweiterter Abgabe.', none: ['holidays'] }),
  hof('Dörzbach', 'sonnenhalde', 'Recyclinghof Dörzbach', 'Sonnenhalde (beim Kocher-Jagst-Beton-Gelände), 74677 Dörzbach', 'di,do 16:00-19:00; sa 09:30-12:30', [BASIC, BIG],
    { accepts: A(ACC_B), fees: FEES_RH, payment: 'Bauschutt und Altholz nur mit Wertmarken der AWH-Servicekarte; Bezahlung nur auf den Recyclinghöfen mit erweiterter Abgabe.', none: ['holidays'] }),
  hof('Öhringen', 'ziegeleistrasse', 'Recyclinghof Öhringen', 'Ziegeleistraße / Westallee, 74613 Öhringen', 'di 09:30-16:00; mi 13:00-18:00; fr,sa 09:30-16:00', [BASIC, BIG, EXT],
    { accepts: A(ACC_E), fees: FEES_EXT, payment: 'Wertmarken der AWH-Servicekarte oder Kartenzahlung.', none: ['holidays'] }),
  hof('Niedernhall', 'warrwiesenweg', 'Recyclinghof Niedernhall', 'Warrwiesenweg (neben dem Bauhof), 74676 Niedernhall', 'di,do 15:00-18:00; sa 09:30-15:00', [BASIC, BIG, EXT],
    { accepts: A(ACC_E), fees: FEES_EXT, payment: 'Wertmarken der AWH-Servicekarte oder Kartenzahlung.', none: ['holidays'] }),
  hof('Schöntal', 'bieringen', 'Recyclinghof Schöntal-Bieringen', 'Aussiedlerhof Stahl, 74214 Schöntal-Bieringen', 'mi 13:00-17:00; fr 09:00-12:00; sa 12:00-16:00', [BASIC, BIG, EXT],
    { district: 'Bieringen', accepts: A((({ 'c-hout': _a, vlakglas: _b, ...r }) => r)(ACC_E)), not_accepted: ['c-hout', 'vlakglas'],
      fees: FEES_EXT, payment: 'Wertmarken der AWH-Servicekarte oder Kartenzahlung.', none: ['holidays'] }),
];
