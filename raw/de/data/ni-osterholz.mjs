import { H, L } from '../lib.mjs';
// Abfall-Service Osterholz GmbH (ASO), Landkreis Osterholz.
const hoursUrl = 'https://www.aso-ohz.de/portal/seiten/Seite-901001915-21000.html?naviID=reset1';
const common = { kreis: '03356', operator: 'Abfall-Service Osterholz GmbH (ASO)', appointment: 'none' };
const whFees = [
  { item: 'Gartenabfälle, Sperrmüll, Restmüll', price: 'gebührenpflichtig' },
  { item: 'Elektrogeräte, Metallschrott, Speisefette/-öle, Papier, Glas, Verpackungen, Alttextilien, CDs, Korken', price: 'kostenlos' },
];
const whNotes = ['Baustellenabfälle nur im Entsorgungszentrum Pennigbüttel.', 'Tauschbörse für gut erhaltene Hausratgegenstände.'];
export default [
  L({ ...common, city: 'Osterholz-Scharmbeck', district: 'Pennigbüttel', site: 'pennigbuettel', name: 'Entsorgungszentrum Pennigbüttel',
    address: 'Siemensstraße 4b, 27711 Osterholz-Scharmbeck', phone: '04791 / 96 44-0',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), hazardous: true,
    access: 'Annahme von privaten und gewerblichen Abfällen.',
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Problemabfälle aus Privathaushalten: Di und Mi 9:00-16:00 Uhr sowie jeden 2. und 4. bzw. 5. Samstag im Monat 8:00-12:30 Uhr; Kleingewerbe Di und Mi 9:00-16:00 Uhr.',
    source_url: 'https://www.aso-ohz.de/unternehmen/standorte/entsorgungszentrum/' }),
  L({ ...common, city: 'Lilienthal', site: 'hilligenwarf', name: 'Wertstoffhof Lilienthal', address: 'Hilligenwarf 16, 28865 Lilienthal',
    hours: H('mo 08:00-17:00; do-fr 08:00-17:00; sa 08:00-13:00'), access: 'Für Privathaushalte.',
    fees: [...whFees, { item: 'Sperrmüll mit Anmeldung (1x pro Jahr, 5 m³)', price: 'kostenlos' }],
    fees_source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-lilienthal/',
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Jeden 3. Samstag im Monat 9-13 Uhr Schadstoffmobil auf dem Wertstoffhof (Problemabfälle).',
    notes: whNotes, source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-lilienthal/' }),
  L({ ...common, city: 'Schwanewede', site: 'zur-alten-klaeranlage', name: 'Wertstoffhof Schwanewede', address: 'Zur alten Kläranlage 2 (Molkereiweg), 28790 Schwanewede',
    hours: H('mo 08:00-17:00; do-fr 08:00-17:00; sa 08:00-13:00'), access: 'Für Privathaushalte.',
    fees: whFees, fees_source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-schwanewede/',
    payment: 'Barzahlung, EC-Karte oder Kreditkarte.',
    hours_note: 'Jeden 1. Samstag im Monat 9-13 Uhr Schadstoffmobil auf dem Wertstoffhof (Problemabfälle).',
    notes: whNotes, source_url: 'https://www.aso-ohz.de/unternehmen/standorte/wertstoffhof-schwanewede/' }),
];
