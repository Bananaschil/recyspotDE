import { H, L, R, X, A } from '../lib.mjs';
// Landkreis Bad Tölz-Wolfratshausen: Wertstoffhöfe ("Tölzer Konzept"), Abfallwirtschaft durch WGV Recycling GmbH / AWU.
// Hours, addresses, notes and coordinates from the WGV AWIDO portal (Sammelstellen, Kategorie Wertstoffhof), linked from wgv-quarzbichl.de/toelzer-konzept/wertstoffhoefe/.
// Not included: Wertstoffhof Wackersberg (Steinsäge 140) – seit 03.11.2025 wegen Baumaßnahmen auf längere Zeit geschlossen.
const src = 'https://wgv.cubefour.de/sammelstellen.html?category=00000000-0000-0000-0000-000000000001';
const LIMIT = 'Max. 1 m³ (Summe aller Wertstoffe) pro Anliefertag.';
const NOTE = 'Angenommen werden u. a. Papier, Kartons, Glas, Metallschrott, Elektrokleingeräte bis 30 cm, Batterien, Energiesparlampen/LED, CDs, Kleidung.';
const w = (city, site, address, hours, lat, lng, extra = {}) => L({
  kreis: '09173', city, site, name: `Wertstoffhof ${city}`, operator: 'WGV Recycling GmbH (Landkreis Bad Tölz-Wolfratshausen)',
  address, hours: H(hours), limits: LIMIT, notes: [NOTE],
  phone: '08179 933-33', lat, lng, source_url: src, ...extra,
});
const alt = (label, h, from, to) => ({ label, hours: H(h), period: { from, to } });
const LIST = [
  w('Bad Heilbrunn', 'bauhof', 'Schilcherholzweg 22 (im Bauhof), Bad Heilbrunn', 'mo 11:00-13:00; di 16:00-18:00; fr 15:00-18:00; sa 09:00-12:00', 47.750362, 11.465917,
    { hours_note: 'März bis Oktober.', alt_hours: [alt('November bis Februar', 'mo 11:00-13:00; fr 15:00-18:00; sa 09:00-12:00', '11-01', '02-28')] }),
  w('Bad Tölz', 'dietramszeller-strasse', 'Dietramszeller Str. 30 (vor dem Bauhof), Bad Tölz', 'di,mi,fr 08:00-12:00,12:30-16:30; sa 08:00-12:00', 47.763725, 11.569314,
    { notes: ['Angenommen werden u. a. Papier, Kartons, Glas, Leichtverpackungen, Metallschrott, Elektrokleingeräte bis 30 cm, Batterien, Energiesparlampen/LED, Kleidung.'] }),
  w('Benediktbeuern', 'bauhof', 'Häusernstraße 31 (im Bauhof), Benediktbeuern', 'mi 16:00-18:00; sa 09:00-12:00', 47.702859, 11.424327,
    { hours_note: 'Mai bis Oktober.', alt_hours: [alt('November bis April', 'sa 09:00-12:00', '11-01', '04-30')] }),
  w('Bichl', 'pitzweg', 'Pitzweg 4, Bichl (Zufahrt über Falak, nach Abzweig Sportplatzstraße vor der Brücke über die Bundesstraße rechts)', 'sa 09:00-13:00', 47.727995, 11.408865,
    { hours_note: 'Juli/August und November bis April nur samstags.', alt_hours: [alt('Mai bis Juni', 'mi 15:00-17:00; sa 09:00-13:00', '05-01', '06-30'), alt('September bis Oktober', 'mi 15:00-17:00; sa 09:00-13:00', '09-01', '10-31')] }),
  w('Dietramszell', 'obermuehltal', 'Am Maureranger 4, Obermühltal, Dietramszell', 'mi 09:00-12:00; do 14:00-17:00; sa 09:00-12:00', 47.844317, 11.588199, { district: 'Obermühltal' }),
  w('Egling', 'sauerlacher-strasse', 'Sauerlacher Str. 4, Egling', 'mi 09:00-12:00; sa 09:00-12:00', 47.9239, 11.510434),
  w('Eurasburg', 'bauhof', 'Unterherrnhauser Str. 2 (im Bauhof), Eurasburg', 'mi 17:00-19:00; sa 09:00-13:00', 47.852421, 11.404641),
  w('Eurasburg', 'quarzbichl', 'Quarzbichl 12, Eurasburg', 'mo-fr 07:30-16:30; sa 08:00-12:00', 47.795609, 11.404997,
    { district: 'Quarzbichl', name: 'Wertstoffhof Quarzbichl (WGV Recycling GmbH)', operator: 'WGV Recycling GmbH', phone: '08179 933-0', limits: undefined, hazardous: true,
      notes: ['Gewerbeanlieferung Mo-Do 07:30-15:30, Fr 07:30-12:00.', 'Stationäre Problemstoffannahme samstags (kostenpflichtige Problemabfälle und größere Mengen).'],
      fees_source_url: 'https://wgv-quarzbichl.de/gebuehrenpreise/preise-selbstanlieferung/' }),
  w('Gaißach', 'bauhof', 'Weidenstr. 8 (im Bauhof), Gaißach', 'mi,fr 15:00-18:00', 47.739833, 11.566439,
    { hours_note: 'April bis Oktober.', alt_hours: [alt('November bis März', 'mi,fr 14:00-17:00', '11-01', '03-31')] }),
  w('Geretsried', 'nord', 'Malvenweg 8, Geretsried', 'di 09:00-12:00,13:00-17:00; mi-fr 07:30-12:00,13:00-17:00; sa 08:00-12:00', 47.887887, 11.461838,
    { name: 'Wertstoffhof Geretsried Nord', notes: ['Angenommen werden u. a. Papier, Kartons, Glas, Leichtverpackungen, Metallschrott, Elektrokleingeräte bis 30 cm, Batterien, Energiesparlampen/LED, Kleidung.'] }),
  w('Geretsried', 'sued', 'Jeschkenstr. 3 (östliches Ende, Nähe Tattenkofener Str.), Geretsried', 'mo,mi 10:00-17:00; sa 09:00-12:00', 47.856404, 11.505572,
    { name: 'Wertstoffhof Geretsried Süd', notes: ['Angenommen werden u. a. Papier, Kartons, Glas, Metallschrott, Elektrogeräte mittlerer Größe (keine Bildschirme), Lithium-Akkus aus Haushaltsgeräten, Batterien, Kleidung, Grünabfälle.'] }),
  w('Greiling', 'am-vorberg', 'Am Vorberg, Greiling (zwischen Greiling und Reichersbeuern von der B 472 in den Engen-Gasteig-Weg abbiegen, ausgeschildert)', 'mo-fr 07:30-16:30; sa 08:00-12:00', 47.754675, 11.621673,
    { name: 'Entsorgungszentrum Am Vorberg', limits: undefined, notes: [], hours_note: 'April bis Oktober.', alt_hours: [alt('November bis März (montags geschlossen)', 'di-fr 07:30-16:30; sa 08:00-12:00', '11-01', '03-31')] }),
  w('Icking', 'mittenwalder-strasse', 'Mittenwalder Str. 22 (an der B 11, Ecke Wenzberg), Icking', 'mi 16:00-18:00; fr 14:00-18:00; sa 09:00-13:00', 47.951435, 11.435505),
  w('Jachenau', 'sportplatz', 'gegenüber Wieden 15, neben dem Sportplatz, Jachenau', 'sa 10:00-12:00', 47.602465, 11.452833),
  w('Kochel am See', 'bauhof', 'Triministr. 4 (im Bauhof), Kochel am See', 'sa 09:00-12:00', 47.659899, 11.358801,
    { notes: ['Angenommen werden u. a. Papier, Kartons, Glas, Leichtverpackungen, Metallschrott, Elektrokleingeräte bis 30 cm, Batterien, Energiesparlampen/LED, Kleidung.'] }),
  w('Kochel am See', 'walchensee', 'Am Tanneneck 8, Walchensee (während der Bauphase auf dem Parkplatz gegenüber)', 'do 17:30-20:00', 47.596306, 11.315774,
    { district: 'Walchensee', name: 'Wertstoffhof Walchensee', hours_note: 'April bis Oktober.', alt_hours: [alt('November bis März', 'do 16:15-18:15', '11-01', '03-31')] }),
  w('Königsdorf', 'rossmoosweg', 'Rossmoosweg 1 (Umgehungsstraße Ecke Sägstraße), Königsdorf', 'di 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00', 47.819099, 11.476585),
  w('Lenggries', 'bauhof', 'Sylvensteinstr. 58 (im Bauhof), Lenggries', 'mi,fr 13:00-17:00; sa 08:00-12:00', 47.664994, 11.584076,
    { hours_note: 'April bis Oktober.', alt_hours: [alt('November bis März', 'mi,fr 13:00-16:00; sa 09:00-12:00', '11-01', '03-31')] }),
  w('Münsing', 'degerndorf', 'Windberg 16 (im Bauhof Degerndorf), Münsing', 'di,do 16:00-19:00', 47.884755, 11.382432,
    { district: 'Degerndorf', rules: [R('sa 09:00-12:00', { weeks: 'odd' })],
      hours_note: 'Samstags nur in den Wochen der Restmülltonnen-Leerung geöffnet (derzeit ungerade Kalenderwochen), z. B. am 19.12.2026.',
      exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src, checked_at: '2026-12-18',
      verify: '[2027] Samstage an die Restmüll-Wochen gekoppelt; AWIDO-Portal der WGV listet Samstagstermine nur bis 19.12.2026 (alle ungerade KW), Termine 2027 noch nicht online.' }),
  w('Sachsenkam', 'holzkirchner-strasse', 'Holzkirchner Str. (Nähe B 13), Sachsenkam', 'fr 14:00-16:00; sa 10:00-12:00', 47.811294, 11.650712),
  w('Schlehdorf', 'bauhof', 'Rauter Str. 1/2 (im Bauhof), Schlehdorf', 'sa 09:00-12:00', 47.65288, 11.311838),
  w('Wolfratshausen', 'geltinger-strasse', 'Geltinger Straße, Ecke Hans-Urmiller-Ring, Wolfratshausen', 'mo,di,do,fr 12:30-17:00; sa 10:00-13:00', 47.899667, 11.421705,
    { notes: ['Angenommen werden u. a. Papier, Kartons, Glas, Metallschrott, Elektrogeräte mittlerer Größe (keine Bildschirme), Lithium-Akkus aus Haushaltsgeräten, Batterien, Kleidung, Grünabfälle.'] }),
];
// Round 8 (2026-12-18). Wertstoffhöfe: accepted/not accepted lists and the commercial 1 m³ rule from the WGV page "Wertstoffhöfe";
// packaging containers only at Bad Tölz, Geretsried Malvenweg, Wolfratshausen, Kochel am See and the two Entsorgungszentren;
// no green waste at Geretsried Malvenweg and Egling. Entsorgungszentren Quarzbichl and Am Vorberg: WGV "Preise Anlieferung von privat"
// (gültig ab 01.08.2026) and the holiday hours on the same WGV site (24.12. bis 11:30, 31.12. bis 15:30).
const WSH = 'https://wgv-quarzbichl.de/toelzer-konzept/wertstoffhoefe/';
const PRICES = 'https://wgv-quarzbichl.de/gebuehrenpreise/preise-selbstanlieferung/';
const PMD = ['Bad Tölz|dietramszeller-strasse', 'Geretsried|nord', 'Wolfratshausen|geltinger-strasse', 'Kochel am See|bauhof'];
const NO_GREEN = ['Geretsried|nord', 'Egling|sauerlacher-strasse'];
const MID_E = ['Geretsried|sued', 'Wolfratshausen|geltinger-strasse'];
const wshAcc = (key) => A({ glas: 'Glasflaschen und Schraubgläser', papier: 'Papier und zerlegte Kartonagen', metaal: 'Grobschrott (keine Kfz-Teile)',
  ...(NO_GREEN.includes(key) ? {} : { tuinafval: 'bis 1 m³' }), ...(PMD.includes(key) ? { pmd: 'Leichtverpackungen und Styroporverpackungen' } : {}),
  elektrisch: MID_E.includes(key) ? 'auch Geräte mittlerer Größe (keine Bildschirme)' : 'nur Kleingeräte bis 30 cm', cartridges: '', cd: 'CDs/DVDs', lampen: 'Energiesparlampen, LED',
  batterijen: 'Haushaltsbatterien und -akkus', kurk: 'Naturkork', textiel: 'Kleidung und Schuhe, sauber und verpackt' });
