import { H, L, X, A } from '../lib.mjs';
const xmas = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const mzAcc = A({ batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos (bis 40 x 40 x 20 cm)', lampen: 'kostenlos', glas: 'kostenlos (Flaschen- und Konservenglas)', tuinafval: 'kostenlos (max. 2 m³ pro Haushalt, Äste bis 8 cm)',
  textiel: 'kostenlos (in Säcken)', metaal: 'kostenlos (Kleinteile)', kurk: 'kostenlos', papier: 'kostenlos', piepschuim: 'kostenlos (sauberes Verpackungsstyropor)', cartridges: 'kostenlos', pmd: 'kostenlos' });
const lkAccBase = { puin: 'kostenlos (max. 50 l)', elektrisch: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', lampen: 'kostenlos', glas: 'kostenlos (Hohlglas)', vlakglas: 'kostenlos', tuinafval: 'kostenlos', batterijen: 'kostenlos',
  hout: 'kostenlos (kein A IV, kein Holz aus dem Außenbereich)', kurk: 'kostenlos', 'harde-kunststof': 'kostenlos (nicht jede Art)', metaal: 'kostenlos', papier: 'kostenlos' };
const lkAcc = (...drop) => A(Object.fromEntries(Object.entries(lkAccBase).filter(([k]) => !drop.includes(k))));
// KAW Mainz|Bingen AöR: Stadt Mainz (07315) and Landkreis Mainz-Bingen (07339).
const OP = 'Kommunale Abfallwirtschaft Mainz und Mainz-Bingen AöR (KAW)';
const MZ = 'https://mz.kaw-mainz-bingen.de/sie-kommen-zu-uns/wertstoffhoefe-und-recyclinghoefe';
const LK = (p) => `https://lk.kaw-mainz-bingen.de/de/Standorte/${p}`;
const summer = { from: '03-01', to: '10-31' };

// Mainz city Wertstoffhöfe: hours marked * run until 18:00 from 1 March to 31 October.
const mzNotes = ['Annahme u. a. von Grünschnitt (max. 2 m³ pro Haushalt, Äste bis 8 cm), Kleinelektrogeräten bis 40 x 40 x 20 cm, Metallschrott (Kleinteile), Papier/Kartonage, Altkleidern, Batterien und Dispersionsfarbe.', 'Kein Sperrmüll, Restmüll oder Bauschutt; dafür die Entsorgungszentren nutzen.'];
const mzA = (site, district, address, lat, lng, extra = {}) => L({
  kreis: '07315', city: 'Mainz', district, site, name: `Wertstoffhof Mainz-${district}`, operator: OP, address, appointment: 'none',
  hours: H('mi,fr 13:00-17:00; sa 10:00-17:00'),
  alt_hours: [{ label: 'Sommer (1. März bis 31. Oktober)', hours: H('mi,fr 13:00-18:00; sa 10:00-18:00'), period: summer }],
  fees: [{ item: 'Wertstoffe und Grünschnitt', price: 'kostenlos' }], notes: mzNotes, phone: '06131 123456', source_url: MZ,
  accepts: mzAcc, not_accepted: ['grof-restafval', 'restafval', 'puin'], exceptions: xmas, exceptions_source_url: 'https://kaw-mainz-bingen.de/mmo/muellabfuhr-an-weihnachten-und-zum-jahreswechsel', none: ['payment', 'limits', 'access', 'holidays'], checked_at: '2026-12-18', ...extra,
});
const mzB = (site, district, address, extra = {}) => L({
  kreis: '07315', city: 'Mainz', district, site, name: `Wertstoffhof Mainz-${district}`, operator: OP, address, appointment: 'none',
  hours: H('di 08:00-13:00; fr 13:00-17:00; sa 10:00-17:00'),
  alt_hours: [{ label: 'Sommer (1. März bis 31. Oktober)', hours: H('di 08:00-13:00; fr 13:00-18:00; sa 10:00-18:00'), period: summer }],
  fees: [{ item: 'Wertstoffe und Grünschnitt', price: 'kostenlos' }], notes: mzNotes, phone: '06131 123456', source_url: MZ,
  accepts: mzAcc, not_accepted: ['grof-restafval', 'restafval', 'puin'], exceptions: xmas, exceptions_source_url: 'https://kaw-mainz-bingen.de/mmo/muellabfuhr-an-weihnachten-und-zum-jahreswechsel', none: ['payment', 'limits', 'access', 'holidays'], checked_at: '2026-12-18', ...extra,
});

