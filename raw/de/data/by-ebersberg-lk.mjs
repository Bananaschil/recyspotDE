import { H, L, R, A } from '../lib.mjs';
// Landkreis Ebersberg: 22 gemeindliche Wertstoffhöfe (Übersicht der AVIVE KU, Abfall-App-Webversion) + Entsorgungszentrum An der Schafweide.
const src = 'https://avive-ebe.de/wertstoffhoefe/';
const so = { from: '04-01', to: '10-31' };
const wi = { from: '11-01', to: '03-31' };
const access = 'Nur für Einwohnerinnen und Einwohner der jeweiligen Gemeinde (Wohnsitzgemeinde).';
const hof = (city, site, operator, address, hours, lat, lng, { title, ...extra } = {}) => L({
  kreis: '09175', city, site, name: `Wertstoffhof ${title || city}`, operator, address, hours: H(hours), appointment: 'none', access,
  lat, lng, source_url: src, fees_source_url: extra.fees ? src : undefined, ...extra,
});
const S = (label, hours, period) => [{ label, hours: H(hours), period }];
const LIST = [
  hof('Anzing', 'wertstoffhof', 'Gemeinde Anzing', 'Hirnerstraße, Anzing', 'fr 15:00-17:00; sa 10:00-14:00', 48.154819, 11.858631, {
    alt_hours: S('April bis Oktober', 'mo 16:00-18:00; fr 15:00-18:00; sa 10:00-15:00', so), phone: '08121 474411',
    fees: [{ item: 'Sperrmüll, Altholz', price: '€ 2,00 pro 10 kg' }, { item: 'Bauschutt', price: '€ 0,50 pro 10 Liter' }],
  }),
  hof('Aßling', 'wertstoffhof', 'Gemeinde Aßling', 'Klärwerkstraße, 85617 Aßling', 'fr 13:00-16:00; sa 09:00-12:00', 47.983059, 12.008912, {
    alt_hours: S('April bis Oktober', 'mi 11:00-14:00; fr 13:00-16:00; sa 09:00-12:00', so), phone: '08092 8194-55',
    fees: [{ item: 'Unverwertbarer Sperrmüll', price: '€ 0,30 pro kg' }, { item: 'Holz', price: '€ 0,20 pro kg' }, { item: 'Bauschutt', price: '€ 3,25 pro 100 Liter (Schubkarre); € 32,47 pro m³' }],
    fees_source_url: 'https://www.assling.de/buergerservice-politik/ver-und-entsorgung/abfallgebuehren', checked_at: '2026-12-18',
  }),
  hof('Baiern', 'kulbing', 'Gemeinde Baiern', 'Kulbing 3, Baiern', '', 47.968627, 11.92254, {
    district: 'Kulbing', phone: '08093 909742',
    rules: [R('mi 15:00-18:00', { weeks: 'even' }), R('sa 09:00-12:00', { nth: [1] })],
    hours_note: 'Nur mittwochs in geraden Kalenderwochen (15–18 Uhr) und am ersten Samstag im Monat (9–12 Uhr).',
    fees: [{ item: 'Sperrmüll', price: '€ 0,50 pro kg' }],
  }),
  hof('Bruck', 'alxing', 'Gemeinde Bruck', 'Lindenstraße 19, Alxing (Bauhof), Bruck', 'sa 08:30-11:30', 48.022824, 11.932124, {
    district: 'Alxing', phone: '08093 909742',
    fees: [{ item: 'Bauschutt', price: '€ 0,30 pro 10 Liter' }, { item: 'Sperrmüll', price: '€ 0,50 pro kg' }],
  }),
  hof('Ebersberg', 'kumpfmuehle', 'Stadt Ebersberg', 'Kumpfmühle 1b, 85560 Ebersberg', 'mo,di,do 09:00-12:00,13:00-16:00; fr 09:00-12:00,13:00-18:00; sa 09:00-14:00', 48.081121, 11.985191, {
    phone: '08092 825551', hours_note: 'Mittwochs geschlossen.',
    fees: [
      { item: 'Sperrmüll und Holz', price: '€ 12,50 je angefangene ¼ m³; Kleinmengen 20 l € 1,00, 90 l € 4,50' },
      { item: 'Bauschutt', price: '€ 1,00 je 10 Liter' },
      { item: 'Farbeimer mit flüssiger Wandfarbe', price: '€ 3,00 je Eimer' },
      { item: 'Autoreifen', price: '€ 3,50 ohne Felge, € 7,00 mit Felge' },
      { item: 'Mopedreifen', price: '€ 1,50 ohne Felge, € 3,50 mit Felge' },
      { item: 'Gartenabfälle über 1 m³ pro Haushalt und Woche', price: '€ 10,00 je weiterem m³' },
    ],
    limits: 'Gartenabfälle max. 1 m³ pro Haushalt und Woche kostenlos.',
  }),
  hof('Egmating', 'wertstoffhof', 'Gemeinde Egmating', 'Münchener Straße, Egmating', 'fr 13:30-16:15; sa 09:00-11:45', 48.008114, 11.789881, {
    alt_hours: S('1. Mai bis 30. September (zusätzlich Mittwochabend)', 'mi 18:00-19:00; fr 13:30-16:15; sa 09:00-11:45', { from: '05-01', to: '09-30' }), phone: '08093 909742',
    fees: [{ item: 'Bauschutt', price: '€ 0,30 pro 10 Liter' }, { item: 'Sperrmüll', price: '€ 0,50 pro kg' }],
  }),
  hof('Emmering', 'pfarrbach', 'Gemeinde Emmering', 'Am Pfarrbach 2a, Emmering', '', 47.99632, 12.054397, {
    alt_hours: S('April bis Oktober', 'sa 09:00-12:00', so), phone: '08092 8194-55',
    rules: [R('sa 09:00-12:00', { nth: [1], period: wi, label: 'November bis März' })],
    hours_note: 'November bis März nur am ersten Samstag im Monat (9–12 Uhr); April bis Oktober jeden Samstag.',
    fees: [{ item: 'Sperrmüll (nur Kleinstmengen)', price: '€ 50,00 je m³' }],
  }),
  hof('Forstinning', 'wertstoffhof', 'Gemeinde Forstinning', 'Straßhamer Str. 5, Forstinning', 'di,fr 14:00-17:00; sa 10:00-15:00', 48.172262, 11.917239, {
    alt_hours: S('April bis Oktober', 'di,fr 14:00-18:00; sa 10:00-16:00', so), phone: '08121 9309-98',
    fees: [{ item: 'Bauschutt (kleine Mengen)', price: '€ 0,50 pro 10 Liter' }],
  }),
  hof('Frauenneuharting', 'wertstoffhof', 'Gemeinde Frauenneuharting', 'Haus 2, Frauenneuharting', 'fr 13:00-15:00; sa 10:00-12:00', 48.034542, 12.044821, { phone: '08092 8194-55' }),
  hof('Glonn', 'wertstoffhof', 'Markt Glonn', 'Haslacher Str. bei Kläranlage, Glonn', 'do,fr 15:00-18:00; sa 09:00-12:00', 47.982489, 11.873399, {
    alt_hours: S('April bis November', 'mo 15:00-18:00; mi-fr 15:00-18:00; sa 09:00-12:00', { from: '04-01', to: '11-30' }), phone: '08093 909742',
    checked_at: '2026-12-18',
    fees: [{ item: 'Bauschutt', price: '€ 0,25 pro 10 Liter' }, { item: 'Sperrmüll', price: '€ 0,50 pro kg' }],
  }),
  hof('Grafing b. München', 'jahnstrasse', 'Stadt Grafing', 'Jahnstraße 16, Grafing', 'mo,di,do,fr 09:00-12:00,13:00-17:00; mi 09:00-12:00; sa 08:00-16:00', 48.044848, 11.959481, {
    title: 'Grafing', phone: '08092 703-4121',
    fees: [{ item: 'Sperrmüll', price: '€ 0,40 pro kg' }, { item: 'Altholz', price: '€ 0,20 pro kg' }, { item: 'Bauschutt', price: '€ 43,00 pro m³' }],
    checked_at: '2026-12-18',
    verify: '[quelle] Di/Mi: AWIDO-Portal und Stadt-Meldung (grafing.de, Archiv 2026) Di 9–12 und 13–17, Mi 9–12 Uhr; Wertstoffhof-Seite der Stadt Grafing nur Di 9–12, Mittwoch nicht genannt. Freitag 13–17 Uhr bestätigt.',
  }),
  hof('Hohenlinden', 'wertstoffhof', 'Gemeinde Hohenlinden', 'Josef-Neumeier-Str. 8, Hohenlinden', 'fr 14:00-17:00; sa 09:00-12:00', 48.158247, 11.988635, {
    alt_hours: S('Mai bis Oktober', 'mi 18:00-19:00; fr 14:00-17:00; sa 09:00-12:00', { from: '05-01', to: '10-31' }), phone: '08124 5312-13',
    fees: [
      { item: 'Sperrmüll', price: '€ 5,00 je angefangene 10 kg' },
      { item: 'Holz behandelt', price: '€ 3,00 je angefangene 10 kg' },
      { item: 'Holz unbehandelt', price: '€ 1,00 je angefangene 10 kg' },
      { item: 'Bauschutt (Kleinmengen)', price: 'kostenlos' },
    ],
    notes: ['Container für Papier, Glas, Altkleider und Altschuhe sind auch außerhalb der Öffnungszeiten zugänglich (Einwurfzeiten wie bei Wertstoffinseln).'],
  }),
  hof('Kirchseeon', 'st-coloman-strasse', 'Markt Kirchseeon', 'St.-Coloman-Str. 29, Kirchseeon', 'mo,mi 16:00-18:00; fr 15:00-18:00; sa 09:00-12:00', 48.06927, 11.90817, {
    alt_hours: S('März bis November', 'mo,mi 16:00-18:00; fr 15:00-19:00; sa 09:00-14:00', { from: '03-01', to: '11-30' }), phone: '08091 552-36; 08091 5381264 (während der Öffnungszeiten)',
    fees: [
      { item: 'Sperrmüll und Altholz', price: '€ 0,30 pro angefangenes kg; unter 8 kg Mindestgebühr € 2,00' },
      { item: 'Bauschutt', price: '€ 0,50 pro 10-Liter-Eimer' },
      { item: 'Restmüllsack', price: '€ 11,17 pro Stück' },
    ],
  }),
  hof('Markt Schwaben', 'am-elberg', 'Markt Schwaben', 'Am Elberg 8, Markt Schwaben', 'mo,do,fr 13:00-17:00; mi,sa 08:00-12:00,13:00-17:00', 48.189006, 11.853883, {
    phone: '08121 418361', hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung bzw. vor der Mittagspause. Dienstags geschlossen.',
    limits: 'Nur haushaltsübliche Mengen.',
    fees: [
      { item: 'Bauschutt', price: '€ 0,60 pro kg' }, { item: 'Flachglas', price: '€ 0,60 pro kg' },
      { item: 'Sperrmüll', price: '€ 0,90 pro kg' }, { item: 'Altholz', price: '€ 0,50 pro kg' },
      { item: 'Autoreifen', price: '€ 7,50 ohne Felge, € 8,00 mit Felge' },
    ],
  }),
  hof('Moosach', 'grafinger-strasse', 'Gemeinde Moosach', 'Grafingerstraße 18b, Moosach', 'fr 15:00-17:00; sa 09:30-11:30', 48.033151, 11.884504, {
    phone: '08093 909742', fees: [{ item: 'Sperrmüll', price: '€ 0,50 pro kg' }],
  }),
  hof('Oberpframmern', 'birkenstrasse', 'Gemeinde Oberpframmern', 'Birkenstraße 3, Oberpframmern', 'fr 14:30-16:30; sa 10:00-12:00', 48.022355, 11.808217, {
    alt_hours: S('April bis Oktober', 'mi 16:00-18:00; fr 15:00-18:00; sa 10:00-12:00', so), phone: '08093 909742',
    fees: [{ item: 'Sperrmüll', price: '€ 0,50 pro kg' }, { item: 'Holz', price: '€ 0,50 pro kg' }, { item: 'Bauschutt', price: '€ 0,25 pro 10 Liter' }],
  }),
  hof('Vaterstetten', 'parsdorf', 'Gemeinde Vaterstetten', 'Heimstettener Straße, Parsdorf', 'di,do 15:00-18:00; sa 09:00-12:00', 48.143904, 11.78708, {
    title: 'Parsdorf', district: 'Parsdorf', phone: '08106 383-150/-155',
    fees: [
      { item: 'Sperrmüll', price: '€ 10,00 pro ⅛ m³; € 20,00 pro ¼ m³' },
      { item: 'Holz (innen/außen)', price: '€ 10,00 pro ⅛ m³' },
      { item: 'Bauschutt', price: '€ 5,00 bis 1 m³' },
    ],
  }),
  hof('Pliening', 'geltinger-strasse', 'Gemeinde Pliening', 'Geltinger Straße 31, Pliening', 'di 14:00-19:00; do 15:00-19:00; sa 09:00-13:00', 48.196081, 11.8031, {
    phone: '08121 793-13', fees: [{ item: 'Sperrmüll', price: '€ 0,40 pro kg' }],
  }),
  hof('Poing', 'gruber-strasse', 'Gemeinde Poing', 'Gruber Str. 57, Poing', 'mo-do 09:00-12:00,15:00-18:00; fr-sa 09:00-18:00', 48.170444, 11.803944, {
    alt_hours: S('April bis Oktober (Sommerzeit)', 'mo-do 09:00-12:00,16:00-18:00; fr 09:00-12:00,13:00-18:00; sa 09:00-18:00', so), phone: '08121 9794350',
    access: 'Nur für Poinger Bewohner (auch Mieter, Pächter und Grundstückseigentümer in Poing).',
    fees: [
      { item: 'Autoreifen', price: '€ 4,00 mit Felge, € 3,00 ohne Felge' },
      { item: 'Holz', price: '€ 2,20 je angefangene 8 kg' },
      { item: 'Sperrmüll', price: '€ 2,90 je angefangene 5 kg' },
      { item: 'Bauschutt', price: '€ 1,00 pro Eimer; € 5,00 pro Schubkarre; € 15,00 pro Pkw-Anhänger' },
    ],
  }),
  hof('Steinhöring', 'wertstoffhof', 'Gemeinde Steinhöring', 'Hohenlindener Straße 2 (zwischen Bauhof/Feuerwehrhaus und Kläranlage), Steinhöring', 'di,do 15:30-17:30; sa 09:00-12:00', 48.085499, 12.036799, {
    alt_hours: [
      { label: 'März', hours: H('di,do 15:30-18:00; sa 09:00-12:00'), period: { from: '03-01', to: '03-31' } },
      { label: 'April bis Oktober', hours: H('di,do 15:30-18:00; sa 09:00-13:00'), period: so },
    ],
    phone: '08094 9092-11',
    fees: [
      { item: 'Sperrmüll (holzartig)', price: '€ 0,30 pro kg' }, { item: 'Holz', price: '€ 0,30 pro kg' },
      { item: 'Bauschutt (10-Liter-Eimer)', price: '€ 0,30 pro kg' }, { item: 'Pfand Öli-Eimer', price: '€ 2,00' },
    ],
  }),
  hof('Vaterstetten', 'foehrenweg', 'Gemeinde Vaterstetten', 'Föhrenweg, Vaterstetten', 'mo,mi,fr 08:00-12:00,13:00-18:00; sa 08:00-13:00', 48.115806, 11.770421, {
    phone: '08106 383-150/-155',
    fees: [
      { item: 'Sperrmüll', price: '€ 10,00 pro ⅛ m³; € 20,00 pro ¼ m³' },
      { item: 'Holz (innen/außen)', price: '€ 10,00 pro ⅛ m³' },
      { item: 'Bauschutt', price: '€ 5,00 je angefangenes ⅛ m³' },
    ],
  }),
  hof('Zorneding', 'am-sportpark', 'Gemeinde Zorneding', 'Am Sportpark 3, 85604 Zorneding', 'mo,mi 13:00-17:00; sa 08:00-13:00', 48.078129, 11.829392, {
    alt_hours: S('April bis Oktober', 'mo,mi 13:00-18:00; sa 08:00-13:00', so), phone: '08106 384-62',
    hours_note: 'Kostenpflichtige Abfälle nur bis 15 Minuten vor Schließung.',
    fees: [
      { item: 'Sperrmüll', price: '€ 1,75 bis 5 kg, jedes weitere angefangene kg € 0,35' },
      { item: 'Holz Kategorie I–III', price: '€ 0,80 je angefangene 5 kg' },
      { item: 'Holz Kategorie IV', price: '€ 1,00 je angefangene 5 kg' },
      { item: 'Kontaminierter Bauschutt', price: '€ 0,70 pro 10-Liter-Eimer; mehr als 12 Eimer bis ½ m³ € 8,50' },
    ],
  }),
  L({
    kreis: '09175', city: 'Ebersberg', site: 'an-der-schafweide', name: 'Entsorgungszentrum An der Schafweide', operator: 'AVIVE KU (Landkreis Ebersberg)',
    address: 'An der Schafweide 2, 85560 Ebersberg', hours: H('mo-fr 07:00-15:00'), appointment: 'none', phone: '08092 823 244',
    access: 'Für Privathaushalte und Kleingewerbe.', payment: 'EC-Karte oder SEPA-Lastschriftmandat',
    hazardous: false,
    notes: ['Zentrale Umladestation; Annahme von Restmüll, Sperrmüll, Wertstoffen (Papier, Verpackungen, Glas, Metall, Holz A I–A III), E-Schrott, Batterien, Asbest und KMF.'],
    fees: [
      { item: 'Sperrmüll / Restmüll', price: '€ 276,00 pro t; unter 50 kg € 10,00 pauschal' },
      { item: 'Holz (A I – A III)', price: '€ 148,27 pro t; unter 50 kg € 10,00 pauschal' },
      { item: 'Asbest', price: '€ 398,00 pro t; unter 50 kg € 12,00 pauschal' },
      { item: 'Mineralfaser (KMF)', price: '€ 1.153,00 pro t; unter 50 kg € 20,00 pauschal' },
      { item: 'Big Bag groß / klein / KMF', price: '€ 9,00 / € 6,00 / € 3,00 pro Stück' },
    ],
    fees_source_url: 'https://avive-ebe.de/entsorgungszentrum-a-d-schafsweide/',
    source_url: 'https://avive-ebe.de/entsorgungszentrum-a-d-schafsweide/',
  }),
];
// Round 8 (2026-12-18): accepted fractions per Hof from the AVIVE Wertstoffhof list (AWIDO portal, "Angenommen wird"; prices there stay in fees).
// The list gives no limits, payment, holiday rules or exceptions; those are marked as checked-not-published.
const AWIDO = 'https://portal.awido.de/Customer/ebe/v3/recycling.aspx?category=ab5d9fd4-eced-49fe-991c-8d8c9274586d';
const ACC = {
  'Anzing': ['grof-restafval', 'hout', 'puin', 'metaal', 'textiel', 'pmd', 'cd', 'batterijen', 'elektrisch', 'glas', 'kurk', 'folie', 'piepschuim', 'cartridges', 'lampen', 'papier'],
  'Aßling': ['grof-restafval', 'hout', 'metaal', 'elektrisch', 'batterijen', 'cd', 'frituurvet', 'pmd', 'papier', 'puin', 'cartridges'],
  'Baiern': ['metaal', 'papier', 'glas', 'elektrisch', 'cd', 'lampen', 'grof-restafval'],
  'Bruck': ['metaal', 'elektrisch', 'cd', 'lampen', 'puin', 'tuinafval', 'batterijen', 'grof-restafval', 'hout'],
  'Ebersberg': ['metaal', 'papier', 'harde-kunststof', 'glas', 'batterijen', 'vlakglas', 'textiel', 'cd', 'pmd', 'frituurvet', 'kurk', 'elektrisch', 'lampen', 'cartridges', 'banden', 'tuinafval', 'puin', 'grof-restafval', 'hout'],
  'Egmating': ['metaal', 'tuinafval', 'papier', 'puin', 'batterijen', 'textiel', 'elektrisch', 'cd', 'lampen', 'grof-restafval', 'hout'],
  'Emmering': ['grof-restafval', 'hout', 'metaal', 'elektrisch'],
  'Forstinning': ['grof-restafval', 'hout', 'papier', 'glas', 'batterijen', 'metaal', 'puin', 'elektrisch', 'lampen', 'tuinafval', 'textiel', 'kurk', 'cd', 'cartridges', 'piepschuim'],
  'Frauenneuharting': ['tuinafval', 'piepschuim', 'metaal'],
  'Glonn': ['metaal', 'tuinafval', 'papier', 'puin', 'batterijen', 'textiel', 'elektrisch', 'cd', 'lampen', 'grof-restafval', 'hout', 'frituurvet', 'vlakglas'],
  'Grafing b. München|jahnstrasse': ['grof-restafval', 'hout', 'puin', 'metaal', 'tuinafval', 'papier', 'glas', 'vlakglas', 'pmd', 'batterijen', 'elektrisch', 'lampen', 'textiel', 'kurk', 'cd', 'piepschuim', 'cartridges', 'frituurvet'],
  'Hohenlinden': ['papier', 'glas', 'textiel', 'batterijen', 'metaal', 'tuinafval', 'puin', 'elektrisch', 'kurk', 'piepschuim', 'lampen', 'frituurvet', 'cd', 'grof-restafval', 'hout'],
  'Kirchseeon': ['tuinafval', 'metaal', 'papier', 'hout', 'grof-restafval', 'batterijen', 'cd', 'kurk', 'glas', 'frituurvet', 'elektrisch', 'puin', 'harde-kunststof', 'textiel', 'pmd', 'piepschuim', 'kringloop', 'cartridges'],
  'Markt Schwaben': ['elektrisch', 'puin', 'vlakglas', 'glas', 'metaal', 'grof-restafval', 'hout', 'frituurvet', 'textiel', 'tuinafval', 'harde-kunststof', 'kurk', 'cd', 'banden', 'papier', 'pmd', 'batterijen', 'cartridges', 'lampen'],
  'Moosach': ['metaal', 'tuinafval', 'papier', 'batterijen', 'textiel', 'elektrisch', 'cd', 'lampen', 'grof-restafval', 'hout'],
  'Oberpframmern': ['metaal', 'tuinafval', 'papier', 'batterijen', 'textiel', 'elektrisch', 'cd', 'cartridges', 'piepschuim', 'frituurvet', 'lampen', 'grof-restafval', 'hout', 'puin'],
  'Vaterstetten|parsdorf': ['glas', 'metaal', 'batterijen', 'textiel', 'puin', 'cd', 'elektrisch', 'lampen', 'vlakglas', 'tuinafval', 'hout', 'papier', 'kurk', 'pmd', 'mineralwolle', 'gips', 'grof-restafval', 'cartridges'],
  'Pliening': ['metaal', 'tuinafval', 'papier', 'glas', 'pmd', 'batterijen', 'textiel', 'puin', 'hout', 'elektrisch', 'kurk', 'cd', 'cartridges', 'lampen', 'harde-kunststof'],
  'Poing': ['metaal', 'tuinafval', 'papier', 'glas', 'elektrisch', 'lampen', 'batterijen', 'kurk', 'textiel', 'banden', 'cd', 'cartridges', 'pmd', 'hout', 'grof-restafval', 'puin'],
  'Steinhöring': ['grof-restafval', 'hout', 'metaal', 'puin', 'papier', 'tuinafval', 'piepschuim', 'elektrisch', 'cd', 'kurk', 'batterijen', 'frituurvet'],
  'Vaterstetten|foehrenweg': ['glas', 'metaal', 'batterijen', 'puin', 'cd', 'elektrisch', 'lampen', 'vlakglas', 'tuinafval', 'hout', 'papier', 'kurk', 'pmd', 'mineralwolle', 'gips', 'grof-restafval', 'cartridges'],
  'Zorneding': ['papier', 'glas', 'metaal', 'batterijen', 'pmd', 'piepschuim', 'kurk', 'textiel', 'tuinafval', 'cd', 'cartridges', 'elektrisch', 'grof-restafval', 'hout', 'puin'],
};
const NOTE = { 'Emmering|pfarrbach': { 'grof-restafval': 'nur Kleinstmengen' } };
const SCHAFWEIDE = ['grof-restafval', 'restafval', 'papier', 'pmd', 'glas', 'metaal', 'hout', 'elektrisch', 'batterijen', 'asbest', 'mineralwolle'];
export default LIST.map((r) => {
  const key = r.city + '|' + r.site;
  const own = r.site === 'an-der-schafweide' ? null : ACC[key] || ACC[r.city];
  const keys = own || (r.site === 'an-der-schafweide' ? SCHAFWEIDE : null);
  if (!keys) throw new Error('no accepts for ' + key);
  const acc = A(Object.fromEntries(keys.map((k) => [k, (NOTE[key] || {})[k] || ''])));
  const none = ['limits', 'payment', 'fees'].filter((k) => !(Array.isArray(r[k]) ? r[k].length : r[k]));
  return { ...r, accepts: acc, accepts_source_url: own ? AWIDO : r.source_url, checked_at: '2026-12-18', none: [...none, 'exceptions', 'holidays'] };
});
