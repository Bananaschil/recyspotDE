import { H, X, L, A } from '../lib.mjs';
// Leverkusen: AVEA Wertstoffzentrum (Dieselstraße) + Samstagsannahme am Müllheizkraftwerk.
const src = 'https://www.avea.de/privathaushalte/abfallentsorgung-leverkusen/wertstoffcontainer-standorte/wertstoffzentrum/';
const wzPdf = 'https://www.avea.de/files/content/downloads/wertstoffzentrum_einleger_010226_internet.pdf';
const common = { kreis: '05316', city: 'Leverkusen', operator: 'AVEA GmbH & Co. KG', appointment: 'none', phone: '0214 8668 668', checked_at: '2026-12-18', holidays: 'closed', none: ['payment'] };
export default [
  L({ ...common, site: 'dieselstrasse', name: 'AVEA-Wertstoffzentrum Leverkusen', address: 'Dieselstraße 18, 51381 Leverkusen',
    hours: H('mo-fr 08:00-18:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo-fr 08:00-20:00'), period: { from: '04-01', to: '10-31' } }],
    hours_note: 'Geschlossen an Rosenmontag, Heiligabend, Silvester sowie an allen gesetzlichen und kirchlichen Feiertagen.',
    hazardous: true,
    notes: ['Schadstoffannahmestelle auf dem Gelände: Leverkusener Privathaushalte bis 20 kg bzw. 20 l kostenfrei.', 'Viele Wertstoffe kostenlos; Preise für Ausnahmen in der AVEA-Preisliste.'],
    fees_source_url: wzPdf, accepts_source_url: wzPdf,
    fees: [
      { item: 'Elektrogeräte, Grünschnitt bis 1 m³, Sperrmüll bis 5 m³ (haushaltsübliche Mengen; Grünschnitt/Sperrmüll frei nur für Leverkusener)', price: 'kostenlos' },
      { item: 'Grünschnitt über Freimenge', price: '€ 8,00 pro m³' },
      { item: 'Bauschutt (ohne Verunreinigungen), Holz unbelastet', price: 'Pkw-Pauschale (max. 100 kg) € 20,00; € 200,00 pro t' },
      { item: 'Baumischabfälle, Holz belastet, Rigips', price: 'Pkw-Pauschale (max. 100 kg) € 35,00; € 350,00 pro t' },
      { item: 'Restmüll', price: '€ 9,28 je Sack bis 70 l' },
      { item: 'Altreifen Pkw/Motorrad (max. 4)', price: '€ 6,00 pro Stück' },
      { item: 'Asbestabfälle bis 100 kg (doppelt in PE-Folie)', price: '€ 40,00' },
      { item: 'Mineralfaserabfälle (max. 2 Säcke à 120 l)', price: '€ 25,00 pro Sack' },
      { item: 'Flachglas, Autoglas', price: '€ 3,50 pro Stück' },
      { item: 'PVC-Fenster/-Türen, Rollladenpanzer', price: '€ 15,00 pro Stück' },
      { item: 'Sortieraufwand', price: '€ 25,00 je angefangene Viertelstunde und Person' },
    ],
    accepts: A({ elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', tuinafval: 'bis 1 m³ kostenlos (Leverkusener), sonst € 8,00 pro m³; keine Wurzeln/Stämme', 'grof-restafval': 'bis 5 m³ kostenlos für Leverkusener, sonst € 250,00 pro t',
      puin: 'Pkw-Pauschale € 20,00', 'bouw-sloopafval': 'Baumischabfälle, Pkw-Pauschale € 35,00', hout: 'unbelastet, Pkw-Pauschale € 20,00', 'c-hout': 'belastet, Pkw-Pauschale € 35,00', gips: 'Rigips, Pkw-Pauschale € 35,00',
      restafval: '€ 9,28 je Sack bis 70 l', banden: '€ 6,00 pro Stück, max. 4', asbest: 'bis 100 kg € 40,00, doppelt in PE-Folie', mineralwolle: '€ 25,00 pro 120-l-Sack, max. 2', vlakglas: '€ 3,50 pro Stück', kca: 'Privathaushalte Leverkusen bis 20 kg/20 l kostenlos' }),
    not_accepted: ['boomstronken'],
    limits: 'Nur haushaltsübliche Mengen; Fahrzeuge max. 7,5 t; größere Mengen vorher anmelden. Grünschnitt Äste max. 1 m lang, 10 cm dick.',
    access: 'Privathaushalte und Betriebe; Freimengen für Grünschnitt und Sperrmüll nur für Leverkusener.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: src,
    source_url: src }),
  L({ ...common, district: 'Küppersteg', site: 'mhkw', name: 'AVEA-Annahmestelle am Müllheizkraftwerk', address: 'Im Eisholz 12, Leverkusen',
    hours: H('sa 09:00-13:00'),
    access: 'Zusätzliches Angebot für Leverkusener Bürger.', hazardous: false,
    accepts: A({ papier: '', gft: '', tuinafval: '', 'grof-restafval': '' }), not_accepted: ['elektrisch'],
    none: ['payment', 'fees', 'limits', 'exceptions'],
    notes: ['Nur Altpapier, Bioabfälle, Grünschnitt und Sperrmüll (keine Elektroaltgeräte).'],
    source_url: src }),
];
