import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.landkreis-aschaffenburg.de/Entsorgungseinrichtungen';

const AWIDO = 'https://awido.cubefour.de/Customer/lra-ab/v3/Recycling.aspx?map=show&category=ab5d9fd4-eced-49fe-991c-8d8c9274586d,e8a6d824-b0eb-442f-af4b-5602c48bc46c,66ae9fd5-e0fc-4d36-8b67-1f827b68e7a3,eb80aebd-e99d-44c9-b8ba-e74e4d41dbe8,c7e5cd6f-46b8-455c-a351-109625bea412,52ae7a48-63a8-46e0-bbdc-324015e8806f';
const preise = 'https://www.landkreis-aschaffenburg.de/loadDocument.phtml?FID=3984.2693.1&Ext=PDF';
const wegweiser = 'https://www.landkreis-aschaffenburg.de/loadDocument.phtml?FID=3984.2946.1&Ext=PDF';
// Wegweiser Entsorgung (Landkreis): what the gemeindliche Recyclinghöfe take, free of charge.
const accG = A({
  papier: '', metaal: 'Metall und Dosen', hout: '', elektrisch: 'nur Elektrokleingeräte', cartridges: 'Toner', cd: 'CDs, DVDs', kurk: '', puin: 'Steine, Fliesen, Beton in haushaltsüblichen Mengen',
  piepschuim: 'weißes Verpackungsstyropor', glas: '',
});
// Gemeindliche Recyclinghöfe: names/addresses from the Landkreis table "Gemeindliche Entsorgungseinrichtungen" on the
// Entsorgungseinrichtungen page; hours from the AWIDO widget embedded on the same page.
const G = (city, site, address, hours, o = {}) => L({
  kreis: '09671', city, site, name: `Recyclinghof ${o.nameCity || city}`, operator: o.operator || `Gemeinde ${o.nameCity || city}`,
  address, hours: H(hours), appointment: 'none', checked_at: '2026-12-18', source_url: AWIDO,
  accepts: accG, accepts_source_url: wegweiser, fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }], fees_source_url: wegweiser,
  limits: 'Nur haushaltsübliche Mengen.', phone: '06021 394-7422', not_accepted: ['restafval', 'grof-restafval'],
  none: ['payment', 'access', 'exceptions', 'holidays'],
  ...Object.fromEntries(Object.entries(o).filter(([k]) => !['nameCity', 'operator'].includes(k))),
});
const P = (label, hours, from, to) => ({ label, hours: H(hours), period: { from, to } });
const gemeinde = [
  G('Alzenau', 'alzenau', 'Brentanostraße 4, 63755 Alzenau', 'di 14:00-17:00; mi 09:00-12:00; fr 13:00-17:00; sa 09:00-14:00', { operator: 'Stadt Alzenau' }),
  G('Bessenbach', 'bessenbach', 'Ludwig-Straub-Straße 9, 63856 Bessenbach', 'di 15:00-17:00; fr 13:00-17:00; sa 09:00-14:00'),
  G('Dammbach', 'dammbach', 'Taubendelle 7, 63874 Dammbach', 'mi 18:00-20:00; sa 09:00-12:00',
    { alt_hours: [P('November bis März', 'sa 09:00-13:00', '11-01', '03-31')] }),
  G('Geiselbach', 'geiselbach', 'Am Sportplatz 10 (Gewerbegebiet Birkenhainer Straße), 63826 Geiselbach', 'fr 16:00-18:00; sa 09:00-14:00',
    { alt_hours: [P('November bis Februar', 'sa 09:00-14:00', '11-01', '02-29')], checked_at: '2026-12-18',
      verify: '[quelle] Freitag März–Oktober: AWIDO-Widget des Landkreises 16–18 Uhr, Gemeinde Geiselbach (geiselbach.de, Recyclinghof) 15–17 Uhr.' }),
  G('Glattbach', 'glattbach', 'Wiesengrund 3, 63864 Glattbach', 'mo 16:00-19:00; sa 10:00-14:00',
    { alt_hours: [P('November bis März', 'mo 16:00-18:00; sa 10:00-13:00', '11-01', '03-31')] }),
  G('Goldbach', 'goldbach', 'An der Lache 103, 63773 Goldbach', 'mo 15:00-18:00; do 15:00-18:00; sa 10:00-14:00',
    { alt_hours: [P('November bis März', 'do 13:00-17:00; sa 10:00-14:00', '11-01', '03-31')] }),
  G('Großostheim', 'grossostheim', 'Zufahrt über Kreisverkehr am Flugplatz (800 m ausgeschilderte Zufahrtstraße), 63762 Großostheim-Ringheim', 'mo 14:00-17:00; mi 14:00-18:00; fr 14:00-17:00; sa 09:00-14:00',
    { district: 'Ringheim', alt_hours: [P('1. November bis 13. März', 'mo,mi,fr 14:00-16:30; sa 09:00-13:30', '11-01', '03-13')] }),
  G('Haibach', 'haibach', 'Floriansweg 4, 63808 Haibach', 'di 15:00-18:00; fr 15:00-18:00; sa 10:00-15:00',
    { alt_hours: [P('November', 'di 13:00-16:00; fr 10:00-16:00; sa 10:00-15:00', '11-01', '11-30'), P('Dezember bis März', 'fr 10:00-14:00; sa 10:00-14:00', '12-01', '03-31')] }),
  G('Heigenbrücken', 'heigenbruecken', 'Bergstraße, 63869 Heigenbrücken', 'sa 12:00-16:00'),
  G('Heimbuchenthal', 'heimbuchenthal', 'Kreuzdelle 38, 63872 Heimbuchenthal', 'sa 08:00-12:00',
    { hours_note: 'Im Sommer 2026 zusätzlich an einzelnen Mittwochen 18–20 Uhr (Termine im AWIDO-Kalender).' }),
  G('Heinrichsthal', 'heinrichsthal', 'Ehemalige Kläranlage, 63871 Heinrichsthal', 'sa 12:30-16:30'),
  G('Hösbach', 'hoesbach', 'Siemensstraße 14, 63768 Hösbach', 'mi 16:00-18:30; fr 12:30-17:30; sa 10:00-15:00',
    { alt_hours: [P('November bis März', 'mi 16:00-18:30; fr 12:30-17:30; sa 10:00-14:00', '11-01', '03-31')] }),
  G('Johannesberg', 'johannesberg', 'Seestraße 1b, 63867 Johannesberg', 'do 16:00-19:00; sa 09:00-12:00', { district: 'Oberafferbach' }),
  G('Kahl a. Main', 'kahl', 'Am Christener See 4, 63796 Kahl am Main', 'mi 15:30-20:00; sa 09:00-14:30', { nameCity: 'Kahl', notes: ['Am Bauhof.'] }),
  G('Karlstein a. Main', 'karlstein', 'Leischesweg (neben dem Bauhof), 63791 Karlstein', 'mi 13:00-18:00; sa 10:00-16:00',
    { nameCity: 'Karlstein', district: 'Großwelzheim',
      alt_hours: [P('März', 'mi 12:00-16:30; sa 10:00-16:00', '03-01', '03-31'), P('November bis Februar', 'mi 12:00-16:30; sa 10:00-15:00', '11-01', '02-29')] }),
  G('Kleinkahl', 'kleinkahl', 'Mühlgasse, 63828 Kleinkahl', 'mo 17:30-19:00; sa 10:30-14:00'),
  G('Kleinostheim', 'kleinostheim', 'Sport- und Freizeitgelände Birkenseeweg, 63801 Kleinostheim', 'mi 16:00-18:00; fr 14:00-17:00; sa 09:00-14:00',
    { alt_hours: [P('November bis März', 'fr 14:00-17:00; sa 09:00-14:00', '11-01', '03-31')] }),
  G('Krombach', 'krombach', 'Schöllkrippener Straße, 63829 Krombach', 'di 16:00-18:00; sa 09:00-14:00', { notes: ['Recyclinghof und Grünabfallplatz.'] }),
  G('Laufach', 'laufach', 'Dorfwiese, 63846 Laufach', 'mi 14:00-18:00; sa 09:00-13:00',
    { alt_hours: [P('November bis März', 'mi 13:00-17:00; sa 09:00-13:00', '11-01', '03-31')] }),
  G('Mainaschaff', 'mainaschaff', 'Hauptstraße 200, 63814 Mainaschaff', 'mo 14:00-17:00; fr 14:00-17:00; sa 10:00-14:00'),
  G('Mespelbrunn', 'mespelbrunn', 'Elsavastraße 60, 63875 Mespelbrunn', 'do 17:00-19:00; sa 09:00-13:00',
    { alt_hours: [P('Oktober', 'do 16:00-18:00; sa 09:00-13:00', '10-01', '10-31'), P('November bis März', 'sa 09:00-13:00', '11-01', '03-31')] }),
  G('Mömbris', 'moembris', 'Klingerstraße 3, 63776 Mömbris', 'mi 12:00-17:00; fr 12:00-17:00; sa 08:00-13:00'),
  G('Rothenbuch', 'rothenbuch', 'Lichtenauer Weg, 63860 Rothenbuch', 'mi 16:00-18:00; sa 10:00-13:00',
    { alt_hours: [P('November', 'mi 15:30-17:00; sa 10:00-13:00', '11-01', '11-30'), P('Dezember bis März', 'mi 16:00-17:00; sa 10:00-13:00', '12-01', '03-31')] }),
  G('Sailauf', 'sailauf', 'Am Hartsteinwerk, 63877 Sailauf', 'mi 14:00-18:00; sa 09:00-15:00',
    { alt_hours: [P('November bis März', 'mi 14:00-16:00; sa 09:00-13:00', '11-01', '03-31')] }),
  G('Schöllkrippen', 'schoellkrippen', 'Gewerbepark Ernstkirchen, 63825 Schöllkrippen', 'di 16:30-18:00; fr 14:00-17:00; sa 09:00-12:30'),
  G('Waldaschaff', 'waldaschaff', 'Verlängerung Brückenstraße, 63857 Waldaschaff', 'mi 14:00-18:00; sa 09:00-12:00',
    { alt_hours: [P('Dezember bis Februar', 'mi 14:00-17:00; sa 09:00-12:00', '12-01', '02-29')] }),
  G('Weibersbrunn', 'weibersbrunn', 'Am Steinberg, 63879 Weibersbrunn', 'mi 17:00-19:00; sa 09:00-13:00',
    { alt_hours: [P('November bis März', 'sa 09:00-13:00', '11-01', '03-31')] }),
  G('Westerngrund', 'westerngrund', 'Waldstraße, 63825 Westerngrund', 'mi 17:00-19:00; sa 12:00-15:00'),
  G('Wiesen', 'wiesen', 'Im Gewerbegebiet, 63831 Wiesen', 'sa 12:00-16:00'),
];
export default [
  L({
    kreis: '09671', city: 'Aschaffenburg', district: 'Nilkheim', site: 'kreisrecyclinghof', name: 'Kreisrecyclinghof Aschaffenburg',
    operator: 'Landkreis Aschaffenburg', address: 'Obernburgerstraße 25, 63741 Aschaffenburg-Nilkheim',
    hours: H('mo-fr 08:00-16:30; sa 08:00-13:00'),
    appointment: 'required', appointment_url: 'https://www.terminland.de/kreisrecyclinghof-ab/',
    appointment_note: 'Anlieferung nur mit Termin: online oder telefonisch (0 60 21 - 394 7471, Mo–Fr 10–12 Uhr).',
    access: 'Nur für Bürgerinnen und Bürger des Landkreises Aschaffenburg.',
    phone: '0 60 21 - 394 7474',
    hazardous: true,
    fees: [
      { item: 'Altmetall, Altpapier, Verkaufsverpackungen', price: 'kostenlos' },
      { item: 'Altholz A I–A III und A IV', price: 'je 1 m³ frei, darüber je m³ (Preisliste)' },
      { item: 'Grünabfälle', price: '2 m³ frei, darüber je m³ (Preisliste)' },
      { item: 'Bauschutt', price: '0,5 m³ frei, darüber je m³ (Preisliste)' },
      { item: 'Schadstoffe', price: '0,25 m³ frei' },
      { item: 'Restmüll, Sperrmüll (unter 200 kg)', price: 'Pkw-Kofferraum € 19,50; Kombi-Kofferraum € 39,00 oder € 52,00 pro m³' },
      { item: 'Restmüll, Sperrmüll (über 200 kg)', price: '€ 260,00 pro Tonne' },
      { item: 'Asbesthaltige Abfälle', price: '€ 6,80 pro m² bzw. € 335,90 pro Tonne' },
    ],
    fees_source_url: preise,
    accepts: A({
      hout: 'A I–A III: 1 m³ frei, dann € 27,00 /m³ (max. 2 m³)', 'c-hout': 'A IV: 1 m³ frei, dann € 80,00 /m³ (max. 2 m³)', metaal: 'kostenlos, auch Kabelreste', papier: 'kostenlos', glas: 'kostenlos',
      altolie: '€ 2,00 pro Liter, max. 20 Liter', banden: 'max. 8 Stück', textiel: 'kostenlos', puin: '0,5 m³ frei, dann € 60,00 /m³ (max. 1 m³)', cd: '', elektrisch: 'kostenlos', lampen: 'Energiesparlampen, Leuchtstoffröhren',
      grond: 'unbelastet, € 35,00 /m³ (max. 5 m³)', vlakglas: 'Fenster/Flachglas 2 m² bzw. 2 Stück frei, dann € 10,00 /m²', tuinafval: '2 m³ frei, dann € 15,00 /m³', cartridges: '', batterijen: 'auch Kfz-Batterien',
      kurk: 'unbehandelt', kca: '0,25 m³ frei, dann € 2,00 pro Liter', frituurvet: 'Speisefett', piepschuim: 'Verpackungsstyropor kostenlos; Baustyropor € 3,50 pro 100 Liter', pmd: 'Gelber Sack',
      restafval: 'Pkw-Kofferraum € 19,50, Kombi € 39,00 oder € 52,00 /m³', 'grof-restafval': 'wie Restmüll', 'bouw-sloopafval': '€ 260,00 /t', gips: 'Rigips € 8,00 pro 100 Liter',
      asbest: 'nur verpackte Kleinmengen mit Anlieferschein; € 6,80 /m² bzw. € 335,90 /t', mineralwolle: '€ 8,70 (leicht) bzw. € 17,50 (schwer) pro 100 Liter',
    }),
    accepts_source_url: preise, checked_at: '2026-12-18',
    limits: 'Freimengen gelten pro angeschlossenem Haushalt und jeweils für ein halbes Jahr; nur haushaltsübliche Mengen.',
    exceptions: X({ '2026-12-08': 0 }), exceptions_source_url: src, none: ['payment', 'holidays', 'exceptions'],
    source_url: src,
  }),
  ...gemeinde,
];
