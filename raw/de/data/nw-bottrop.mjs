import { H, X, L, A } from '../lib.mjs';
// Hours, acceptance lists and Christmas closure read on the BEST pages in the browser 2026-12-18 (automated reading hits a JS security check).
// Fees: Abfallgebührensatzung 2027 § 10 (2) and (3), opened in the browser PDF viewer 2026-12-18 (in force 01.01.2027).
// Donnerberg columns: Pauschale (Mindestgebühr) unter 200 kg | je Tonne ab 200 kg | Kleinanlieferung 1 Kofferraum (3 Säcke à 70 l) |
// Kofferraum + hintere Fahrgastzelle (6 Säcke) | Innenraum komplett (9 Säcke). Kirchhellen has no scale: only the 3 Kleinanlieferung columns.
// Payment and a general Feiertag rule are not published (Hof pages, Hilfe-Center, Betriebsordnung 2022 checked).
const src = 'https://www.bottrop.de/vv/produkte/dezernat3/best/Recyclinghoefe_und_Containerdienste.php';
const sat27 = 'https://www.best-bottrop.de/assets/mime/-UTQ3ZSybJi31fkxoWjVqfFf5xTWJPPuZ6XOgUFkflkb0O0PMa3pTvDCXG9+drA,WgIq2/Abfallgebuehrensatzung-2027.pdf';
const xmas = 'https://www.best-bottrop.de/News/Feiertagsverschiebung-Weihnachten-2026-0105192344.html';
const common = { kreis: '05512', city: 'Bottrop', operator: 'Bottroper Entsorgung und Stadtreinigung AöR (BEST)', appointment: 'none', source_url: src, checked_at: '2026-12-18',
  fees_year: 2027, fees_source_url: sat27, exceptions: X({ '2026-12-24': 0 }), exceptions_source_url: xmas, none: ['payment', 'holidays'] };
