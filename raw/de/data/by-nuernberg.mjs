import { H, X, L, A } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Stadt Nürnberg (ASN). Coordinates converted from the UTM32 points in the geoportal links on the source page.
const src = 'https://www.nuernberg.de/internet/abfallwirtschaft/wertstoffhoefe_adressen.html';
const info = 'https://www.nuernberg.de/internet/abfallwirtschaft/wertstoffhoefe.html';
const common = {
  kreis: '09564', city: 'Nürnberg', operator: 'Abfallwirtschaftsbetrieb Stadt Nürnberg (ASN)', appointment: 'none',
  access: 'Für Haushalte und Betriebe, die an die städtische Müllabfuhr angeschlossen sind. Wer im Auftrag Dritter (Entrümpelung) oder Gartenabfälle von Nürnberger Grundstücken anliefert, muss eine Anliefer-Erklärung ausfüllen.',
  fees: [{ item: 'Sperrmüll und Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }],
  fees_source_url: info,
  accepts: A({
    batterijen: 'Batterien (max. 60 Liter) und Autoakkus (max. 5 Stück)', puin: 'max. 100 Liter; Heraklit, Ytong, Rigips getrennt', gips: 'Rigips getrennt vom Bauschutt',
    elektrisch: 'max. 5 Stück je Gerätegruppe', 'koel-vries': '', lampen: 'Gasentladungslampen max. 50 Stück', textiel: 'brauchbare Textilien, Schuhe, Federbetten',
    'harde-kunststof': 'Hartkunststoff (PP, PE-HD), Fenster aus Kunststoff oder Aluminium (max. 3)', frituurvet: 'max. 5 Liter', kurk: 'Flaschenkorken', tuinafval: 'max. 2 m³, Äste bis 15 cm Durchmesser',
    glas: 'max. 100 Liter', vlakglas: 'Fensterscheiben, Spiegel, Drahtglas, Glasbausteine', hout: 'unbehandelt, max. 2 m³; Holzfenster und -türen max. 3 Stück', metaal: '',
    papier: 'Papier und Kartonagen max. 200 Liter', banden: 'Pkw-Reifen auch mit Felge, max. 10 Stück', 'grof-restafval': 'max. 4 m³', matrassen: '', tapijt: '',
    piepschuim: 'max. 200 Liter', pmd: 'Verkaufsverpackungen aus Kunststoff, Metall, Verbund',
  }),
  accepts_source_url: info,
  not_accepted: ['restafval', 'kca', 'c-hout', 'altolie', 'boomstronken'],
  holidays: 'closed', none: ['payment'], checked_at: '2026-12-18',
  limits: 'Nur haushaltsübliche Mengen, getrennt angeliefert. Sperrmüll max. 4 m³, Gartenabfälle max. 2 m³, Bauschutt max. 100 Liter (Heraklit, Ytong, Rigips getrennt), Papier/Kartonagen max. 200 Liter.',
  hours_note: 'Wegen langer Warteschlangen bittet der ASN, nach 17 Uhr bzw. samstags nach 14 Uhr nicht mehr anzufahren. An Feiertagen geschlossen.',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
  exceptions_source_url: src,
  notes: ['Keine Problemabfälle (nur beim Schadstoffmobil), kein A4-Holz, kein Restabfall.'],
  source_url: src,
};
const tf = H('di-fr 09:30-18:00; sa 09:30-15:00');
export default [
  L({ ...common, site: 'egenhauser-strasse', district: 'West', name: 'Wertstoffhof Egenhauser Straße', address: 'Egenhauser Straße (Wendehammer, gegenüber Hausnummer 8), 90431 Nürnberg', phone: '0911 / 80 138 04',
    hours: H('mo-fr 09:30-18:00; sa 09:30-15:00'), lat: 49.446078, lng: 11.014427 }),
  L({ ...common, site: 'nord', name: 'Wertstoffhof Nord', address: 'Haeberleinstraße 7, 90411 Nürnberg', phone: '0911 / 36 76 05', hours: tf, lat: 49.479968, lng: 11.115482 }),
  L({ ...common, site: 'ost', name: 'Wertstoffhof Ost', address: 'Kallmünzer Straße 12, 90480 Nürnberg', phone: '0911 / 40 31 20', hours: tf, lat: 49.434074, lng: 11.124459,
    notes: [...common.notes, 'Nur Anlieferung mit Pkw, Zweirad oder zu Fuß; mit Anhänger, Kleintransporter oder Klein-Lkw bitte Egenhauser Straße oder Nord nutzen.'] }),
  L({ ...common, site: 'fischbach', district: 'Fischbach', name: 'Wertstoffhof Fischbach', address: 'Dickensstraße 3, 90475 Nürnberg', phone: '0911 / 83 21 38', hours: tf, lat: 49.418983, lng: 11.201521 }),
  L({ ...common, site: 'katzwang', district: 'Katzwang', name: 'Wertstoffhof Katzwang', address: 'Strawinskystraße 39, 90455 Nürnberg', phone: '09122 / 7 31 73', hours: tf, lat: 49.346182, lng: 11.061881 }),
  L({ ...common, site: 'boxdorf', district: 'Boxdorf', name: 'Wertstoffhof Boxdorf', address: 'Würzburger Straße 17, 90427 Nürnberg', phone: '0911 / 3 07 15 75',
    hours: H('di,mi,fr 09:30-18:00; sa 09:30-15:00'), lat: 49.52196, lng: 11.023615 }),
];
