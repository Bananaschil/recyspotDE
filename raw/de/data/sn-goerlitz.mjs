import { A, H, X, L, R } from '../lib.mjs';
// Landkreis Görlitz (14626): five Wertstoffhöfe run by contractors of the Regiebetrieb Abfallwirtschaft
// (EGLZ: Lawalde, Zittau; NEG: Weißwasser, Niesky; SAPOS gGmbH: Görlitz). Hours from the official Abfallkalender
// (publikationen.kreis-goerlitz.de, 2026 and 2027 editions, identical hours). RAVON-Umladestationen (fee-based
// Eigenanlieferung) not recorded as Wertstoffhöfe.
const cal26 = 'https://publikationen.kreis-goerlitz.de/abfallkalender-des-landkreises-gorlitz-2026/70866926/6';
const cal27 = 'https://publikationen.kreis-goerlitz.de/abfallkalender-des-landkreises-gorlitz-2027/71326817/6';
const cal27b = 'https://publikationen.kreis-goerlitz.de/abfallkalender-des-landkreises-gorlitz-2027/71326817/7';
const sperr = 'https://www.kreis-goerlitz.de/city_info/webaccessibility/index.cfm?waid=394&item_id=852715&region_id=349&design_id=0&modul_id=5&record_id=91071';
const base = {
  kreis: '14626', appointment: 'none',
  access: 'Sperrmüll nur gegen Abgabe einer Sperrmüllkarte (zwei Karten pro Jahr im Abfallkalender). Elektro- und Elektronikgeräte ohne Sperrmüllkarte.',
  fees: [{ item: 'Sperrmüll mit Sperrmüllkarte', price: 'gebührenfrei' }, { item: 'Elektro- und Elektronikaltgeräte (Privathaushalte)', price: 'kostenlos' }],
  fees_source_url: sperr, checked_at: '2026-12-18',
};
// Round 8: accepts from the Abfallkalender 2027 (p. 6) lists already quoted in the notes.
const SPERR = 'nur mit Sperrmüllkarte, gebührenfrei';
const eglz = {
  ...base, operator: 'Entsorgungsgesellschaft Görlitz-Löbau-Zittau mbH (im Auftrag des Landkreises Görlitz)', phone: '03585 41690',
  hours: H('mo,mi,fr 08:30-12:00,13:00-16:00; di,do 08:30-12:00,13:00-17:00; sa 09:00-12:00'),
  notes: ['Annahme: Sperrmüll (mit Sperrmüllkarte), Elektro- und Elektronikaltgeräte, Schrott, Papier/Pappe/Kartonagen und Leichtverpackungen in Kleinmengen, Glasverpackungen, Leuchtstoffröhren, Batterien.'],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0, '2027-03-27': 0, '2027-05-15': 0, '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: cal27, source_url: cal27,
  accepts: A({ 'grof-restafval': SPERR, elektrisch: 'kostenlos', metaal: 'Schrott', papier: 'Papier, Pappe, Kartonagen in Kleinmengen', pmd: 'Leichtverpackungen in Kleinmengen',
    glas: 'Glasverpackungen', lampen: 'Leuchtstoffröhren', batterijen: '' }), accepts_source_url: cal27,
  limits: 'Papier, Pappe, Kartonagen und Leichtverpackungen nur in Kleinmengen, keine Gewerbemengen.', none: ['payment', 'holidays'],
};
const neg = { ...base, operator: 'Niederschlesische Entsorgungsgesellschaft mbH (im Auftrag des Landkreises Görlitz)', source_url: cal27,
  accepts: A({ 'grof-restafval': SPERR, elektrisch: 'kostenlos', papier: 'Pappe', glas: 'Flaschen und Gläser', metaal: 'Ankauf von Schrott und Buntmetallen (Mo–Fr 10–17 Uhr)' }),
  accepts_source_url: cal27, none: ['limits', 'payment', 'holidays'] };
