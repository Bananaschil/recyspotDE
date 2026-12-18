import { A, H, L, X } from '../lib.mjs';
// Stadt Kempten (Allgäu): Wertstoffhöfe of the Zweckverband für Abfallwirtschaft Kempten (ZAK).
// The ZAK pages show the hours of the current week only (seen: 07.12.–13.12.2026).
const base = 'https://www.zak-kempten.de/entsorgen/wertstoffhoefe-anlagen/';
const hol = 'https://www.zak-kempten.de/info-center/news/oeffnungszeiten-zak-anlagen-feiertage-2026-27/';
const WEEK = '[saison] ZAK-Seiten zeigen nur die Zeiten der aktuellen Woche (zuletzt 14.–20.12.2026, unverändert); ob im Sommer andere Zeiten gelten, steht nirgends.';
const ITEMS = 'Sperrmüll, Altholz, Altmetall, Papier/Kartonagen, Verpackungen (Kunststoff, Metall, Glas), Problemstoffe, Elektroaltgeräte inkl. Kühlgeräte, Lampen, Batterien/Akkus, Autobatterien, Speisefett, CDs/DVDs, Toner, Kork, Alttextilien/Schuhe';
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
  kreis: '09763', city: 'Kempten (Allgäu)', operator: 'Zweckverband für Abfallwirtschaft Kempten (ZAK)', appointment: 'none', phone: '0831 2528236',
  hours_note: 'Am 24.12. und 31.12. sowie an gesetzlichen Feiertagen geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: hol, verify: WEEK, checked_at: '2026-12-18',
};
export default [
  LZ({ ...common, site: 'heussring', name: 'Wertstoffhof Kempten-Heussring', address: 'Im Allmey 25, Kempten',
    hours: H('mo-fr 10:00-17:30; sa 09:00-12:00'), hazardous: true,
    notes: [`Angenommen: ${ITEMS}.`, 'Keine Gartenabfälle und kein Bauschutt.'], source_url: base + 'heussring/' }),
  LZ({ ...common, site: 'schumacherring', name: 'Wertstoffhof Kempten-Schumacherring', address: 'Schumacherring 13, Kempten',
    hours: H('mo,di 14:00-17:00; mi,do 10:00-17:00; fr 14:00-17:00; sa 09:00-12:00'), hazardous: true,
    notes: [`Angenommen: ${ITEMS}, Gartenabfälle, Bauschutt (verwertbar und nicht verwertbar), Asbestzement.`], source_url: base + 'schumacherring/' }),
  LZ({ ...common, site: 'unterwang', name: 'Wertstoffhof Kempten-Unterwang', address: 'Unterwanger Straße 9, Kempten',
    hours: H('mo-do 14:00-18:00; fr 10:00-18:00; sa 09:00-12:00'), hazardous: true,
    notes: [`Angenommen: ${ITEMS}, Gartenabfälle, Bauschutt (verwertbar und nicht verwertbar), Asbestzement.`, 'Annahme und Ausgabe der ZAK Box.', 'Zufahrt über den Kreisverkehr am Bowlingcenter, Beschilderung "ZAK-Wertstoffhof".'],
    source_url: base + 'unterwang/' }),
  LZ({ ...common, site: 'mhkw-kleinanlieferung', name: 'Kleinanlieferbereich am Müllheizkraftwerk Kempten', address: 'Dieselstraße 22, Kempten',
    hours: H('mo-fr 08:00-17:00; sa 09:00-12:00'),
    access: 'Für Kleinanlieferer mit Handabladung (Pkw, Transporter, Lkw bis 7,5 t).',
    payment: 'Nur bargeldlos per EC-Karte.', none: [],
    accepts: A({ restafval: 'kostenpflichtig', 'grof-restafval': 'für Privat kostenfrei', hout: 'A I–A III kostenpflichtig, max. ca. 2 m³', 'c-hout': 'nur von Privat, kostenpflichtig, max. ca. 2 m³',
      elektrisch: 'nur Großgeräte von Privat, ohne Inhalt', 'koel-vries': 'nur von Privat', metaal: 'max. ca. 2 m³', papier: 'vorher zerkleinern; Akten kostenpflichtig (Presscontainer)' }),
    fees: [
      { item: 'Sperrmüll von Privatpersonen aus dem ZAK-Verbandsgebiet', price: 'kostenlos' },
      { item: 'Haus- und Restmüll', price: 'kostenpflichtig' },
      { item: 'Altholz A I–A IV', price: 'kostenpflichtig' },
      { item: 'Akten (Presscontainer)', price: 'kostenpflichtig' },
    ],
    fees_source_url: base + 'kleinanlieferbereich-muellheizkraftwerk-kempten/',
    limits: 'Altholz und Altmetall max. ein 1-Achs-Anhänger bzw. ca. 2 m³.',
    notes: ['Elektrogroßgeräte nur von Privat und ohne Inhalt.', 'Gewerbliche Anlieferungen kostenpflichtig; im Auftrag von Privatpersonen mit Selbsterklärung kostenfrei (Sperrmüll).', 'Papier vor der Anlieferung zerkleinern.'],
    source_url: base + 'kleinanlieferbereich-muellheizkraftwerk-kempten/',
  }),
];
