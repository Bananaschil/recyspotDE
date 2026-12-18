import { H, X, L } from '../lib.mjs';
// Source: Abfallkalender 2026 des Landkreises (Ausgaben Ost und West), Seiten "Adressen und Öffnungszeiten".
const ost = 'https://www.lrasbk.de/media/custom/2961_9452_1.PDF';
const west = 'https://www.guetenbach.de/fileadmin/Dateien/Abfallkalender_Ausgabe_West_2026.pdf';
const sperr = 'https://www.lrasbk.de/media/custom/2961_822_1.PDF';
const common = {
  kreis: '08326', operator: 'Landratsamt Schwarzwald-Baar-Kreis, Amt für Abfallwirtschaft', appointment: 'none', phone: '07721 913-7555',
};
const rzEx = { exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }) };
const RZ = (city, site, name, address, hours, src, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), source_url: src, ...rzEx, exceptions_source_url: src,
  notes: ['Recyclingzentrum des Landkreises; Weihnachtsbäume werden zu den üblichen Öffnungszeiten angenommen.'], ...extra,
});
const summer = (h) => [{ label: '15. März bis 31. Oktober', hours: H(h), period: { from: '03-15', to: '10-31' } }];
const WH = (city, site, address, src, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${extra.label || city}`, address, source_url: src,
  hours: H('sa 10:00-13:00'), alt_hours: summer('mi 17:00-19:00; sa 09:00-13:00'),
  notes: ['Wertstoffhof des Landkreises; Weihnachtsbäume werden zu den üblichen Öffnungszeiten angenommen.'],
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
    limits: 'Obergrenze 2,5 t oder 10 m³.',
    fees: [{ item: 'Sperrmüll mit Sperrmüll-Anlieferschein (2 pro Jahr, je bis 200 kg)', price: 'kostenlos' }, { item: 'Sperrmüll ohne Anlieferschein, Bauschutt, größere Mengen Altholz', price: 'gebührenpflichtig nach Gewicht' }],
    fees_source_url: sperr,
    notes: [
      'Neben den üblichen Wertstoffen auch Sperrmüll, Bauschutt und größere Mengen Altholz (Fahrzeugwaage).',
      'Während der Öffnungszeiten nimmt die Kompostanlage Hüfingen auch Baum-, Astschnitt und Grüngut an.',
    ],
    source_url: sperr,
  }),
  L({
    ...common, city: 'Tuningen', site: 'muellumschlagstation', name: 'Müllumschlagstation Tuningen', address: 'Brennt 2 (Abfallzentrum Talheim), 78609 Tuningen',
    hours: H('mo-fr 08:00-12:00,13:00-17:30'),
    hours_note: 'An einzelnen Samstagen zusätzlich 9–13 Uhr geöffnet (2026 u. a. 19. Dezember).',
    fees: [{ item: 'Sperrmüll mit Sperrmüll-Anlieferschein (2 pro Jahr, je bis 200 kg)', price: 'kostenlos' }, { item: 'Sperrmüll ohne Anlieferschein', price: 'gebührenpflichtig nach Gewicht' }],
    fees_source_url: sperr,
    notes: ['Annahme von Sperrmüll (ohne Holzteile); Wertstoffe wie Holz- oder Metallteile werden hier nicht angenommen.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0 }), exceptions_source_url: ost,
    source_url: sperr,
  }),
];
