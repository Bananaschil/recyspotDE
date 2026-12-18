import { H, L } from '../lib.mjs';
// Landkreis Rotenburg (Wümme), Abfallwirtschaftsbetrieb: Entsorgungsanlagen Helvesiek and Seedorf.
// The lk-awr.de "Standorte" page is a JS map (also Grünabfall points, not included).
const fees = 'https://www.lk-awr.de/de-DE/infos/gebuehren-und-preise/gebuehren-entsorgungsanlagen/';
const common = {
  kreis: '03357', operator: 'Landkreis Rotenburg (Wümme), Abfallwirtschaftsbetrieb', appointment: 'none',
  hours: H('mo-fr 09:00-12:30,13:30-17:00; sa 09:00-13:00'), hazardous: true,
  fees_source_url: fees,
  fees: [
    { item: 'Sperrabfall bis 4 m³', price: '€ 10,00 Mindestgebühr je Anlieferer und Öffnungstag' },
    { item: 'Sperrabfall, Siedlungsabfall, Baustellenabfälle/Altholz A I-A III (ab 100 kg)', price: '€ 208,25 pro t (brutto)' },
    { item: 'Grünabfälle (ab 100 kg)', price: '€ 66,64 pro t (brutto)' },
    { item: 'Bauschutt unbelastet (ab 100 kg)', price: '€ 20,23 pro t (brutto)' },
    { item: 'Altreifen ohne / mit Felge', price: '€ 4,76 / € 9,52 pro Stück (brutto)' },
    { item: 'Schadstoffe', price: 'bis 20 kg ohne gesonderte Gebühr; darüber Sonderabfallgebühr' },
  ],
  notes: ['Kleinmengen unter 100 kg: Mindestgebühr je 25 Liter (z. B. € 2,50 für Siedlungs- und Baustellenabfälle).'],
};
export default [
  L({ ...common, city: 'Helvesiek', site: 'entsorgungsanlage-helvesiek', name: 'Entsorgungsanlage Helvesiek', address: 'Rehr, 27389 Helvesiek', phone: '04261 983-3911',
    notes: [...common.notes, 'Angenommen: Haus- und Sperrmüll, Grünabfall, Elektrogeräte, Schadstoffe, Baustellenabfälle und Bauschutt, Altglas, Altpapier, Altkleider.'],
    source_url: 'https://www.lk-row.de/info/poi/entsorgungsanlage-helvesiek-1008-23700.html' }),
  L({ ...common, city: 'Seedorf', site: 'entsorgungsanlage-seedorf', name: 'Entsorgungsanlage Seedorf', address: 'Godenstedter Str. 17, 27404 Seedorf', phone: '04284 92686-12',
    notes: [...common.notes, 'Angenommen u. a.: Haus- und Sperrmüll, Grünabfall (nur Laub und Gras), Elektrogeräte, Schadstoffe.'],
    source_url: 'https://www.lk-row.de/info/poi/entsorgungsanlage-seedorf-1202-23700.html' }),
];
