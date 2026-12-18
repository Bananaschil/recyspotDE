import { H, L, R, X, A } from '../lib.mjs';
// Round 8 (2026-12-18): Anlage 4 Abfallgebührensatzung (Annahmegebühren Wertstoffhöfe, gültig ab 01.01.2026; 2027er Fassung nicht online),
// Freikontingent-Regeln (anlief-spm-gruen-ph), Meldung "Weihnachten und Jahreswechsel 2026 | 2027" vom 17.12.2026.
const a4 = 'https://www.abfallwirtschaft-msh.de/images/2026_Satzungen/3-2026_Anlage_4-Annahmegebuehren_WEHOE.pdf';
const xsrc = 'https://www.abfallwirtschaft-msh.de/index.php/news/500-weih-jahrw-2026-2027';
const t3 = (a, b, c) => `1 m³ ${a} € / 0,5 m³ ${b} € (bei Verwiegung nach €/Mg)`;
const baseAcc = {
  'grof-restafval': '2 m³ je Anlieferung gebührenfrei mit Sperrmüllkarte (2 Anlieferungen pro Jahr), sonst ' + t3('23,00', '11,50') + ', 173 €/Mg',
  tuinafval: '3 m³ je Anlieferung mit Sperrmüllkarte gebührenfrei, EAW-Grünabfallsäcke gebührenfrei, lose sonst ' + t3('7,00', '3,50') + ', 65 €/Mg',
  elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', zonnepanelen: 'gebührenfrei', lampen: 'gebührenfrei', papier: 'gebührenfrei', metaal: 'Schrott gebührenfrei',
  batterijen: 'Gerätebatterien und Akkus gebührenfrei', cd: 'gebührenfrei', hout: 'bis Kategorie A II: ' + t3('14,00', '7,00') + ', 120 €/Mg',
  'bouw-sloopafval': t3('48,00', '24,00') + ', 240 €/Mg; mit HBCD-Dämmstoffen nur haushaltsübliche Mengen', puin: t3('18,00', '9,00') + ', 40 €/Mg',
  banden: 'Pkw-Reifen 5,50 € ohne / 11,00 € mit Felge; keine Lkw-/Traktorreifen', vlakglas: '8,40 € pro 100 kg', textiel: '1,20 € pro Sack',
};
const post = (r) => {
  const acc = { ...baseAcc };
  if (r.site !== 'gewerbering') acc['harde-kunststof'] = 'gemischte Kunststoffe gebührenfrei';
  if (r.site === 'oststrasse') Object.assign(acc, {
    'c-hout': 'Holzfenster und -türen 27 € pro 100 kg', mineralwolle: 'mineralische Dämmung 85 € pro 100 kg', gips: '20 € pro 100 kg',
    asbest: 'nur an festgelegten Tagen, staubdicht verpackt: 64,50 € pro 100 kg bzw. 21,50 € je Platte; Big Bag 12 €', dakleer: 'Teerpappe nur an festgelegten Tagen, 76,50 € pro 100 kg',
  });
  const not = ['c-hout', 'mineralwolle', 'gips', 'asbest', 'dakleer'].filter((k) => !acc[k]);
  return { ...r, accepts: A(acc), ...(not.length ? { not_accepted: not } : {}),
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }) };
};
// Eigenbetrieb Abfallwirtschaft Mansfeld-Südharz (EAW): three Wertstoffhöfe.
const base = 'https://www.abfallwirtschaft-msh.de/index.php/wehoe-lk-msh/';
const common = {
  kreis: '15087', operator: 'Eigenbetrieb Abfallwirtschaft Mansfeld-Südharz (EAW)', appointment: 'none',
  fees: [
    { item: 'Elektroaltgeräte (ohne Abrufkarte)', price: 'gebührenfrei' },
    { item: 'Befüllte EAW-Grünabfallsäcke und -banderolen', price: 'gebührenfrei' },
    { item: '3,0 m³ Grünschnitt gegen eine Abrufkarte Sperrmüll', price: 'gebührenfrei' },
    { item: 'Batterien, Akkus, CDs, PU-Schaumdosen', price: 'gebührenfrei' },
    { item: 'Sperrmüll ohne Freikontingent', price: '173,00 €/Mg bzw. 23,00 € je m³' },
    { item: 'Grünabfälle lose ohne Freikontingent', price: '65,00 €/Mg bzw. 7,00 € je m³' },
    { item: 'Altholz bis Kategorie A II', price: '120,00 €/Mg bzw. 14,00 € je m³' },
    { item: 'Baumischabfälle / Bauschutt', price: '240,00 / 40,00 €/Mg bzw. 48,00 / 18,00 € je m³' },
    { item: 'Pkw-Reifen ohne / mit Felge', price: '5,50 / 11,00 € pro Stück' },
    { item: 'Asbest, Teerpappe, Dämmung, Gips, Fenster/Türen (nur Sangerhausen)', price: '20,00 bis 85,00 € pro 100 kg' },
  ],
  fees_source_url: a4,
  accepts_source_url: base + 'annahmeuebersicht',
  limits: 'Gebührenfrei nur 2 Anlieferungen pro Haushalt und Jahr mit Sperrmüllkarte, je max. 2 m³ Sperrmüll oder 3 m³ Grünschnitt; keine Teil-Anlieferungen.',
  access: 'Sperrmüll und Grünschnitt nur aus dem Landkreis Mansfeld-Südharz; für das Freikontingent Sperrmüllkarte, Personalausweis und unterschriebene Erklärung vorlegen. Beauftragte Dritte mit Karte als Vollmacht.',
  access_source_url: 'https://www.abfallwirtschaft-msh.de/index.php/anlief-spm-gruen-ph',
  exceptions_source_url: xsrc,
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
  notes: ['Baumischabfälle mit HBCD-haltigen Dämmstoffen nur in haushaltsüblichen Mengen.'],
};
export default [
  L({ ...common, city: 'Hettstedt', site: 'gewerbering', name: 'Wertstoffhof Hettstedt', address: 'Gewerbering 18, 06333 Hettstedt', phone: '03476 5595028',
    location_hint: 'Einfahrt Tankstelle, Gewerbering hinter der Ritteröder Straße.',
    hours: H('mo,mi 13:00-16:30; di 13:00-18:00; do,fr 09:00-12:00'), rules: [R('sa 09:00-12:00', { nth: [2, 4] })],
    hours_note: 'Zusätzlich jeden 2. und 4. Sonnabend im Monat 09:00-12:00 Uhr.',
    lat: 51.6389817, lng: 11.4814563, source_url: base + 'wertstoffhof-hettstedt' }),
  L({ ...common, city: 'Sangerhausen', site: 'oststrasse', name: 'Wertstoffhof Sangerhausen', address: 'Oststraße 5, 06526 Sangerhausen', phone: '03464 2609136',
    hours: H('mo,di,do,fr 09:00-12:00,12:30-16:30; mi 09:00-12:00; sa 09:00-12:00'),
    lat: 51.481619, lng: 11.3155539, source_url: base + 'wertstoffhof-sangerhausen' }),
  L({ ...common, city: 'Lutherstadt Eisleben', district: 'Unterrißdorf', site: 'unterrissdorf', name: 'Wertstoffhof Unterrißdorf', address: 'Eingangsbereich der ehemaligen Kreismülldeponie, 06295 Unterrißdorf', phone: '03475 663601',
    hours: H('mo,mi,do 09:00-12:00,12:30-16:30; di 09:00-12:00,12:30-18:00; fr 09:00-12:00,12:30-14:30'), rules: [R('sa 09:00-12:00', { nth: [1, 3] })],
    hours_note: 'Zusätzlich jeden 1. und 3. Sonnabend im Monat 09:00-12:00 Uhr.',
    lat: 51.525178, lng: 11.588585, source_url: base + 'wertstoffhof-unterrissdorf' }),
].map(post);
