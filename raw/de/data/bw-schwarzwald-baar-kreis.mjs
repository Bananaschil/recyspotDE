import { H, X, L, R, A } from '../lib.mjs';
// Source: Abfallkalender 2026 des Landkreises (Ausgaben Ost und West), Seiten "Adressen und Öffnungszeiten".
const ost = 'https://www.lrasbk.de/media/custom/2961_9452_1.PDF';
const west = 'https://www.guetenbach.de/fileadmin/Dateien/Abfallkalender_Ausgabe_West_2026.pdf';
const sperr = 'https://www.lrasbk.de/media/custom/2961_822_1.PDF';
const k27o = 'https://www.lrasbk.de/media/custom/2961_10230_1.PDF?1793954545';
const k27w = 'https://www.lrasbk.de/media/custom/2961_10233_1.PDF?1793954994';
const palRZ = 'https://www.lrasbk.de/media/custom/2961_1667_1.PDF';
const palWH = 'https://www.lrasbk.de/media/custom/2961_1668_1.PDF';
const palPlus = 'https://www.lrasbk.de/media/custom/2961_7149_1.PDF';
const feePlus = 'https://www.lrasbk.de/media/custom/2961_7009_1.PDF';
const feeTun = 'https://www.lrasbk.de/media/custom/2961_937_1.PDF';
// Annahmepaletten (ab 01.01.2026, Stand 29.01.2026)
const WH_ACC = {
  textiel: 'tragfähige Kleidung in Säcken', glas: 'nach Farben getrennt', batterijen: 'Haushalts- und Lithiumbatterien; keine Autobatterien, keine E-Bike-Akkus',
  kurk: 'nur Flaschenkorken', cd: 'ohne Hüllen', cartridges: '', frituurvet: 'Speiseöle und -fette', metaal: 'max. 1 m³',
  elektrisch: 'nur Kleingeräte (4-5 Stück), keine Bildschirme', lampen: 'Energiesparlampen max. 10 Stück, keine Leuchtstoffröhren', papier: 'max. 1 m³',
  hout: 'Altholz innen und außen, zerkleinert, max. 1 m³', 'c-hout': 'Altholz außen (behandelt), max. 1 m³', tuinafval: 'max. 1 m³, Äste bis 20 cm',
};
const WH_NOT = ['koel-vries', 'vlakglas', 'pmd', 'banden', 'grof-restafval', 'puin', 'boomstronken'];
const RZ_ACC = {
  ...WH_ACC,
  elektrisch: 'auch Großgeräte, Bildschirme 1-2 Stück, Kleingeräte 4-5 Stück', 'koel-vries': '1-2 Stück', lampen: 'Leuchtstoffröhren und Energiesparlampen je max. 10 Stück',
  vlakglas: 'max. 5 Scheiben', pmd: 'Verkaufsverpackungen und gelbe Säcke, max. 1 m³', piepschuim: 'Verpackungsstyropor, kein Baustyropor',
  banden: 'Pkw/Motorrad 4,00 € ohne, 6,00 € mit Felge; Lkw 21,00/26,50 €; Traktor 42,00/48,00 €; Fahrrad 1,20 €',
};
const RZ_FEES = [
  { item: 'Wertstoffe, Elektrogeräte, Grüngut und Altholz in Haushaltsmengen', price: 'kostenlos' },
  { item: 'Pkw- und Motorradreifen ohne / mit Felge', price: '4,00 € / 6,00 € je Stück' },
  { item: 'Lkw-Reifen ohne / mit Felge', price: '21,00 € / 26,50 € je Stück' },
  { item: 'Traktorreifen ohne / mit Felge', price: '42,00 € / 48,00 € je Stück' },
  { item: 'Fahrradreifen, Schläuche', price: '1,20 € je Stück' },
  { item: 'Mehrbedarfssack Restmüll 70 l', price: '6,30 €' },
];
const R8 = { checked_at: '2026-12-18', access: 'Für Privathaushalte in haushaltsüblichen Mengen.', none: ['payment', 'holidays'] };
const common = {
  kreis: '08326', operator: 'Landratsamt Schwarzwald-Baar-Kreis, Amt für Abfallwirtschaft', appointment: 'none', phone: '07721 913-7555',
};
const rzEx = { exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-04': 0, '2027-02-09': 0 }) };
const RZ = (city, site, name, address, hours, src, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), source_url: src, ...rzEx, exceptions_source_url: src === ost ? k27o : k27w,
  notes: ['Recyclingzentrum des Landkreises; Weihnachtsbäume werden zu den üblichen Öffnungszeiten angenommen.'],
  accepts: A(RZ_ACC), accepts_source_url: palRZ, not_accepted: ['grof-restafval', 'puin', 'boomstronken'], hazardous: false,
  fees: RZ_FEES, fees_source_url: palRZ,
  limits: 'Je Wertstoff max. 1 m³ (Papier, Metall, Verpackungen, Altholz, Grüngut); Bildschirme, Kühlgeräte 1-2 Stück, Lampen max. 10 Stück.',
  ...R8, ...extra,
});
const summer = (h) => [{ label: '15. März bis 31. Oktober', hours: H(h), period: { from: '03-15', to: '10-31' } }];
const WH = (city, site, address, src, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${extra.label || city}`, address, source_url: src,
  hours: H('sa 10:00-13:00'), alt_hours: summer('mi 17:00-19:00; sa 09:00-13:00'),
  notes: ['Wertstoffhof des Landkreises; Weihnachtsbäume werden zu den üblichen Öffnungszeiten angenommen.'],
  accepts: A(WH_ACC), accepts_source_url: palWH, not_accepted: WH_NOT, hazardous: false,
  fees: [{ item: 'Alle angenommenen Wertstoffe', price: 'kostenlos' }], fees_source_url: palWH,
  limits: 'Je Wertstoff max. 1 m³; Elektrokleingeräte 4-5 Stück, Energiesparlampen max. 10 Stück.',
  ...R8, none: ['payment', 'exceptions', 'holidays'],
  ...extra, label: undefined,
});
const rzStd = 'di-do 13:00-19:00; sa 09:00-14:00';
export default [
  // Recyclingzentren
  RZ('Bad Dürrheim', 'recyclingzentrum', 'Recyclingzentrum Bad Dürrheim', 'An der alten B 27, Bad Dürrheim', 'mi 14:00-18:00; sa 09:00-14:00', ost),
  RZ('Blumberg', 'recyclingzentrum-zollhaus', 'Recyclingzentrum Blumberg-Zollhaus', 'Südwerk, Blumberg-Zollhaus', 'mi 14:00-18:00; sa 09:00-14:00', ost, { district: 'Zollhaus' }),
  RZ('Donaueschingen', 'recyclingzentrum', 'Recyclingzentrum Donaueschingen', 'Carl-Benz-Straße 3 (Zufahrt über Neberweg), Donaueschingen', 'di,do 14:00-19:00; sa 09:00-14:00', ost),
  RZ('Villingen-Schwenningen', 'recyclingzentrum-schwenningen', 'Recyclingzentrum Schwenningen', 'In Rammelswiesen 9 (an der Bahnlinie), Villingen-Schwenningen', rzStd, ost, { district: 'Schwenningen' }),
  RZ('Villingen-Schwenningen', 'recyclingzentrum-villingen', 'Recyclingzentrum Villingen', 'Am Krebsgraben (Einfahrt zwischen TÜV und Technologie-Park), Villingen-Schwenningen', rzStd, ost, { district: 'Villingen' }),
  RZ('Furtwangen im Schwarzwald', 'recyclingzentrum', 'Recyclingzentrum Furtwangen', 'Am Niegenhirschwald, Furtwangen', 'mi 16:00-19:00; sa 09:00-14:00', west),
  RZ('Schonach im Schwarzwald', 'recyclingzentrum', 'Recyclingzentrum Schonach', 'Untertalstraße, Schonach', 'sa 09:00-14:00', west, { alt_hours: summer('mi 16:00-19:00; sa 09:00-14:00') }),
  RZ('St. Georgen im Schwarzwald', 'recyclingzentrum', 'Recyclingzentrum St. Georgen', 'Bruderhausweg (hinter dem Bahnhof), St. Georgen', 'mi 14:00-18:00; sa 09:00-14:00', west),
  // Wertstoffhöfe Ost
  WH('Bad Dürrheim', 'oberbaldingen', 'An der Kreisstraße Richtung Öfingen, Bad Dürrheim-Oberbaldingen', ost, { district: 'Oberbaldingen', label: 'Bad Dürrheim-Oberbaldingen' }),
  WH('Bräunlingen', 'doegginger-strasse', 'Dögginger Straße/Habsburgerstraße (Ortsausgang), Bräunlingen', ost),
  WH('Brigachtal', 'schuetzenstrasse', 'Schützenstraße (am Steinbruch), Brigachtal', ost),
  WH('Dauchingen', 'haggasse', 'Haggasse (bei den Sportanlagen), Dauchingen', ost),
  WH('Donaueschingen', 'wolterdingen', 'Längefeld, Donaueschingen-Wolterdingen', ost, { district: 'Wolterdingen', label: 'Donaueschingen-Wolterdingen' }),
  WH('Niedereschach', 'johann-liesenberger-strasse', 'Johann-Liesenberger-Straße 6, Niedereschach', ost),
  WH('Tuningen', 'hochemminger-strasse', 'Hochemminger Straße, Tuningen', ost),
  // Wertstoffhöfe West
  WH('Gütenbach', 'ecklebuck', 'Auf der Erddeponie „Ecklebuck“, Gütenbach', west,
    { hours: H('sa 10:00-12:00'), alt_hours: summer('sa 09:00-12:00') }),
  WH('Königsfeld im Schwarzwald', 'erdmannsweiler', 'Bärweg (gegenüber Haus Nr. 17), Königsfeld-Erdmannsweiler', west, { district: 'Erdmannsweiler', label: 'Königsfeld-Erdmannsweiler' }),
  WH('Mönchweiler', 'obere-muehlenstrasse', 'Obere Mühlenstraße, Mönchweiler', west),
  WH('Schönwald im Schwarzwald', 'hoelltal', 'Hölltal 4 (Bleimatthof), Schönwald', west, { label: 'Schönwald' }),
  WH('Unterkirnach', 'kreisstrasse', 'An der Kreisstraße Richtung Vöhrenbach, Unterkirnach', west),
  WH('Vöhrenbach', 'schuetzenstrasse', 'Schützenstraße (hinter Gebäude Nr. 30), Vöhrenbach', west),
  // Sperrmüll-Annahme
  L({
    ...common, city: 'Hüfingen', site: 'wertstoffhof-plus', name: 'Wertstoffhof Plus Hüfingen', address: 'In den Riedwiesen 1 (in der Kompostanlage), 78183 Hüfingen',
    hours: H('fr 13:00-16:00; sa 07:30-13:00'),
    alt_hours: [{ label: 'März bis November', hours: H('fr 13:00-17:30; sa 07:30-13:00'), period: { from: '03-01', to: '11-30' } }],
    limits: 'Obergrenze 2,5 t oder 10 m³ je Anlieferung (Altholz, Sperrmüll, Bauschutt); Glas, Papier, Metall, Verpackungen max. 1 m³.',
    fees: [
      { item: 'Wertstoffe und Elektrogeräte aus Privathaushalten', price: 'kostenlos' },
      { item: 'Sperrmüll mit Sperrmüll-Anlieferschein', price: 'je Schein 200 kg frei' },
      { item: 'Sperrmüll ohne Anlieferschein', price: '266,90 €/t; unter 100 kg 21,30 €' },
      { item: 'Altholz A I-A III (privat)', price: 'unter 200 kg frei, sonst 86,50 €/t' },
      { item: 'Altholz A IV (privat)', price: 'unter 200 kg frei, sonst 170,30 €/t' },
      { item: 'Bauschutt zur Verwertung', price: '27,70 €/t; unter 100 kg 2,80 €' },
      { item: 'Unverwertbarer Bauschutt', price: '77,20 €/t; unter 100 kg 7,70 €' },
      { item: 'Grüngut aus Privathaushalten bis 150 kg', price: 'kostenlos' },
      { item: 'Baum- und Astschnitt / Grasschnitt, Laub, Heckenschnitt (über 150 kg)', price: '22,40 €/t / 31,10 €/t' },
      { item: 'Starkholz über 20 cm, Wurzelstöcke', price: '42,40 €/t' },
      { item: 'Reifen', price: 'wie Recyclingzentren (Pkw 4,00 € ohne Felge)' },
    ],
    fees_source_url: feePlus, fees_year: 2026,
    accepts: A({ ...RZ_ACC, batterijen: 'auch E-Bike-Akkus; keine Autobatterien', 'grof-restafval': 'mit Anlieferschein frei, sonst nach Gewicht', puin: 'Verwertung 27,70 €/t, Beseitigung 77,20 €/t', boomstronken: '42,40 €/t', gips: 'als Bauschutt zur Beseitigung' }),
    accepts_source_url: palPlus,
    not_accepted: ['asbest', 'mineralwolle', 'restafval'],
    hazardous: false,
    exceptions: X({ '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: k27o,
    ...R8,
    none: ['payment', 'holidays'],
    notes: [
      'Neben den üblichen Wertstoffen auch Sperrmüll, Bauschutt und größere Mengen Altholz (Fahrzeugwaage).',
      'Während der Öffnungszeiten nimmt die Kompostanlage Hüfingen auch Baum-, Astschnitt und Grüngut an.',
    ],
    source_url: sperr,
  }),
  L({
    ...common, city: 'Tuningen', site: 'muellumschlagstation', name: 'Müllumschlagstation Tuningen', address: 'Brennt 2 (Abfallzentrum Talheim), 78609 Tuningen',
    hours: H('mo-fr 08:00-12:00,13:00-17:30'),
    hours_note: 'An einzelnen Samstagen zusätzlich 9–13 Uhr geöffnet (2026 u. a. 19. Dezember; 2027: 9. Januar, 3. April, 22. Mai, 6. November).',
    fees: [
      { item: 'Sperrmüll mit Sperrmüll-Anlieferschein', price: 'je Schein 200 kg frei' },
      { item: 'Sperrmüll ohne Anlieferschein, Hausmüll, Gewerbeabfälle', price: '266,90 €/t; unter 100 kg 21,30 €' },
      { item: 'Unverwertbarer Bauschutt (Kleinanlieferung)', price: '77,20 €/t; unter 100 kg 7,70 €' },
      { item: 'Bauschutt zur Verwertung (Kleinanlieferung aus Privathaushalten)', price: '27,70 €/t; unter 100 kg 2,80 €' },
    ],
    fees_source_url: feeTun, fees_year: 2026,
    accepts: A({ 'grof-restafval': 'mit Anlieferschein frei, sonst 266,90 €/t', restafval: '266,90 €/t', puin: 'Kleinanlieferungen bis 1 m³' }),
    accepts_source_url: feeTun,
    not_accepted: ['hout', 'metaal'],
    limits: 'Mineralische Abfälle über haushaltsübliche Mengen (1 m³) werden der Deponie Talheim zugewiesen.',
    rules: [R('09:00-13:00', { dates: ['2027-01-09', '2027-04-03', '2027-05-22', '2027-11-06'] })],
    ...R8,
    notes: ['Annahme von Sperrmüll (ohne Holzteile); Wertstoffe wie Holz- oder Metallteile werden hier nicht angenommen.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-02-08': 0, '2027-02-09': 0, '2027-03-01': 0, '2027-11-08': 0, '2027-12-24': 0, '2027-12-27': 0, '2027-12-28': 0, '2027-12-29': 0, '2027-12-30': 0, '2027-12-31': 0 }), exceptions_source_url: k27o,
    source_url: sperr,
  }),
];