const reifen = 'max. 5 Stück pro Jahr gebührenfrei (private Bottroper Haushalte), ab dem 6. Stück 2,50 € je Stück';
const sperrFrei = 'private Anlieferung aus Bottroper Haushalten max. 2-mal pro Jahr gebührenfrei';
const d = (pausch, t, k1, k2, k3) => `unter 200 kg pauschal ${pausch}; ab 200 kg ${t} je Tonne` + (k1 ? `; Kleinanlieferung: 1 Kofferraum (3 Säcke à 70 l) ${k1}, mit Fahrgastzelle (6 Säcke) ${k2}, Innenraum komplett (9 Säcke) ${k3}` : '; nach Verwiegung');
const k = (k1, k2, k3) => `1 Kofferraum (3 Säcke à 70 l) ${k1}, mit Fahrgastzelle (6 Säcke) ${k2}, Innenraum komplett (9 Säcke) ${k3}`;
const DON = {
  puin: d('7,40 €', '37,00 €', '6,00 €', 'nach Verwiegung', 'nach Verwiegung'),
  grond: d('9,50 €', '47,50 €', '6,50 €', 'nach Verwiegung', 'nach Verwiegung'),
  gips: d('29,00 €', '145,00 €', '21,00 €', 'nach Verwiegung', 'nach Verwiegung'),
  hout: d('9,60 €', '48,00 €', '5,50 €', '10,00 €', 'nach Verwiegung'),
  'c-hout': 'Bahnschwellen, belastetes Außenbereichsholz (A IV): ' + d('21,00 €', '105,00 €'),
  dakleer: 'Teerpappe: kohlenteerhaltige Bitumengemische ' + d('32,00 €', '160,00 €') + '; Kohlenteer und teerhaltige Produkte unter 200 kg 116,00 €, ab 200 kg 580,00 € je Tonne',
  mineralwolle: 'Dämmmaterial in Big Bags: ' + d('185,00 €', '925,00 €') + '; HBCD-haltige Dämmung nur privat: ' + k('30,00 €', '60,00 €', '90,00 €'),
  asbest: 'asbesthaltige Baustoffe in Big Bags: ' + d('78,00 €', '405,00 €'),
  vlakglas: 'Flachglas und Hohlglas außerhalb des Gelben Sacks/Glascontainers: ' + d('32,00 €', '160,00 €'),
  tuinafval: d('9,50 €', '65,00 €', '4,00 €', '6,00 €', '8,00 €'),
  'grof-restafval': sperrFrei + '; sonst ' + d('53,20 €', '266,00 €', '10,00 €', '17,00 €', '24,00 €'),
  restafval: 'gemischte Siedlungsabfälle: ' + d('44,00 €', '220,00 €', '9,00 €', '16,00 €', '23,00 €'),
  banden: reifen + '; bei Verwiegung unter 200 kg 59,00 €, ab 200 kg 295,00 € je Tonne',
  papier: 'gebührenfrei', textiel: 'gebührenfrei', metaal: 'gebührenfrei', elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei',
  'harde-kunststof': 'nur PVC, sauber ohne Glas (Türen, Fenster, Rollläden), gebührenfrei',
  kca: 'Schadstoffannahme; haushaltsübliche Kleinmengen ohne Gebühr bei Anschluss an die Restmüllabfuhr',
  gft: '', glas: 'Glasverpackungen (Gläser und Flaschen)', kurk: '', cartridges: 'Tonerkartuschen', pmd: 'Wertstoffe mit dem Grünen Punkt',
};
const KIR = {
  banden: reifen, puin: '1 Kofferraum (3 Säcke à 70 l) 6,00 €, größere Mengen nach Volumen', grond: 'Boden und Steine: 1 Kofferraum (3 Säcke à 70 l) 6,50 €, größere Mengen nach Volumen',
  'bouw-sloopafval': '', metaal: 'gebührenfrei', papier: 'gebührenfrei', textiel: 'Bekleidung und Textilien, gebührenfrei',
  hout: 'A I–A III: 1 Kofferraum (3 Säcke à 70 l) 5,50 €, mit Fahrgastzelle (6 Säcke) 10,00 €, größere Mengen nach Volumen',
  'harde-kunststof': 'Kunststoffe (in der Gebührensatzung 2027 ohne eigenen Satz)', tuinafval: k('4,00 €', '6,00 €', '8,00 €'),
  restafval: 'gemischte Siedlungsabfälle: ' + k('9,00 €', '16,00 €', '23,00 €'), 'grof-restafval': sperrFrei + '; sonst ' + k('10,00 €', '17,00 €', '24,00 €'),
  kca: 'nur am 1. Samstag im Monat 10:00-13:30 Uhr',
};
const fee = (item, price) => ({ item, price });
export default [
  L({ ...common, site: 'donnerberg', source_url: 'https://www.best-bottrop.de/Donnerberg-2225374954.html', name: 'Recyclinghof Donnerberg', address: 'Südring 73, 46242 Bottrop', phone: '02041 7969-97',
    hours: H('mo-fr 08:00-12:00,12:45-16:00; sa 08:00-12:00'), hazardous: true,
    access: 'Annahme von allen Abfällen aus Privathaushalten und Gewerbebetrieben.',
    limits: 'Sperrmüll aus Bottroper Haushalten 2 Anlieferungen pro Jahr gebührenfrei, Altreifen 5 Stück pro Jahr; gemischte Anlieferungen werden zur höchsten Einzelgebühr berechnet.',
    accepts: A(DON),
    fees: [
      fee('Bauschutt (Beton, Ziegel, Fliesen, Keramik)', DON.puin), fee('Boden und Steine', DON.grond), fee('Gipsbaustoffe', DON.gips),
      fee('Altholz A I–A III', DON.hout), fee('Altholz A IV', d('21,00 €', '105,00 €')), fee('Kohlenteerhaltige Bitumengemische', d('32,00 €', '160,00 €')),
      fee('Kohlenteer und teerhaltige Produkte (z. B. Teerpappe)', d('116,00 €', '580,00 €')), fee('Dämmmaterial mit gefährlichen Stoffen (Big Bag)', d('185,00 €', '925,00 €')),
      fee('HBCD-haltiges Dämmmaterial (nur privat)', k('30,00 €', '60,00 €', '90,00 €')), fee('Asbesthaltige Baustoffe (Big Bag)', d('78,00 €', '405,00 €')),
      fee('Glas außerhalb der Wertstoffsammlung (Hohlglas, Flachglas)', d('32,00 €', '160,00 €')), fee('Grünabfälle', DON.tuinafval),
      fee('Sperrmüll', DON['grof-restafval']), fee('Gemischte Siedlungsabfälle', d('44,00 €', '220,00 €', '9,00 €', '16,00 €', '23,00 €')),
      fee('Straßenkehricht', d('24,80 €', '124,00 €')), fee('Altreifen', DON.banden), fee('Nachtspeicheröfen (Geräte mit freiem Asbest)', '100,00 € je Stück'),
      fee('Papier, Pappe, Bekleidung, Textilien, Metalle, Elektro- und Kühlgeräte, PVC-Kunststoffe', 'gebührenfrei'),
      fee('Problemabfälle in haushaltsüblichen Kleinmengen', 'keine Gebühr bei Anschluss an die Restmüllabfuhr'), fee('Wägebescheinigung', '5,00 € je Wägung'),
    ],
    notes: ['Schadstoffannahme dienstags und samstags (außer am 1. Samstag im Monat).', 'Big Bags für Dämmwolle und Asbest sind vor Ort erhältlich (laut Hofseite 8,50 € bis 15,50 € je Stück).', 'Abfall kann direkt aus dem Kofferraum in Unterflurcontainer geworfen werden.'] }),
  L({ ...common, site: 'kirchhellen', source_url: 'https://www.best-bottrop.de/Kirchhellen-0410235254.html', district: 'Kirchhellen', name: 'Recyclinghof Kirchhellen', address: 'Raiffeisenstr. 2b, 46244 Bottrop', phone: '02041 7969-0',
    hours: H('mi 10:00-14:30,15:00-17:00; sa 08:30-13:30'), hazardous: true,
    access: 'Abfälle aus Privathaushalten in Kofferraummengen.',
    limits: 'Nur Kleinanlieferungen bis Kofferraumgröße (keine Waage vor Ort). Sperrmüll aus Bottroper Haushalten 2 Anlieferungen pro Jahr gebührenfrei, Altreifen 5 Stück pro Jahr.',
    accepts: A(KIR),
    fees: [
      fee('Bauschutt', KIR.puin), fee('Boden und Steine', '1 Kofferraum (3 Säcke à 70 l) 6,50 €, größere Mengen nach Volumen'), fee('Altholz A I–A III', KIR.hout),
      fee('Grünabfälle', KIR.tuinafval), fee('Gemischte Siedlungsabfälle', k('9,00 €', '16,00 €', '23,00 €')), fee('Sperrmüll', KIR['grof-restafval']),
      fee('Altreifen', reifen), fee('Metalle, Papier, Pappe, Bekleidung, Textilien', 'gebührenfrei'),
    ],
    notes: ['Zufahrt über den Getränkemarkt.', 'Schadstoffe nur am 1. Samstag im Monat 10:00-13:30 Uhr.', 'Telefon: allgemeine Servicenummer der BEST.'],
    verify: '[quelle] Hofseite nennt Samstag 08:30-13:30 Uhr (jeden Samstag), das Hilfe-Center (https://www.best-bottrop.de/Hilfe-Center-0809335052.html) nur „jeden 1. Samstag“ 08:30-13:30 Uhr.' }),
];
