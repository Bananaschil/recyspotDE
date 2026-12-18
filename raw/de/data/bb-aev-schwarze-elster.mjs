import { H, X, L, R, A } from '../lib.mjs';
// Abfallentsorgungsverband Schwarze Elster (AEV): Landkreise Elbe-Elster (12062) and Oberspreewald-Lausitz (12066).
// Six Wertstoffhöfe; hours and closing days from the AEV Abfallkalender 2026 (current) and 2027, addresses/coords from the website.
const page = 'https://www.schwarze-elster.de/abfallentsorgung/wertstoffhoefe';
const k26 = 'https://www.schwarze-elster.de/_Resources/Persistent/b/8/0/f/b80f7371ba8bdcea20e77ecdecb9baafb4f9a5cf/Abfallkalender%202026.pdf';
const k27 = 'https://www.schwarze-elster.de/_Resources/Persistent/2/4/3/9/2439d8362b32796ad5787b0204067c596b677caf/Abfallkalender%202027.pdf';
const op = 'Abfallentsorgungsverband Schwarze Elster (AEV)';
// "Vom 23.12.2026 bis 02.01.2027 bleiben alle Wertstoffhöfe geschlossen" (Kalender 2026); same for 23.12.2027-02.01.2028 (Kalender 2027).
const days = (from, n) => Array.from({ length: n }, (_, i) => new Date(Date.UTC(...from.split('-').map((v, j) => (j === 1 ? v - 1 : +v))) + i * 864e5).toISOString().slice(0, 10));
const xmas = [...days('2026-12-23', 11), ...days('2027-12-23', 11)];
const ex = (...extra) => X(Object.fromEntries([...xmas, ...extra].sort().map((d) => [d, 0])));
const PL = 'https://www.schwarze-elster.de/_Resources/Persistent/';
const pl = {
  hoerlitz: PL + 'd/4/2/d/d42d34c919ed7fe7f0e76ed20b45ed20af6e7026/2025_Preisliste_Hoerlitz.pdf',
  lauchhammer: PL + 'b/6/7/2/b6721b2128f895a3cc29ca64c47c247126c44903/2025_Preisliste_Lauchhammer.pdf',
  finsterwalde: PL + 'e/a/2/4/ea24cd366f3387f999a9d2dc51d1dfbbfc63954c/10_2026_Preisliste_Finsterwalde.pdf',
  liebenwerda: PL + 'b/7/f/0/b7f0314b46dff5f05c0bb286aa109c334c147877/2025_Preisliste_Bad%20Liebenwerda.pdf',
  freienhufen: PL + '9/0/0/2/900247318adf4492dfe686bf81a6eab06027848b/2025_Preisliste_Freienhufen.pdf',
  herzberg: PL + 'e/3/5/f/e35fe920073b62659be2d276ca7de236e022226e/2025_Preisliste_Herzberg.pdf',
};
// Benutzerordnungen: Finsterwalde/Lauchhammer "in bar oder per EC-Karte", Herzberg "in bar"; Hörlitz, Bad Liebenwerda, Freienhufen are image-only PDFs.
const bo = {
  finsterwalde: PL + '4/d/6/5/4d6503c9b469721b675a68131727b64510036448/2025_05_Benutzerordnung_Finsterwalde.pdf',
  lauchhammer: PL + 'f/3/7/2/f3724bf5b2d604c10d2cb42a5047935fafe21193/2025_05_Benutzerordnung_Lauchhammer.pdf',
  herzberg: PL + '1/e/d/c/1edcaee5826a72e6e435eb6da8decfc553035baf/2024_06BO_Herzberg.pdf',
};
// Kostenfrei on all Höfe (Abfallkalender 2027); paid items from the per-Hof Preislisten (prices incl. MwSt., Rest-/Sperrmüll ohne MwSt.).
const free = {
  pmd: 'kostenfrei', papier: 'aus privaten Haushalten kostenfrei', elektrisch: 'kostenfrei', metaal: 'Schrott kostenfrei',
  cd: 'CDs/DVDs ohne Hülle kostenfrei', cartridges: 'Toner und Druckerpatronen kostenfrei', lampen: 'Energiesparlampen kostenfrei',
  textiel: 'gebrauchsfähige Alttextilien und Schuhe kostenfrei', batterijen: 'kostenfrei (keine Starterbatterien)',
  'grof-restafval': 'bis 6 m³ kostenfrei; darüber € 23,42 pro m³ bzw. € 234,24 pro t (ohne MwSt.)',
  restafval: 'gemischte Siedlungsabfälle € 50,34 pro m³ bzw. € 201,36 pro t (ohne MwSt.); unter 20 kg pauschal € 4,00',
};
const paid = {
  banden: 'Pkw-Reifen bis SUV-Größe € 80,00 pro m³ bzw. € 370,00 pro t',
  puin: 'Bauschutt (Beton, Ziegel) € 55,00 pro m³ bzw. € 45,00 pro t; Fliesen/Keramik € 150,00 pro t',
  vlakglas: 'Glas (Bauabfall) € 100,00 pro t',
  'c-hout': 'belastetes Holz, Holzfenster € 45,00 pro m³ bzw. € 205,00 pro t',
  gips: '€ 175,00 pro m³ bzw. € 195,00 pro t',
  'bouw-sloopafval': 'Baumischabfall € 85,00 pro m³ bzw. € 360,00 pro t',
  tuinafval: 'Baum-/Strauchschnitt € 8,00 pro m³; Sack bis 120 l € 1,00',
  asbest: 'Asbestzementplatten (2 × 1 m) € 9,40 pro Stück, sonst € 235,00 pro t; nur in geeigneten Säcken verpackt',
  mineralwolle: 'Dämmmaterial in Säcken € 45,00 pro m³ bzw. € 945,00 pro t',
  dakleer: 'Bitumenwellpappe € 285,00 pro m³; teerhaltige Dachpappe € 370,00 pro m³, nur mit Analyse-Nachweis',
};
const pick = (keys) => Object.fromEntries(keys.map((k) => [k, paid[k]]));
const kca = { kca: 'nur an den Schadstoff-Annahmeterminen (siehe Hinweise)' };
const site = {
  'Wertstoffhof Finsterwalde': { pl: 'finsterwalde', acc: { ...free, ...paid, ...kca }, not: [], pay: 'Bar oder EC-Karte' },
  'Wertstoffhof Bad Liebenwerda': { pl: 'liebenwerda', acc: { ...free, ...pick(['banden', 'vlakglas', 'c-hout', 'gips', 'bouw-sloopafval', 'asbest', 'mineralwolle', 'dakleer']), puin: 'nur Fliesen/Keramik € 150,00 pro t; kein Bauschutt', ...kca }, not: ['tuinafval'] },
  'Wertstoffhof Herzberg': { pl: 'herzberg', acc: { ...free, ...kca }, not: ['banden', 'puin', 'vlakglas', 'c-hout', 'gips', 'bouw-sloopafval', 'tuinafval', 'asbest', 'mineralwolle', 'dakleer'], pay: 'Nur bar' },
  'Wertstoffhof Lauchhammer': { pl: 'lauchhammer', acc: { ...free, ...pick(['banden', 'puin', 'vlakglas', 'c-hout', 'gips', 'bouw-sloopafval', 'tuinafval']) }, not: ['asbest', 'dakleer', 'mineralwolle', 'kca'], pay: 'Bar oder EC-Karte' },
  'Wertstoffhof Hörlitz': { pl: 'hoerlitz', acc: { ...free, ...paid, ...kca }, not: [] },
  'Wertstoffhof Freienhufen': { pl: 'freienhufen', acc: { ...free, ...pick(['banden', 'puin', 'vlakglas', 'c-hout', 'gips', 'bouw-sloopafval', 'tuinafval', 'asbest', 'mineralwolle']), ...kca }, not: ['dakleer'] },
};
const post = (r) => {
  const x = site[r.name];
  const out = { ...r, accepts: A(x.acc), not_accepted: x.not, fees_source_url: pl[x.pl], accepts_source_url: pl[x.pl] };
  if (x.pay) { out.payment = x.pay; out.payment_source_url = bo[x.pl]; }
  return out;
};
const common = {
  operator: op, appointment: 'none', checked_at: '2026-12-18', none: ['holidays'],
  access: 'Nur Abfälle, die im Verbandsgebiet des AEV (Landkreise Elbe-Elster und Oberspreewald-Lausitz) angefallen sind.',
  limits: 'Sperrmüll bis 6 m³ kostenfrei. Kleinstmengen unter 20 kg werden pauschal abgerechnet. Asbest und Dämmwolle nur in geeigneten Säcken, Dachpappe nur mit Analyse; Abfälle vorsortiert anliefern.',
  fees: [
    { item: 'Sperrmüll bis 6 m³', price: 'kostenlos' },
    { item: 'Leichtverpackungen, Papier/Pappe (private Haushalte), Elektrogeräte, Schrott, CDs/DVDs, Toner, Energiesparlampen, Alttextilien und Schuhe, Batterien', price: 'kostenlos' },
    { item: 'Altreifen, Bauabfälle (Baumischabfall, Bauschutt, belastetes Holz, Fenster, Flachglas, Fliesen usw.), Gipsabfälle, Gartenabfälle, gemischte Siedlungsabfälle, Sperrmüll über 6 m³', price: 'kostenpflichtig nach Preisliste des Wertstoffhofs' },
  ],
  fees_source_url: k27,
  exceptions_source_url: k26,
  notes: ['Abfälle vorsortiert anliefern; vermischte Abfälle werden zurückgewiesen.', 'Bei vollen Containern kann das Personal die Annahme verweigern.'],
};
export default [
  L({ ...common, kreis: '12062', city: 'Finsterwalde', site: 'am-hollaender', name: 'Wertstoffhof Finsterwalde',
    address: 'Am Holländer 19, 03238 Finsterwalde', phone: '0160 98 96 36 03',
    hours: H('mi 10:00-17:00; do 10:00-18:00; fr 10:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27', '2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 10.02., 03.03., 12.08. und 26.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Ofenschutt.', 'Auf dem Betriebsgelände der Fröschke FILA GmbH.'],
    lat: 51.64111, lng: 13.71545, source_url: page }),
  L({ ...common, kreis: '12062', city: 'Bad Liebenwerda', site: 'torgauer-strasse', name: 'Wertstoffhof Bad Liebenwerda',
    address: 'Torgauer Straße 79, 04924 Bad Liebenwerda', phone: '035341 47820',
    hours: H('di 12:00-17:00; do 12:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 02.02., 16.02., 03.08. und 17.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Bauschutt, Gartenabfällen und Ofenschutt.', 'Auf dem Gelände der Wuerth Baumaschinen GmbH.'],
    lat: 51.51624, lng: 13.38253, source_url: page }),
  L({ ...common, kreis: '12062', city: 'Herzberg (Elster)', site: 'osterodaer-strasse', name: 'Wertstoffhof Herzberg',
    address: 'Osterodaer Straße 10, 04916 Herzberg (Elster)', phone: '03535 24 55 50',
    hours: H('di 12:00-18:00; do 12:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme an jedem 2. Dienstag im Monat, 14:00-17:00 Uhr.', 'Von den kostenpflichtigen Abfällen nur gemischte Siedlungsabfälle und Sperrmüll über 6 m³.', 'Betriebsstätte der Remondis Brandenburg GmbH.'],
    lat: 51.69452, lng: 13.25793, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Lauchhammer', site: 'ikw-strasse', name: 'Wertstoffhof Lauchhammer',
    address: 'IKW-Straße 16-18, 01979 Lauchhammer', phone: '0175 24 35 19 6',
    hours: H('mo 11:30-17:00; di 11:30-18:00'), rules: [R('sa 08:00-12:00', { weeks: 'odd' })],
    hours_note: 'Zusätzlich samstags 08:00-12:00 Uhr, aber nur in ungeraden Kalenderwochen.',
    exceptions: ex(),
    notes: [...common.notes, 'Keine Annahme von Schadstoffen; Schadstoffannahme montags 15:00-18:00 Uhr bei der Entsorgungszentrum GmbH, Zur alten Post 2, 01979 Lauchhammer.', 'Keine Annahme von Asbest, Bitumenplatten, Dachpappe, Dämmmaterial und Ofenschutt.'],
    lat: 51.47749, lng: 13.78636, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Hörlitz', site: 'an-der-hochkippe', name: 'Wertstoffhof Hörlitz',
    address: 'An der Hochkippe 3, 01968 Hörlitz', phone: '0151 52 53 57 04',
    hours: H('mo 10:00-17:00; di 10:00-18:00; mi-fr 10:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27', '2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 11.02., 22.02., 09.08. und 23.08., jeweils 13:00-17:00 Uhr.'],
    lat: 51.51904, lng: 13.95394, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Freienhufen', site: 'bergmannstrasse', name: 'Wertstoffhof Freienhufen',
    address: 'Bergmannstraße 44, 01983 Freienhufen', phone: '0151 62 67 39 15',
    hours: H('do 11:30-18:00; fr 11:30-17:00'),
    exceptions: ex('2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 04.02., 18.02., 05.08. und 19.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Dachpappe und Ofenschutt.'],
    lat: 51.58206, lng: 13.98032, source_url: page }),
].map(post);
