import { H, L, X, A } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Landkreis Holzminden (AWH). Deponie Delligsen (Bauschutt/Boden/Asbest only) not listed.
const src = 'https://www.awh-holzminden.de/die-awh/standorte-und-oeffnungszeiten/';
// Round 8: Gebühren für die Anlieferung von Abfällen ab 01.01.2025 (AWH-Auszug aus der Gebührensatzung); Meldung "Öffnungszeiten der AWH zum Jahreswechsel 2026 – 2027" (11.12.2026).
const feeUrl = 'https://www.awh-holzminden.de/downloads/datei/NjRjZjYyN2VkZmRjYmI2ZkhoNG5xMzZKdmtJK0RFRFYxTVdpVzhIeFVvRmJFVlMyOHVjSjJLM2orOVBxV3ZrY1o0ME5tKzNEK1hEK3NWTUM4dDlpWVk3T0kzakNtN1d0NEgrUUJxRkVZWTdXSmUxMWh4aE9rOGo4OWIyR09nNVc1TGJtL1NnNm9tQVA5SDBWZGNmQVlNUHdTdmVFRllCMmJzQXNqZEg0eTRZdjZJajRnd2RBWWdaMmE3TT0';
const xUrl = 'https://www.awh-holzminden.de/portal/meldungen/oeffnungszeiten-der-awh-zum-jahreswechsel-2026-2027-900004295-25600.html?rubrik=900000020';
const sperrUrl = 'https://www.awh-holzminden.de/formulare/11-gebuehrenfreie-anlieferung-von-sperrmuell/';
const common = { kreis: '03255', operator: 'Abfallwirtschaftsbetrieb Landkreis Holzminden (AWH)', appointment: 'none', source_url: src, fees_source_url: feeUrl, accepts_source_url: feeUrl,
  phone: '05531 707-170 (AWH-Kundenservice)', exceptions_source_url: xUrl, none: ['payment', 'holidays', 'access'], checked_at: '2026-12-18' };