// Landkreis Wertstoffhöfe: winter Fr 12-16, Sa 9-16 (+ Mi 12-16 at some), summer until 18:00.
const lkNotes = ['Annahme u. a. von Elektrogeräten, Metall, Papier, Hohlglas, Kunststoff, Holz (kein A IV, kein Holz aus dem Außenbereich), Bauschutt (max. 50 l), Batterien und Energiesparlampen.', 'Sperrmüll, Restmüll und Problemmüll nur im Entsorgungszentrum Nord in Budenheim.'];
const lk = (slug, city, site, address, lat, lng, wed, extra = {}) => L({
  kreis: '07339', city, site, name: `Wertstoffhof ${slug.replace('Wertstoffhof-', '').replace('Buedesheim', 'Büdesheim').replace(/-/g, ' ').replace('Bingen Büdesheim', 'Bingen-Büdesheim').replace('Ingelheim Heidesheim', 'Ingelheim-Heidesheim').replace('Gau Algesheim', 'Gau-Algesheim').replace('Nieder Olm', 'Nieder-Olm')}`,
  operator: OP, address, appointment: 'none',
  hours: H(`${wed ? 'mi,fr' : 'fr'} 12:00-16:00; sa 09:00-16:00`),
  alt_hours: [{ label: 'Sommer (1. März bis 31. Oktober)', hours: H(`${wed ? 'mi,fr' : 'fr'} 12:00-18:00; sa 09:00-18:00`), period: summer }],
  limits: 'Max. eine Kofferraumladung (ca. 600 l) je Öffnungstag; Bauschutt max. 50 l (ca. eine Schubkarre).',
  fees: [{ item: 'Wertstoffe in haushaltsüblicher Menge', price: 'kostenlos' }], fees_source_url: 'https://lk.kaw-mainz-bingen.de/de/Abfallentsorgung/Wertstoffhoefe',
  notes: lkNotes, phone: '06131 12-140780', lat, lng, source_url: LK(slug),
  accepts: lkAcc(), not_accepted: ['grof-restafval', 'restafval', 'kca', 'c-hout'], exceptions: xmas, exceptions_source_url: 'https://kaw-mainz-bingen.de/mmo/muellabfuhr-an-weihnachten-und-zum-jahreswechsel-1', none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18', ...extra,
});

