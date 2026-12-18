import { H, L } from '../lib.mjs';
// Stadt Suhl: Recyclinghof of the Eigenbetrieb Kommunalwirtschaftliche Dienstleistungen Suhl (KDS).
const src = 'https://www.ebkds.de/index.php/fachbereich/recyclinghof/unser-recyclinghof';
export default [
  L({
    checked_at: '2026-12-16', kreis: '16054', city: 'Suhl', site: 'am-froehlichen-mann', name: 'Recyclinghof Am Fröhlichen Mann',
    operator: 'Eigenbetrieb Kommunalwirtschaftliche Dienstleistungen Suhl (KDS)', address: 'Am Fröhlichen Mann, 98528 Suhl', phone: '03681 74-4148', appointment: 'none',
    hours: H('di 09:00-17:00; do-fr 09:00-17:00; sa 08:00-13:00'),
    access: 'Nur für Abfälle von Grundstücken im Stadtgebiet Suhl, die an die städtische Abfallentsorgung angeschlossen sind; beim Betriebspersonal anmelden. Keine Abfälle aus gewerblichen Sammlungen.',
    fees: [
      { item: 'Altkleider, Papier/Pappe, Behälterglas, Verpackungen, Elektrogeräte, Batterien, Leuchtstoffröhren/Energiesparlampen', price: 'kostenlos' },
      { item: 'Sonderabfälle in haushaltsüblichen Mengen (geschlossene Gebinde)', price: 'kostenlos' },
      { item: 'Sperrmüll, Altreifen, Gartenabfälle, Bauabfälle, Asbestzement, Fensterglas/Keramik (haushaltsübliche Kleinmengen)', price: 'nach Abfallgebührensatzung' },
    ],
    fees_source_url: src,
    hazardous: true,
    notes: ['Wertstoffe nur sortenrein. Photovoltaikmodule nur nach vorheriger Absprache.'],
    source_url: 'https://www.ebkds.de/index.php/standorte',
  }),
];
