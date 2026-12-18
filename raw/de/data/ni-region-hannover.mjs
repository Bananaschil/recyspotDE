import { H, X, L, A } from '../lib.mjs';
// aha Zweckverband Abfallwirtschaft Region Hannover. Standorte + Koordinaten aus der Kartendaten-Datei der Wertstoffhof-Seite
// (https://www.aha-region.de/app-fileadmin/annahmestellen/addresses.json); Namen und Öffnungszeiten aus der Benutzungsordnung (Fassung 01.01.2026).
const src = 'https://www.aha-region.de/entsorgung-und-recycling/wertstoffhoefe';
const bo = 'https://www.aha-region.de/fileadmin/Download/Recht/Benutzungsordnung.pdf';
const common = {
  kreis: '03241', operator: 'aha Zweckverband Abfallwirtschaft Region Hannover', appointment: 'none',
  access: 'Nur Abfälle, die in der Region Hannover angefallen sind. Fahrzeuge bis 2,8 t mit Pkw-Ausstattung; gewerbetypische Fahrzeuge nur mit glaubhaft privaten Haushaltsabfällen.',
  fees: [{ item: 'Abfälle aus Privathaushalten bis 1 m³ (eine Anlieferung pro Tag)', price: 'kostenlos' }],
  fees_source_url: src,
  limits: 'Einmal pro Tag bis 1 m³ kostenlos; Bauschutt bis 150 Liter; Sonderabfälle bis 30 kg; max. 5 Pkw-Reifen ohne Felgen; Äste bis 15 cm Durchmesser.',
  hazardous: true,
  phone: '0800 999 11 99',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  hours_note: 'An Sonn- und Feiertagen geschlossen.',
  source_url: src, holidays: 'closed', none: ['payment'], checked_at: '2026-12-18',
  // Annahmeliste der Wertstoffhof-Seite; bis 1 m³ pro Tag kostenlos.
  accepts: A({
    puin: 'bis 150 Liter', cd: '', elektrisch: 'Klein- und Bildschirmgeräte', cartridges: '', kca: 'Sonderabfälle bis 30 kg',
    glas: '', tuinafval: 'Baum- und Strauchschnitt bis 15 cm Astdurchmesser, Laub, Rasenschnitt (kein Fallobst)', hout: '', kurk: '',
    pmd: '', metaal: '', papier: '', banden: 'Pkw-Reifen ohne Felgen, max. 5 Stück, nicht zerschnitten', 'harde-kunststof': 'sperrige Hartkunststoffe (PE/PP)',
    'grof-restafval': '', textiel: 'Textilien, Schuhe, Federbetten',
  }),
};
const bigAcc = [...common.accepts, ...A({ 'koel-vries': 'Großgeräte (z. B. Kühlgeräte), max. zwei pro Person und Tag' })];
const whf = { ...common, hours: H('di 09:00-18:30; mi-fr 09:00-16:00; sa 09:00-14:00') };
const grossgeraete = 'Großgeräte (max. zwei pro Person und Tag) werden hier angenommen.';
const dep = {
  ...common, hours: H('mo-fr 07:00-16:30; sa 09:00-14:00'),
  notes: ['Mengen über 1 m³ und gewerbliche Abfälle werden an der Deponie nach Gewicht gebührenpflichtig angenommen.', grossgeraete],
  accepts: bigAcc,
  payment: 'Gebühren an der Deponie (über 1 m³ oder gewerblich) bar an der Kasse; Dauerkunden auch bargeldlos.',
  none: [],
};
export default [
  L({ ...dep, city: 'Hannover', district: 'Lahe', site: 'lahe', name: 'Wertstoffhof Deponie Hannover-Lahe', address: 'Moorwaldweg 312, 30659 Hannover', lat: 52.410934155574, lng: 9.8575626831488,
    notes: [...dep.notes, 'Gewerbliche Kleinmengen nur hier (Handablader).'] }),
  L({ ...dep, city: 'Burgdorf', site: 'deponie', name: 'Wertstoffhof Deponie Burgdorf', address: 'Steinwedeler Straße, 31303 Burgdorf', lat: 52.431237134634, lng: 10.019282645434 }),
  L({ ...dep, city: 'Wunstorf', district: 'Kolenfeld', site: 'kolenfeld', name: 'Wertstoffhof Deponie Kolenfeld', address: 'OT Kolenfeld, 31515 Wunstorf', lat: 52.384702169133, lng: 9.4510409924926 }),
  L({ ...whf, accepts: bigAcc, city: 'Wedemark', district: 'Bissendorf', site: 'bissendorf', name: 'Wertstoffhof Bissendorf/Wedemark', address: 'Auf der Haube 3, 30900 Wedemark', lat: 52.516131571938, lng: 9.7361282766384, notes: [grossgeraete] }),
  L({ ...whf, city: 'Garbsen', site: 'berenbostel', name: 'Wertstoffhof Garbsen-Berenbostel', address: 'Heinrich-Nordhoff-Ring 1, 30827 Garbsen', lat: 52.446764001702, lng: 9.5879226064384,
    verify: '[quelle] PLZ: Benutzungsordnung (01.01.2026) nennt 30827, Kartendaten der aha-Website (addresses.json) und POI-Liste der Stadt Garbsen 30826.' }),
  L({ ...whf, city: 'Gehrden', site: 'nordstrasse', name: 'Wertstoffhof Gehrden', address: 'Nordstraße, 30989 Gehrden', location_hint: 'Auf dem Gelände der Pumpstation.', lat: 52.3251, lng: 9.60222 }),
  L({ ...whf, accepts: bigAcc, city: 'Sehnde', site: 'borsigring', name: 'Wertstoffhof Lehrte/Sehnde', address: 'Borsigring, 31319 Sehnde', lat: 52.317097131359, lng: 9.9781028028552, notes: [grossgeraete] }),
  L({ ...whf, city: 'Neustadt am Rübenberge', site: 'diesel-ring', name: 'Wertstoffhof Neustadt a. Rbge.', address: 'Rudolf-Diesel-Ring 3, 31535 Neustadt a. Rbge.', lat: 52.507266299243, lng: 9.4810401645921 }),
  L({ ...whf, city: 'Pattensen', site: 'erhard-str', name: 'Wertstoffhof Pattensen', address: 'Ludwig-Erhard-Str. 22, 30982 Pattensen', lat: 52.262427777606, lng: 9.7794676669937 }),
  L({ ...whf, city: 'Ronnenberg', site: 'empelder-str', name: 'Wertstoffhof Ronnenberg', address: 'Empelder Straße, 30952 Ronnenberg', location_hint: 'Hinter den Kleingärten.', lat: 52.318850592725, lng: 9.6604622607647,
    checked_at: '2026-12-18' }),
  L({ ...whf, city: 'Seelze', district: 'Lohnde', site: 'werftstr', name: 'Wertstoffhof Seelze', address: 'Werftstraße 14, 30926 Seelze', lat: 52.395402476672, lng: 9.567517036546 }),
  L({ ...whf, city: 'Springe', site: 'oppelner-str', name: 'Wertstoffhof Springe', address: 'Oppelner Straße, 31832 Springe', lat: 52.20977329345, lng: 9.5675488878521 }),
  L({ ...whf, city: 'Hannover', district: 'Bornum', site: 'bornum', name: 'Wertstoffhof Bornum', address: 'Bornumer Str. 143, 30453 Hannover', lat: 52.351664458422, lng: 9.6921947881979 }),
  L({ ...whf, city: 'Hannover', district: 'Kirchrode', site: 'kirchrode', name: 'Wertstoffhof Kirchrode', address: 'Döhrbruch 8, 30559 Hannover', lat: 52.35302529265699, lng: 9.823802777724918 }),
  L({ ...whf, city: 'Hannover', district: 'Herrenhausen-Stöcken', site: 'herrenhausen-stoecken', name: 'Wertstoffhof Herrenhausen-Stöcken', address: 'Hansastraße 7, 30419 Hannover', lat: 52.421529005922, lng: 9.6799507169444 }),
  L({ ...whf, accepts: bigAcc, city: 'Hannover', district: 'Linden', site: 'linden', name: 'Wertstoffhof Linden (Schörlingstraße)', address: 'Schörlingstraße 3a, 30453 Hannover', lat: 52.36418326368, lng: 9.683798958676, notes: [grossgeraete] }),
  L({ ...whf, city: 'Hannover', district: 'List', site: 'list', name: 'Wertstoffhof List', address: 'Mengendamm 15, 30177 Hannover', lat: 52.399071618769, lng: 9.7581508973264 }),
  L({ ...whf, city: 'Hannover', district: 'Nordstadt', site: 'nordstadt', name: 'Wertstoffhof Nordstadt', address: 'Gertrud-Knebusch-Straße 2, 30167 Hannover', lat: 52.38801279255, lng: 9.7281909210559 }),
  L({ ...whf, city: 'Hannover', district: 'Sahlkamp', site: 'sahlkamp', name: 'Wertstoffhof Sahlkamp', address: 'Wietzegraben 43, 30179 Hannover', lat: 52.409947366808, lng: 9.7697163479084 }),
  L({ ...whf, city: 'Hannover', district: 'Südstadt', site: 'suedstadt', name: 'Wertstoffhof Südstadt', address: 'Tiestestraße 10, 30171 Hannover', lat: 52.365363483591, lng: 9.7613335179974 }),
];
