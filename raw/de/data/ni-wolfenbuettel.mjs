import { H, L, R, X, A } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Landkreis Wolfenbüttel (ALW).
// Recyclinghof Linden (In den Schönen Morgen, Wolfenbüttel) is closed for rebuilding from 17.08.2026; Abfall-Fibel 2027: reopens as 'Wertstoffhof Linden' ca. Juli 2027; not listed.
const hoursUrl = 'https://www.alw-wf.de/index.php/oeffnungszeiten';
// Round 8: Gebühren/Entgelte und Standortdaten aus der Abfall-Fibel 2027; Weihnachtsschließungen aus der Startseiten-Meldung (Stand 18.12.2026).
const fibel = 'https://www.alw-wf.de/images/Online_Version_Abfallfibel_2027.pdf';
const xmasUrl = 'https://www.alw-wf.de/';
const common = { kreis: '03158', operator: 'Abfallwirtschaftsbetrieb Landkreis Wolfenbüttel (ALW)', appointment: 'none', phone: '05331 84-999',
  none: ['payment', 'holidays'], checked_at: '2026-12-18', exceptions_source_url: xmasUrl };
const fees27 = [
  { item: 'Hausmüll je Sack (60 l) bzw. Kiste/Karton', price: '€ 4,90' },
  { item: 'Gemischte Bauabfälle/Restabfall je angefangener m³ (max. 200 kg)', price: '€ 44,00' },
  { item: 'Fenster/Türen je Stück (max. 5 auf Recyclinghöfen)', price: '€ 6,00' },
  { item: 'Bauschutt (mineralisch) bis 1 m³', price: '€ 5,00' },
  { item: 'Pkw-Reifen mit / ohne Felge', price: '€ 4,50 / € 2,20 pro Stück' },
  { item: 'Kompostierbare Abfälle, Baumschnitt: Sack (60 l) / Kofferraum / Anhänger bis 1 m³', price: '€ 2,00 / € 3,50 / € 6,00' },
  { item: 'Kunststoffteile (z. B. Regentonnen, Sandkisten)', price: '€ 4,20 pro Stück' },
  { item: 'Holz A II/A III bis 1 m³ (max. 200 kg)', price: '€ 17,85' },
  { item: 'Feuerlöscher ABC / Schaum', price: '€ 12,00 / € 14,00 pro Stück' },
  { item: 'Motorenöl je Liter', price: '€ 0,60' },
  { item: 'Holz A I bis 1 m³, Altkleider, Folien, Pappe, Papier, Korken, Metall, Sperrmüll aus Privathaushalten, Styropor, Lampen, Elektrogeräte, Batterien', price: 'kostenlos' },
];
const acc = { restafval: '4,90 € je 60-l-Sack', 'bouw-sloopafval': '44,00 € je angefangener m³', puin: 'mineralisch bis 1 m³ 5,00 €', banden: 'Pkw 2,20 € ohne, 4,50 € mit Felge',
  tuinafval: 'Sack 2,00 €, Kofferraum 3,50 €, Anhänger bis 1 m³ 6,00 €', 'harde-kunststof': '4,20 € pro Stück', hout: 'A I bis 1 m³ kostenlos, A II/A III 17,85 €',
  'grof-restafval': 'aus Privathaushalten kostenlos', textiel: 'kostenlos', folie: 'unverschmutzt kostenlos', papier: 'kostenlos', kurk: 'kostenlos', metaal: 'kostenlos',
  piepschuim: 'Verpackungsstyropor kostenlos', lampen: 'kostenlos', elektrisch: 'kostenlos', batterijen: 'kostenlos', altolie: 'Motorenöl 0,60 € je Liter' };
