import { H, L } from '../lib.mjs';
const src = 'https://www.bielefeld.de/wertstoffhoefe';
const common = {
  kreis: '05711', city: 'Bielefeld', operator: 'Umweltbetrieb der Stadt Bielefeld', appointment: 'none',
  hours: H('mo-fr 08:00-17:00; sa 08:00-15:00'),
  hours_note: 'Die Anlieferung muss bis zum Ende der Öffnungszeit abgeschlossen sein. Bei Service-Stopps (Verdichten der Container) ist der Hof kurzzeitig geschlossen; Online-Ampel auf der Website.',
  access: 'Für Bielefelder Privathaushalte; Gewerbe zu anderen Preisen.',
  fees: [
    { item: 'Papier/Pappe, Altglas, Speiseöl, CDs, Toner, Wertstoffe (bis 1 m³), Altkleider, Metallschrott, Elektrogeräte, Batterien', price: 'kostenlos' },
    { item: 'Hausmüll', price: '43,00 € pro m³' },
    { item: 'Sperrmüll (max. 4 m³)', price: '40,00 € pro m³' },
    { item: 'Grünabfälle', price: '16,00 € pro m³' },
    { item: 'Baumwurzeln bis 25 cm Durchmesser', price: '5,00 € pro Stück' },
    { item: 'Altholz A I–A III / A IV', price: '20,00 € / 50,00 € pro m³' },
    { item: 'Bauschutt verwertbar', price: '30,00 € pro m³' },
    { item: 'Baumischabfälle', price: '130,00 € pro m³' },
    { item: 'Pkw-Reifen ohne / mit Felgen', price: '4,00 € / 5,00 € pro Stück' },
    { item: 'Binderfarbe', price: '0,40 € pro kg' },
  ],
  fees_source_url: src,
  limits: 'Haushaltsübliche Mengen, max. 4 m³ pro Tag.',
  payment: 'Bar oder (bevorzugt) girocard/Debitkarte; keine Kreditkarten',
  source_url: src,
};
export default [
  L({ ...common, site: 'mitte', name: 'Wertstoffhof Mitte', address: 'Herforder Str. 220, 33609 Bielefeld', phone: '0521 51-3230', hazardous: true,
    notes: ['Schadstoffannahmestelle. Altöl und Treibstoff bis 5 Liter Gebindegröße kostenlos.', 'Nur hier: Dachpappe (asbestfrei), Dämmmaterial, Flachglas, Fenster, Akten- und Datenträgervernichtung.'] }),
  L({ ...common, site: 'nord', name: 'Wertstoffhof Nord', address: 'Engersche Str. 245, 33611 Bielefeld', phone: '0521 51-23289', notes: ['Keine Schadstoffannahme.'] }),
  L({ ...common, site: 'sued', name: 'Wertstoffhof Süd', address: 'Fabrikstr. 32, 33659 Bielefeld', phone: '0521 51-5303', notes: ['Keine Schadstoffannahme.'] }),
];
