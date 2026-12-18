import { A, H, X, L } from '../lib.mjs';
// Landkreis Lindau (Bodensee): Wertstoffhöfe of the Zweckverband für Abfallwirtschaft Kempten (ZAK); same source pages as by-oberallgaeu.mjs.
// The ZAK pages show the hours of the current week only (seen: 14.12.–20.12.2026). Address, coordinates and accepted items from each page.
// Not included: Deponie Steinegaden (landfill) and the Kompostplatz Weißensberg (green waste only).
const base = 'https://www.zak-kempten.de/entsorgen/wertstoffhoefe-anlagen/';
const hol = 'https://www.zak-kempten.de/info-center/news/oeffnungszeiten-zak-anlagen-feiertage-2026-27/';
const FULL = 'Sperrmüll, Altholz, Altmetall, Zeitungen, Mischpapier, Kartonagen, Kunststoffverpackungen, Metallverpackungen, Glasverpackungen, Gartenabfälle, Problemstoffe, Elektroaltgeräte, Kühlgeräte, Lampen, Batterien/Akkus, Autobatterien, Bauschutt verwertbar und nicht verwertbar, Asbestzement, Speisefett, CDs/DVDs und Hüllen, Toner/Druckerpatronen, Kork, Alttextilien/Schuhe';
// Round 8: accepts parsed from each ZAK page's "Das können Sie hier abgeben" list (kept in notes[0]); fees/limits from
// https://www.zak-kempten.de/entsorgen/entsorgungspreise/ (Privat: alle Fraktionen am Wertstoffhof in haushaltsüblichen Mengen kostenfrei).
const PRICES = 'https://www.zak-kempten.de/entsorgen/entsorgungspreise/';
const ZMAP = [
  [/^Sperrmüll/, { 'grof-restafval': 'kostenfrei (Privat, haushaltsübliche Menge)' }], [/^Altholz/, { hout: '' }], [/^Altmetall/, { metaal: '' }],
  [/Zeitungen|Mischpapier|Kartonagen|Papier/, { papier: '' }], [/stoffverpackungen|Metallverpackungen/, { pmd: '' }], [/^Glasverpackungen/, { glas: '' }],
  [/^Verpackungen/, { pmd: '', glas: '' }], [/^Problemstoffe/, { kca: '' }], [/^Elektroaltgeräte inkl/, { elektrisch: '', 'koel-vries': '' }],
  [/^Elektroaltgeräte$/, { elektrisch: '' }], [/^Kühlgeräte/, { 'koel-vries': '' }], [/^Lampen/, { lampen: '' }], [/Batterien|Autobatterien/, { batterijen: '' }],
  [/^Speisefett/, { frituurvet: '' }], [/^CD/, { cd: '' }], [/^Toner/, { cartridges: '' }], [/^Kork/, { kurk: '' }], [/^Alttextilien/, { textiel: '' }],
  [/^Gartenabfälle/, { tuinafval: '' }], [/^Bauschutt/, { puin: '' }], [/^Asbestzement/, { asbest: '' }], [/^CD - Hüllen/, {}],
];
const zakAccepts = (notes = []) => {
  const n = notes.find((x) => x.startsWith('Angenommen: '));
  if (!n) return undefined;
  const o = {};
  for (const it of n.slice(12).replace(/\.$/, '').split(/, (?![^(]*\))/).map((s) => s.trim())) {
    const m = ZMAP.find(([re]) => re.test(it));
    if (!m) throw new Error('unmapped ZAK item: ' + it);
    Object.assign(o, m[1]);
  }
  return A(o);
};
const ZAK_DEFAULTS = {
  fees: [{ item: 'Alle Fraktionen am Wertstoffhof für Privathaushalte (haushaltsübliche Mengen)', price: 'kostenfrei' }],
  fees_source_url: PRICES,
  limits: 'Haushaltsübliche Mengen (Kofferraum bzw. 1-Achs-Anhänger); größere Mengen zu den Entsorgungspreisen an den ZAK-Anlagen.',
  access: 'Für Privathaushalte aus dem ZAK-Verbandsgebiet (Stadt Kempten, Landkreise Oberallgäu und Lindau). Gewerbe nur gegen Entsorgungspreis; Anlieferung im Auftrag von Privathaushalten mit Selbsterklärung.',
  holidays: 'closed', none: ['payment'], checked_at: '2026-12-18',
};
const LZ = (r) => { const accepts = r.accepts || zakAccepts(r.notes); return L({ ...ZAK_DEFAULTS, ...r, ...(accepts ? { accepts, accepts_source_url: r.accepts_source_url || r.source_url } : {}) }); };
const common = {
  kreis: '09776', operator: 'Zweckverband für Abfallwirtschaft Kempten (ZAK)', appointment: 'none', phone: '0831 2528236',
  hours_note: 'Am 24.12. und 31.12. sowie an gesetzlichen Feiertagen geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: hol, checked_at: '2026-12-18',
  verify: '[saison] ZAK-Seiten zeigen nur die Zeiten der aktuellen Woche (14.–20.12.2026); ob im Sommer andere Zeiten gelten, steht nirgends.',
};
const w = (slug, city, address, hours, items, extra = {}) => LZ({
  ...common, city, site: slug, name: `Wertstoffhof ${city}`, address, hours: H(hours),
  ...(items === FULL ? { hazardous: true } : {}),
  notes: [`Angenommen: ${items}.`, ...(extra.more || [])], source_url: base + slug + '/',
  ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'more')),
});
export default [
  w('lindau', 'Lindau (Bodensee)', 'Robert-Bosch-Straße 19, Lindau (Bodensee)', 'mo,di 14:00-18:00; mi 10:00-18:00; do 14:00-18:00; fr 10:00-18:00; sa 09:00-12:00', FULL,
    { lat: 47.552139, lng: 9.72487, more: ['Im Gewerbegebiet Robert-Bosch-Straße; Annahme und Ausgabe der ZAK Box.', 'Größere Mengen Sperrmüll an der Müllumladestation Bösenreutiner Steig.'] }),
  w('lindenberg', 'Lindenberg i. Allgäu', 'Weihers 25, Lindenberg i. Allgäu', 'mo 14:00-17:30; di 10:00-17:30; mi 14:00-17:30; do 10:00-18:00; fr 14:00-17:30; sa 09:00-12:00', FULL,
    { lat: 47.606818, lng: 9.927676, more: ['An der Verbindungsstraße Lindenberg–Weiler (am Kreisverkehr); Annahme und Ausgabe der ZAK Box.'] }),
  w('hergatz', 'Hergatz', 'Hausnummer 22 1/2 (an der B 12, Abzweigung zur Kläranlage), Hergatz', 'mi,fr 14:00-17:00; sa 09:30-11:30', FULL,
    { lat: 47.642767, lng: 9.827473, more: ['Etwas außerhalb an der B 12; Annahme und Ausgabe der ZAK Box.'] }),
  w('roethenbach', 'Röthenbach (Allgäu)', 'Nördlicher Ortsrand, Abzweigung Richtung Oberschmitten, Röthenbach (Allgäu)', 'fr 14:30-17:30; sa 09:00-12:00', FULL,
    { lat: 47.633085, lng: 9.973405, more: ['An der Straße Richtung Steinegaden rechts Richtung Oberschmitten abbiegen, Beschilderung "ZAK-Wertstoffhof".'] }),
  w('scheidegg', 'Scheidegg', 'Am Durchlaß 6, Scheidegg',
    'fr 15:00-18:00; sa 09:00-12:00', 'Sperrmüll, Altholz, Altmetall, Zeitungen, Mischpapier, Kartonagen, Kunststoffverpackungen, Metallverpackungen, Glasverpackungen, Gartenabfälle, Bauschutt verwertbar und nicht verwertbar, Asbestzement, Speisefett, CDs/DVDs und Hüllen, Toner/Druckerpatronen, Kork, Alttextilien/Schuhe',
    { lat: 47.585515, lng: 9.857506, more: ['Keine Problemstoffe und keine Elektrogeräte.'] }),
  w('sigmarszell', 'Sigmarszell', 'In den Osterwiesen 6, Sigmarszell-Schlachters', 'di,fr 15:00-17:00; sa 09:30-11:30', FULL,
    { district: 'Schlachters', lat: 47.589561, lng: 9.747126, more: ['Neben dem Bauhof in der Ortsmitte von Schlachters.'] }),
  w('stiefenhofen', 'Stiefenhofen', 'Schulstraße 19, Stiefenhofen',
    'mi,fr 14:00-16:00; sa 10:00-12:00', 'Sperrmüll, Altholz, Altmetall, Zeitungen, Mischpapier, Kartonagen, Kunststoffverpackungen, Metallverpackungen, Glasverpackungen, Gartenabfälle, CDs/DVDs und Hüllen, Toner/Druckerpatronen, Kork, Alttextilien/Schuhe',
    { lat: 47.594219, lng: 10.0076, more: ['Keine Problemstoffe, Elektrogeräte oder Bauschutt.'] }),
  w('wasserburg', 'Wasserburg (Bodensee)', 'Hasenäcker 7, Wasserburg (Bodensee)', 'mi,fr 14:00-17:00; sa 09:30-11:30', FULL,
    { district: 'Hege', lat: 47.57692, lng: 9.632559 }),
  LZ({
    ...common, city: 'Lindau (Bodensee)', site: 'muellumladestation', name: 'Müllumladestation Lindau (Umlade- und Wertstoffzentrum)',
    address: 'Bösenreutiner Steig 33, Lindau (Bodensee)', hours: H('mo-fr 07:30-12:00,13:00-17:00; sa 09:00-12:00'),
    fees: [{ item: 'Sperrmüll von Privat', price: 'kostenlos' }, { item: 'Sperrmüll gewerblich', price: '€ 261,17 brutto pro Tonne' }, { item: 'Rest- und Gewerbemüll', price: 'kostenpflichtig (Preisliste des ZAK)' }],
    accepts: A({ restafval: 'kostenpflichtig', 'grof-restafval': 'Privat kostenlos; gewerblich € 261,17 pro t', elektrisch: 'nur zu eigenen Terminen' }),
    accepts_source_url: PRICES,
    fees_source_url: PRICES,
    notes: ['Zentrale Anlaufstelle im Landkreis für größere Mengen Rest-, Sperr- und Gewerbemüll; betrieben von der Fa. Stark GmbH.', 'Elektrogeräte nur zu eigenen Terminen.'],
    lat: 47.556, lng: 9.729923, source_url: base + 'muellumladestation-lindau/',
  }),
];