export default [
  L({ ...common, city: 'Börßum', district: 'Bornum', site: 'evz-bornum', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Bornum',
    address: 'Bornumer Hauptstraße 100, 38312 Börßum', phone: '05331 849509',
    hours: H('mo-do 07:30-16:30; fr 07:30-14:00; sa 08:30-13:00'), hazardous: true,
    access: 'Private und gewerbliche Anlieferer.',
    hours_note: 'Bei hohem Andrang endet der Einlass eine halbe Stunde vor Schließung; Annahme von Asbest und Mineralfasern endet 1 Stunde vor Schließung.',
    notes: ['Während der Schließung des Recyclinghofs Linden uneingeschränkte Annahme aller Abfallarten.', 'Recyclinghof, Sonderabfallzwischenlager (Kleinstmengen gefährlicher Abfälle), Holzplatz und Kompostwerk auf dem Gelände.', 'Gewerbliche Abfälle nur hier.'],
    fees: [...fees27, { item: 'Holz A IV bis 1 m³ (max. 200 kg), nur EVZ', price: '€ 23,80' }], fees_year: 2027, fees_source_url: fibel,
    accepts: A({ ...acc, 'c-hout': 'A IV bis 1 m³ 23,80 €', kca: 'Sonderabfallzwischenlager; Gewerbe nur hier', asbest: 'nur in zugelassenen, verschlossenen Big Bags', mineralwolle: '', 'koel-vries': '' }),
    limits: 'Annahme von Asbest und Mineralfaser endet 1 Stunde vor Schließung; Asbest nur in verschlossenen Big Bags.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    lat: 52.080838, lng: 10.609335,
    source_url: hoursUrl }),
  L({ ...common, city: 'Elbe', district: 'Klein Elbe', site: 'klein-elbe', name: 'Recyclinghof Klein Elbe', address: 'Hauptstraße 1a, 38274 Elbe', phone: '0160 90446902',
    hours: H('mo-do 09:00-15:00; fr 09:00-12:30'),
    alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('mo-mi 09:00-15:00; do 09:00-17:00; fr 09:00-12:30'), period: { from: '04-01', to: '10-31' } }],
    rules: [R('sa 09:00-12:00', { nth: [1] }), R('sa 09:00-12:00', { dates: ['2027-01-09'] })],
    hours_note: 'Zusätzlich ganzjährig am 1. Samstag im Monat 9:00-12:00 Uhr; im Januar 2027 Samstagsöffnung am 09.01. Schadstoffannahme nur donnerstags, freitags und am 1. Samstag im Monat (Abfall-Fibel 2027). Vom 23.12.2026 bis 03.01.2027 geschlossen.',
    exceptions: X(Object.fromEntries(['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'].map((d) => [d, 0]))),
    hazardous: true, limits: 'Annahme bis max. 1 m³ pro Tag; größere Mengen zum EVZ Bornum. Fenster/Türen max. 5 Stück.',
    access: 'Für Einwohner des Landkreises Wolfenbüttel (Kleinmengen); gewerbliche Abfälle und gewerbliche Sonderabfälle nur im EVZ Bornum.',
    fees: fees27, fees_year: 2027, fees_source_url: fibel,
    accepts: A({ ...acc, kca: 'Kleinmengen aus Privathaushalten, nur Do, Fr und 1. Samstag', 'koel-vries': 'kostenlos', glas: '', cartridges: 'kostenlos', cd: 'kostenlos' }),
    not_accepted: ['c-hout', 'asbest'],
    notes: ['Angenommen werden u. a. Sperrmüll, Bauabfälle, Bauschutt, Papier, Glas, Altkleider, Elektro- und Kühlgeräte, Folien, Gartenabfälle, Reifen und Verpackungen.'],
    lat: 52.075959, lng: 10.258177,
    source_url: hoursUrl }),
  L({ ...common, city: 'Dettum', district: 'Weferlingen', site: 'bodenlager-weferlingen', name: 'Bodenlager Weferlingen', address: 'Bodenlager Weferlingen 1, 38173 Dettum-Weferlingen', phone: '0160 90446903',
    hours: H('mo 07:30-15:30; di-do 07:30-16:00; fr 07:30-13:00'),
    rules: [R('sa 09:00-12:00', { nth: [1] }), R('sa 09:00-12:00', { dates: ['2027-01-16'] })],
    hours_note: 'Zusätzlich am 1. Samstag im Monat 9:00-12:00 Uhr; im Januar 2027 Samstagsöffnung am 16.01. Schadstoffmobil einmal im Monat (Termine auf Homepage/App). Vom 21.12.2026 bis 03.01.2027 geschlossen.',
    exceptions: X(Object.fromEntries(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'].map((d) => [d, 0]))),
    fees: [{ item: 'Alttextilien, Papier/Pappe/Karton, Altglas', price: 'kostenlos' }, { item: 'Kompostierbare Abfälle, Baumschnitt: Sack (60 l) / Kofferraum / Anhänger bis 1 m³', price: '€ 2,00 / € 3,50 / € 6,00' }],
    fees_year: 2027, fees_source_url: fibel,
    accepts: A({ tuinafval: 'Sack 2,00 €, Kofferraum 3,50 €, Anhänger bis 1 m³ 6,00 €', textiel: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos',
      'grof-restafval': 'während der Schließung Linden', metaal: 'während der Schließung Linden', hout: 'A II–A III, während der Schließung Linden' }),
    limits: 'Grünabfall bis 1 m³ bzw. 200 kg pro Anhänger.',
    access: 'Für Einwohner des Landkreises Wolfenbüttel; gewerbliche Abfälle nur im EVZ Bornum.',
    notes: ['Während der Schließung des Recyclinghofs Linden: Grünschnitt, Papier, Altglas, Alttextilien, Sperrmüll, Metallschrott und Altholz (A II-A III).'],
    lat: 52.163219, lng: 10.69042,
    source_url: hoursUrl }),
];
