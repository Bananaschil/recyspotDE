import { H, L, R } from '../lib.mjs';
// Kreis Höxter: the only permanent Hof is the Kreis Kleinanlieferstation at the Abfallentsorgungsanlage Beverungen-Wehrden.
// The Städte have mobile Wertstoffannahmen (Kreis Abfallservice) on fixed Saturdays every 2-3 months: one record per place,
// with `rules` holding exactly the dates listed on the Kreis page of that Stadt (read 2026-12-16, dates from today on).
const k = '05762';
const src = 'https://abfallservice.kreis-hoexter.de/standorte/13198.Abfallentsorgungsanlage-Beverungen-Wehrden.html';
const wa = (id) => `https://abfallservice.kreis-hoexter.de/termine/wertstoffannahme/${id}.Wertstoffannahme.html`;
const d = (s) => s.split(' ').map((x) => '20' + x);
// Mobile Wertstoffannahme: same conditions in every Stadt (Kreis pages 13179-13186).
const annahme = (id, r) => L({
  kreis: k, operator: 'Kreis Höxter (Abfallservice)', appointment: 'none', checked_at: '2026-12-16', phone: '05271 965-4444',
  hours: H(''),
  hours_note: 'Keine festen Öffnungszeiten: Wertstoffannahme nur an einzelnen Samstagen (etwa alle zwei bis drei Monate), Termine auf der Seite des Kreises.',
  limits: 'Bis zu 2 m³ Wertstoffe.',
  fees: [
    { item: 'Metalle, Elektrogeräte (auch Kühlschränke, Fernseher), EDV-Zubehör (CDs, DVDs, Tonerkartuschen), Altpapier, Altkleider, Öli-Eimer (Tausch)', price: 'kostenlos' },
    { item: 'Garten- und Parkabfälle', price: '5,00 € bis 400 l (PKW-Kofferraum), 10,00 € bis 1 m³, 20,00 € bis 2 m³' },
    { item: 'Holz (behandelt oder unbehandelt)', price: '6,00 € bis 400 l (PKW-Kofferraum), 15,00 € bis 1 m³, 30,00 € bis 2 m³' },
  ],
  fees_source_url: wa(id),
  payment: 'Vorerst nur Zahlung mit EC-Karte.',
  notes: ['Mobile Wertstoffannahme, kein dauerhafter Wertstoffhof.', 'Nicht angenommen: Fenster, Polsterstühle, Schränke mit Glas oder Spiegeln, Bauschutt, Eisenbahnschwellen, Aktenordner, Altreifen, Erde, Stauden, Baumwurzeln.'],
  ...r,
  source_url: wa(id),
});
export default [
  L({ kreis: k, city: 'Beverungen', district: 'Wehrden', site: 'wehrden', name: 'Abfallentsorgungsanlage Beverungen-Wehrden (Kleinanlieferstation)', operator: 'Kreis Höxter',
    address: 'Kreisstraße 56 (zwischen Wehrden und Amelunxen), 37688 Beverungen', appointment: 'none', checked_at: '2026-12-16',
    hours: H('fr 08:00-17:00; sa 08:00-13:00'),
    phone: '05273 35400', hazardous: true,
    limits: 'Je Abfallart max. 2 m³.',
    fees: [
      { item: 'Metalle, Papier, Altkleider, Elektro- und Elektronikgeräte, sauberes Styropor, Schadstoffe in Kleinmengen bis 20 kg', price: 'kostenfrei' },
      { item: 'Restabfall aus Privathaushalten, Holz, Ast- und Strauchschnitt, Garten- und Parkabfälle, Bauschutt', price: 'gegen Entgelt' },
    ],
    fees_source_url: src,
    notes: ['Öli-Eimer für Speiseöl wird getauscht.', 'Zusätzlich mobile Wertstoffannahmen der Städte an einzelnen Samstagen (siehe eigene Einträge).'],
    source_url: src }),
  annahme(13179, { city: 'Bad Driburg', district: 'Herste', site: 'wertstoffannahme-herste', name: 'Wertstoffannahme Bad Driburg (Firma Lobbe, Herste)',
    address: 'Industriestraße, Bad Driburg-Herste',
    rules: [R('09:00-13:00', { dates: d('27-01-16 27-03-20 27-05-15 27-07-17 27-09-18 27-11-20') })] }),
  annahme(13180, { city: 'Borgentreich', site: 'wertstoffannahme-bauhof', name: 'Wertstoffannahme Borgentreich (Bauhof)',
    address: 'Bauhof der Stadt Borgentreich, Keggenriede, Borgentreich',
    rules: [R('09:00-13:00', { dates: d('27-01-02 27-04-03 27-07-03 27-10-02') })] }),
  annahme(13181, { city: 'Brakel', site: 'wertstoffannahme-pahenwinkel', name: 'Wertstoffannahme Brakel (Parkplatz Reitanlage)',
    address: 'Pahenwinkel 26, Brakel', location_hint: 'Parkplatz zur Reitanlage.',
    rules: [R('09:00-13:00', { dates: d('26-12-19 27-02-20 27-04-17 27-08-21 27-10-16 27-12-18') })],
    verify: '[quelle] Kreisseite nennt als Juni-Termin weiterhin "26.06.2026" (wohl Tippfehler für 26.06.2027); Termin nicht übernommen, keine andere offizielle Terminliste.' }),
  annahme(13182, { city: 'Höxter', site: 'wertstoffannahme-eugen-diesel-strasse', name: 'Wertstoffannahme Höxter (Gelände Dekura GmbH)',
    address: 'Eugen-Diesel-Straße 3, Höxter',
    rules: [R('09:00-13:00', { dates: d('27-02-06 27-04-03 27-06-05 27-08-07 27-10-02 27-12-04') })] }),
  annahme(13183, { city: 'Nieheim', site: 'wertstoffannahme-bredenborner-strasse', name: 'Wertstoffannahme Nieheim (Weise Recycling)',
    address: 'Bredenborner Str. 35, Nieheim',
    rules: [R('09:00-13:00', { dates: d('27-02-06 27-04-03 27-06-05 27-08-07 27-10-02 27-12-04') })] }),
  annahme(13184, { city: 'Steinheim', site: 'wertstoffannahme-hagedorner-strasse', name: 'Wertstoffannahme Steinheim (Firma Beforth)',
    address: 'Hagedorner Str. 57, Steinheim',
    rules: [R('09:00-12:00', { dates: d('27-03-06 27-05-08 27-07-03 27-09-04 27-11-06') })] }),
  annahme(13185, { city: 'Warburg', district: 'Scherfede-Rimbeck', site: 'wertstoffannahme-hellbecke', name: 'Wertstoffannahme Warburg (Firma Lobbe, Scherfede-Rimbeck)',
    address: 'Auf der Hellbecke 2, Warburg-Scherfede-Rimbeck',
    rules: [R('09:00-13:00', { dates: d('27-02-06 27-05-08 27-08-07 27-11-06') })] }),
  annahme(13186, { city: 'Willebadessen', district: 'Peckelsheim', site: 'wertstoffannahme-peckelsheim', name: 'Wertstoffannahme Peckelsheim (Parkplatz Schulzentrum)',
    address: 'Parkplatz Schulzentrum, Willebadessen-Peckelsheim',
    hours_note: 'Keine festen Öffnungszeiten: Wertstoffannahme nur an einzelnen Samstagen, im Wechsel mit Willebadessen (Stadthallenvorplatz); Termine auf der Seite des Kreises.',
    rules: [R('09:00-13:00', { dates: d('27-06-05 27-12-04') })] }),
  annahme(13186, { city: 'Willebadessen', site: 'wertstoffannahme-stadthalle', name: 'Wertstoffannahme Willebadessen (Stadthallenvorplatz)',
    address: 'Stadthallenvorplatz, Willebadessen',
    hours_note: 'Keine festen Öffnungszeiten: Wertstoffannahme nur an einzelnen Samstagen, im Wechsel mit Peckelsheim (Parkplatz Schulzentrum); Termine auf der Seite des Kreises.',
    rules: [R('09:00-13:00', { dates: d('27-03-06 27-09-04') })] }),
];
