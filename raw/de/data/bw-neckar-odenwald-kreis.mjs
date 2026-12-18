import { H, X, L, A } from '../lib.mjs';
// Neckar-Odenwald-Kreis (KWiN Kreislaufwirtschaft Neckar-Odenwald AöR): Wertstoffhöfe Buchen (Z.E.U.S.), Mosbach (by INAST)
// and the DRK Wertstoff-Annahmestelle Hardheim. Grüngut has separate municipal Annahmestellen (out of scope).
const SRC = 'https://www.awn-online.de/entsorgungsstandorte/oeffnungszeiten.html';
const LIST = 'https://www.kwin-online.de/entsorgungsstandorte/wertstoffhoefe.html';
const FLYER = 'https://www.kwin-online.de/images/download/01_privathaushalte/01_merkblaetter/infoflyer_wertstoffhof_buchen.pdf';
const FEES26 = 'https://www.kwin-online.de/images/download/01_privathaushalte/02_gebuehren/02_gebuehrenliste_anlieferung-wertstoffhof.pdf';
const XMAS = 'https://www.kwin-online.de/news/geaenderte-oeffnungszeiten-der-wertstoffhoefe-2.html';
const HOLZ27 = 'https://www.kwin-online.de/news/kwin-passt-abfallgebuehren-fuer-2027-an-bewaehrte-leistungen-bleiben-trotz-stark-gestiegener-kosten-erhalten.html';
// Weihnachten/Neujahr 2026/27: alle drei Höfe 24.–26.12. und 31.12.–02.01. geschlossen.
const EXC = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 });
// Neue Altholzgebühr ab 18.01.2027 (gilt in Buchen, Mosbach und Hardheim).
const HOLZ_FEE = { item: 'Altholz ab 18.01.2027 (bis 0,5 m³ / größere Mengen bis 3 m³)', price: 'kostenfrei / 10 € je m³' };
const common = {
  kreis: '08225', appointment: 'none', exceptions: EXC, exceptions_source_url: XMAS, checked_at: '2026-12-18',
};
export default [
  L({
    ...common, city: 'Buchen (Odenwald)', site: 'sansenhecken',
    name: 'Wertstoffhof Buchen (Entsorgungszentrum Sansenhecken / Z.E.U.S.)',
    operator: 'KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Sansenhecken 1, 74722 Buchen',
    phone: '06281 906-0',
    hours: H('mo-mi 07:30-16:00; do 07:30-17:30; fr 07:30-16:00; sa 08:00-12:00'),
    hazardous: true,
    hours_note: 'Zeiten für Kleinanlieferungen; gewerbliche Anlieferungen Mo–Fr 7:30–16:00. Asbest, Mineralfaser und Nachtspeicheröfen nur dienstags. Schadstoff-Annahmestelle nur in ungeraden Kalenderwochen: Mi 13:00–16:00, Sa 8:30–11:30. Änderungen (z. B. Feiertage) unter Aktuelles.',
    access: 'Abgabe nur mit gültigem Abfallgebührenbescheid; Mieter ohne eigenen Bescheid bekommen eine Kopie beim Vermieter oder der Hausverwaltung.',
    limits: 'Pauschalpreise gelten für Kleinmengen bis 200 kg; darüber Verwiegung nach AWN-Preisliste. Sperrmüll und Altholz bis 3 m³. Schadstoffe nur in verschlossenen Behältern bis 30 Liter; Feuerlöscher max. 3 Stück.',
    fees: [
      { item: 'Altglas, Altmetall, Papier/Kartonage, Elektrogeräte und Kabel, Elektro-Großgeräte, Batterien/Akkus, PV-Module, DVDs und Toner, Korken, Altkleider, Altspeisefett, Schadstoffe', price: 'kostenfrei' },
      { item: 'Restmüll bis 300 Liter / bis 600 Liter', price: '10 € / 20 € pauschal' },
      { item: 'Sperrmüll bis 1 m³ / 2 m³ / 3 m³', price: '13 € / 26 € / 39 € pauschal' },
      { item: 'Altholz bis 0,5 m³ / 1 m³ / 2 m³ / 3 m³', price: 'kostenlos / 10 € / 20 € / 30 € pauschal' },
      { item: 'Bauschutt mineralisch (auch Gips, Beton, Porenbeton) bis 200 kg', price: '15 € pauschal' },
      { item: 'Baustellenabfall (nicht mineralisch) bis 200 kg', price: '50 € pauschal' },
      { item: 'Asbest bis 200 kg (nur dienstags)', price: '30 € pauschal; Asbest-Bigbag 7 € je Stück' },
      { item: 'Künstliche Mineralfaser (nur dienstags)', price: '1 Sack 20 €, 2 Säcke 40 €, ab 3. Sack Verwiegung; KMF-Sack 4 € je Stück' },
      { item: 'Nachtspeicheröfen (nur dienstags, komplett und staubdicht verpackt)', price: 'kostenlos' },
      { item: 'Reifen ohne Felge bis 0,80 m / Räder mit Felge bis 0,80 m (Liste 2026)', price: '3,00 € / 8,00 € je Stück' },
      { item: 'Fenster und Türen (Liste 2026)', price: '25,00 € pauschal' },
    ],
    fees_year: 2027,
    fees_source_url: FLYER,
    accepts: A({
      glas: 'kostenfrei', metaal: 'kostenfrei, ohne Mengenbeschränkung', papier: 'kostenfrei', elektrisch: 'kostenfrei, auch Kabel und Großgeräte',
      'koel-vries': 'kostenfrei', batterijen: 'kostenfrei', zonnepanelen: 'kostenfrei', cd: 'kostenfrei', cartridges: 'kostenfrei',
      kurk: 'kostenfrei', textiel: 'kostenfrei', frituurvet: 'kostenfrei, ohne Verpackung', kca: 'kostenfrei, nur in ungeraden Kalenderwochen (Mi 13–16, Sa 8:30–11:30)',
      restafval: 'bis 300 Liter 10 €, bis 600 Liter 20 € pauschal', 'grof-restafval': 'bis 1 m³ 13 €, bis 2 m³ 26 €, bis 3 m³ 39 € pauschal',
      hout: 'bis 0,5 m³ kostenlos, bis 1 m³ 10 €, bis 2 m³ 20 €, bis 3 m³ 30 € pauschal', 'c-hout': 'Altholz A IV: 20,00 € pauschal (Liste 2026)',
      puin: 'bis 200 kg 15 € pauschal', gips: 'mit Bauschutt: bis 200 kg 15 € pauschal', 'bouw-sloopafval': 'bis 200 kg 50 € pauschal',
      asbest: 'nur dienstags, staubdicht in Asbest-Bigbag; bis 200 kg 30 € pauschal, Bigbag 7 €',
      mineralwolle: 'nur dienstags, in KMF-Säcken; 1 Sack 20 €, 2 Säcke 40 €, ab 3. Sack Verwiegung',
      vlakglas: '', 'harde-kunststof': '', banden: 'Reifen ohne Felge 3,00 €, mit Felge 8,00 € je Stück (bis 0,80 m, Liste 2026)',
      gasflessen: 'entleerte Druckgasflaschen 10,00 € je Stück (Liste 2026)',
    }),
    accepts_source_url: FLYER,
    none: ['payment', 'holidays'],
    notes: ['Abfälle bereits im Fahrzeug vorsortieren.', 'Nachtspeicheröfen ab 4 Geräten mit Erzeugererklärung.', 'Für Reifen, Fenster, Druckgasflaschen und A-IV-Holz gelten die Preise der Liste 2026, bis die neue Liste veröffentlicht ist.'],
    source_url: SRC,
  }),
  L({
    ...common, city: 'Mosbach', site: 'luttenbachtal',
    name: 'Wertstoffhof Mosbach',
    operator: 'INAST im Auftrag der KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Luttenbachtalstraße 30 (ehem. Neckartalkaserne, bei Fa. INAST), 74821 Mosbach',
    phone: '06261 9244-0',
    hours: H('mo-mi 08:30-12:00,14:00-16:30; do 08:30-12:00,14:00-17:30; fr 08:30-12:00,14:00-16:30; sa 08:30-12:00'),
    fees: [HOLZ_FEE],
    fees_year: 2027,
    fees_source_url: HOLZ27,
    none: ['accepts', 'limits', 'payment', 'access', 'holidays'],
    notes: ['Übrige Preise beim Betreiber INAST erfragen (Tel. 06261 9244-0).'],
    source_url: SRC,
  }),
  L({
    ...common, city: 'Hardheim', site: 'drk',
    name: 'Wertstoff-Annahmestelle Hardheim (DRK)',
    operator: 'DRK Hardheim im Auftrag der KWiN Kreislaufwirtschaft Neckar-Odenwald AöR',
    address: 'Querspange 6 (Neue Unterkunft des DRK, am DRK-Vereinsheim), 74736 Hardheim',
    hours: H('do 18:00-19:30; sa 10:00-11:30'),
    hours_note: 'Nicht an Feiertagen.',
    holidays: 'closed',
    fees: [HOLZ_FEE],
    fees_year: 2027,
    fees_source_url: HOLZ27,
    accepts: A({ papier: '', hout: 'ab 18.01.2027 bis 0,5 m³ kostenfrei, darüber 10 € je m³', metaal: '', textiel: 'Altkleider und gebündelte Schuhe' }),
    none: ['limits', 'payment', 'phone', 'access'],
    notes: ['Nur Papier, Pappe, Kartonagen, Altholz, Schrott, Altkleider und gebündelte Schuhe.'],
    source_url: SRC,
  }),
];