export default [
  mzA('bretzenheim', 'Bretzenheim', 'Am Ostergraben (hinter den Tennisplätzen), Mainz-Bretzenheim'),
  mzA('drais', 'Drais', 'Daniel-Brendel-Straße / Ecke Carl-Zuckmayer-Straße, Mainz-Drais'),
  mzB('ebersheim', 'Ebersheim', 'Dresdener Straße, Mainz-Ebersheim', { notes: ['Annahme u. a. von Grünschnitt (max. 2 m³ pro Haushalt, Äste bis 8 cm), Kleinelektrogeräten bis 40 x 40 x 20 cm, Metallschrott (Kleinteile), Altkleidern, Batterien und Dispersionsfarbe. Kein Glas, kein Papier, keine Verkaufsverpackungen.', mzNotes[1]] }),
  mzA('finthen', 'Finthen', 'Waldthausenstraße (Bezirkssportanlage), Mainz-Finthen'),
  mzB('hartenberg-muenchfeld', 'Hartenberg/Münchfeld', 'Dr.-Martin-Luther-King-Weg (Parkplatz am alten Stadion), Mainz'),
  mzB('laubenheim', 'Laubenheim', 'Parkstraße, Mainz-Laubenheim'),
  mzB('lerchenberg', 'Lerchenberg', 'Lortzingstraße, Mainz-Lerchenberg'),
  mzA('marienborn', 'Marienborn', 'Altkönigstraße, an der Sportanlage (parallel zur A 63), Mainz-Marienborn'),
  mzB('neustadt', 'Neustadt', 'Zwerchallee (unter der Hochbrücke), Mainz', { name: 'Wertstoffhof Mainz-Mombach / Gonsenheim / Neustadt' }),
  L({
    kreis: '07315', city: 'Mainz', district: 'Hechtsheim', site: 'entsorgungszentrum-sued', name: 'Entsorgungszentrum Süd (Recyclinghof Hechtsheim)', operator: OP,
    address: 'Emy-Roeder-Straße 15, 55129 Mainz-Hechtsheim', appointment: 'none',
    hours: H('di 10:00-16:45; mi 08:00-11:45; do-sa 10:00-16:45'),
    access: 'Wertstoffe und Abfälle nur aus der Stadt Mainz (Privathaushalte und Gewerbe); samstags keine Gewerbeanlieferung.',
    payment: 'Nur Kartenzahlung',
    fees: [
      { item: 'Sperrmüll aus Mainzer Privathaushalten', price: '4 mal im Jahr kostenlos' },
      { item: 'Grünabfälle aus Mainzer Privathaushalten', price: 'bis 600 kg je Tag kostenlos' },
    ],
    fees_source_url: 'https://mz.kaw-mainz-bingen.de/Medien/herunterladen/hauptsammlung/dokumente/f/2026-preisliste-hechtsheim-sued-mit-ust-ab-01-01-26',
    phone: '06131 12-140221',
    notes: ['Annahme u. a. von Sperrmüll, Restabfall, Bauschutt, Baumischabfällen, Holz, Elektrogeräten, Kühlgeräten, Reifen und Grünschnitt (teils kostenpflichtig, siehe Preisliste).', 'Schadstoffmobil mittwochs 08:35-09:50 Uhr (nicht am fünften Mittwoch im Monat).'],
    lat: 49.975245, lng: 8.2794052, accepts: A({ 'grof-restafval': '4 mal im Jahr kostenlos (Mainzer Privathaushalte)', restafval: 'kostenpflichtig', puin: 'kostenpflichtig', 'bouw-sloopafval': 'kostenpflichtig', hout: 'kostenpflichtig', elektrisch: '', 'koel-vries': '', banden: 'kostenpflichtig', tuinafval: 'bis 600 kg je Tag kostenlos (Mainzer Privathaushalte)' }),
    exceptions: xmas, exceptions_source_url: 'https://kaw-mainz-bingen.de/mmo/muellabfuhr-an-weihnachten-und-zum-jahreswechsel', none: ['limits', 'holidays'], checked_at: '2026-12-18', source_url: MZ,
  }),
  L({
    kreis: '07339', city: 'Budenheim', site: 'entsorgungszentrum-nord', name: 'Entsorgungszentrum Nord Budenheim', operator: OP,
    address: 'Schwarzenbergweg 1, 55257 Budenheim', appointment: 'none',
    hours: H('mo-fr 10:00-16:45; sa 09:00-12:45'),
    access: 'Für Privathaushalte und Gewerbe aus der Stadt Mainz und dem Landkreis Mainz-Bingen; samstags keine Gewerbeanlieferung und keine größeren Fahrzeuge.',
    serves: ['07315'],
    payment: 'Nur Kartenzahlung',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll aus Mainzer Privathaushalten', price: '4 mal im Jahr kostenlos' },
      { item: 'Sperrmüll aus dem Landkreis Mainz-Bingen', price: 'kostenpflichtig (keine Annahme gegen Sperrmüllkarte)' },
      { item: 'Grünabfälle aus Mainzer Privathaushalten', price: 'bis 600 kg je Tag kostenlos' },
      { item: 'Grünabfälle aus Privathaushalten des Landkreises Mainz-Bingen', price: 'bis ca. 2 m³ je Tag kostenlos' },
      { item: 'Restmüll, Problemabfälle', price: 'kostenpflichtig' },
    ],
    fees_source_url: 'https://mz.kaw-mainz-bingen.de/Medien/herunterladen/hauptsammlung/dokumente/f/2026-preisliste-budenheim-nord-mit-ust-ab-01-01-26',
    phone: '06139 6592',
    hours_note: 'Schadstoffannahmestelle: Di, Do, Fr 13:00-16:45, Sa 09:00-12:45 Uhr (Nachweis des Wohnorts bereithalten).',
    notes: ['Annahme u. a. von Sperrmüll, Restabfall, Bauschutt, Asbestzement und Dämmstoffen (Spezialsäcke), Holz, Elektro- und Kühlgeräten, Reifen und Grünschnitt.'],
    lat: 50.025913, lng: 8.18517, accepts: A({ 'grof-restafval': 'Mainz: 4 mal im Jahr kostenlos; Landkreis kostenpflichtig', restafval: 'kostenpflichtig', puin: '', asbest: 'Asbestzement in Spezialsäcken', mineralwolle: 'in Spezialsäcken', hout: '', elektrisch: '', 'koel-vries': '', banden: '', tuinafval: 'Privat kostenlos (Mainz bis 600 kg, Landkreis bis ca. 2 m³ je Tag)', kca: 'kostenpflichtig (Schadstoffannahmestelle)' }),
    limits: 'Grünabfälle kostenlos bis 600 kg (Mainz) bzw. ca. 2 m³ (Landkreis) je Tag; samstags keine größeren Fahrzeuge.', exceptions: xmas, exceptions_source_url: 'https://kaw-mainz-bingen.de/mmo/muellabfuhr-an-weihnachten-und-zum-jahreswechsel', none: ['holidays'], checked_at: '2026-12-18', source_url: LK('Entsorgungszentrum-Budenheim'),
  }),
  lk('Wertstoffhof-Bacharach', 'Bacharach', 'bacharach', 'An der K 21, Richtung Henschhausen, 55422 Bacharach', 50.070713, 7.768986, false, { notes: [...lkNotes, 'Kein Flachglas.'], accepts: lkAcc('vlakglas') }),
  lk('Wertstoffhof-Bingen-Buedesheim', 'Bingen am Rhein', 'buedesheim', 'Saarlandstraße, Richtung Dietersheim, 55411 Bingen-Büdesheim', 49.942112, 7.911225, true, { district: 'Büdesheim', notes: [...lkNotes, 'Kein Grünschnitt.'], accepts: lkAcc('tuinafval') }),
  lk('Wertstoffhof-Bodenheim', 'Bodenheim', 'bodenheim', 'Wormser Straße, Ortsausgang Richtung Nackenheim, 55294 Bodenheim', 49.92305, 8.3194, true, {
    source_url: 'https://kaw-mainz-bingen.de/lk/wertstoffhoefe', checked_at: '2026-12-18',
  }),
  lk('Wertstoffhof-Gau-Algesheim', 'Gau-Algesheim', 'gau-algesheim', 'Ingelheimer Straße, Nähe Bahnhof, 55435 Gau-Algesheim', 49.962723, 8.021471, false),
  lk('Wertstoffhof-Guntersblum', 'Guntersblum', 'guntersblum', 'Gimbsheimer Straße, Nähe Wasserwerk, 67583 Guntersblum', 49.795419, 8.35584, true),
  lk('Wertstoffhof-Ingelheim', 'Ingelheim am Rhein', 'ingelheim', 'Konrad-Adenauer-Straße, Nähe Autobahnbrücke, 55218 Ingelheim', 49.985536, 8.051715, true),
  lk('Wertstoffhof-Ingelheim-Heidesheim', 'Ingelheim am Rhein', 'heidesheim', 'Heidenfahrtstraße 66, bei der ehemaligen Kläranlage, 55262 Heidesheim', 49.999542, 8.10261, true, { district: 'Heidesheim', notes: [...lkNotes, 'Kein Grünschnitt.'], accepts: lkAcc('tuinafval') }),
  lk('Wertstoffhof-Nieder-Olm', 'Nieder-Olm', 'nieder-olm', 'Georg-Taulke-Allee, neben Bauhof, 55268 Nieder-Olm', 49.909267, 8.19602, true),
  lk('Wertstoffhof-Oppenheim', 'Oppenheim', 'oppenheim', 'Rheinstraße 74, bei der Kläranlage, 55276 Oppenheim', 49.855027, 8.372117, true),
  lk('Wertstoffhof-Sprendlingen', 'Sprendlingen', 'sprendlingen', 'Gelände der ehemaligen Kreismülldeponie, an der L 415, 55576 Sprendlingen', 49.883949, 8.008802, true, { notes: [...lkNotes, 'Kein Grünschnitt.'], accepts: lkAcc('tuinafval') }),
  lk('Wertstoffhof-Undenheim', 'Undenheim', 'undenheim', 'An der Römervilla / An der Molkerei, 55278 Undenheim', 49.840426, 8.241453, true),
];
