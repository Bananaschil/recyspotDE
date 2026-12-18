import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Nordwestmecklenburg. The Kreis (AWB Gadebusch) runs no Wertstoffhof of its own: the Abfallratgeber 2026 sends Sperrmüll
// self-delivery to the Recyclinghöfe of Gollan Recycling GmbH in Krassow and Rosenhagen/Gottesgabe (free with a valid Entsorgungsauftrag).
// Hansestadt Wismar runs its own waste service (EVB) with the Abfallwirtschaftshof Müggenburg.
const ratgeber = 'https://www.nordwestmecklenburg.de/datei/anzeigen/id/198356,1105/abfallkalender_2026.pdf';
const gollan = 'https://gollan.de/standorte';
const gollanCommon = {
  checked_at: '2026-12-18', kreis: '13074', operator: 'Gollan Recycling GmbH (Sperrmüll-Annahme im Auftrag des Landkreises Nordwestmecklenburg)', appointment: 'none',
  access: 'Kostenlose Selbstanlieferung von Sperrmüll nur mit gültigem Entsorgungsauftrag des Landkreises (Sperrmüllkarte oder Onlineportal). Annahmezeiten vorab erfragen.',
  fees: [{ item: 'Sperrmüll mit Entsorgungsauftrag des Landkreises', price: 'kostenlos' }],
  fees_source_url: ratgeber,
  // Round 8: Sperrmüll-Definition laut Abfallratgeber 2026 (Einzelstück max. 50 kg, Kantenlänge max. 2,00 m).
  accepts: A({ 'grof-restafval': 'mit Entsorgungsauftrag des Landkreises kostenlos', elektrisch: 'Elektronikschrott mit Entsorgungsauftrag kostenlos', 'koel-vries': 'mit Entsorgungsauftrag kostenlos' }),
  accepts_source_url: ratgeber,
  limits: 'Sperrmüll-Einzelstücke max. 50 kg und 2,00 m Kantenlänge; kein Hausmüll in Säcken, keine Bauabfälle, Reifen oder Schadstoffe als Sperrmüll.',
  none: ['payment', 'holidays', 'exceptions'],
  notes: [
    'Privates Recyclingzentrum; andere Abfälle (z. B. Bauschutt, Grünschnitt) nur gegen Entgelt des Betreibers.',
    'Rasenmäher mit Verbrennungsmotor werden nach Ablassen der Betriebsstoffe und Entfernen der Zündkerze angenommen.',
  ],
};
export default [
  L({ ...gollanCommon, city: 'Gottesgabe', district: 'Rosenhagen', site: 'rosenhagen', name: 'Recyclingzentrum Rosenhagen', address: 'Theodor-Körner-Weg 1, 19209 Gottesgabe', phone: '038874 3100',
    hours: H('mo-fr 07:00-17:00'),
    alt_hours: [{ label: 'November bis März', hours: H('mo-fr 06:30-16:00'), period: { from: '11-01', to: '03-31' } }],
    hours_note: 'Samstag geschlossen.',
    accepts: A({ 'grof-restafval': 'mit Entsorgungsauftrag des Landkreises kostenlos', elektrisch: 'Elektronikschrott mit Entsorgungsauftrag kostenlos', 'koel-vries': 'mit Entsorgungsauftrag kostenlos',
      tuinafval: 'Grünschnittannahmestelle; Entgelt beim Betreiber erfragen' }),
    source_url: ratgeber,
    verify: '[saison] Gollan nennt nur Zeiten für November-März (Mo-Fr 06:30-16:00); Sommer Mo-Fr 07:00-17:00 nur aus Abfallratgeber 2026, Ratgeber 2027 ohne Zeiten.' }),
  L({ ...gollanCommon, city: 'Zurow', district: 'Krassow', site: 'krassow', name: 'Recyclingzentrum Krassow', address: 'Industriegebiet Schmakentin, 23992 Krassow',
    hours: H('mo-fr 07:00-16:00'),
    hours_note: 'Zeiten laut Betreiber für November bis März; Samstag geschlossen.',
    source_url: gollan, phone: '0385 218-0000 (Gollan Mecklenburg-Vorpommern)',
    verify: '[saison] Gollan nennt nur Zeiten für November-März; Sommerzeiten unbekannt, Abfallratgeber 2027 ohne Zeiten.' }),
  L({
    checked_at: '2026-12-18', kreis: '13074', city: 'Wismar', district: 'Müggenburg', site: 'mueggenburg', name: 'Abfallwirtschaftshof Müggenburg',
    operator: 'Entsorgungs- und Verkehrsbetrieb der Hansestadt Wismar (EVB)', address: 'Müggenburger Weg, 23970 Wismar', phone: '03841 283055', appointment: 'none',
    hours: H('mo 08:00-12:00,12:45-18:00; di 08:00-12:00,12:45-15:45; mi 08:00-12:00; do-fr 08:00-12:00,12:45-15:45; sa 08:00-13:00'),
    alt_hours: [{ label: '1. November bis 28. Februar', hours: H('mo-di 08:00-12:00,12:45-15:45; mi 08:00-12:00; do-fr 08:00-12:00,12:45-15:45'), period: { from: '11-01', to: '02-28' } }],
    rules: [R('15:45-18:00', { dates: ['2027-01-04', '2027-02-01'], label: 'Verlängerte Montagsöffnung' }), R('08:00-13:00', { dates: ['2027-01-09'], label: 'Samstagsöffnung' })],
    hours_note: 'November 2026 bis Februar 2027 nur an ausgewählten Terminen (etwa alle vier Wochen): montags bis 18:00 Uhr am 9.11., 7.12.2026, 4.1. und 1.2.2027; samstags 08:00-13:00 Uhr am 14.11., 12.12.2026 und 9.1.2027.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.wismar.de/Aktuelles-Medien/Pressemitteilungen/Schlie%C3%9F-und-%C3%96ffnungszeiten-zum-Jahreswechsel.php?ModID=255&FID=4176.5359.1',
    access: 'Selbstanlieferung von Abfällen aller Art außer Hausmüll; Abrechnung nach Entgeltordnung des EVB.',
    // Anlage 1 der Entgeltordnung (in Kraft seit 01.07.2020). Kleinmenge = Pauschale für < 0,25 m³ im Kleinanliefererbereich (max. 3 m³); Mindestentgelt = < 100 kg über die Waage.
    fees: [
      { item: 'Sperrmüll', price: 'Kleinmenge 11,00 €; 152,40 € je t (mind. 7,70 €); für Wismarer Bürger über die Abfallgebühr abgegolten' },
      { item: 'Bau- und Abbruchabfälle', price: 'Kleinmenge 37,40 €; 216,30 € je t (mind. 10,90 €)' },
      { item: 'Kompostierbare Gartenabfälle', price: 'Kleinmenge 7,90 €; 145,20 € je t (mind. 7,30 €)' },
      { item: 'Holz A1–A3 / A4', price: 'Kleinmenge 10,70 € / 11,50 €; 65,10 € / 71,00 € je t' },
      { item: 'Glas ohne Fremdstoffe', price: 'Kleinmenge 25,90 €; 92,00 € je t' },
      { item: 'Baustoffe auf Gipsbasis', price: 'Kleinmenge 10,50 €; 100,80 € je t' },
      { item: 'Asbestzementabfälle', price: '173,70 € je t (mind. 8,70 €)' },
      { item: 'Dämmmaterial', price: '322,40 € je t (mind. 16,20 €)' },
      { item: 'Pkw-Reifen ohne / mit Felge', price: '4,20 € / 4,70 € je Stück' },
      { item: 'Papier, Pappe, Kartonagen; Schrott', price: '0,00 €' },
      { item: 'Altöl / Farben / Lösungsmittel', price: '0,40 € je l / 1,40 € je kg / 3,40 € je kg' },
      { item: 'Gasflaschen 3–11 kg', price: '37,50 € je Stück' },
      { item: 'Hinweis', price: 'Für Bürger der Hansestadt Wismar sind u. a. Sperrmüll, Glas, Holz, Reifen, Altöl und Schadstoffe laut Fußnote 1 über die Abfallgebühr abgegolten; Gartenabfälle, Gips, Asbest und Dämmmaterial nach Gebührensatzung.' },
    ],
    fees_source_url: 'https://www.evb-wismar.de/files/evb-wismar.de/dokumente/Entgeltordnung_f%C3%BCr_die_Abfallentsorgung.pdf',
    accepts: A({
      'grof-restafval': 'Kleinmenge 11,00 €, sonst 152,40 € je t', 'bouw-sloopafval': 'Kleinmenge 37,40 €, sonst 216,30 € je t', tuinafval: 'Kleinmenge 7,90 €, sonst 145,20 € je t',
      hout: 'A1–A3 Kleinmenge 10,70 €, 65,10 € je t', 'c-hout': 'A4 Kleinmenge 11,50 €, 71,00 € je t', vlakglas: 'Glas ohne Fremdstoffe, Kleinmenge 25,90 €, 92,00 € je t',
      gips: 'Kleinmenge 10,50 €, 100,80 € je t', asbest: '173,70 € je t', mineralwolle: '322,40 € je t; KMF-Säcke 6,00 €', papier: 'kostenlos', metaal: 'Schrott kostenlos',
      banden: 'Pkw ohne Felge 4,20 €, mit Felge 4,70 €', altolie: '0,40 € je l', kca: 'Farben, Lösungsmittel u. a. nach kg', gasflessen: '3–11 kg 37,50 € je Stück',
      batterijen: 'Autobatterien nur mit Rücknahmeformular',
    }),
    not_accepted: ['restafval'],
    limits: 'Kleinmengen (Pauschale bis 0,25 m³) im Kleinanliefererbereich bis max. 3 m³; größere Mengen über die Fahrzeugwaage (Mindestgewicht 100 kg).',
    none: ['holidays'], hazardous: true,
    fees_source_url: 'https://www.evb-wismar.de/files/evb-wismar.de/dokumente/Entgeltordnung_f%C3%BCr_die_Abfallentsorgung.pdf',
    payment: 'Nur EC-Karte oder Bargeld',
    notes: ['Autobatterien nur mit ausgefülltem Rücknahmeformular.', 'Kompost aus der eigenen Kompostierungsanlage kann vor Ort gekauft werden.', 'Sommerzeiten laut EVB-Mitteilung vom 24.04.2025.'],
    source_url: 'https://www.evb-wismar.de/entsorgung/abfallwirtschaftshof-mueggenburg/oeffnungszeiten-abfallwirtschaftshof',
  }),
];
