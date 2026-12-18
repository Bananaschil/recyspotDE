import { H, L } from '../lib.mjs';
// Landkreis Cloppenburg: 2 Entsorgungszentren + Wertstoffsammelstellen in the Gemeinden (Lindern temporarily closed, not listed).
const ezUrl = 'https://www.lkclp.de/unser-landkre/bauen--umwel/abfall-entsorgung/entsorgungsleistungen-standorte/entsorgungszentren-stapelfeld-und-sedelsberg';
const wsUrl = 'https://www.lkclp.de/unser-landkre/bauen--umwel/abfall-entsorgung/entsorgungsleistungen-standorte/wertstoffsammelstellen';
const common = { kreis: '03453', operator: 'Landkreis Cloppenburg', appointment: 'none' };
const ez = {
  ...common, hours: H('mo-fr 08:00-12:30,13:00-16:30; sa 08:00-12:30'), source_url: ezUrl, fees_source_url: ezUrl, hazardous: true,
  payment: 'Bar- und Kartenzahlung',
  fees: [
    { item: 'Altglas, Altmetalle, Altreifen, Papier und Kartonage, Haushaltsgroß- und Kühlgeräte', price: 'gebührenfrei' },
    { item: 'Sperrmüll mit Sperrmüllkarte (zweimal jährlich bis 4 m³)', price: 'gebührenfrei' },
    { item: 'Restabfall, Sperrmüll, Baustellenabfall, Altholz A I-III, Bauschutt (bis 1 m³)', price: 'Pauschale nach Volumen' },
  ],
  limits: 'Bauschutt max. 0,5 m³; Dämmmaterial bis 2 m³ staubdicht verpackt.',
  notes: ['Schadstoffkleinmengen aus Haushalten ganzjährig kostenlos zu den Öffnungszeiten.'],
};
const ws = {
  ...common, hours: H('mi 14:00-17:00; fr 13:00-17:00; sa 09:30-15:00'),
  alt_hours: [{ label: 'Sommer (1. März bis 31. Oktober)', hours: H('mi 15:00-18:00; fr 14:00-18:00; sa 09:30-15:00'), period: { from: '03-01', to: '10-31' } }],
  source_url: wsUrl, fees_source_url: wsUrl, payment: 'Nur Barzahlung',
  fees: [
    { item: 'Altglas, Altpapier, Elektrokleingeräte, Leichtverpackungen, Altmetall, Altkleider, Korken', price: 'kostenlos' },
    { item: 'Gartenabfälle', price: '€ 2,50 bis 0,25 m³; € 5,00 bis 0,5 m³; € 10,00 bis 1 m³; darüber € 10,00 je m³' },
    { item: 'Gartenabfälle mit Grünabfallkarte (zweimal jährlich bis 1 m³)', price: 'gebührenfrei' },
    { item: 'Altreifen bis 70 cm Außendurchmesser', price: '€ 3,00; Felge € 3,00' },
  ],
  notes: ['Keine sperrigen Kartonagen, keine Haushaltsgroß- und Kühlgeräte (dafür Entsorgungszentren).', 'Baum- und Strauchschnitt getrennt von sonstigem Grünabfall anliefern.'],
};
const W = (city, address, extra = {}) => L({ ...ws, city, site: 'wertstoffsammelstelle', name: `Wertstoffsammelstelle ${city}`, address, ...extra });
export default [
  L({ ...ez, city: 'Cloppenburg', district: 'Stapelfeld', site: 'entsorgungszentrum-stapelfeld', name: 'Entsorgungszentrum Stapelfeld', address: 'Keemoor 18, 49661 Cloppenburg', phone: '04471 933065' }),
  L({ ...ez, city: 'Saterland', district: 'Sedelsberg', site: 'entsorgungszentrum-sedelsberg', name: 'Entsorgungszentrum Sedelsberg', address: 'Friesoyther Str. 23, 26683 Sedelsberg', phone: '04492 921093',
    notes: [...ez.notes, 'Baumstubben über 12 cm Durchmesser nur hier.'] }),
  W('Barßel', 'Westmarkstraße, neben der Kläranlage, Barßel'),
  W('Bösel', 'Zu den Tannen, Bösel-Osterloh'),
  W('Cappeln', 'Am Rickels, neben der Kläranlage, Cappeln'),
  W('Emstek', 'Hesselnfelder Straße 6, Emstek', { hours_note: 'Vorübergehender Standort (ehemals Hofanlage Suing); die Sammelstelle zieht um.' }),
  W('Essen (Oldenburg)', 'Ahauser Straße, neben der Kläranlage, Essen (Oldb.)', { name: 'Wertstoffsammelstelle Essen' }),
  W('Friesoythe', 'Grüne Straße, Nähe Bauhof, Friesoythe'),
  W('Garrel', 'Zu den Auen, neben der Kläranlage, Garrel'),
  W('Lastrup', 'Wilhelm-Busch-Straße, neben der Kläranlage, Lastrup'),
  W('Löningen', 'Lodberger Straße, Löningen'),
  W('Molbergen', 'Peheimer Straße, neben der Kläranlage, Molbergen'),
];
