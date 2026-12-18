import { H, X, L, R, A } from '../lib.mjs';
// Schwalm-Eder-Kreis (06634). Abfallwirtschaft Lahn-Fulda (ALF) runs the Entsorgungszentrum Wabern and the Müllumschlagstation
// Schwalmstadt (both take small private deliveries). The Kompostierungsanlage Homberg takes only green waste (out of scope).
const src = 'https://www.a-lf.de/schwalm-eder-kreis/oeffnungszeiten-und-preise/';
const op = 'Abfallwirtschaft Lahn-Fulda (ALF)';
const hol = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 });
export default [
  L({
    kreis: '06634', city: 'Wabern', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Schwalm-Eder (Kleinanlieferplatz)', operator: op,
    address: 'Industriegebiet Tannenhöhe, 34590 Wabern', phone: '0800 253 1000',
    hours: H('mo-fr 07:30-16:30; sa 07:30-11:30'), appointment: 'none',
    hours_note: 'An gesetzlichen Feiertagen geschlossen. Annahme von Grünabfällen im Dezember und Januar geschlossen.',
    exceptions: hol, exceptions_source_url: src,
    fees: [{ item: 'Reifen mit und ohne Felge', price: '250,00 € pro t' }],
    fees_source_url: 'https://www.a-lf.de/uploads/Gebuehren_und_Preise/2026-01-01_Gebuehren_SEK_ALF.pdf',
    payment: 'EC-Karte an der Waage (Kleinanlieferplatz); keine Kartenzahlung bei Grünabfällen.',
    notes: ['Annahme von Schadstoffkleinmengen laut Abfallratgeber der ALF.'],
    accepts: A({ banden: '250,00 € pro t', tuinafval: 'im Dezember und Januar keine Annahme', kca: 'Kleinmengen' }), holidays: 'closed', none: ['limits', 'access'], checked_at: '2026-12-18',
    source_url: src,
  }),
  L({
    kreis: '06634', city: 'Schwalmstadt', district: 'Ziegenhain', site: 'mus', name: 'Müllumschlagstation Schwalmstadt', operator: op,
    address: 'An der Kanonenbahn 9, 34613 Schwalmstadt-Ziegenhain', phone: '06691 4330',
    hours: H('di 09:00-16:00; do 09:00-18:00; sa 08:00-13:00'), appointment: 'none',
    alt_hours: [{ label: 'Dezember bis Februar', hours: H('di 09:00-16:00; do 09:00-18:00; sa 09:00-13:00'), period: { from: '12-01', to: '02-28' } }],
    hours_note: 'An gesetzlichen Feiertagen geschlossen.',
    exceptions: hol, exceptions_source_url: src,
    fees: [
      { item: 'Altholz, Haus- und Sperrmüll bis 0,2 m³ (Kofferraum)', price: '7,00 €' },
      { item: 'Altholz, Haus- und Sperrmüll bis 0,5 m³ / 0,8 m³ / 1,0 m³ / 1,5 m³', price: '14,00 € / 27,00 € / 52,00 € / 104,00 €' },
      { item: 'Jede weitere angefangene 0,5 m³', price: '50,00 €' },
      { item: 'Bauschutt unbelastet bis 50 l / 1 m³', price: '8,00 € / 150,00 €' },
      { item: 'Mineralwolle (80-l-Sack)', price: '3,50 €' },
      { item: 'Altpapier/Pappe, Altmetalle, CDs/DVDs', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.a-lf.de/uploads/Gebuehren_und_Preise/2025-02-11-Preisliste_MUS_Schwalmstadt.pdf',
    limits: 'Max. 8 Reifen pro Anlieferung.',
    accepts: A({ hout: '7,00 € bis 0,2 m³', restafval: '7,00 € bis 0,2 m³', 'grof-restafval': '7,00 € bis 0,2 m³', puin: '8,00 € bis 50 l; 150,00 € pro m³', mineralwolle: '3,50 € pro 80-l-Sack', papier: 'kostenlos', metaal: 'kostenlos', cd: 'kostenlos', banden: 'max. 8 pro Anlieferung' }),
    holidays: 'closed', none: ['payment', 'access'], checked_at: '2026-12-18',
    source_url: src,
  }),
  // --- Round 4 ---
  L({
    kreis: '06634', city: 'Melsungen', site: 'kirchhoefer-grund', name: 'Zwischenlagerstätte Melsungen (Grünabfall, Altkleider, Bauschutt)',
    operator: 'Stadt Melsungen', address: 'Im Kirchhöfer Grund, 34212 Melsungen',
    hours: H('mi 14:00-16:00; sa 10:00-13:00'), appointment: 'none',
    alt_hours: [
      { label: 'März bis Oktober', hours: H('mi,fr 14:00-18:00; sa 10:00-14:00'), period: { from: '03-01', to: '10-31' } },
      { label: 'November', hours: H('mi 14:00-17:00; fr 13:00-17:00; sa 10:00-14:00'), period: { from: '11-01', to: '11-30' } },
    ],
    hours_note: 'Vom 07.12.2026 bis 11.01.2027 geschlossen.',
    exceptions: X({ '2026-12-09': 0, '2026-12-12': 0, '2026-12-16': 0, '2026-12-19': 0, '2026-12-23': 0, '2026-12-26': 0, '2026-12-30': 0, '2027-01-02': 0, '2027-01-06': 0, '2027-01-09': 0 }),
    exceptions_source_url: 'https://www.melsungen.de/leben-in-melsungen/abfall/',
    access: 'Gebühren gelten für Bürger von Melsungen.',
    fees: [
      { item: 'Pflanzliche Abfälle bis 0,5 m³ (Kofferraum) pro Tag', price: 'kostenlos' },
      { item: 'Pflanzliche Abfälle 0,5 bis 1 m³ / je weitere angefangene 0,5 m³', price: '2,50 € / 2,50 €' },
      { item: 'Bauschutt-Kleinmengen mit Pkw/Kombi ohne Anhänger', price: '5,00 € pauschal' },
      { item: 'Bauschutt in allen übrigen Fällen', price: '23,00 € je angefangene 0,5 m³' },
    ],
    fees_source_url: 'https://www.melsungen.de/leben-in-melsungen/abfall/',
    notes: ['Annahme von Grünabfall, Altkleidern und Bauschutt-Kleinmengen.'],
    accepts: A({ tuinafval: 'bis 0,5 m³ pro Tag kostenlos, darüber 2,50 € je 0,5 m³', textiel: '', puin: '5,00 € pauschal (Pkw/Kombi ohne Anhänger), sonst 23,00 € je 0,5 m³' }),
    limits: 'Pflanzliche Abfälle kostenlos bis 0,5 m³ (Kofferraum) pro Tag.', none: ['payment', 'phone', 'holidays'], checked_at: '2026-12-18',
    source_url: 'https://www.melsungen.de/leben-in-melsungen/abfall/',
  }),
  // --- Round 6 ---
  L({
    kreis: '06634', city: 'Frielendorf', site: 'bauhof', name: 'Bauhof Frielendorf (Grünabfallsammelplatz und Bauschuttannahme)',
    operator: 'Marktflecken Frielendorf', address: 'Am Triesch 14, 34621 Frielendorf', phone: '+49 5684 1216',
    hours: H('di,do 07:30-12:00,13:00-15:30'), appointment: 'none',
    alt_hours: [{ label: 'April bis November (zusätzlich samstags)', hours: H('di,do 07:30-12:00,13:00-15:30; sa 10:00-12:00'), period: { from: '04-01', to: '11-30' } }],
    hours_note: 'Servicezeiten des Bauhofs; von April bis November auch samstags 10:00-12:00 Uhr.',
    limits: 'Unbelasteter Bauschutt max. 1 m³ pro Anlieferung. Grünabfall nach 3 Fraktionen getrennt anliefern (Gehölzschnitt; Kraut- und Heckenschnitt; Rasenschnitt/Laub/Obst).',
    notes: [
      'Annahme von privatem Grünabfall, unbelastetem Bauschutt (Kleinmengen), Elektro-Kleingeräten (Kantenlänge unter 30 cm) und Altkleidern.',
      'Grünabfall und Bauschutt sind gebührenpflichtig (Satzung über die Benutzung von Sammelplätzen für pflanzliche Abfälle und Bauschuttkleinmengen).',
    ],
    accepts: A({ tuinafval: 'gebührenpflichtig, nach 3 Fraktionen getrennt', puin: 'gebührenpflichtig, max. 1 m³', elektrisch: 'Kleingeräte unter 30 cm Kantenlänge', textiel: '' }), none: ['payment', 'access', 'holidays', 'exceptions'],
    source_url: 'https://www.frielendorf.de/rathaus-politik/verwaltung/abfallbeseitigung/service-am-bauhof/',
    checked_at: '2026-12-18',
  }),
  L({
    kreis: '06634', city: 'Neuental', district: 'Neuenhain', site: 'sammelstelle-neuenhain', name: 'Sammelstelle für Grünabfälle und Bauschutt Neuental',
    operator: 'Gemeinde Neuental', address: 'Ehem. Tagebauanlage der PREAG zwischen Zimmersrode und Neuenhain, Neuental',
    hours: H(''), appointment: 'none',
    alt_hours: [{ label: 'März bis Ende November', hours: H('mi 16:00-18:00; sa 12:00-14:00'), period: { from: '03-01', to: '11-30' } }],
    rules: [R('sa 13:00-14:00', { nth: [2], period: { from: '12-01', to: '02-28' }, label: 'Winterregelung ab Dezember' })],
    hours_note: 'März bis Ende November mittwochs 16:00-18:00 und samstags 12:00-14:00 Uhr. Winterregelung ab Dezember: am 2. Samstag im Monat 13:00-14:00 Uhr.',
    limits: 'Kleinmengen bis 1 m³. Grünabfall nach 3 Fraktionen getrennt anliefern.',
    fees: [{ item: 'Bauschutt', price: '23,00 € je angefangenen ½ m³' }],
    fees_source_url: 'https://www.neuental.de/abfallkalender.html',
    notes: ['Annahme von Grünabfällen, Baum- und Heckenschnitt, Bauschutt-Kleinmengen und Elektro-Kleingeräten (Kantenlänge unter 30 cm).'],
    accepts: A({ tuinafval: 'nach 3 Fraktionen getrennt', puin: '23,00 € je angefangenen ½ m³', elektrisch: 'Kleingeräte unter 30 cm Kantenlänge' }), none: ['payment', 'phone', 'access', 'holidays', 'exceptions'],
    source_url: 'https://www.neuental.de/abfallkalender.html',
    checked_at: '2026-12-18',
  }),
];
