import { H, X, L, R } from '../lib.mjs';
// Kreis Recklinghausen: each Stadt runs its own Wertstoffhof. Gladbeck from the Stadt page (zb-gladbeck.de blocks automated reading).
const k = '05562';
const ksr = 'https://www.zbh-ksr.de/abfallwirtschaft/wertstoffhof/';
const dor = 'https://www.dorsten.de/_Resources/Persistent/5/6/2/6/562606da57b27bb2592770442316b44826b179d9/KSD_AK_2026.pdf';
const marl = 'https://www.zbh-marl.de/seiten/geschaeftsfelder/wertstoffhof';
const cas = 'https://www.euv-stadtbetrieb.de/entsorgung-recycling/service/bringhof';
const hal = 'https://www.haltern-am-see.de/bso?seite=oe&id=1176';
const hal2 = 'https://www.haltern-am-see.de/bso?seite=angebot&id=15198';
const dat = 'https://www.datteln.de/bso?seite=oe&id=260';
const oer = 'https://www.oer-erkenschwick.de/abfall';
const wal = 'https://www.vue-waltrop.de/bereich-abfall/recyclinghof/';
const walX = 'https://www.vue-waltrop.de/oeffnungszeiten-recyclinghof-rund-um-weihnachten-und-jahreswechsel/';
const her = 'https://www.herten.de/zbh/wertstoffhof';
export default [
  L({
    kreis: k, city: 'Recklinghausen', site: 'beckbruchweg', name: 'Wertstoffhof der KSR', operator: 'Kommunale Servicebetriebe Recklinghausen (KSR)',
    address: 'Beckbruchweg 33, 45659 Recklinghausen', hours: H('mo-sa 07:00-17:00'), appointment: 'none',
    hours_note: 'Letzte Einfahrt 16:50 Uhr. Bei hohem Andrang können Anlieferungen schon vor Ende der Öffnungszeit abgewiesen werden. An Sonn- und Feiertagen sowie am 24. und 31. Dezember geschlossen.',
    access: 'Nur für Bürgerinnen und Bürger sowie Kleingewerbe aus Recklinghausen; Personalausweis bereithalten, Herkunft der Abfälle auf Verlangen nachweisen.',
    fees: [
      { item: 'Wertstoffe, Elektrogeräte, Schrott, Papier, Glas, Problemabfälle', price: 'kostenlos' },
      { item: 'Gartenabfälle aus Privathaushalten (max. 2 m³ pro Tag)', price: 'kostenlos' },
      { item: 'Sperrmüll (max. 7 m³)', price: 'kostenlos' },
      { item: 'Bauschutt (bis 0,5 m³), Holz, Restabfall, unsortierte Abfälle, Altreifen u. a.', price: 'gebührenpflichtig' },
    ],
    fees_source_url: ksr,
    limits: 'Nur Pkw oder Kleintransporter bis 3,5 t; haushaltsübliche Mengen (etwa Pkw-Kofferraum). Sperrmüll max. 7 m³, größere Mengen nach Terminabsprache (02361 50-2864).',
    payment: 'Bargeldlose Zahlung erwünscht; EC-Karte möglich',
    phone: '02361 50-2870', hazardous: true,
    notes: ['Problemabfälle werden zu den Öffnungszeiten am Umweltbrummi auf dem Wertstoffhof angenommen.', 'Keine Annahme von asbest- und teerhaltigen Abfällen, Dämmwolle und Erde.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: ksr,
    source_url: ksr,
  }),
  L({
    kreis: k, city: 'Dorsten', site: 'wienbecke', name: 'Wertstoffhof Dorsten', operator: 'Kommunaler Servicebetrieb Dorsten (KSD)',
    address: 'An der Wienbecke 15, 46284 Dorsten', hours: H('mo-fr 08:00-17:45; sa 08:00-13:45'), appointment: 'none',
    fees: [
      { item: 'Elektrogeräte aus Privathaushalten, Problemabfälle in haushaltsüblichen Mengen', price: 'kostenlos' },
      { item: 'Grünschnitt aus Dorstener Privathaushalten', price: 'kostenlos' },
    ],
    fees_source_url: dor,
    hazardous: true,
    notes: ['Problemabfälle ganzjährig, auch größere Mengen; Kfz-Batterien und Feuerlöscher nur hier.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00' }),
    exceptions_source_url: 'https://www.dorsten.de/rathaus-stadt/verwaltung/pressestelle/pressemitteilungen-dezember-2026/kommunaler-servicebetrieb-dorsten-1',
    hours_note: 'Heiligabend geschlossen, ab 28.12.2026 wieder regulär; Silvester 08:00-12:00 Uhr.',
    source_url: dor, checked_at: '2026-12-18',
  }),
  L({
    kreis: k, city: 'Marl', site: 'zechenstrasse', name: 'Wertstoffhof des ZBH Marl', operator: 'Zentraler Betriebshof der Stadt Marl (ZBH)',
    address: 'Zechenstraße 20, 45772 Marl', hours: H('mo 08:30-13:00; di-fr 08:30-17:00; sa 08:30-13:00'), appointment: 'none',
    hours_note: 'Einlass bis 10 Minuten vor Ende der Öffnungszeit.',
    access: 'Für private Haushalte sowie kleine Gewerbe- und Handwerksbetriebe aus Marl; Personalausweis bereithalten.',
    fees: [
      { item: 'Sperrmüll, Elektrogeräte, Metalle, Altglas, Altkleider, Batterien, Wertstoffe, Dispersionsfarben', price: 'kostenlos' },
      { item: 'Bauschutt (max. 2 m³)', price: '0,70 € je angefangene 10 Liter' },
      { item: 'Grün- und Gartenabfall (max. 2 m³)', price: '0,70 € je angefangene 100 Liter' },
      { item: 'Holz A I–A III (max. 2 m³)', price: '0,70 € je angefangene 100 Liter bzw. 15 kg' },
      { item: 'Restabfall (max. 2 m³)', price: '3,00 € je angefangene 100 Liter' },
      { item: 'Fest verbaute Gegenstände (Türen, Fenster, Waschbecken u. a.)', price: '3,50 € pro Stück' },
      { item: 'Reifen (max. 5 Stück)', price: '4,00 € pro Stück' },
    ],
    fees_source_url: marl,
    limits: 'Fahrzeug bzw. Gespann max. 3,49 t Gesamtgewicht; Anhänger erlaubt.',
    payment: 'Karte oder bar (Scheine bis 50 Euro)', phone: '02365 99-5555', hazardous: true,
    notes: ['Schadstoffhaltige Abfälle nur zu festen Annahmeterminen.', 'Keine Annahme von Asbest, Dämmmaterial, Holz A IV, Kfz-Teilen, Teerpappe.'],
    source_url: marl,
  }),
  L({
    kreis: k, city: 'Castrop-Rauxel', district: 'Ickern', site: 'ickern', name: 'Bringhof Ickern', operator: 'EUV Stadtbetrieb Castrop-Rauxel',
    address: 'Deininghauser Weg 103, Castrop-Rauxel', hours: H('mo-mi 09:00-16:00; do 09:00-18:00; fr 09:00-16:00; sa 08:00-13:00'), appointment: 'none',
    access: 'Für private Haushalte und Gewerbebetriebe, die an die Abfallentsorgung der Stadt Castrop-Rauxel angeschlossen sind.',
    fees: [
      { item: 'Metall, Papier/Pappe, Korken, CDs, Elektrogeräte, Batterien, Energiesparlampen', price: 'kostenlos' },
      { item: 'Pkw-Kofferraum bis 1 m³: Grünabfall / Restabfall, Sperrmüll, Bauschutt, Altholz', price: '5,00 € / 10,00 €' },
      { item: 'Pkw bis 5 m³: Grünabfall / übrige', price: '15,00 € / 20,00 €' },
      { item: 'Anhänger bis 5 m³: Grünabfall / übrige', price: '30,00 € / 60,00 €' },
      { item: 'Kleintransporter bis 5 m³ (ohne Grünabfall)', price: '100,00 €' },
      { item: 'Pkw-Reifen ohne / mit Felge', price: '4,00 € / 6,00 € pro Stück' },
    ],
    fees_source_url: cas,
    limits: 'Ab 600 kg Nettogewicht Verwiegung nach Entgeltordnung.',
    hazardous: true,
    notes: ['Problemabfälle nur samstags 08:00-13:00 Uhr am Umweltbrummi auf dem Bringhof.', 'Keine Annahme von Asbest, Dämmmaterial, Teerpappe, Motoren und Getrieben.'],
    source_url: cas, checked_at: '2026-12-18',
  }),
  L({
    kreis: k, city: 'Haltern am See', site: 'annabergstrasse', name: 'Wertstoffhof Haltern am See', operator: 'Stadt Haltern am See',
    address: 'Annabergstraße 55, 45721 Haltern am See', hours: H('mo,di,do 08:00-17:00; fr 08:00-18:00; sa 08:30-13:30'), appointment: 'none',
    access: 'Nur für Halterner Bürgerinnen und Bürger.',
    fees: [
      { item: 'Altglas, Altkleider, Altpapier, Batterien, Metall, Elektrogeräte, Leichtverpackungen', price: 'kostenlos' },
      { item: 'Restmüll', price: '3,90 € je 100-l-Sack; 9,75 € je 0,25 m³; 39,00 € je m³' },
      { item: 'Garten- und Grünabfälle', price: '1,00 € je 100-l-Sack; 10,00 € je m³' },
      { item: 'Altreifen (Pkw)', price: '4,00 € pro Stück' },
      { item: 'Bauschutt (max. 1 Mörtelkübel)', price: '3,40 € je 0,1 m³' },
      { item: 'Sperrmüll, Altholz, Bauholz', price: 'gebührenpflichtig' },
    ],
    fees_source_url: hal2,
    payment: 'Bar oder Karte', phone: '02364 933 488', hazardous: true,
    notes: ['Sondermüll am Umweltbrummi, meist samstags in geraden Kalenderwochen am Wertstoffhof.', 'Keine Annahme von Asbest, Eternit, Nachtspeicheröfen, Bahnschwellen, Dämmmaterial.'],
    exceptions: X({ '2027-01-02': 0 }), exceptions_source_url: hal,
    source_url: hal,
  }),
  L({
    kreis: k, city: 'Datteln', site: 'emscher-lippe-strasse', name: 'Recyclinghof des KSD Datteln', operator: 'Kommunaler Servicebetrieb Datteln (KSD)',
    address: 'Emscher-Lippe-Straße 12, 45711 Datteln', hours: H('di 13:00-18:00; mi 08:00-12:30; do 13:00-18:00; fr 08:00-12:30; sa 08:30-14:00'), appointment: 'none',
    fees: [
      { item: 'Papier, Metall, Glas, Elektrogeräte, Batterien, Leuchtstoffröhren, Baum- und Strauchschnitt', price: 'kostenlos' },
      { item: 'Sperrmüll (einmal im Jahr pro Haushalt)', price: 'kostenlos' },
      { item: 'Bauschutt (max. 50 Liter)', price: 'kostenlos' },
      { item: 'Restmüll', price: '5 € je angefangene 100 Liter' },
      { item: 'Altholz (unbehandelt)', price: '5 € je angefangene 0,5 m³' },
      { item: 'Gartenabfälle (Laub 1.9.–31.12. kostenlos)', price: '1 € je angefangene 100 Liter' },
      { item: 'Sperrmüll (weitere Anlieferungen)', price: '7 € je angefangene 0,5 m³' },
      { item: 'Pkw-Reifen mit / ohne Felge', price: '5 € / 3 € pro Stück' },
    ],
    fees_source_url: dat,
    payment: 'Girocard oder bar (keine 200- und 500-Euro-Scheine, keine Kreditkarten)', phone: '02363 107-613', hazardous: true,
    notes: ['Schadstoffe zweimal im Monat am Umweltbrummi auf dem Recyclinghof.'],
    source_url: dat,
  }),
  L({
    kreis: k, city: 'Oer-Erkenschwick', site: 'an-der-feuerwache', name: 'Containerstation des Baubetriebshofs', operator: 'Baubetriebshof der Stadt Oer-Erkenschwick',
    address: 'An der Feuerwache 10, 45739 Oer-Erkenschwick', hours: H('mo 07:30-15:00; do 07:30-18:00; fr 07:30-12:00'), rules: [R('sa 07:30-13:00', { nth: [1] })], appointment: 'none',
    hours_note: 'Zusätzlich jeden ersten Samstag im Monat 07:30-13:00 Uhr (Umweltbrummi 08:00-13:00 Uhr).',
    access: 'Nur für Bürgerinnen und Bürger von Oer-Erkenschwick; Personalausweis mitbringen.',
    phone: '02368 691-500', hazardous: true,
    notes: ['Abfälle getrennt anliefern. Größere Mengen vorher mit der Abfallberatung abstimmen (02368 691-514).'],
    source_url: oer,
  }),
  L({
    kreis: k, city: 'Waltrop', site: 'im-wirrigen', name: 'Recyclinghof Im Wirrigen', operator: 'Ver- und Entsorgungsbetrieb Waltrop AöR',
    address: 'Im Wirrigen 36, 45731 Waltrop', hours: H('mo-fr 08:00-16:00; sa 08:00-14:00'), appointment: 'none',
    hours_note: 'Self-Service mit Terminbuchung in der MAEX-App: Mo-Fr 16:30-20:00, Sa 14:30-20:00 Uhr.',
    fees: [
      { item: 'Altkleider, Batterien, CDs, Elektrogeräte, Korken, Leuchtstoffröhren, Metall, Papier, Wertstoffe', price: 'kostenlos' },
      { item: 'Altreifen, Baumischabfall, Bauschutt, Gartenabfälle, Hausmüll, Holz, Sperrmüll', price: 'gebührenpflichtig (Gebührenliste)' },
    ],
    fees_source_url: 'https://www.vue-waltrop.de/wp-content/uploads/2026/01/Gebuehren-Recyclinghof-2026.pdf',
    phone: '02309 9599-0', hazardous: true,
    notes: ['Problemabfälle kostenlos nur an den monatlichen Sammelterminen des Umweltbrummis.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: walX,
    source_url: wal, checked_at: '2026-12-18',
  }),
  L({
    kreis: k, city: 'Herten', site: 'zum-bauhof', name: 'Wertstoffhof Herten', operator: 'Zentraler Betriebshof Herten (ZBH)',
    address: 'Zum Bauhof 5, 45701 Herten', hours: H('mo-fr 08:00-16:00; sa 08:00-14:00'), appointment: 'none',
    access: 'Für Hertener Bürgerinnen und Bürger.',
    fees: [
      { item: 'Altpapier, Altglas, Batterien, Elektrogeräte, Wertstoffe', price: 'kostenlos' },
      { item: 'Sperrmüll, Altholz aus dem Wohnbereich, Altmetall, Grünabfall (je max. 1 m³)', price: 'kostenlos' },
      { item: 'Restabfall (max. 1 m³)', price: '2,50 € bis 35 l; 5,00 € bis 70 l' },
      { item: 'Altreifen (max. 4)', price: '2,50 € pro Reifen' },
      { item: 'Bauschutt', price: '2,50 € je Eimer; 5,00 € je Speisfass' },
      { item: 'Größere Einzelgegenstände (z. B. Türblätter)', price: '5,00 € pro Stück' },
    ],
    fees_source_url: her,
    limits: 'Kostenlose Annahme je Abfallart bis 1 m³; keine Teilabladung.',
    payment: 'Bar, EC-Karte oder mobil per Smartphone', phone: '02366 303-155',
    notes: ['Schadstoffe nicht am Wertstoffhof, sondern samstags am Umweltbrummi (Mitarbeitendenparkplatz Zum Bauhof 5).', 'Keine Annahme von Gartenholz, Asbest und Akkus aus E-Bikes/E-Scootern.'],
    source_url: her,
  }),
  L({
    kreis: k, city: 'Gladbeck', site: 'wilhelmstrasse', name: 'Wertstoffhof des ZBG', operator: 'Zentraler Betriebshof Gladbeck (ZBG)',
    address: 'Wilhelmstraße 61, 45964 Gladbeck', hours: H('mo-do 07:30-15:30; fr 07:30-14:30'),
    phone: '02043 99 27 99', lat: 51.571431, lng: 6.998491,
    notes: ['Gleiche Zeiten gelten für die Sperrmüll-Hotline; das Kundencenter hat abweichende Zeiten.'],
    source_url: 'https://www.gladbeck.de/inhalt/zbg',
  }),
];