const WSH_R8 = (key) => ({ accepts: wshAcc(key), accepts_source_url: WSH, not_accepted: ['harde-kunststof', 'grof-restafval', 'hout', 'bouw-sloopafval', 'kca'],
  access: 'Privathaushalte; Gewerbebetriebe nur, wenn die Gesamtmenge aller Wertstoffe unter 1 m³ liegt.', appointment: 'none',
  none: ['fees', 'payment', 'holidays'] });
const EZ_FEES = [
  { item: 'Kleinstmengen- / Kleinmengenpauschale ohne Verwiegung', price: '€ 5,00 / € 10,00' },
  { item: 'Sperrmüll, Restabfall', price: '€ 28,56 / 100 kg' }, { item: 'Holz Klasse 1–3 (innen)', price: '€ 5,95 / 100 kg' },
  { item: 'Holz Klasse 4 (außen, belastet)', price: '€ 11,90 / 100 kg' }, { item: 'Mineralische Abfälle (Bauschutt u. ä.)', price: '€ 17,85 / 100 kg' },
  { item: 'Grünabfälle ab dem dritten m³', price: '€ 7,14 / 100 kg' }, { item: 'Bioabfall', price: '€ 9,52 / 100 kg' },
  { item: 'Polystyrol-Dämmstoffe', price: '€ 59,50 / 100 kg' }, { item: 'Altreifen (nur Pkw)', price: '€ 6,00 pro Stück' },
  { item: 'Haushaltsübliche Elektrogeräte, Grobschrott, Papier, Glas, Flachglas, Verkaufsverpackungen', price: 'kostenfrei' },
];
const EZ_ACC = { 'grof-restafval': '€ 28,56 / 100 kg', restafval: '€ 28,56 / 100 kg', hout: 'Klasse 1–3: € 5,95 / 100 kg', 'c-hout': 'Klasse 4: € 11,90 / 100 kg',
  puin: '€ 17,85 / 100 kg', tuinafval: 'ab dem dritten m³ € 7,14 / 100 kg', gft: '€ 9,52 / 100 kg', piepschuim: 'Polystyrol-Dämmstoffe € 59,50 / 100 kg',
  banden: 'nur Pkw, € 6,00 pro Stück', elektrisch: 'haushaltsüblich kostenfrei', metaal: 'kostenfrei', papier: 'kostenfrei', glas: 'kostenfrei', vlakglas: 'kostenfrei', pmd: 'kostenfrei' };
