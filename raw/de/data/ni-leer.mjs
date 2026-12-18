import { H, X, L } from '../lib.mjs';
// Landkreis Leer, Abfallwirtschaft: Entsorgungszentrum Breinermoor, five Wertstoffhöfe, Abfallumschlaganlage Borkum.
const src = 'https://www.landkreis-leer.de/abfall/Themen/Abfall/Annahmestellen/';
const whFees = [
  { item: 'Papier/Kartonagen, Elektroaltgeräte, Metalle, Batterien (Privathaushalte)', price: 'kostenlos' },
  { item: 'Sperrmüll', price: '€ 12,50 je angefangener ½ m³' },
  { item: 'Grünabfall', price: '€ 6,00 je angefangener ½ m³' },
  { item: 'Altholz', price: '€ 5,00 je angefangener ½ m³' },
  { item: 'Bauschutt (mineralisch)', price: '€ 12,50 je angefangener ½ m³' },
  { item: 'Bau- und Abbruchabfälle', price: '€ 24,00 je angefangener ½ m³' },
  { item: 'Pkw-Reifen (mit/ohne Felge)', price: '€ 5,00 pro Stück' },
];
const bigFees = [
  ...whFees,
  { item: 'Restabfall', price: '€ 15,00 je angefangener ½ m³' },
  { item: 'Asbesthaltige Abfälle', price: '€ 45,00 je angefangener ½ m³' },
  { item: 'Dämmmaterial', price: '€ 8,00 je angefangener ½ m³' },
];
const common = {
  kreis: '03457', operator: 'Landkreis Leer, Abfallwirtschaft', appointment: 'none',
  payment: 'Kartenzahlung (EC-Karte/Girocard) möglich.',
  limits: 'Max. 10 m³ je Anlieferung; größere Mengen zur Hauptwaage Breinermoor.',
  fees_source_url: src, exceptions_source_url: src, source_url: src,
};
const whX = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 });
const wh = (city, district, site, name, address) => L({
  ...common, city, district, site, name, address,
  hours: H('fr 13:00-17:00; sa 08:00-13:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.',
  fees: whFees, exceptions: whX,
  notes: ['Keine Annahme von Schadstoffen, Restabfall, Asbest und Dämmmaterial; diese nur in Breinermoor.', 'Grünabfall-Transportsäcke (120 l) für € 1,00 erhältlich.'],
});
export default [
  L({ ...common, city: 'Westoverledingen', district: 'Breinermoor', site: 'entsorgungszentrum-breinermoor', name: 'Entsorgungszentrum Breinermoor', address: 'Deponiestraße 1, 26810 Westoverledingen',
    hours: H('mo-fr 09:00-12:30,13:00-16:30; sa 08:00-13:00'), phone: '0800 92524-23', hazardous: true,
    hours_note: 'Zeiten für private Anlieferungen; Gewerbe mo-fr 07:30-12:30, 13:00-16:30. An gesetzlichen Feiertagen geschlossen.',
    fees: [...bigFees, { item: 'Schadstoffe aus Privathaushalten (außer Altöl)', price: 'kostenlos' }, { item: 'Altöl', price: '€ 0,25 pro Liter' }],
    exceptions: whX,
    notes: ['Asbest und Mineralfaser nur verpackt in zugelassenen Big Bags (vor Ort erhältlich).', 'Gelbe Säcke erhältlich.'] }),
  wh('Hesel', undefined, 'hesel', 'Wertstoffhof Hesel', 'An der Fabrik 20 (Wendeplatz), 26835 Hesel'),
  wh('Filsum', undefined, 'juemme', 'Wertstoffhof Jümme (Filsum)', 'Hullenweg 1 (Bauhof SG Jümme), 26849 Jümme'),
  wh('Moormerland', 'Neermoor', 'neermoor', 'Wertstoffhof Moormerland', 'Borgwardring 74, Industriegebiet "An der Autobahn", 26802 Moormerland-Neermoor'),
  wh('Uplengen', 'Remels', 'remels', 'Wertstoffhof Uplengen (Remels)', 'Cirksenastraße 12, 26670 Uplengen'),
  wh('Weener', 'Möhlenwarf', 'moehlenwarf', 'Wertstoffhof Weener', 'Kleiner Bollen 8, 26826 Weener-Möhlenwarf'),
  L({ ...common, city: 'Borkum', site: 'abfallumschlaganlage', name: 'Abfallumschlaganlage Borkum', address: 'Reedestraße 196, 26757 Borkum',
    hours: H('mo-fr 08:00-13:00,14:00-16:30'), phone: '0800 92524-23', hours_note: 'An gesetzlichen Feiertagen geschlossen.',
    fees: bigFees, limits: undefined,
    exceptions: X({ '2026-12-24': '13:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '13:00', '2027-01-01': 0 }) }),
];
