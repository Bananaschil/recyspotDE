import { H, L } from '../lib.mjs';
// AWIGO Abfallwirtschaft Landkreis Osnabrück GmbH: six Recyclinghöfe, all on one page.
const src = 'https://www.awigo.de/haushalt/entsorgung/recyclinghoefe';
const feePdf = (n) => `https://www.awigo.de/fileadmin/media/downloads/Recyclinghoefe-Gebuehren/AWIGO_Gebuehrenuebersicht_2026_${n}.pdf`;
const fees = [
  { item: 'Altkleider, Altmetall, Altpapier, Elektronikschrott, Batterien', price: 'gebührenfrei' },
  { item: 'Sperrmüll', price: '€ 3,30 bis 0,1 m³; € 8,25 je 0,25 m³' },
];
const common = {
  kreis: '03459', operator: 'AWIGO Abfallwirtschaft Landkreis Osnabrück GmbH', appointment: 'none', phone: '05401 365555',
  hours: H('mo-fr 08:00-18:00; sa 08:00-13:30'), fees, source_url: src,
  notes: ['Keine Annahme von Schadstoffen, Altöl und Gasflaschen (Schadstoffmobil nutzen).', 'Sperrige Abfälle max. 1 m lang und 1 m breit.'],
};
export default [
  L({ ...common, city: 'Ankum', site: 'recyclinghof', name: 'Recyclinghof Ankum', address: 'Bippener Straße 32, 49577 Ankum', fees_source_url: feePdf('ANKUM') }),
  L({ ...common, city: 'Dissen am Teutoburger Wald', site: 'recyclinghof', name: 'Recyclinghof Dissen', address: 'Industriestraße, gegenüber Nr. 19, 49201 Dissen a.T.W.',
    hours: H('mo 10:00-18:00; mi 08:15-18:00; fr 10:00-18:00'), fees: [fees[0]], fees_source_url: feePdf('DISSEN'),
    notes: [...common.notes, 'Keine Annahme von Sperrmüll, Kühlgeräten und Haushaltsgroßgeräten.'] }),
  L({ ...common, city: 'Georgsmarienhütte', site: 'recyclinghof', name: 'Recyclinghof Georgsmarienhütte', address: 'Niedersachsenstr. 19 (Zufahrt über Osterheide 16), 49124 Georgsmarienhütte',
    hours_note: 'Ins Navigationsgerät "Osterheide 16" eingeben. Wegen einer Baustelle Zu- und Ausfahrt derzeit nur aus bzw. in Richtung Niedersachsenstraße.',
    lat: 52.2180395, lng: 8.0575169, fees_source_url: feePdf('GMH') }),
  L({ ...common, city: 'Melle', district: 'Gesmold', site: 'recyclinghof', name: 'Recyclinghof Melle', address: 'Im Gewerbepark 19, 49326 Melle-Gesmold', fees_source_url: feePdf('MELLE') }),
  L({ ...common, city: 'Ostercappeln', site: 'recyclinghof', name: 'Recyclinghof Ostercappeln', address: 'Schwagstorfer Eue 8, 49179 Ostercappeln', fees_source_url: feePdf('OSTERCAPPELN') }),
  L({ ...common, city: 'Wallenhorst', site: 'recyclinghof', name: 'Recyclinghof Wallenhorst', address: 'Schwarzer See 17, 49134 Wallenhorst', fees: [fees[0]], fees_source_url: src }),
];