const EZ = {
  'Eurasburg|quarzbichl': { accepts: A({ ...EZ_ACC, kca: 'nur samstags; Haushaltsmengen kostenfrei', altolie: 'nur samstags, € 1,50 pro Liter' }), not_accepted: ['asbest', 'mineralwolle'],
    fees: [...EZ_FEES, { item: 'Problemstoffe über Haushaltsmenge (je 120-Liter-Fass, nur samstags)', price: '€ 91,27' }, { item: 'Altöl (nur samstags)', price: '€ 1,50 pro Liter' }] },
  'Greiling|am-vorberg': { accepts: A({ ...EZ_ACC, asbest: 'korrekt verpackt, € 28,56 / 100 kg', mineralwolle: 'korrekt verpackt, € 49,98 / 100 kg' }), not_accepted: ['kca', 'altolie'],
    fees: [...EZ_FEES, { item: 'Asbestabfälle (verpackt)', price: '€ 28,56 / 100 kg' }, { item: 'Mineralfaserabfälle (verpackt)', price: '€ 49,98 / 100 kg' }] },
};
const EZ_COMMON = { accepts_source_url: PRICES, fees_source_url: PRICES, fees_year: 2026, appointment: 'none',
  payment: 'Beträge bis 50 € sofort zahlbar; EC-Karte/Girocard und Kreditkarte möglich.', access: 'Nur Abfälle aus dem Landkreis Bad Tölz-Wolfratshausen.',
  limits: 'Kleinmengen ohne Verwiegung per Pauschale; größere Mengen nach Gewicht (Mindestlast der Waage 100 kg).',
  exceptions: X({ '2026-12-24': '11:30', '2026-12-31': '15:30' }), exceptions_source_url: WSH, none: ['holidays'] };
export default LIST.map((r) => {
  const key = r.city + '|' + r.site;
  const o = EZ[key] ? { ...EZ_COMMON, ...EZ[key] } : WSH_R8(key);
  if (!EZ[key] && !(r.exceptions || []).length) o.none = [...o.none, 'exceptions'];
  return { ...r, ...o, checked_at: '2026-12-18' };
});
