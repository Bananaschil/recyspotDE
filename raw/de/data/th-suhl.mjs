import { A, H, L } from '../lib.mjs';
// Stadt Suhl: Recyclinghof of the Eigenbetrieb Kommunalwirtschaftliche Dienstleistungen Suhl (KDS).
const src = 'https://www.ebkds.de/index.php/fachbereich/recyclinghof/unser-recyclinghof';
export default [
  L({
    // Round 8: lists from the Recyclinghof page and "Hinweise zur Annahme von Abfallarten"; limits from the Benutzungsordnung 2018.
    accepts: A({ 'grof-restafval': 'gebührenpflichtig, haushaltsübliche Kleinmengen', banden: 'auch mit Rädern, gebührenpflichtig', tuinafval: 'Gehölzschnitt und Gartenabfälle, gebührenpflichtig',
      puin: 'Beton, Ziegel, Fliesen; gebührenpflichtig', gips: 'gebührenpflichtig', asbest: 'Asbestzement in Kleinmengen, nur staubdicht verpackt; gebührenpflichtig',
      vlakglas: 'Fensterglas, auch Keramik; gebührenpflichtig', textiel: 'kostenfrei', papier: 'auch Pappe und Kartonagen, kostenfrei', glas: 'Behälterglas, kostenfrei',
      pmd: 'kostenfrei', elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei', batterijen: 'Haushaltsbatterien, kostenfrei', lampen: 'kostenfrei',
      cd: 'ohne Hüllen, kostenfrei', altolie: 'nur in geschlossenen Behältern', kca: 'Sonderabfälle in geschlossenen Gebinden, kostenfrei' }),
    accepts_source_url: src,
    limits: 'In der Regel max. 2 m³ pro Abfallart und Anliefertag; größere Mengen (v. a. Sperrmüll, Gehölzschnitt) nur mit Wägung Mo–Fr bis 15:30 Uhr oder nach Absprache. Sonderabfälle max. 100 kg je Anlieferer, Einzelbehälter max. 30 kg bzw. 30 l.',
    none: ['payment', 'exceptions', 'holidays'],
    checked_at: '2026-12-18', kreis: '16054', city: 'Suhl', site: 'am-froehlichen-mann', name: 'Recyclinghof Am Fröhlichen Mann',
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
