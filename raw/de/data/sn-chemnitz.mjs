import { H, L } from '../lib.mjs';
// Chemnitz: 5 Wertstoffhöfe of the ASR (Abfallentsorgungs- und Stadtreinigungsbetrieb der Stadt Chemnitz).
// Coordinates from the "Route planen" links on the source page.
const src = 'https://www.asr-chemnitz.de/leistungen/abfallentsorgung/wertstoffhoefe';
const common = {
  kreis: '14511', city: 'Chemnitz', operator: 'Abfallentsorgungs- und Stadtreinigungsbetrieb der Stadt Chemnitz (ASR)', appointment: 'none', phone: '0371 4095-777',
  hours: H('mo-di 08:00-18:00; mi 10:00-19:00; do-fr 08:00-18:00; sa 07:00-15:00'),
  limits: 'Annahme in haushaltsüblichen Mengen; Sperrabfall und sperrige Pflanzenabfälle je bis 2 m³ pro Anlieferung und Tag. Keine Bauabfälle und Restabfälle.',
  fees: [
    { item: 'Sperrabfall, Elektrogeräte, Metallschrott, Papier/Pappe, Glas, Textilien, Hartkunststoffe, Flachglas, Gerätebatterien (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Pkw-Reifen, Pkw-Räder', price: 'kostenpflichtig (Entgelt)' },
    { item: 'Gehäckselte Pflanzenabfälle', price: 'nur in gebührenpflichtigen Grüngut-Säcken (Kassenautomat am Wertstoffhof)' },
  ],
  fees_source_url: src, source_url: src,
};
export default [
  L({ ...common, site: 'blankenburgstrasse', name: 'Wertstoffhof Blankenburgstraße', address: 'Blankenburgstraße 62, 09114 Chemnitz', lat: 50.859344, lng: 12.913619,
    notes: ['Photovoltaikmodule und Nachtspeicherheizgeräte nur hier nach Voranmeldung.'] }),
  L({ ...common, site: 'weisser-weg', name: 'Wertstoffhof Weißer Weg', address: 'Weißer Weg, 09131 Chemnitz', lat: 50.852147, lng: 12.974517 }),
  L({ ...common, site: 'jaegerschloesschenstrasse', name: 'Wertstoffhof Jägerschlößchenstraße', address: 'Jägerschlößchenstraße 15 a, 09125 Chemnitz', lat: 50.8018, lng: 12.943446 }),
  L({ ...common, site: 'strasse-usti-nad-labem', name: 'Wertstoffhof Straße Usti nad Labem', address: 'Straße Usti nad Labem 30, 09119 Chemnitz', lat: 50.809172, lng: 12.883488 }),
  L({ ...common, site: 'kalkstrasse', name: 'Wertstoffhof Kalkstraße', address: 'Kalkstraße 47, 09116 Chemnitz', lat: 50.831722, lng: 12.864292 }),
];
