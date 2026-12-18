import { H, X, L } from '../lib.mjs';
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
  source_url: lra,
};
const zva = 'https://zva-erlangen.de/';
const zvaFees = [
  { item: 'Sperrmüll aus Privathaushalten', price: 'kostenlos bis max. 5 m³' },
  { item: 'Wertstoffe bis 1 m³', price: 'kostenlos; 1 bis 5 m³ € 10,00 pro m³' },
  { item: 'Restmüll (Abfälle zur Beseitigung)', price: '€ 5,00 Kofferraummenge; € 10,00 Kombi (bis 1 m³); darüber € 230,00 pro Tonne' },
  { item: 'Gipskarton, Porenbeton', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi (bis 1 m³)' },
  { item: 'Asbest', price: '€ 10,00 pro 100 kg' },
];
const zvaCommon = {
  kreis: '09572', operator: 'Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA)', appointment: 'none',
  access: 'Für Haushalte und Gewerbe aus der Stadt Erlangen und dem Landkreis Erlangen-Höchstadt.', serves: ['09562'],
  hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-14:00'),
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung; Abladen muss innerhalb der Öffnungszeiten beendet sein. Sondermüll nur Mo-Di und Sa.',
  fees: zvaFees, fees_source_url: 'https://zva-erlangen.de/entgelte/',
  limits: 'Bauschutt nur mit vorab ausgefülltem und unterschriebenem Anlieferungsformular.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: zva,
  hazardous: true,
};
export default [
  L({ ...lraCommon, city: 'Eckental', district: 'Eschenau', site: 'schnaittacher-strasse', name: 'Recyclinghof Eckental', address: 'Schnaittacher Straße 33, 90542 Eckental-Eschenau',
    hours: H('mo 13:00-18:00; di-fr 10:00-12:00,13:00-18:00; sa 08:00-13:00'), hazardous: true, notes: ['Problemabfall nur Mittwoch bis Freitag.'] }),
  L({ ...lraCommon, city: 'Baiersdorf', site: 'erlanger-strasse', name: 'Recyclinghof Baiersdorf', address: 'An der Erlanger Straße 2, 91083 Baiersdorf',
    hours: H('di,mi,fr 13:00-17:30; sa 09:00-14:00'), notes: ['Kein Bauschutt, keine Altreifen, keine Problemabfälle, keine Kühlgeräte.'] }),
  L({ ...lraCommon, city: 'Buckenhof', site: 'graefenberger-strasse', name: 'Recyclinghof VG Uttenreuth', address: 'Gräfenberger Straße 59, 91054 Buckenhof',
    hours: H('di,mi,fr 14:00-18:00; sa 09:00-14:00'), notes: ['Kein Bauschutt, keine Altreifen, keine Problemabfälle, keine Kühlgeräte, keine Bildschirme.'] }),
  L({ ...zvaCommon, city: 'Herzogenaurach', site: 'zum-flughafen', name: 'Deponie und Wertstoffhof Herzogenaurach', address: 'Zum Flughafen 101, 91074 Herzogenaurach', phone: '09132 61617',
    notes: ['Einzige Annahmestelle im Gebiet für künstliche Mineralfasern, Nachtspeicherheizgeräte und Photovoltaikmodule.'],
    source_url: 'https://zva-erlangen.de/ueber-den-zva/deponie-und-wertstoffhof-herzogenaurach/' }),
  L({ ...zvaCommon, city: 'Höchstadt a.d.Aisch', district: 'Medbach', site: 'medbach', name: 'Wertstoffhof Medbach', address: 'Medbach, 91315 Höchstadt', phone: '09193 7954',
    lat: 49.7074007, lng: 10.8616654, notes: ['Keine Gartenabfälle.'], source_url: 'https://zva-erlangen.de/ueber-den-zva/wertstoffhof-medbach/' }),
];
