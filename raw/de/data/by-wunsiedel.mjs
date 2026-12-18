import { H, L, R, A, X } from '../lib.mjs';
// Landkreis Wunsiedel i.Fichtelgebirge: 12 Wertstoffhöfe des Kommunalunternehmens Umweltschutz Fichtelgebirge (KUFi).
// Hours from https://ku-fichtelgebirge.de/standorte/ ; items/limits from the per-Hof Infoblatt PDFs (2026/02).
// Eight Höfe alternate weekly between a "kurze Woche" and a "lange Woche"; the 2026 calendars assign them to odd/even
// calendar weeks (group A: Arzberg/Röslau/Kirchenlamitz/Schönwald = kurze Woche in ungeraden KW; group B:
// Bad Weißenstadt/Schirnding/Marktleuthen/Thiersheim = kurze Woche in geraden KW). The 2027 calendars (calA27/calB27)
// keep the same parity (KW 53/2026 and KW 01/2027 both odd), so these Höfe use rules with weeks: 'odd' | 'even'.
const src = 'https://ku-fichtelgebirge.de/standorte/';
const up = 'https://ku-fichtelgebirge.de/wp-content/uploads/';
const calA = up + '2026/01/Kalender-Wertstoffhoefe-Arzberg_Roeslau_Kirchenlamitz_Schoenwald-Kopie-1.pdf';
const calB = up + '2026/01/Kalender-Wertstoffhoefe-Bad-Weissenstadt_Schirnding_Marktleuthen_Thiersheim-1.pdf';
const calA27 = up + '2026/12/Kalender-Wertstoffhoefe-2027-Arzberg_Roeslau_Kirchenlamitz_Schoenwald.pdf';
const calB27 = up + '2026/12/Kalender-Wertstoffhoefe-2027-Bad-Weissenstadt_Schirnding_Marktleuthen_Thiersheim.pdf';
const common = {
  kreis: '09479', operator: 'Kommunalunternehmen Umweltschutz Fichtelgebirge (KUFi)', appointment: 'none',
  fees: [{ item: 'Gartenabfallkarte (für Gartenabfälle nötig)', price: '€ 20,00' }, { item: 'Papier und Kartons (laut KUFi-Mitteilung Dezember 2026)', price: 'kostenlos' }],
  fees_source_url: up + '2026/02/Infoblatt-Wertstoffhof-Arzberg.pdf',
  limits: 'Bauschutt sowie Keramik/Porzellan/Flachglas max. 100 l pro Anlieferung und Tag; Gartenabfälle bis 1 m³.',
  notes: [
    'Angenommen u. a. Altmetall, Elektrogeräte, Holz aus dem Innenbereich, Papier/Kartonagen, Glas, Mischkunststoffe, Teppiche, Leuchtmittel, Batterien.',
    'Gartenabfälle nur mit gültiger Gartenabfallkarte.',
    'Nicht angenommen: Kühlgeräte, Altreifen, Asbest, Medikamente.',
    'Vom 23.12.2026 bis Jahresende kein Verkauf (z. B. Gartenabfallkarten, Säcke) in den Wertstoffhöfen; Abgabe von Wertstoffen weiter möglich.',
    'Die Abfallgebühren steigen zum 1. Mai 2027; neue Gebührensatzung noch nicht veröffentlicht.',
  ],
  accepts: A({
    metaal: 'Eisen, Aluminium, Blei, Bronze, Kupfer, Messing, Zinn, Zink', textiel: 'tragbare Textilien', batterijen: 'Trockenbatterien und Akkus',
    puin: 'Mauerwerk und Steine, max. 100 l pro Anlieferung und Tag', cd: '', elektrisch: 'Groß- und Kleingeräte, Fernseher, Monitore (keine Kühlgeräte)',
    tuinafval: 'bis 1 m³, nur mit gültiger Gartenabfallkarte (€ 20,00)', glas: 'nach Farben getrennt', hout: 'nur aus dem Innenbereich (Möbelholz, Spanplatten, Leisten)',
    cartridges: '', vlakglas: 'mit Keramik/Porzellan max. 100 l pro Anlieferung und Tag', 'harde-kunststof': 'Mischkunststoffe (keine Verpackungen), kleine Mengen',
    lampen: 'Leuchtstofflampen, LED- und Energiesparlampen', papier: 'Papier und Kartonagen, kostenlos', frituurvet: 'kleine Mengen', piepschuim: 'Styroporflocken', tapijt: 'Teppiche und Teppichböden',
  }),
  accepts_source_url: up + '2026/02/Infoblatt-Wertstoffhof-Arzberg.pdf',
  not_accepted: ['koel-vries', 'banden', 'asbest', 'c-hout'],
  exceptions: X({ '2027-01-02': 0 }), exceptions_source_url: 'https://ku-fichtelgebirge.de/kein-verkauf-in-den-wertstoffhoefen-2/',
  none: ['payment', 'access', 'holidays'],
  checked_at: '2026-12-18',
};
const altNote = (kurzeOdd) => `Öffnungstage wechseln wöchentlich (laut Kalender 2026 und 2027): kurze Woche (${kurzeOdd ? 'ungerade' : 'gerade'} Kalenderwochen) nur Mittwoch und Freitag 12:00–17:30 Uhr; lange Woche (${kurzeOdd ? 'gerade' : 'ungerade'} Kalenderwochen) Dienstag und Donnerstag 12:00–17:30 Uhr, Samstag 09:00–12:00 Uhr.`;
const alternating = (kurzeOdd) => {
  const kurze = kurzeOdd ? 'odd' : 'even';
  const lange = kurzeOdd ? 'even' : 'odd';
  return [
    R('mi 12:00-17:30', { weeks: kurze, label: 'Kurze Woche' }), R('fr 12:00-17:30', { weeks: kurze, label: 'Kurze Woche' }),
    R('di 12:00-17:30', { weeks: lange, label: 'Lange Woche' }), R('do 12:00-17:30', { weeks: lange, label: 'Lange Woche' }),
    R('sa 09:00-12:00', { weeks: lange, label: 'Lange Woche' }),
  ];
};
const w = (city, site, address, phone, slug, group) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, address, phone,
  hours: H(group ? '' : 'di-fr 12:00-17:30; sa 09:00-12:00'),
  ...(group ? {
    rules: alternating(group === 'A'),
    hours_note: altNote(group === 'A'),
    checked_at: '2026-12-18',
  } : {}),
  source_url: group ? (group === 'A' ? calA27 : calB27) : src,
});
export default [
  w('Arzberg', 'wertstoffhof', 'An der Kammerermühle 2, 95659 Arzberg', '09233 5906', 'Arzberg', 'A'),
  w('Röslau', 'wertstoffhof', 'Thusmühle 23, 95195 Röslau', '09238 8271', 'Roeslau', 'A'),
  w('Kirchenlamitz', 'wertstoffhof', 'Peuntweg 3, 95158 Kirchenlamitz', '09285 8209', 'Kirchenlamitz', 'A'),
  w('Schönwald', 'wertstoffhof', 'Schützenstraße 23, 95173 Schönwald', '09287 59148', 'Schoenwald', 'A'),
  w('Bad Weißenstadt', 'wertstoffhof', 'Wunsiedler Straße 59, 95163 Bad Weißenstadt', '09253 8483', 'Bad-Weissenstadt', 'B'),
  w('Schirnding', 'wertstoffhof', 'Egerstraße 30, 95706 Schirnding', '09233 2822', 'Schirnding', 'B'),
  w('Marktleuthen', 'wertstoffhof', 'Schlupfenweg 32, 95168 Marktleuthen', '09285 8215', 'Marktleuthen', 'B'),
  w('Thiersheim', 'wertstoffhof', 'Braunersgrüner Straße 1, 95707 Thiersheim', '09233 3385', 'Thiersheim', 'B'),
  w('Marktredwitz', 'wertstoffhof', 'Am Scherrweiher 2a, 95615 Marktredwitz', '09231 64185', 'Marktredwitz'),
  w('Selb', 'wertstoffhof', 'Am Schreinersteich 15a, 95100 Selb', '09287 78557', 'Selb'),
  w('Wunsiedel', 'wertstoffhof', 'Hornschuchstraße 114, 95632 Wunsiedel', '09232 70888', 'Wunsiedel'),
  { ...w('Tröstau', 'wertstoffhof', 'Geißbühlweg 1, 95709 Tröstau', '09232 5449', 'Troestau'), hours: H('di,fr 12:00-17:30; sa 09:00-12:00') },
];
