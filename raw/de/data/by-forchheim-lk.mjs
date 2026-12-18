import { H, L, A, X } from '../lib.mjs';
// Landkreis Forchheim (incl. Stadt Forchheim): 29 Wertstoffhöfe of the Landkreis (run by Veolia), Entsorgungszentrum Deponie Gosberg,
// and two private Fritsche Wertstoffhöfe listed on the same Landkreis page.
const src = 'https://lra-fo.de/Aufgabenbereiche/Abfallwirtschaft/Wertstoffh%C3%B6fe-Glascontainer/';
const gos = 'https://lra-fo.de/Aufgabenbereiche/Abfallwirtschaft/Deponie-Gosberg/';
const GARDEN = ['Ebermannstadt', 'Effeltrich', 'Egloffstein', 'Eggolsheim', 'Forchheim-Burk', 'Forchheim-Nord', 'Gößweinstein', 'Gräfenberg', 'Hausen', 'Heroldsbach', 'Hiltpoltstein', 'Igensdorf', 'Kirchehrenbach', 'Kunreuth', 'Langensendelbach', 'Neunkirchen am Brand', 'Obertrubach', 'Poxdorf', 'Pretzfeld', 'Streitberg', 'Weilersbach', 'Wiesenthau', 'Willersdorf'];
const ELEKTRO = ['Egloffstein', 'Eggolsheim', 'Forchheim-Nord', 'Gräfenberg', 'Gößweinstein', 'Heroldsbach', 'Igensdorf', 'Kunreuth', 'Langensendelbach', 'Neunkirchen am Brand', 'Pretzfeld', 'Streitberg', 'Willersdorf'];
const common = {
  kreis: '09474', operator: 'Landkreis Forchheim (Betrieb: Veolia)', appointment: 'none',
  access: 'Für Haushalte aus Stadt und Landkreis Forchheim, die an die Abfallentsorgung des Landkreises angeschlossen sind; nur haushaltsübliche Mengen; keine Entsorgungsmöglichkeit für Gewerbe und Landwirtschaft.',
  limits: 'Nur haushaltsübliche Mengen; Gartenabfälle max. 0,5 m³ pro Öffnungstag (etwa eine Pkw-Kofferraumladung), Äste max. armdick.',
  fees: [{ item: 'Wertstoffe (Metall, Altglas, Papier, Speiseöl, CDs, Lampen, Druckerpatronen)', price: 'kostenlos' }, { item: 'Gartenabfälle bis 0,5 m³ pro Öffnungstag (wo angenommen)', price: 'kostenlos' }],
  fees_source_url: src,
  phone: '09502 94940',
  not_accepted: ['boomstronken', 'grond', 'gft'],
  none: ['payment', 'exceptions', 'holidays'],
  hours_note: 'Sommer- bzw. Winterzeiten gelten jeweils ab der Zeitumstellung.',
  source_url: src, checked_at: '2026-12-18',
};
const accBase = {
  glas: 'nach Farben sortiert', papier: '', frituurvet: 'Speiseöl und -fett, getrennt mit und ohne Verpackung', cd: 'CDs, DVDs', lampen: 'Energiesparlampen, LED-Lampen',
  cartridges: 'Toner-, Tinten- und Druckerpatronen', pmd: 'nur im Ausnahmefall (z. B. Krankenhausaufenthalt); sonst Gelbe Tonne',
};
const WT = { label: 'Winterzeit', period: { wintertime: true, offset_days: 0 } };
const slug = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// key: name used in the page's Gartenabfälle/Elektro lists
const W = (key, city, lage, summer, winter, o = {}) => {
  const notes = [];
  notes.push(GARDEN.includes(key) ? 'Gartenabfälle: kostenlose Kleinmengen bis 0,5 m³ pro Öffnungstag (Äste max. armdick).' : 'Keine Gartenabfälle.');
  if (ELEKTRO.includes(key)) notes.push('Nimmt Akkus, Batterien und Elektro-Kleingeräte (bis 50 cm, keine Bildschirme) getrennt an.');
  if (o.noMetal) notes.push('Kein Metallschrott.');
  const acc = { ...accBase, ...(o.noMetal ? {} : { metaal: 'Metallschrott in haushaltsüblichen Mengen' }),
    ...(GARDEN.includes(key) ? { tuinafval: 'kostenlos bis 0,5 m³ pro Öffnungstag, Äste max. armdick' } : {}),
    ...(ELEKTRO.includes(key) ? { batterijen: 'Akkus und Batterien getrennt, Kontakte abkleben', elektrisch: 'nur Kleingeräte bis 50 cm Kantenlänge, keine Bildschirme' } : {}) };
  const na = [...common.not_accepted, ...(o.noMetal ? ['metaal'] : [])];
  return L({ ...common, city, site: o.site || slug(lage.split(',')[0]), name: `Wertstoffhof ${key}`, address: `${lage}, ${city}`, hours: H(summer),
    accepts: A(acc), not_accepted: na,
    ...(winter ? { alt_hours: [{ ...WT, hours: H(winter) }] } : {}), notes, ...(o.district ? { district: o.district } : {}) });
};
export default [
  W('Dormitz', 'Dormitz', 'Erleinhofer Straße', 'di 09:00-11:00; fr 16:00-18:00; sa 09:00-12:00', 'di 09:00-11:00; fr 15:00-17:00; sa 09:00-12:00'),
  W('Effeltrich', 'Effeltrich', 'Jahnstraße', 'do 09:00-11:00; fr 15:30-17:30; sa 09:00-12:00'),
  W('Eggolsheim', 'Eggolsheim', 'Verbindungsstraße Neuses - Eggolsheim', 'do 09:00-11:00; fr 16:00-18:00; sa 09:00-12:30', null, { site: 'neuses' }),
  W('Egloffstein', 'Egloffstein', 'Ortsausfahrt Richtung Egloffsteinerhüll, Abzweigung Thuisbrunn', 'di 16:00-18:00; sa 09:00-12:00', 'di 15:00-17:00; sa 09:00-12:00', { site: 'ortsausfahrt' }),
  W('Forchheim-Buckenhofen', 'Forchheim', 'Friedensstraße am Friedhof, Buckenhofen', 'di,fr 16:00-18:00; sa 09:00-13:00', 'di,fr 15:00-17:00; sa 09:00-13:00', { site: 'buckenhofen', district: 'Buckenhofen' }),
  W('Forchheim-Burk', 'Forchheim', 'Seetalweg, Burk', 'di,fr 16:00-18:00; sa 09:00-13:00', 'di,fr 15:00-17:00; sa 09:00-13:00', { site: 'burk', district: 'Burk' }),
  W('Forchheim-Nord', 'Forchheim', 'Kaiser-Heinrich-Straße hinter der Polizei', 'di 16:00-18:00; mi 09:00-11:00; do 16:00-18:00; sa 09:00-12:00', null, { site: 'nord' }),
  W('Forchheim-Reuth', 'Forchheim', 'Reuther Straße nähe ARAL-Tankstelle, Reuth', 'di,fr 15:00-17:00; sa 09:00-13:00', null, { site: 'reuth', district: 'Reuth' }),
  W('Gößweinstein', 'Gößweinstein', 'Ortsausfahrt Richtung Behringersmühle, Parkplatz Freibad', 'do 09:00-11:00; fr 15:00-17:00; sa 09:00-12:00', null, { site: 'freibad' }),
  W('Gräfenberg', 'Gräfenberg', 'Alte Egloffsteiner Straße', 'di,fr 16:00-18:00; sa 09:00-12:00'),
  W('Hausen', 'Hausen', 'bei der Kläranlage', 'di 15:00-17:00; fr 14:00-17:00; sa 09:00-12:00', 'di 14:30-16:30; fr 13:30-16:30; sa 09:00-12:00', { site: 'klaeranlage' }),
  W('Heroldsbach', 'Heroldsbach', 'Schloßstraße, Thurn', 'di,fr 15:00-17:30; do 10:00-12:00; sa 09:00-12:00', 'di,fr 14:00-16:30; do 10:00-12:00; sa 09:00-12:00', { site: 'thurn', district: 'Thurn' }),
  W('Hetzles', 'Hetzles', 'Am Streitbaum neben dem Bauhof', 'di,fr 16:00-18:00; sa 09:00-12:00', 'di,fr 15:00-17:00; sa 09:00-12:00'),
  W('Hiltpoltstein', 'Hiltpoltstein', 'B2 Ortsausfahrt Richtung Kappel', 'di,do 15:00-17:00; sa 09:00-12:00', null, { site: 'b2' }),
  W('Igensdorf', 'Igensdorf', 'B2 Ortsausfahrt Richtung Forth', 'di,do,fr 16:00-18:00; sa 09:00-12:30', 'di,do,fr 15:00-17:00; sa 09:00-12:30', { site: 'b2' }),
  W('Kirchehrenbach', 'Kirchehrenbach', 'Ortsausfahrt Richtung Pretzfeld neben dem Bauhof', 'di,do 15:30-18:00; sa 09:00-13:00', 'di,do 14:30-17:00; sa 09:00-13:00', { site: 'bauhof' }),
  W('Kunreuth', 'Kunreuth', 'Ortsausfahrt Richtung Ermreus', 'di,fr 16:00-18:00; sa 09:00-12:00', 'di,fr 14:30-16:30; sa 09:00-12:00', { site: 'ortsausfahrt' }),
  W('Langensendelbach', 'Langensendelbach', 'beim Bauhof', 'mi,fr 16:00-18:00; sa 09:00-13:00', null, { site: 'bauhof' }),
  W('Mittelehrenbach', 'Mittelehrenbach', 'Ortsausfahrt Richtung Leutenbach', 'fr 16:00-18:30; sa 09:00-13:00', 'fr 14:00-16:30; sa 09:00-13:00', { site: 'ortsausfahrt' }),
  W('Neunkirchen am Brand', 'Neunkirchen am Brand', 'Weyhausenstraße', 'di,fr 15:00-18:00; mi 09:00-12:00; sa 09:00-13:00'),
  W('Obertrubach', 'Obertrubach', 'beim Bauhof', 'do 16:00-18:00; fr 15:00-18:00; sa 09:00-12:00', null, { site: 'bauhof' }),
  W('Poxdorf', 'Poxdorf', 'Ortsausgang Richtung Kersbach', 'di 16:00-18:00; do 09:00-11:00; sa 09:00-13:00', 'di 15:00-17:00; do 09:00-11:00; sa 09:00-13:00', { site: 'ortsausgang' }),
  W('Pretzfeld', 'Pretzfeld', 'Trattstraße Nähe Feuerwehrhaus', 'di,do 16:30-18:30; sa 09:30-12:30'),
  W('Streitberg', 'Streitberg', 'beim Bahnhof / Bauhof', 'do,fr 15:00-17:00; sa 09:00-12:00', null, { site: 'bahnhof' }),
  W('Unterleinleiter', 'Unterleinleiter', 'Kellerstraße beim Bauhof', 'do 15:30-18:00; sa 09:00-12:30'),
  W('Weilersbach', 'Weilersbach', 'Kirchweg beim Bauhof', 'di,fr 16:00-18:00; sa 09:00-12:00'),
  W('Weißenohe', 'Weißenohe', 'an der B2', 'fr 16:00-18:00; sa 09:00-12:00', null, { site: 'b2', noMetal: true }),
  W('Wiesenthau', 'Wiesenthau', 'Ortsausfahrt Richtung Forchheim, nähe Friedhof', 'do,fr 16:00-18:00; sa 09:00-13:00', 'do,fr 14:30-16:30; sa 09:00-13:00', { site: 'ortsausfahrt' }),
  W('Willersdorf', 'Willersdorf', 'östliches Ortsende Pumpstation / Regenrückhaltebecken', 'di,fr 16:00-18:00; sa 09:00-12:00', 'di,fr 15:00-17:00; sa 09:00-12:00', { site: 'ortsende' }),
  L({ kreis: '09474', city: 'Pinzberg', district: 'Gosberg', site: 'deponie-gosberg', name: 'Entsorgungszentrum Deponie Gosberg', operator: 'Landkreis Forchheim',
    address: 'Entsorgungszentrum Deponie Gosberg, Gosberg', appointment: 'none', hours: H('mo-fr 08:00-16:15; sa 09:00-12:00'),
    hours_note: 'Asbestzement nur Mo-Fr bis 15:30 Uhr, samstags nicht.', hazardous: true,
    fees: [
      { item: 'Restmüll, Sperrmüll, Baustellenabfälle', price: '€ 203,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Altholz', price: '€ 107,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Grüngut, Biomüll', price: '€ 74,50 pro Tonne; pauschal € 5,00 bis 150 kg' },
      { item: 'Bauschutt mit Störstoffen (DK I)', price: '€ 105,00 pro Tonne; pauschal € 8,00 bis 100 kg' },
      { item: 'Asbestzement (in Big Bags)', price: '€ 148,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Problemabfälle', price: '€ 1.500,00 pro Tonne' },
      { item: 'Metall, Elektrogeräte', price: 'kostenlos' },
      { item: 'Altreifen (Pkw)', price: '€ 2,50 ohne Felge, € 7,00 mit Felge je Stück' },
      { item: 'Altreifen bis Lkw-Größe', price: '€ 30,00 je Stück' },
      { item: 'Deponierbare Abfälle DK II (z. B. Gipskartonplatten ohne Dämmung, Leichtbauplatten)', price: '€ 129,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Dämmmaterial (KMF) verpresst in Ballen, in Big Bags', price: '€ 148,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Dämmmaterial (KMF) unverpresst, max. 5 m³ oder 5 Big Bags pro Monat', price: '€ 383,00 pro Tonne; pauschal € 30,00 bis 100 kg' },
      { item: 'Sonstige Wertstoffe', price: '€ 60,00 pro Tonne; pauschal € 10,00 bis 100 kg' },
      { item: 'Sonderwiegung', price: '€ 7,50 pauschal' },
      { item: 'Asbest-Big-Bag 90 x 90 x 100 cm', price: '€ 9,00 je Stück' },
    ],
    accepts: A({
      restafval: '€ 203,00 pro Tonne; pauschal € 10,00 bis 100 kg', 'grof-restafval': '€ 203,00 pro Tonne; pauschal € 10,00 bis 100 kg',
      'bouw-sloopafval': 'Baustellenabfälle € 203,00 pro Tonne; pauschal € 10,00 bis 100 kg', dakleer: 'als Baustellenabfall € 203,00 pro Tonne',
      hout: '€ 107,00 pro Tonne; pauschal € 10,00 bis 100 kg (getrennt nach Holz ohne/mit Holzschutzmittel)', 'c-hout': '€ 107,00 pro Tonne; pauschal € 10,00 bis 100 kg',
      tuinafval: '€ 74,50 pro Tonne; pauschal € 5,00 bis 150 kg', gft: '€ 74,50 pro Tonne; pauschal € 5,00 bis 150 kg',
      puin: 'mit Störstoffen (DK I) € 105,00 pro Tonne; pauschal € 8,00 bis 100 kg; reiner Bauschutt auf Anfrage', vlakglas: 'als DK I € 105,00 pro Tonne',
      gips: 'Gipskartonplatten ohne Dämmung (DK II) € 129,00 pro Tonne; pauschal € 10,00 bis 100 kg',
      asbest: 'nur Asbestzement in Asbest-Big-Bags, Mo–Fr bis 15:30 Uhr; € 148,00 pro Tonne; pauschal € 10,00 bis 100 kg',
      mineralwolle: 'in KMF-Big-Bags; verpresst € 148,00 pro Tonne, unverpresst € 383,00 pro Tonne (max. 5 m³ bzw. 5 Big Bags pro Monat)',
      kca: '€ 1.500,00 pro Tonne; gebührenfreie Haushaltsmengen nur vordeklariert', metaal: 'kostenlos', elektrisch: 'kostenlos',
      zonnepanelen: 'mehr als 5 Module oder über 1,40 m Kantenlänge nur nach Anmeldung (deponie@lra-fo.de)',
      banden: 'Pkw ohne Felge € 2,50, mit Felge € 7,00, Lkw € 30,00 je Stück',
    }),
    limits: 'Dämmmaterial unverpresst max. 5 m³ oder 5 Big Bags pro Monat; Asbestzement nur Mo–Fr bis 15:30 Uhr und nur mit Fahrzeugen, aus denen die Big Bags per Kran oder Stapler abgeladen werden können. Beimischungen werden zum Preis der teuersten Fraktion berechnet.',
    access: 'Private und gewerbliche Anlieferer; private Anlieferungen mit Firmenfahrzeugen gelten als gewerblich (Nachweisverordnung).',
    phone: '09191 86-3710',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:00', '2027-03-27': 0, '2027-05-12': '13:30', '2027-07-07': 0, '2027-07-28': '12:00', '2027-11-10': '13:30', '2027-12-24': 0, '2027-12-31': 0 }),
    exceptions_source_url: gos,
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    fees_source_url: gos, source_url: gos }),
  L({ kreis: '09474', city: 'Forchheim', site: 'fritsche-steinbuehlstrasse', name: 'Fritsche Wertstoffhof Forchheim', operator: 'Rudolf Fritsche GmbH',
    address: 'Steinbühlstraße 5 (Firmengelände), 91301 Forchheim', phone: '09191 / 7231-0', appointment: 'none', hours: H('mo-fr 07:30-16:30; sa 08:00-14:00'),
    notes: ['Privatwirtschaftlich betrieben; die Benutzungsordnung des Landkreises gilt hier nicht.', 'Keine Leichtverpackungen.'], source_url: src,
    verify: '[blocked] Annahmeliste, Preise und Feiertage nur beim Betreiber: https://www.rudolf-fritsche.de/ (403, auch im Browser am 18.12.2026).', checked_at: '2026-12-18' }),
  L({ kreis: '09474', city: 'Ebermannstadt', site: 'fritsche-grasiger-weg', name: 'Fritsche Wertstoffhof Ebermannstadt', operator: 'Rudolf Fritsche GmbH',
    address: 'Grasiger Weg, Ebermannstadt', phone: '09191 / 7231-0', appointment: 'none', hours: H('do 09:00-11:30; fr 15:30-18:00; sa 09:00-12:00'),
    notes: ['Privatwirtschaftlich betrieben; die Benutzungsordnung des Landkreises gilt hier nicht.'], source_url: src,
    verify: '[blocked] Annahmeliste, Preise und Feiertage nur beim Betreiber: https://www.rudolf-fritsche.de/ (403, auch im Browser am 18.12.2026).', checked_at: '2026-12-18' }),
];
