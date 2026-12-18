import { H, L, A } from '../lib.mjs';
const WACC = { papier: 'kostenlos', metaal: 'kostenlos', glas: 'kostenlos', elektrisch: 'kostenlos', batterijen: 'kostenlos', lampen: 'kostenlos', textiel: 'kostenlos', pmd: 'kostenlos (Wertstoffsäcke)', 'grof-restafval': 'Hausrat kostenlos bis 4 m³ pro Quartal',
  puin: 'bis 10 l kostenlos; verwertbar 1,00 €, nicht verwertbar 2,50 € je 100 l', tuinafval: '1,00 € je 100 l (Laub kostenlos)', grond: '1,00 € je 100 l', hout: 'A I-III 1,00 € je 100 l', 'c-hout': 'A IV 2,00 € je 100 l', restafval: '2,50 € je 100 l',
  banden: '5,00 € je Stück (bis 22 Zoll, max. 8 pro Jahr)', altolie: 'kostenlos bis 10 l', gips: '2,50 € je 100 l (nicht verwertbarer Bauschutt)', vlakglas: '1,00 € je 100 l (verwertbarer Bauschutt)' };
// ebwo AöR (Entsorgungs- und Baubetrieb der Stadt Worms): Wertstoffhof Bobenheimer Straße plus the small Wertstoffhöfe
// attached to the Kompostanlage Entenpfuhl and the Bauschuttdeponie Worms-Nord.
const B = 'https://www.ebwo.de/de/web/ebwo/';
const WSH = B + 'Wertstoffhof-Bobenheimer-Strasse.php';
const RULES = 'Max. 4 m³ Hausrat pro Quartal und Haushalt; alle anderen Abfälle zusammen max. 500 Liter pro Tag.';
const GEW = 'Gewerbebetriebe dürfen nur Wertstoffe abgeben; Hausrat und gebührenpflichtige Abfälle von Gewerbe nur auf der Bauschuttdeponie.';
const FEES = [
  { item: 'Altpapier, Metall, Glasverpackungen, Elektrogeräte, Batterien, Lampen, Kleider, Laub, Wertstoffsäcke, Hausrat (bis 4 m³/Quartal)', price: 'kostenlos' },
  { item: 'Bauschutt/Geschirr bis 10 Liter pro Tag', price: 'kostenlos' },
  { item: 'Gartenabfälle, verwertbarer Bauschutt, Bodenaushub, Altholz A I-III', price: '€ 1,00 je 100 Liter (max. 500 Liter)' },
  { item: 'Nicht verwertbarer Bauschutt, Restabfall', price: '€ 2,50 je 100 Liter' },
  { item: 'Altholz A IV', price: '€ 2,00 je 100 Liter' },
  { item: 'Altreifen bis 22 Zoll (max. 8 pro Jahr)', price: '€ 5,00 je Stück' },
];
export default [
  L({
    kreis: '07319', city: 'Worms', district: 'Gewerbegebiet Südwest', site: 'bobenheimer-strasse', name: 'Wertstoffhof Bobenheimer Straße',
    operator: 'ebwo AöR', address: 'Bobenheimer Straße 1, 67547 Worms',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    appointment: 'none',
    access: GEW,
    limits: RULES + ' Keine Anlieferung mit Lkw.',
    fees: FEES, fees_source_url: WSH, accepts: A(WACC),
    notes: ['Nähe Weinsheim, beschildert.', 'Altöl bis 10 Liter und wasserlösliche Farben/Lacke kostenlos; lösemittelhaltige Farben nur bei der mobilen Schadstoffsammlung.'],
    source_url: WSH, checked_at: '2026-12-18',
  }),
  L({
    kreis: '07319', city: 'Worms', district: 'Industriegebiet Worms-Nord III', site: 'entenpfuhl', name: 'Wertstoffhof an der Kompostanlage Entenpfuhl',
    operator: 'ebwo AöR', address: 'Entenpfuhl, 67547 Worms',
    hours: H('mo-do 08:00-12:00,12:30-16:00; fr 08:00-12:00,12:30-15:00'),
    hours_note: 'Samstags im Winter geschlossen, erst wieder ab März/April 2027 geöffnet.',
    appointment: 'none',
    access: 'Nur Abfälle aus dem Stadtgebiet Worms. ' + GEW,
    limits: RULES + ' Anhänger erlaubt.',
    fees: [{ item: 'Grünabfall (Kompostanlage)', price: '€ 18,00 je m³' }, { item: 'Laub', price: 'gebührenfrei' }, { item: 'Stämme über 30 cm Ø, Wurzelballen', price: '€ 30,00 je m³' }],
    fees_source_url: B + 'Kompostanlage.php',
    notes: ['Direkt neben der Kläranlage; Zufahrt nur über die Straße Langgewann, nicht direkt von der B 9.', 'Grünabfall ohne Mengenbegrenzung, aber ohne Fremdstoffe.'],
    accepts: A({ tuinafval: '18,00 € je m³ (Laub kostenlos)', boomstronken: '30,00 € je m³ (Stämme über 30 cm, Wurzelballen)' }),
    source_url: B + 'Kompostanlage.php', checked_at: '2026-12-18',
  }),
  L({
    kreis: '07319', city: 'Worms', district: 'Worms-Nord', site: 'bauschuttdeponie', name: 'Bauschuttdeponie Worms-Nord mit Wertstoffhof',
    operator: 'ebwo AöR', address: 'An der K18 zwischen Herrnsheim und Abenheim (Navi: Wonnegaustraße 155, 67550 Worms)',
    hours: H('mo-do 08:00-12:00,12:30-16:00; fr 08:00-12:00,12:30-15:00'),
    appointment: 'none', appointment_note: 'Asbest-Anlieferungen bitte telefonisch anmelden (06247 6386).',
    access: 'Abfälle aus dem Stadtgebiet Worms (privat und Gewerbe).',
    limits: 'Max. 4 m³ Hausrat pro Quartal und Haushalt; sonst Kleinmengen bis 500 Liter pro Tag (darüber Verwiegung). Lange Gegenstände max. 2 m Kantenlänge.',
    fees: [{ item: 'Altpapier, Wertstoffsäcke, Hausrat (bis 4 m³), Laub, Bauschutt/Geschirr (bis 10 Liter/Tag), Metall, Glasverpackungen', price: 'kostenlos' }, { item: 'Asbesthaltige Baustoffe', price: '€ 280,00 je t' }],
    fees_source_url: B + 'Bauschuttdeponie.php',
    payment: 'Bar, EC-Karte, Kredit- und Debitkarte.',
    notes: ['Über einen ausgeschilderten Wirtschaftsweg ab Firma Hasit, direkt neben der A61.', 'Größere Mengen Bauschutt, Erdaushub, Gipskarton und Asbest (angefeuchtet, in Folie) gegen Gebühr nach Gewicht.'],
    accepts: A({ papier: 'kostenlos', pmd: 'kostenlos (Wertstoffsäcke)', 'grof-restafval': 'Hausrat kostenlos bis 4 m³', tuinafval: 'Laub kostenlos', puin: 'bis 10 l kostenlos, größere Mengen nach Gewicht', metaal: 'kostenlos', glas: 'kostenlos', asbest: '280,00 € je t (angefeuchtet, in Folie)', grond: 'nach Gewicht', gips: 'nach Gewicht' }),
    source_url: B + 'Bauschuttdeponie.php', checked_at: '2026-12-18',
  }),
];
