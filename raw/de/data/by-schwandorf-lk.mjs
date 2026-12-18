import { A, H, L, R as rule, X } from '../lib.mjs';
// Landkreis Schwandorf: 23 Recyclinghöfe of the Landkreis (sites and staff provided by the Gemeinden).
// General rules: https://www.landkreis-schwandorf.de/B%C3%BCrgerservice/Abfallwirtschaft/
// Hours from the Landkreis address directory (one page per Hof, FID 41.xxxx.1). Note: the site answers 404 to non-browser user agents.
const gen = 'https://www.landkreis-schwandorf.de/B%C3%BCrgerservice/Abfallwirtschaft/';
const src = (n) => `https://www.landkreis-schwandorf.de/B%C3%BCrgerservice/Abfallwirtschaft/index.php?object=tx,3300.1&ModID=9&FID=41.${n}.1&kuo=2&NavID=1901.77`;
// Round 8: accepted list from the general page ("Folgende Abfallarten können an den Recyclinghöfen angeliefert werden");
// CDs/DVDs and Druckerpatronen ("Rote Tonne") from the Landratsamt Abfall-ABC; Großgeräte only in Schwandorf and Oberviechtach.
// DK-I material (Asbest, Gipskarton, Mineralwolle, kontaminiertes Erdreich) goes to the Deponie Steinmühle; PV modules only via Fa. Lober.
// The per-Hof detail pages answer 404 to our fetcher, so no Hof phone or holiday rule could be read: phone = Abfallwirtschaft im Landratsamt.
const ACC = {
  'grof-restafval': 'kostenlos, Kleinmengen bis 0,5 m³ pro Anlieferungstag', hout: 'nur Altholz aus dem Innenbereich', metaal: 'Schrott (z. B. Fahrräder, Bleche, Metallrohre, ölfreie Öfen)',
  puin: 'z. B. Mauersteine, Mörtelreste, Fliesen, Keramik', vlakglas: 'Fenster-, Isolier- und Drahtglas ohne Rahmen', frituurvet: 'ohne Essensreste',
  elektrisch: 'nur Kleingeräte (Großgeräte nur in Schwandorf und Oberviechtach)', 'harde-kunststof': 'z. B. Blumenkästen, Wäschekörbe, Eimer, Gartenmöbel',
  textiel: 'nur sauber und trocken', gft: 'Küchenabfälle in NATURABIOMAT-Beuteln (kostenlos bei Gemeinde/Landratsamt)', papier: 'nur Kartonagen, gefaltet oder zerlegt',
  cd: 'in der „Roten Tonne“', cartridges: 'in der „Roten Tonne“',
};
const ACC_BIG = { ...ACC, elektrisch: 'Klein- und Großgeräte (z. B. Fernseher, Waschmaschine, Herd)', 'koel-vries': '' };
const NOT_ACC = ['asbest', 'gips', 'mineralwolle', 'zonnepanelen'];
const ZVS = 'https://www.zv-staedtedreieck.de/das-sind-wir/interkommunaler-recyclinghof';
// All Mon–Sat dates from a to b (inclusive), for the Teublitz Betriebsurlaub.
const days = (a, b) => { const out = []; for (let d = new Date(a + 'T12:00:00Z'); d <= new Date(b + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() !== 0) out.push(d.toISOString().slice(0, 10)); return out; };
const NOTES = ['Telefonnummer: Abfallwirtschaft im Landratsamt Schwandorf.', 'Problemabfälle (z. B. Batterien, Leuchtstoffröhren) sammelt das Schadstoffmobil im Frühjahr und Herbst.'];
const R = (n, city, site, address, hours, { ownNotes = false, ...o } = {}) => L({
  kreis: '09376', city, site, name: `Recyclinghof ${city}`, operator: 'Landkreis Schwandorf', address, hours: H(hours),
  appointment: 'none', checked_at: '2026-12-18',
  accepts: A(ACC), accepts_source_url: gen, not_accepted: NOT_ACC, phone: '09431 471-254',
  none: ['payment', 'exceptions', 'holidays'],
  access: 'Für Bürger, die an die öffentliche Abfallentsorgung des Landkreises angeschlossen sind. Keine Anlieferung durch Gewerbebetriebe.',
  fees: [{ item: 'Anlieferung zu den Öffnungszeiten', price: 'kostenlos' }], fees_source_url: gen,
  limits: 'Höchstens 0,5 m³ pro Öffnungstag. Elektrogroßgeräte nur in Schwandorf und Oberviechtach.',
  hours_note: 'Einlass in der Regel bis 15 Minuten vor Schließung.',
  source_url: src(n), ...o,
  notes: [...(o.notes || []), ...(ownNotes ? [] : NOTES)],
});
const WINTERZEIT = { wintertime: true, offset_days: 0 };
export default [
  R(1203, 'Bodenwöhr', 'blechhammer', 'Willi-Illbruck-Straße, Gewerbegebiet Blechhammer, 92439 Bodenwöhr', 'mi 16:00-18:00; sa 09:00-12:00',
    { alt_hours: [{ label: 'November bis März', hours: H('sa 09:00-12:00'), period: { from: '11-01', to: '03-31' } }] }),
  R(1204, 'Bruck i.d. OPf.', 'grubmuehlstrasse', 'Grubmühlstraße 6 (Bauhof), 92436 Bruck i. d. OPf.', 'mi 14:00-17:00; sa 09:00-13:00',
    { alt_hours: [{ label: 'Winter (Dezember bis Februar)', hours: H('mi 15:00-17:00; sa 09:00-12:00'), period: { from: '12-01', to: '02-28' } }] }),
  R(1207, 'Dieterskirchen', 'horneckgasse', 'Horneckgasse (Bauhof), 92542 Dieterskirchen', '',
    { rules: [rule('sa 09:00-12:00', { weeks: 'odd' })], hours_note: 'Nur jeden zweiten Samstag (ungerade Kalenderwoche). Einlass in der Regel bis 15 Minuten vor Schließung.' }),
  R(1209, 'Maxhütte-Haidhof', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 2, 93142 Maxhütte-Haidhof', 'do 14:00-17:00; sa 09:00-12:00',
    { notes: ['Neben dem interkommunalen Recyclinghof in Teublitz (Am Eisenwerk 10) weiterhin in der Liste des Landkreises geführt.'] }),
  R(1210, 'Nabburg', 'bruennlweg', 'Brünnlweg 19 (städtischer Bauhof), 92507 Nabburg', 'fr 13:00-17:00; sa 08:00-12:00'),
  R(1211, 'Neukirchen-Balbini', 'fronauer-strasse', 'Fronauer Straße 36 (Bauhof), 92445 Neukirchen-Balbini', 'sa 10:00-12:00',
    { alt_hours: [{ label: 'April bis September (Freitag ungerade, Samstag gerade Kalenderwochen)', hours: H(''), period: { from: '04-01', to: '09-30' } }],
      rules: [rule('fr 16:00-18:00', { weeks: 'odd', period: { from: '04-01', to: '09-30' }, label: 'April bis September' }),
        rule('sa 10:00-12:00', { weeks: 'even', period: { from: '04-01', to: '09-30' }, label: 'April bis September' })],
      hours_note: 'April bis September: Samstag nur in geraden, Freitag nur in ungeraden Kalenderwochen; Oktober bis März jeden Samstag. Einlass in der Regel bis 15 Minuten vor Schließung.' }),
  R(1212, 'Neunburg vorm Wald', 'aeussere-neukirchner-strasse', 'Äußere Neukirchner Straße, 92431 Neunburg vorm Wald', 'di 09:00-10:45; do 17:00-18:45; sa 09:00-12:45',
    { hours_note: 'Donnerstagstermin entfällt von Oktober bis April witterungsabhängig. Einlass in der Regel bis 15 Minuten vor Schließung.' }),
  R(1214, 'Nittenau', 'bodensteiner-strasse', 'Bodensteiner Straße 47 (städtischer Bauhof), 93149 Nittenau', 'mi 13:00-16:00; fr 13:00-16:00; sa 09:00-12:00'),
  R(1215, 'Oberviechtach', 'am-schiessanger', 'Am Schießanger 16 (städtischer Bauhof), 92526 Oberviechtach', 'mi 08:30-11:30; sa 08:30-11:30',
    { limits: 'Höchstens 0,5 m³ pro Öffnungstag. Hier auch Elektrogroßgeräte.', accepts: A(ACC_BIG) }),
  R(1216, 'Pfreimd', 'naabweg', 'Naabweg (Bauhof), 92536 Pfreimd', 'mi 15:00-18:00; sa 09:00-12:00',
    { alt_hours: [{ label: 'Winterzeit', hours: H('mi 13:00-16:00; sa 09:00-12:00'), period: WINTERZEIT }] }),
  R(1217, 'Schmidgaden', 'lerchenfeld', 'Am Grüngutplatz im Lerchenfeld, 92546 Schmidgaden', 'sa 08:00-11:00'),
  R(1218, 'Schönsee', 'eslarner-strasse', 'Eslarner Straße (Bauschuttdeponie), 92539 Schönsee', 'fr 13:00-16:00; sa 08:00-10:30'),
  R(1219, 'Schwandorf', 'bayernwerk', 'Bayernwerk 18 (ehemaliges Bayernwerkgelände), 92421 Schwandorf', 'di 11:00-18:00; mi,do 11:00-17:00; fr 11:00-16:00; sa 08:00-12:00',
    { limits: 'Höchstens 0,5 m³ pro Öffnungstag. Hier auch Elektrogroßgeräte.', accepts: A(ACC_BIG),
      notes: ['An Karsamstagen immer geschlossen.'],
      exceptions: X({ '2027-03-27': 0 }), none: ['payment', 'holidays'] }),
  R(1221, 'Schwarzenfeld', 'naabstrasse', 'Naabstraße 19 (alte Kläranlage), 92521 Schwarzenfeld', 'do 15:00-18:00; sa 09:00-12:00',
    { alt_hours: [{ label: 'November bis März', hours: H('do 14:00-17:00; sa 09:00-12:00'), period: { from: '11-01', to: '03-31' } }] }),
  R(1225, 'Teunz', 'fuchsberg', 'Fuchsberg (ehemaliger Steinbruch), 92552 Teunz', 'sa 09:00-12:00', { district: 'Fuchsberg', name: 'Recyclinghof Teunz-Fuchsberg' }),
  R(1226, 'Thanstein', 'hebersdorf', 'Hebersdorf 1 (Bauhof), 92554 Thanstein', 'sa 09:00-11:00'),
  R(1227, 'Trausnitz', 'klaeranlage', 'In der Kläranlage, 92555 Trausnitz', 'sa 09:30-12:00', { notes: ['Grüngutannahme samstags 15-16 Uhr.'] }),
  R(1228, 'Wackersdorf', 'bauhofstrasse', 'Bauhofstraße 3, 92442 Wackersdorf', 'mi 13:00-17:00; sa 08:00-11:30'),
  R(1229, 'Wernberg-Köblitz', 'nuernberger-strasse', 'Nürnberger Straße, 92533 Wernberg-Köblitz', 'di 09:00-12:00; sa 08:00-12:00'),
  R(1230, 'Winklarn', 'johann-metzler-strasse', 'Johann-Metzler-Straße 31 (nahe Bauhof), 92559 Winklarn', 'sa 09:00-11:00'),
  R(2232, 'Schwarzhofen', 'general-stephan-strasse', 'General-Stephan-Straße 14 (Bauhof), 92447 Schwarzhofen', 'sa 10:00-12:00',
    { source_url: 'https://www.landkreis-schwandorf.de/B%C3%BCrgerservice/Abfallwirtschaft/Schwarzhofen-Recyclinghof.php?object=tx,3300.1.1&ModID=9&FID=41.2232.1&NavID=1901.77' }),
  R(0, 'Steinberg am See', 'am-bauhof', 'Am Bauhof 5, 92449 Steinberg am See', 'sa 08:30-11:30',
    { source_url: 'https://www.landkreis-schwandorf.de/B%C3%BCrgerservice/Abfallwirtschaft/Steinberg-am-See-Recyclinghof.php?object=tx,3300.1.1&ModID=9&FID=1901.38.1&NavID=1901.77',
      alt_hours: [{ label: 'Mai bis Oktober', hours: H('mi 14:00-15:00; sa 08:30-11:30'), period: { from: '05-01', to: '10-31' } }],
      notes: ['Grüngutcontainer getrennt vom Recyclinghof über den Festplatz erreichbar (Mo-Do 8-15 Uhr, Fr und Sa 8-12 Uhr).'] }),
  R(0, 'Teublitz', 'am-eisenwerk', 'Am Eisenwerk 10, Gewerbegebiet Süd-Ost, 93158 Teublitz', 'mo 14:00-19:00; di,mi 13:00-19:00; fr 09:00-12:00; sa 08:00-12:00',
    { name: 'Interkommunaler Recyclinghof Teublitz', operator: 'Zweckverband Städtedreieck', phone: '09471 9922-70',
      source_url: ZVS,
      access: 'Für Bürgerinnen und Bürger des Städtedreiecks (Burglengenfeld, Teublitz, Maxhütte-Haidhof); nur haushaltsübliche Kleinmengen.',
      limits: 'Haushaltsübliche Kleinmengen bis max. 0,5 m³; Elektrokleinteile bis 50 × 50 × 50 cm.',
      accepts: A({ 'grof-restafval': 'kostenlos, Kleinmengen bis 0,5 m³', hout: 'nur Altholz aus dem Innenbereich', metaal: 'Schrott', puin: 'nur recycelbarer Bauschutt',
        vlakglas: 'Flach- und Fensterglas', frituurvet: '', elektrisch: 'nur Elektrokleinteile bis 50 × 50 × 50 cm' }),
      accepts_source_url: ZVS,
      not_accepted: ['pmd', 'c-hout', 'mineralwolle', 'piepschuim', 'lampen', 'koel-vries', 'asbest', 'gips', 'zonnepanelen'],
      exceptions: X(Object.fromEntries([['2026-12-24', '2027-01-07'], ['2027-05-31', '2027-06-05'], ['2027-08-23', '2027-08-28'], ['2027-12-23', '2028-01-06']]
        .flatMap(([a, b]) => days(a, b)).concat(['2027-03-27']).map((d) => [d, 0]))),
      exceptions_source_url: ZVS, none: ['payment', 'holidays'],
      hours_note: 'Annahmeschluss 15 Minuten vor der Schließzeit. Betriebsurlaub 24.12.2026–07.01.2027, 31.05.–05.06.2027, 23.08.–28.08.2027, 23.12.2027–06.01.2028; zusätzlich am 27.03.2027 geschlossen.',
      ownNotes: true,
      notes: ['Interkommunaler Recyclinghof der Städte Burglengenfeld, Teublitz und Maxhütte-Haidhof; auch in der Liste des Landkreises Schwandorf geführt.',
        'Nicht angenommen werden u. a. Holz aus dem Außenbereich, Fenster, Dämmstoffe, Kfz-Teile, Leuchtstoffröhren und Elektrogroßgeräte.',
        'Blaue und weiße Wertstoffsäcke des Landkreises sind am Recyclinghof erhältlich.'] }),
];
