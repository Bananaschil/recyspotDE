import { H, L } from '../lib.mjs';
// Landkreis Garmisch-Partenkirchen: Wertstoffhöfe and Müllumladestationen run by the Landkreis (Kommunale Abfallwirtschaft).
// Hours/addresses from the overview sheet "Wertstoffhöfe auf einen Blick" (Stand 12/2026); Wertstoffhof Ettal closed for good on 23.11.2026.
const page = 'https://www.lra-gap.de/de/wertstoffhoefe-und-muellumladestationen.html';
const all = 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/Infoblatt_alle_WSH_12_2026.pdf';
const OP = 'Landkreis Garmisch-Partenkirchen (Kommunale Abfallwirtschaft)';
const WSH_NOTES = [
  'Wertstoffe nur in haushaltsüblichen Kleinmengen; kein Sperrmüll (dafür Müllumladestationen).',
  'Grünabfälle nur während der Grüngut-Aktionen im Frühjahr und Herbst.',
  'Keine Akkus von E-Bikes/E-Scootern (Fachhandel oder Müllumladestation Schwaiganger).',
];
const w = (city, address, hours, phone, extra = {}) => L({
  kreis: '09180', city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`, operator: OP, address, hours: H(hours), phone,
  appointment: 'none', notes: WSH_NOTES, source_url: all, checked_at: '2026-12-16', ...extra,
});
export default [
  w('Bad Bayersoien', 'Am Bauhof 1, Bad Bayersoien', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2395337'),
  w('Bad Kohlgrub', 'Kehrerstraße 18, Bad Kohlgrub', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2412438'),
  w('Eschenlohe', 'Blauänger 4, Eschenlohe', 'mi 16:00-18:00; sa 09:00-12:00', '0174 2412774'),
  w('Farchant', 'Setzerweg 30, Farchant', 'mi,fr 15:00-17:30; sa 09:00-12:00', '0172 5353572'),
  w('Grainau', 'Parkweg 13, Grainau', 'mi,fr 16:00-18:00; sa 09:30-12:00', '0174 2412638'),
  w('Großweil', 'Sindelsdorfer Straße 1a, Großweil', 'di 16:00-18:00; sa 09:00-12:00', '0174 2357925'),
  w('Krün', 'Am Stausee 10, 82494 Krün (Gewerbegebiet Krün-Süd)', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2414538',
    { source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/Info_Kruen_2026.pdf',
      notes: [...WSH_NOTES, 'Haushaltsgroßgeräte nur gegen Transportpauschale; keine Kühl- und Bildschirmgeräte, keine Nachtspeicheröfen.'] }),
  w('Mittenwald', 'Am Horn 1a, 82481 Mittenwald', 'di,fr 14:00-17:00; sa 09:00-12:00', '08823 3837'),
  w('Murnau a. Staffelsee', 'Seehauser Straße 15, Murnau a. Staffelsee', 'mo,mi,fr 16:00-18:00; sa 09:00-12:00', '0172 2132441'),
  w('Oberau', 'Am Gießenbach 3, Oberau', 'mi 15:00-17:00; sa 08:00-11:30', '0174 2384032'),
  w('Ohlstadt', 'Badstraße 36 / Ecke Boschetstraße, Ohlstadt', 'mi 15:00-18:00; sa 09:00-12:00', '0174 2403372'),
  w('Saulgrub', 'Am Mühlbach 12, Saulgrub', 'di,fr 16:00-18:00; sa 10:00-12:00', '0174 2406458'),
  w('Schwaigen', 'Stroblhofweg 8, Schwaigen', 'sa 09:00-12:00', '0174 2375564'),
  w('Uffing a. Staffelsee', 'Schöngrubstraße 18, Uffing a. Staffelsee', 'mi 16:00-18:00; sa 09:00-12:00', '0151 17808911'),
  w('Unterammergau', 'Scherenauer Straße 15, Unterammergau', 'di,fr 15:00-17:00; sa 09:00-12:00', '0174 2404768'),
  w('Wallgau', 'An der Isarstraße, Wallgau', 'di 15:00-17:00; fr 15:00-17:30; sa 09:00-11:30', '0174 2402698'),
  w('Oberammergau', 'Feldiglgasse 28, 82487 Oberammergau (beim Klärwerk)', 'mo,mi,fr 15:00-18:00; sa 10:00-13:00', '08822 3636', {
    name: 'Wertstoffhof und Müllumladestation Oberammergau',
    fees: [{ item: 'Sperrmüll, Bau- und Sanierungsabfälle, Altholz A I–A III, Reifen, Grasschnitt, Restmüll', price: 'kostenpflichtig nach Abfallgebührensatzung' }],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Oberammergau_Info_11-2024.pdf',
    notes: ['Wertstoffhof mit Müllumladestation: dort auch Sperrmüll, Bau- und Sanierungsabfälle (auch KMF und Asbest verpackt), Altholz, Reifen (max. 4, bis 65 cm) gegen Gebühr.', 'Grünabfälle nur während der Grüngut-Aktionen; Grasschnitt stets gebührenpflichtig.'],
  }),
  L({
    kreis: '09180', city: 'Mittenwald', site: 'muellumladestation', name: 'Müllumladestation Mittenwald', operator: OP,
    address: 'Am Horn 1a, 82481 Mittenwald', phone: '08823 3837', appointment: 'none',
    hours: H('mo-fr 09:00-17:00; sa 09:00-12:00'),
    fees: [{ item: 'Sperrmüll, Bau- und Sanierungsabfälle, Restmüll, Reifen, Grasschnitt', price: 'kostenpflichtig nach Abfallgebührensatzung' }, { item: 'Bauschutt und Altholz A I–A IV', price: 'kostenpflichtig über die Firma Veolia' }],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Mittenwald_Info_11-2024.pdf',
    notes: ['Gebührenpflichtige Anlieferung von Sperrmüll, Bau- und Sanierungsabfällen (auch KMF und Asbest verpackt), Bauschutt, Altholz, Reifen (max. 4, bis 65 cm).', 'Kostenlose Wertstoffe nur zu den Zeiten des Wertstoffhofs Mittenwald (Grünabfälle ausgenommen).'],
    source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Mittenwald_Info_11-2024.pdf', checked_at: '2026-12-16',
  }),
  L({
    kreis: '09180', city: 'Ohlstadt', district: 'Schwaiganger', site: 'schwaiganger', name: 'Müllumladestation Schwaiganger', operator: OP,
    address: 'Schnaiter Holz 1, Ohlstadt', phone: '08841 2646', appointment: 'none',
    hours: H('mo-mi,fr 09:00-12:00,13:00-16:45; do 09:00-12:00'),
    fees: [
      { item: 'Sperrmüll, Restmüll, Holz, Reifen (max. 4, bis 65 cm), Grasschnitt', price: 'kostenpflichtig' },
      { item: 'Grünabfälle von Privathaushalten (max. 3 m³, außer Grasschnitt)', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_deponie/MUS_Schwaiganger_Info_2025.pdf',
    limits: 'Wertstoffe nur in Kleinmengen bis 0,5 m³ pro Anlieferung (alle Stoffe zusammen).',
    notes: ['Müllumladestation mit eingeschränkter Wertstoffannahme: Bau- und Sanierungsabfälle, Schrott, Elektrogeräte inkl. Kühl- und Bildschirmgeräte, PV-Module, Flachglas, Leichtverpackungen, Glas, Lampen, Batterien, Kfz-Batterien.', 'Keine E-Bike-Akkus.', 'Keine Transport- und Umverpackungen aus Gewerbe.'],
    source_url: all, checked_at: '2026-12-16',
  }),
  L({
    kreis: '09180', city: 'Garmisch-Partenkirchen', site: 'loisachauen', name: 'Recyclinghof Garmisch-Partenkirchen', operator: 'Gemeindewerke Garmisch-Partenkirchen',
    address: 'Loisachauen 9, 82467 Garmisch-Partenkirchen', phone: '08821 2886',
    hours: H('mo-fr 14:00-17:00; sa 08:00-12:00'), appointment: 'none',
    access: 'Für alle privaten Haushalte der Marktgemeinde Garmisch-Partenkirchen; Betriebe nur mit Verkaufsverpackungen (DSD).',
    fees: [{ item: 'Wertstoffe (Papier, Glas, Elektrogeräte, Metall, Kunststoffe u. a.)', price: 'kostenlos' }],
    fees_source_url: 'https://www.gw-gap.de/muellentsorgung/recyclinghof',
    limits: 'Wertstoffe in haushaltsüblichen Mengen; Flachglas max. 10 kg; Altfett nur in geschlossenen Gebinden bis 10 l.',
    notes: ['Der Markt Garmisch-Partenkirchen entsorgt eigenständig über die Gemeindewerke (nicht über die Wertstoffhöfe des Landkreises).', 'Grüngut nimmt die Fa. Spichtinger zu den Öffnungszeiten gegen Gebühr an.'],
    source_url: 'https://www.gw-gap.de/muellentsorgung/recyclinghof', checked_at: '2026-12-16',
  }),
];
