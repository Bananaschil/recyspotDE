import { H, X, L, A } from '../lib.mjs';
// Landkreis Erlangen-Höchstadt: 3 Recyclinghöfe of the Landkreis + 2 Wertstoffhöfe of the Zweckverband Abfallwirtschaft (ZVA).
// The ZVA Umladestation Erlangen is in by-erlangen-stadt.mjs.
const lra = 'https://www.erlangen-hoechstadt.de/B%C3%BCrgerservice/Dienstleistungen-A-Z/Wertstoffh%C3%B6fe.php?object=tx%2C4237.2.1&ModID=10&FID=4237.910.1&NavID=4237.933';
const lraCommon = {
  kreis: '09572', operator: 'Landkreis Erlangen-Höchstadt', appointment: 'none',
  access: 'Für Privathaushalte und Kleingewerbebetriebe im Landkreis Erlangen-Höchstadt; nur Abfälle, die im Landkreisgebiet angefallen sind.',
  fees: [{ item: 'Wertstoffe bis 1 m³ (nicht pro Sorte)', price: 'kostenlos' }, { item: 'Restmüll, Bauschutt, Gipskarton/Porenbeton, Altreifen, Wertstoffe über 1 m³', price: 'kostenpflichtig' }],
  fees_source_url: lra,
  limits: 'Nur haushaltsübliche Mengen, vorsortiert. Bauschutt nur mit ausgefülltem Anlieferungsformular, getrennt nach Baujahr (bis/nach 31.10.1993).',
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung.',
  phone: '09193 20-1763', not_accepted: ['asbest', 'mineralwolle', 'gft'],
  none: ['payment', 'exceptions', 'holidays'], checked_at: '2026-12-18',
  source_url: lra,
};
// Landkreis Recyclinghöfe: accepted list of the Landkreis page (Eckental also Bauschutt, Reifen, Problemabfall, Kühlgeräte, Bildschirme).
const lraAcc = (o = {}) => A({
  restafval: 'gebührenpflichtig', 'grof-restafval': '', batterijen: '', metaal: 'Metalle, Aluminium, Buntmetall, Kabel', cd: '', elektrisch: 'Groß- und Kleingeräte kostenlos',
  lampen: 'kostenlos', vlakglas: '', tuinafval: '', gips: 'Gipskarton und Porenbeton, gebührenpflichtig', glas: 'Hohlglas', hout: 'A I–A III', 'c-hout': 'A IV',
  papier: '', frituurvet: 'Speiseöle und -fette', piepschuim: '', textiel: '', cartridges: '',
  ...(o.eck ? { banden: 'gebührenpflichtig', puin: 'gebührenpflichtig; nur mit Anlieferungserklärung, getrennt nach Baujahr', kca: 'nur Mittwoch bis Freitag', 'koel-vries': 'kostenlos' } : {}),
});
const zva = 'https://zva-erlangen.de/';
const zvaFees = [
  { item: 'Abfälle zur Verwertung (Wertstoffe) bis 1 m³ je Lieferung (nicht pro Sorte)', price: 'kostenlos' },
  { item: 'Abfälle zur Verwertung 1 bis 5 m³', price: '€ 10,00 pro m³' },
  { item: 'Sperrmüll aus Privathaushalten (ohne Sperrmüllkarte)', price: 'kostenlos bis max. 5 m³' },
  { item: 'Restmüll (Abfälle zur Beseitigung)', price: '€ 5,00 Kofferraummenge; € 10,00 Kombi (bis 1 m³); ab 1 m³ € 230,00 /t (100 kg pauschal € 20,00)' },
  { item: 'KMF (nur verpresst, nur Herzogenaurach)', price: '€ 230,00 /t; 100 kg pauschal € 20,00' },
  { item: 'Asbest', price: '€ 120,00 /t; 100 kg pauschal € 10,00' },
  { item: 'Gipskarton, Porenbeton', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi (bis 1 m³); sonst € 120,00 /t' },
  { item: 'Gipskarton mit Anhaftungen', price: '€ 230,00 /t; Kofferraum € 2,50; Kombi € 5,00' },
  { item: 'Bauschutt / Erdaushub', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi, Anhänger, Kleintransporter; ab 1 t € 15,00 /t' },
  { item: 'Reifen ohne Felgen (max. 5 Stück)', price: '€ 2,50 bis 0,80 m Ø; € 12,00 bis 1,30 m Ø' },
  { item: 'Sonderabfälle aus Haushalten (max. 20 Liter je Fraktion), Altöl, Leuchtstoffröhren, Autobatterien', price: 'kostenlos' },
  { item: 'Elektrogeräte, Metall', price: 'kostenlos' },
  { item: 'Papier/Pappe, Folien, Grünabfälle, Flachglas, Holz, Styropor (über die kostenlose Menge hinaus)', price: 'Papier € 45,00 /t, Folien € 80,00 /t, Grün € 75,00 /t, Flachglas € 65,00 /t, Holz € 60,00 /t, Styropor € 120,00 /t' },
  { item: 'Big Bag 90 x 90 cm / Platten-Big-Bag; KMF-Sack', price: '€ 10,00 / € 15,00; € 10,00' },
];
const zvaAcc = (o = {}) => A({
  restafval: 'Kofferraum € 5,00, Kombi € 10,00, ab 1 m³ € 230,00 /t; max. 5 m³', 'grof-restafval': 'privat kostenlos bis 5 m³',
  asbest: 'unter 1 m³; € 120,00 /t (100 kg pauschal € 10,00), staubdicht verpackt', ...(o.kmf ? { mineralwolle: 'nur verpresst; € 230,00 /t' } : {}),
  gips: 'Gipskarton/Porenbeton Kofferraum € 2,50, Kombi € 5,00', puin: 'nur mit Anlieferungsformular; Kofferraum € 2,50, Kombi € 5,00', ...(o.erde ? { grond: 'Kofferraum € 2,50, Kombi € 5,00' } : {}),
  metaal: 'kostenlos', cd: '', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', vlakglas: '', folie: '', ...(o.garden ? { tuinafval: '' } : {}), glas: '',
  hout: 'A I–A III', 'c-hout': 'A IV', kurk: '', papier: '', banden: 'ohne Felgen, max. 5 Stück; € 2,50 bzw. € 12,00', textiel: 'Textilien und Schuhe', frituurvet: '', piepschuim: '', cartridges: '',
  ...(o.dsd ? { pmd: 'DSD-Material', 'harde-kunststof': 'Kunststoff-Hohlkörper' } : {}), ...(o.pv ? { zonnepanelen: 'haushaltsübliche Mengen, palettiert, kostenlos' } : {}),
  kca: 'max. 20 Liter je Fraktion, kostenlos', altolie: 'max. 20 Liter', batterijen: '',
});
const zvaCommon = {
  kreis: '09572', operator: 'Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA)', appointment: 'none',
  access: 'Für Haushalte und Gewerbe aus der Stadt Erlangen und dem Landkreis Erlangen-Höchstadt.', serves: ['09562'],
  hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-14:00'),
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung; Abladen muss innerhalb der Öffnungszeiten beendet sein. Sondermüll nur Mo-Di und Sa.',
  fees: zvaFees, fees_source_url: 'https://zva-erlangen.de/entgelte/',
  limits: 'Bauschutt nur mit vorab ausgefülltem und unterschriebenem Anlieferungsformular.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: zva,
  hazardous: true, none: ['payment', 'holidays'], checked_at: '2026-12-18',
  accepts_source_url: 'https://zva-erlangen.de/abfaelle/zugelassene-abfaelle/',
};
export default [
  L({ ...lraCommon, city: 'Eckental', district: 'Eschenau', site: 'schnaittacher-strasse', name: 'Recyclinghof Eckental', address: 'Schnaittacher Straße 33, 90542 Eckental-Eschenau',
    hours: H('mo 13:00-18:00; di-fr 10:00-12:00,13:00-18:00; sa 08:00-13:00'), hazardous: true, notes: ['Problemabfall nur Mittwoch bis Freitag.'], accepts: lraAcc({ eck: true }) }),
  L({ ...lraCommon, city: 'Baiersdorf', site: 'erlanger-strasse', name: 'Recyclinghof Baiersdorf', address: 'An der Erlanger Straße 2, 91083 Baiersdorf',
    hours: H('di,mi,fr 13:00-17:30; sa 09:00-14:00'), notes: ['Kein Bauschutt, keine Altreifen, keine Problemabfälle, keine Kühlgeräte.'], accepts: lraAcc(),
    not_accepted: ['asbest', 'mineralwolle', 'gft', 'puin', 'banden', 'kca', 'koel-vries'] }),
  L({ ...lraCommon, city: 'Buckenhof', site: 'graefenberger-strasse', name: 'Recyclinghof VG Uttenreuth', address: 'Gräfenberger Straße 59, 91054 Buckenhof',
    hours: H('di,mi,fr 14:00-18:00; sa 09:00-14:00'), notes: ['Kein Bauschutt, keine Altreifen, keine Problemabfälle, keine Kühlgeräte, keine Bildschirme.'], accepts: lraAcc(),
    not_accepted: ['asbest', 'mineralwolle', 'gft', 'puin', 'banden', 'kca', 'koel-vries'] }),
  L({ ...zvaCommon, city: 'Herzogenaurach', site: 'zum-flughafen', name: 'Deponie und Wertstoffhof Herzogenaurach', address: 'Zum Flughafen 101, 91074 Herzogenaurach', phone: '09132 61617',
    notes: ['Einzige Annahmestelle im Gebiet für künstliche Mineralfasern, Nachtspeicherheizgeräte und Photovoltaikmodule.'],
    accepts: zvaAcc({ kmf: true, erde: true, garden: true, dsd: true, pv: true }),
    source_url: 'https://zva-erlangen.de/ueber-den-zva/deponie-und-wertstoffhof-herzogenaurach/' }),
  L({ ...zvaCommon, city: 'Höchstadt a.d.Aisch', district: 'Medbach', site: 'medbach', name: 'Wertstoffhof Medbach', address: 'Medbach, 91315 Höchstadt', phone: '09193 7954',
    lat: 49.7074007, lng: 10.8616654, notes: ['Keine Gartenabfälle.'], accepts: zvaAcc({ erde: true, dsd: true }), not_accepted: ['tuinafval', 'mineralwolle', 'zonnepanelen'], source_url: 'https://zva-erlangen.de/ueber-den-zva/wertstoffhof-medbach/' }),
];
