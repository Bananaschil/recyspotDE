import { H, X, L, A } from '../lib.mjs';
const zvaFees = [
  { item: 'Abfälle zur Verwertung (Wertstoffe) bis 1 m³ je Lieferung (nicht pro Sorte)', price: 'kostenlos' },
  { item: 'Abfälle zur Verwertung 1 bis 5 m³', price: '€ 10,00 pro m³' },
  { item: 'Sperrmüll aus Privathaushalten (ohne Sperrmüllkarte)', price: 'kostenlos bis max. 5 m³' },
  { item: 'Restmüll (Abfälle zur Beseitigung)', price: '€ 5,00 Kofferraummenge; € 10,00 Kombi (bis 1 m³); ab 1 m³ € 230,00 /t (100 kg pauschal € 20,00)' },
  { item: 'KMF (nur verpresst, nur Herzogenaurach)', price: '€ 230,00 /t; 100 kg pauschal € 20,00' },
  { item: 'Asbest', price: '€ 120,00 /t; 100 kg pauschal € 10,00' },
  { item: 'Gipskarton, Porenbeton', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi (bis 1 m³); sonst € 120,00 /t' },
  { item: 'Gipskarton mit Anhaftungen', price: '€ 230,00 /t; Kofferraum € 2,50; Kombi € 5,00' },
  { item: 'Bauschutt / Erdaushub', price: '€ 2,50 Kofferraummenge; € 5,00 Kombi, Anhänger, Kleintransporter; ab 1 t € 15,00 /t' },
  { item: 'Reifen ohne Felgen (max. 5 Stück)', price: '€ 2,50 bis 0,80 m Ø; € 12,00 bis 1,30 m Ø' },
  { item: 'Sonderabfälle aus Haushalten (max. 20 Liter je Fraktion), Altöl, Leuchtstoffröhren, Autobatterien', price: 'kostenlos' },
  { item: 'Elektrogeräte, Metall', price: 'kostenlos' },
  { item: 'Papier/Pappe, Folien, Grünabfälle, Flachglas, Holz, Styropor (über die kostenlose Menge hinaus)', price: 'Papier € 45,00 /t, Folien € 80,00 /t, Grün € 75,00 /t, Flachglas € 65,00 /t, Holz € 60,00 /t, Styropor € 120,00 /t' },
  { item: 'Big Bag 90 x 90 cm / Platten-Big-Bag; KMF-Sack', price: '€ 10,00 / € 15,00; € 10,00' },
];
const zvaAcc = (o = {}) => A({
  restafval: 'Kofferraum € 5,00, Kombi € 10,00, ab 1 m³ € 230,00 /t; max. 5 m³', 'grof-restafval': 'privat kostenlos bis 5 m³',
  asbest: 'unter 1 m³; € 120,00 /t (100 kg pauschal € 10,00), staubdicht verpackt', ...(o.kmf ? { mineralwolle: 'nur verpresst; € 230,00 /t' } : {}),
  gips: 'Gipskarton/Porenbeton Kofferraum € 2,50, Kombi € 5,00', puin: 'nur mit Anlieferungsformular; Kofferraum € 2,50, Kombi € 5,00', ...(o.erde ? { grond: 'Kofferraum € 2,50, Kombi € 5,00' } : {}),
  metaal: 'kostenlos', cd: '', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', vlakglas: '', folie: '', ...(o.garden ? { tuinafval: '' } : {}), glas: '',
  hout: 'A I–A III', 'c-hout': 'A IV', kurk: '', papier: '', banden: 'ohne Felgen, max. 5 Stück; € 2,50 bzw. € 12,00', textiel: 'Textilien und Schuhe', frituurvet: '', piepschuim: '', cartridges: '',
  ...(o.dsd ? { pmd: 'DSD-Material', 'harde-kunststof': 'Kunststoff-Hohlkörper' } : {}), ...(o.pv ? { zonnepanelen: 'haushaltsübliche Mengen, palettiert, kostenlos' } : {}),
  kca: 'max. 20 Liter je Fraktion, kostenlos', altolie: 'max. 20 Liter', batterijen: '',
});

// Stadt Erlangen: the city's Wertstoffhof is the Müllumladestation of the Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA).
const zva = 'https://zva-erlangen.de/';
export default [
  L({
    kreis: '09562', city: 'Erlangen', site: 'umladestation', name: 'Wertstoffhof Müllumladestation Erlangen', operator: 'Zweckverband Abfallwirtschaft Erlangen-Höchstadt (ZVA)',
    address: 'Am Hafen 5a, 91056 Erlangen', phone: '09131 992600', lat: 49.5837838, lng: 10.9685996, appointment: 'none',
    hours: H('mo-fr 07:00-12:00,13:00-17:00; sa 08:00-14:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung; Abladen muss innerhalb der Öffnungszeiten beendet sein. Sondermüll nur Mi-Fr und Sa.',
    access: 'Für Haushalte und Gewerbe aus der Stadt Erlangen und dem Landkreis Erlangen-Höchstadt.', serves: ['09572'],
    fees: zvaFees,
    fees_source_url: 'https://zva-erlangen.de/entgelte/',
    limits: 'Grüngut nur in Kofferraum- und Kombi-Mengen. Bauschutt nur mit vorab ausgefülltem und unterschriebenem Anlieferungsformular.',
    hazardous: true,
    accepts: zvaAcc({ garden: true }), accepts_source_url: 'https://zva-erlangen.de/abfaelle/zugelassene-abfaelle/',
    not_accepted: ['mineralwolle', 'zonnepanelen'],
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: zva,
    source_url: 'https://zva-erlangen.de/ueber-den-zva/muellumladestation-erlangen/',
  }),
];
