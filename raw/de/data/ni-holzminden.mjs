import { H, L } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Landkreis Holzminden (AWH). Deponie Delligsen (Bauschutt/Boden/Asbest only) not listed.
const src = 'https://www.awh-holzminden.de/die-awh/standorte-und-oeffnungszeiten/';
const common = { kreis: '03255', operator: 'Abfallwirtschaftsbetrieb Landkreis Holzminden (AWH)', appointment: 'none', source_url: src, fees_source_url: src };
const smallFees = [
  { item: 'Altpapier, Metalle, Elektrokleingeräte, CDs/DVDs, Tonerkartuschen, Behälterglas, Trockenbatterien, Leuchtmittel', price: 'kostenlos' },
  { item: 'Grüngut (max. 0,5 m³), Bauschutt (max. 0,5 m³)', price: 'gebührenpflichtig' },
];
const small = (o, summer) => L({
  ...common, ...o,
  hours: H('sa 09:00-12:00'),
  alt_hours: [{ label: 'März bis November', hours: H(summer), period: { from: '03-01', to: '11-30' } }],
  fees: smallFees, limits: 'Grüngut und Bauschutt jeweils max. 0,5 m³.',
});
const bigFree = { item: 'Altpapier, Metalle, Elektroklein- und -großgeräte, CDs/DVDs, Tonerkartuschen, Behälterglas, Trockenbatterien, Leuchtmittel, Altkleider', price: 'kostenlos' };
const bigHours = H('mo-fr 08:00-12:30,13:00-16:00; sa 08:00-12:00');
export default [
  small({ city: 'Stadtoldendorf', site: 'twete', name: 'Wertstoffsammelplatz Stadtoldendorf', address: 'Twete, 37627 Stadtoldendorf', location_hint: 'Zwischen Nr. 16 und 22.', lat: 51.8795485, lng: 9.6271063 }, 'di 14:00-17:00; sa 08:00-12:00'),
  small({ city: 'Boffzen', site: 'carl-zeiss-strasse', name: 'Wertstoffsammelplatz Boffzen', address: 'Carl-Zeiss-Straße, 37691 Boffzen', location_hint: 'Hinter dem Feuerwehrgebäude.', lat: 51.7547222, lng: 9.3955556 }, 'mi 14:00-17:00; sa 08:00-12:00'),
  small({ city: 'Bevern', site: 'rudolf-diesel-strasse', name: 'Wertstoffsammelplatz Bevern', address: 'Rudolf-Diesel-Str. 4a, 37639 Bevern', location_hint: 'Ecke Birkenweg.', lat: 51.8575741, lng: 9.4866689 }, 'do 14:00-17:00; sa 08:00-12:00'),
  small({ city: 'Eschershausen', site: 'waescheweg', name: 'Wertstoffsammelplatz Eschershausen', address: 'Wäscheweg, 37672 Eschershausen', location_hint: 'Vor der Biogasanlage.', lat: 51.92786, lng: 9.622832 }, 'do 14:00-17:00; sa 08:00-12:00'),
  small({ city: 'Polle', site: 'pyrmonter-strasse', name: 'Wertstoffsammelplatz Polle', address: 'Pyrmonter Straße, 37647 Polle', lat: 51.897151, lng: 9.389662 }, 'mi 14:00-17:00; sa 08:00-12:00'),
  L({ ...common, city: 'Bodenwerder', site: 'b83', name: 'Wertstoffsammelplatz Bodenwerder', address: 'B83, 37619 Bodenwerder', location_hint: 'Ortsausgang links Richtung Hehlen.',
    phone: '05533 - 4743', hours: bigHours, lat: 51.9833393, lng: 9.5001607,
    fees: [bigFree, { item: 'Grüngut, Sperrmüll, Siedlungsabfall (max. 1 m³), Gipsabfälle (max. 1 m³), Bauschutt (max. 1 m³), Altholz A1-A4 (max. 1 m³)', price: 'gebührenpflichtig' }] }),
  L({ ...common, city: 'Holzminden', site: 'am-dammbruch', name: 'Entsorgungszentrum Holzminden', address: 'Am Dammbruch 2, 37603 Holzminden',
    hours: bigHours,
    fees: [bigFree, { item: 'Grüngut, Sperrmüll, Siedlungsabfall, Gipsabfälle (max. 1 m³), Bauschutt (max. 1 m³), Dämmwolle, Altholz A1-A4, Binderfarben', price: 'gebührenpflichtig' }] }),
  L({ ...common, city: 'Delligsen', site: 'wsp-delligsen', name: 'Wertstoffsammelplatz Delligsen', address: '31073 Delligsen (an der L848 / Kreisel Hohenbüchen)',
    phone: '05181 - 24067', hours: bigHours,
    fees: [bigFree, { item: 'Grüngut, Sperrmüll, Siedlungsabfall (max. 1 m³), Gipsabfälle, Bauschutt, Altholz A1-A4 (max. 1 m³)', price: 'gebührenpflichtig' }] }),
];