const free = { papier: 'kostenlos', metaal: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', glas: 'Behälterglas kostenlos', batterijen: 'Trockenbatterien kostenlos', lampen: 'kostenlos' };
const bigFreeA = { ...free, elektrisch: 'Klein- und Großgeräte kostenlos', textiel: 'kostenlos' };
const small = (o, summer) => L({
  ...common, ...o,
  hours: H('sa 09:00-12:00'),
  alt_hours: [{ label: 'März bis November', hours: H(summer), period: { from: '03-01', to: '11-30' } }],
  fees: [{ item: 'Altpapier, Metalle, Elektrokleingeräte bis 50 cm (keine Bildschirme), CDs/DVDs, Tonerkartuschen, Behälterglas, Trockenbatterien, Leuchtmittel', price: 'kostenlos' },
    { item: 'Grüngut (max. 0,5 m³)', price: '2,50 € je ca. 100 l' }, { item: 'Bauschutt (max. 0,5 m³)', price: '1,50 € je ca. 20 l, 7,50 € je ca. 100 l' }],
  limits: 'Grüngut und Bauschutt jeweils max. 0,5 m³; Elektrokleingeräte bis 50 cm Kantenlänge, keine Bildschirme.',
  accepts: A({ ...free, elektrisch: 'Kleingeräte bis 50 cm Kantenlänge, keine Bildschirme; kostenlos', tuinafval: '2,50 € je ca. 100 l, max. 0,5 m³', puin: '1,50 € je ca. 20 l, 7,50 € je ca. 100 l, max. 0,5 m³' }),
  exceptions: X({ '2026-12-22': 0, '2026-12-24': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-02': 0 }),
  hours_note: 'Nach dem 19.12.2026 bis zum Jahreswechsel geschlossen; erster Öffnungstag 2027 ist Samstag, 9. Januar.',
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
    fees: [bigFree, { item: 'Siedlungsabfälle (max. 1 m³)', price: '7,00 € je ca. 100 l' }, { item: 'Altholz A1–A3 / A4 (max. 1 m³)', price: '4,00 € / 5,00 € je ca. 100 l' },
      { item: 'Baustoffe auf Gipsbasis (max. 1 m³)', price: '3,00 € je ca. 20 l, 15,00 € je ca. 100 l' }, { item: 'Grüngut', price: '2,50 € je ca. 100 l' }, { item: 'Bauschutt (max. 1 m³)', price: '1,50 € je ca. 20 l, 7,50 € je ca. 100 l' }],
    limits: 'Siedlungsabfälle, Altholz, Gips und Bauschutt jeweils max. 1 m³.',
    accepts: A({ ...bigFreeA, restafval: '7,00 € je ca. 100 l, max. 1 m³', hout: 'A1–A3: 4,00 € je ca. 100 l', 'c-hout': 'A4: 5,00 € je ca. 100 l', gips: '3,00 € je 20 l, 15,00 € je 100 l', tuinafval: '2,50 € je ca. 100 l', puin: '1,50 € je 20 l, 7,50 € je 100 l' }),
    exceptions: X({ '2026-12-21': 0, '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-26': 0, '2026-12-28': '12:00', '2026-12-29': '12:00', '2026-12-30': '12:00', '2026-12-31': 0, '2027-01-02': 0 }),
    hours_note: '28.–30.12.2026 verkürzt 08:00–12:00 Uhr; ab 4. Januar 2027 wieder reguläre Zeiten.' }),
  L({ ...common, city: 'Holzminden', site: 'am-dammbruch', name: 'Entsorgungszentrum Holzminden', address: 'Am Dammbruch 2, 37603 Holzminden',
    hours: bigHours, phone: '05531 707-170 (AWH-Kundenservice)',
    fees: [bigFree, { item: 'Siedlungsabfälle', price: '7,00 € je ca. 100 l; bis 200 kg 50,00 €; darüber 251,00 € je t' },
      { item: 'Binderfarbe', price: '3,00 € je ca. 20 l, 13,00 € je ca. 100 l; bis 200 kg 112,00 €; 562,00 € je t' },
      { item: 'Altholz A1–A3', price: '4,00 € je ca. 100 l; bis 200 kg 16,00 €; 80,00 € je t' }, { item: 'Altholz A4', price: '5,00 € je ca. 100 l; bis 200 kg 21,00 €; 105,00 € je t' },
      { item: 'PVC-Abfälle', price: '2,00 € je ca. 100 l; bis 200 kg 30,00 €; 150,00 € je t' },
      { item: 'Baustoffe auf Gipsbasis (max. 1 m³)', price: '3,00 € je 20 l, 15,00 € je 100 l; bis 200 kg 25,00 €; 125,00 € je t' },
      { item: 'Grüngut', price: '2,50 € je ca. 100 l; bis 200 kg 14,00 €; 70,00 € je t' }, { item: 'Bauschutt (max. 1 m³)', price: '7,50 € je ca. 100 l; bis 200 kg 10,00 €; 52,00 € je t' },
      { item: 'Dämmwolle (max. 10 Big Bags)', price: '35,00 € je angefangenem Big Bag; Big Bag 12,00 €' },
      { item: 'Sperrmüll aus Privathaushalten mit Grundgebühr (nach Online-Anmeldung, bis 2x jährlich, max. 4 m³)', price: 'kostenlos' }],
    limits: 'Gips und Bauschutt max. 1 m³; Dämmwolle max. 10 Big Bags; gebührenfreier Sperrmüll max. 4 m³, Einzelteile max. 2 × 1,5 × 0,75 m.',
    access: 'Gebührenfreie Sperrmüll-Selbstanlieferung nur nach Online-Anmeldung (Bestätigung vorzeigen, gilt 14 Tage), nur aus dem Landkreis Holzminden; Annahme Mo–Do 08:00–12:00 und an ausgewählten Samstagen 08:00–11:00.',
    access_source_url: sperrUrl, none: ['payment', 'holidays'],
    accepts: A({ ...bigFreeA, 'grof-restafval': 'kostenlos nach Online-Anmeldung (bis 2x jährlich, max. 4 m³)', restafval: '7,00 € je ca. 100 l, bis 200 kg 50,00 €, sonst 251,00 € je t',
      hout: 'A1–A3: 80,00 € je t (Kleinmenge 4,00 €)', 'c-hout': 'A4: 105,00 € je t (Kleinmenge 5,00 €)', gips: '125,00 € je t, max. 1 m³', tuinafval: '70,00 € je t (Kleinmenge 2,50 €)',
      puin: '52,00 € je t, max. 1 m³', mineralwolle: '35,00 € je Big Bag, max. 10', 'bouw-sloopafval': 'PVC-Abfälle 150,00 € je t' }),
    exceptions: X({ '2026-12-24': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    hours_note: 'Bis 23.12.2026 und 28.–30.12.2026 normal geöffnet; ab 4. Januar 2027 wieder regulär.' }),
  L({ ...common, city: 'Delligsen', site: 'wsp-delligsen', name: 'Wertstoffsammelplatz Delligsen', address: '31073 Delligsen (an der L848 / Kreisel Hohenbüchen)',
    phone: '05181 - 24067', hours: bigHours,
    fees: [bigFree, { item: 'Siedlungsabfälle (max. 1 m³)', price: '7,00 € je ca. 100 l; bis 200 kg 50,00 €; 251,00 € je t' },
      { item: 'Altholz A1–A3 / A4 (max. 1 m³)', price: '80,00 € / 105,00 € je t (Kleinmenge 4,00 € / 5,00 €)' }, { item: 'Baustoffe auf Gipsbasis', price: '125,00 € je t (Kleinmengen 3,00 € / 15,00 €)' },
      { item: 'Boden', price: '37,00 € je t (Kleinmengen 1,50 € / 7,50 €)' }, { item: 'Grüngut', price: '70,00 € je t (Kleinmenge 2,50 €)' }, { item: 'Bauschutt', price: '52,00 € je t (Kleinmengen 1,50 € / 7,50 €)' },
      { item: 'Glasabfälle, Straßenaufbruch, feuerfeste Materialien', price: '52,00 € je t' }, { item: 'Asbestabfälle', price: '220,00 € je t (Kleinmengen 6,50 € / 32,50 €); Big Bag 12,00 €' }],
    limits: 'Siedlungsabfälle und Altholz max. 1 m³.',
    accepts: A({ ...bigFreeA, restafval: '7,00 € je ca. 100 l, sonst 251,00 € je t, max. 1 m³', hout: 'A1–A3: 80,00 € je t', 'c-hout': 'A4: 105,00 € je t', gips: '125,00 € je t', grond: '37,00 € je t', tuinafval: '70,00 € je t',
      puin: '52,00 € je t', vlakglas: 'Glasabfälle 52,00 € je t', asbest: '220,00 € je t' }),
    exceptions: X({ '2026-12-21': 0, '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    hours_note: 'Vom 21.12.2026 bis 02.01.2027 geschlossen; erster Öffnungstag 2027 ist Montag, 4. Januar.',
    verify: '[quelle] Gebührenauszug nennt den Standort Deponie Delligsen, Im Fier 1 (an der L848 / Kreisel Hohenbüchen).' }),
];