const negWinter = 'mo-fr 07:00-17:00';
const negSummer = [{ label: 'Mai bis August', hours: H('mo-mi 07:00-17:00; do 07:00-18:00; fr 07:00-17:00'), period: { from: '05-01', to: '08-31' } }];
export default [
  L({ ...eglz, city: 'Lawalde', site: 'streitfelder-strasse', name: 'Wertstoffhof Lawalde', address: 'Streitfelder Straße 2, 02708 Lawalde' }),
  L({ ...eglz, city: 'Zittau', district: 'Pethau', site: 'pethau', name: 'Wertstoffhof Zittau, Gewerbegebiet Pethau', address: 'Hörnitzer Straße 15, 02763 Zittau' }),
  L({ ...neg, city: 'Weißwasser/O.L.', site: 'muskauer-strasse', name: 'Wertstoffhof Weißwasser mit Kompostieranlage', address: 'Muskauer Straße 136, 02943 Weißwasser/O.L.', phone: '03576 207004',
    hours: H(negWinter), alt_hours: negSummer, rules: [R('sa 09:00-12:00', { nth: [1, 3] })],
    hours_note: 'Zusätzlich am 1. und 3. Samstag im Monat 09:00-12:00 Uhr. Öffnungszeiten September bis April; Mai bis August donnerstags bis 18 Uhr.',
    notes: ['Annahme von Sperrmüll (mit Sperrmüllkarte), Elektro- und Elektronikgeräten, Pappe, Flaschen und Gläsern; Ankauf von Schrott und Buntmetallen Mo-Fr 10-17 Uhr.'],
    verify: '[quelle] Abfallkalender 2027 S. 6 nennt im NEG-Block „Geschlossen: 24.12. | 31.12.“; im Textlayout nicht eindeutig, ob das nur für Niesky oder auch für Weißwasser gilt.' }),
  L({ ...neg, city: 'Niesky', site: 'am-langen-haag', name: 'Wertstoffhof Niesky', address: 'Am langen Haag, 02906 Niesky', phone: '03588 205633',
    hours: H(negWinter), alt_hours: negSummer, rules: [R('sa 09:00-12:00', { nth: [2, 4] })], hazardous: true,
    hours_note: 'Zusätzlich am 2. und 4. Samstag im Monat 09:00-12:00 Uhr. Öffnungszeiten September bis April; Mai bis August donnerstags bis 18 Uhr. Wertstoffankauf und Schadstoffannahme Mo-Fr 10-17 Uhr.',
    accepts: [...neg.accepts, ...A({ kca: 'Schadstoffannahme Mo–Fr 10–17 Uhr' })],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: cal26 }),
  L({ ...base, city: 'Görlitz', site: 'heilige-grab-strasse', name: 'Wertstoffhof SAPOS Görlitz', operator: 'SAPOS gGmbH', address: 'Heilige-Grab-Straße 69, 02828 Görlitz', phone: '03581 318890',
    hours: H('mo,mi,fr 09:00-16:00; di,do 09:00-17:00; sa 09:00-12:00'),
    notes: ['Annahme: Elektro(nik)-Altgeräte, Leuchtstoffröhren, Metallschrott, Sperrmüll, Hohlglas, Haushaltsfolien, Batterien, Papier/Pappe, Altkleider, Bauschutt in Kleinstmengen.'],
    accepts: A({ elektrisch: 'kostenlos', lampen: 'Leuchtstoffröhren', metaal: '', 'grof-restafval': SPERR, glas: 'Hohlglas', folie: 'Haushaltsfolien', batterijen: '',
      papier: 'Papier und Pappe', textiel: 'Altkleider', puin: 'nur Kleinstmengen' }), accepts_source_url: cal27b,
    limits: 'Bauschutt nur in Kleinstmengen.', none: ['payment', 'holidays'],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: cal27b, source_url: cal27b }),
];
