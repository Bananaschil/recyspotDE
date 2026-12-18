import { H, X, L, R } from '../lib.mjs';
// Landkreis Gießen (06531): Abfallwirtschaftszentrum (Eigenbetrieb Kreislaufwirtschaft) + kommunale Wertstoffhöfe (list by the Kreis, Stand Oktober 2026).
const awzSrc = 'https://www.lkgi.de/sperrmuell-und-sonstige-abfaelle/';
const awzFees = 'https://www.lkgi.de/wp-content/uploads/2023/12/Abgabemoeglichkeiten-und-Gebuehren-AWZ.pdf';
const list = 'https://www.lkgi.de/wp-content/uploads/2023/12/Kommunale-Wertstoffhoefe.pdf';
const kom = (site, city, address, phone, hours, extra = {}) => L({
  kreis: '06531', site, city, name: `Wertstoffhof ${city}`, operator: `Kommune (${city})`, address, phone, hours: H(hours), appointment: 'none',
  access: 'Haushalte können kostenlos verschiedene Wertstoffe bis ca. 0,5 m³ (Kofferraum) oder die Ladung eines kleinen Anhängers abgeben.',
  notes: ['Größere Mengen im Abfallwirtschaftszentrum Gießen (teils kostenpflichtig).'],
  source_url: list, ...extra,
});
export default [
  L({
    kreis: '06531', city: 'Gießen', site: 'awz', name: 'Abfallwirtschaftszentrum Gießen (AWZ)', operator: 'Eigenbetrieb Kreislaufwirtschaft Landkreis Gießen',
    address: 'Lahnstraße 220, 35398 Gießen', phone: '0641 9390-1995', hours: H('mo-fr 08:00-12:15,13:00-17:00; sa 09:00-14:00'), appointment: 'none',
    hours_note: 'Geschlossen an Karsamstag, Heiligabend und Silvester. Schadstoffannahme für Privathaushalte samstags 9-12 Uhr.',
    exceptions: X({ '2026-12-10': 0, '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: 'https://www.lkgi.de/aktuelles/abfall/geaenderte-oeffnungszeiten-im-abfallwirtschaftszentrum/',
    access: 'Für Privathaushalte, Gewerbe und Kommunen aus Stadt und Landkreis Gießen. Personalausweis oder Gebührenbescheid bereithalten.',
    limits: 'Kostenlose Kofferraumladung (max. 0,5 m³, unter 200 kg) für Bauschutt, Grünabfälle, Dachpappe, Außenholz, Asbestzement, Mineralwolle und Sperrmüll jeweils 2x im Jahr je Haushalt.',
    fees: [
      { item: 'Elektrogeräte, Metalle, Papier/Pappe, Alttextilien, Batterien, CDs, Korken, Nachtspeicheröfen (verpackt)', price: 'kostenlos' },
      { item: 'Sperrmüll', price: '25,00 € pauschal unter 200 kg; ab 200 kg 231,00 € pro t' },
      { item: 'Restabfälle', price: '21,00 € pauschal unter 200 kg; ab 200 kg 214,00 € pro t' },
      { item: 'Bauschutt (nur mineralisch)', price: '13,00 € pauschal unter 200 kg; ab 200 kg 110,00 € pro t' },
      { item: 'Grünabfälle', price: '10,00 € pauschal unter 200 kg; ab 200 kg 93,00 € pro t' },
      { item: 'Holz Innenbereich / Außenbereich', price: '16,00 € / 22,00 € pauschal unter 200 kg; ab 200 kg 131,00 € / 198,00 € pro t' },
      { item: 'Gipskartonplatten', price: '17,00 € pauschal unter 200 kg; ab 200 kg 169,00 € pro t' },
      { item: 'Mineralwolle (vorschriftsmäßig verpackt)', price: '97,00 € pauschal unter 200 kg; ab 200 kg 1.079,00 € pro t' },
      { item: 'Asbestzement in BigBags', price: '40,00 € pauschal unter 200 kg; ab 200 kg 440,00 € pro t' },
      { item: 'Autoreifen (max. 5 Stück)', price: '4,00 € pro Stück' },
    ],
    fees_source_url: awzFees, hazardous: true,
    notes: ['Zur Anmeldung an die Waage fahren; bei kostenpflichtigen Abfällen vor und nach dem Abladen wiegen.'],
    source_url: awzSrc,
  }),
  kom('allendorf-lumda', 'Allendorf (Lumda)', 'Am Festplatz 6, Allendorf/Lda.', '06407 / 911236', 'mi 16:30-18:30; sa 10:00-13:00',
    { notes: ['Auch für Rabenau.', 'Größere Mengen im Abfallwirtschaftszentrum Gießen (teils kostenpflichtig).'] }),
  kom('bieber', 'Biebertal', 'Verlängerung Kehlbachstr., Biebertal-Bieber', '06409 / 690', 'mi 15:00-17:00; sa 09:00-12:00',
    { district: 'Bieber', alt_hours: [{ label: 'April bis 30. September', hours: H('mi 17:00-19:00; sa 09:00-12:00'), period: { from: '04-01', to: '09-30' } }] }),
  kom('albach', 'Fernwald', 'Albach, ehem. Erddeponie, Fernwald', '06404 / 63808', 'mo-do 07:00-12:30,13:15-16:00; fr 07:00-13:00',
    { district: 'Albach', rules: [R('sa 09:30-12:00', { nth: [2] })], hours_note: 'Samstags nur am 2. Samstag im Monat (9:30-12:00 Uhr).' }),
  kom('hellasweg', 'Heuchelheim', 'Hellasweg 2, gegenüber Bauhof, Heuchelheim', '0641 / 2509386', 'di 15:00-18:00; sa 09:00-13:00'),
  kom('beethovenstrasse', 'Hungen', 'Beethovenstraße 51, Hungen', '06402 / 8523', 'mi 16:30-18:30; sa 09:00-12:00'),
  kom('perchstetten', 'Linden', 'Nikolaus-Otto-Str. 12-14, Linden', '06403 / 60518', 'mi,fr 14:00-18:00; sa 10:00-14:00', { site: 'nikolaus-otto-strasse' }),
  kom('langgoens', 'Langgöns', 'Perchstetten 8, Langgöns', '06403 / 902 016', 'do 15:00-18:00; fr 10:00-12:00'),
  kom('wetterfeld', 'Laubach', 'Wetterfeld, ehemalige Kläranlage, Münsterer Straße 28, Laubach', '06405 / 921 104', 'mi 15:00-18:00; sa 09:00-13:00',
    { district: 'Wetterfeld', notes: ['Auch für Grünberg.', 'Größere Mengen im Abfallwirtschaftszentrum Gießen (teils kostenpflichtig).'] }),
  kom('kolnhaeuser-strasse', 'Lich', 'Kolnhäuser Straße beim Sportzentrum, Lich', '06404 / 806 256', 'mi 16:30-18:30; sa 09:00-13:00'),
  kom('kirschgarten', 'Lollar', 'Kirschgarten 11, Lollar', '06406 / 920202', 'fr 14:00-18:00; sa 09:00-13:00'),
  kom('garbenteich', 'Pohlheim', 'Garbenteich, Grüninger Weg 46, Pohlheim', '06403 / 606 455', 'mi 16:00-19:00; sa 09:00-13:00', { district: 'Garbenteich' }),
  kom('bersroeder-strasse', 'Reiskirchen', 'Bersröder Straße 33, Reiskirchen', '06408 / 959 034', 'mi 16:30-19:00; sa 09:00-12:30',
    { notes: ['Auch für Buseck.', 'Größere Mengen im Abfallwirtschaftszentrum Gießen (teils kostenpflichtig).'] }),
  kom('mainzlar', 'Staufenberg', 'Mainzlar, Rathausstraße 12, Staufenberg', '06406 / 809 35', 'fr 07:00-12:00',
    { district: 'Mainzlar', rules: [R('sa 08:00-12:00', { nth: [1] })], hours_note: 'Samstags nur am 1. Samstag im Monat (8:00-12:00 Uhr).' }),
  kom('wissmar', 'Wettenberg', 'Wißmar, Bahnhofstraße 1, Wettenberg', '0641 / 804 54', 'mi 17:00-19:00; sa 09:00-12:00', { district: 'Wißmar' }),
];
