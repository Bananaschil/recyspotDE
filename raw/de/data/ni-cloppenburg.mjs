import { H, L, X, A } from '../lib.mjs';
// Landkreis Cloppenburg: 2 Entsorgungszentren + Wertstoffsammelstellen in the Gemeinden (Lindern temporarily closed, not listed).
const ezUrl = 'https://www.lkclp.de/unser-landkre/bauen--umwel/abfall-entsorgung/entsorgungsleistungen-standorte/entsorgungszentren-stapelfeld-und-sedelsberg';
const wsUrl = 'https://www.lkclp.de/unser-landkre/bauen--umwel/abfall-entsorgung/entsorgungsleistungen-standorte/wertstoffsammelstellen';
// Round 8: Feiertagsregel aus der Kreismeldung ("An den Feiertagen haben alle Entsorgungsanlagen geschlossen"); die Meldung zu 24./31.12. ist von 2025.
const common = { kreis: '03453', operator: 'Landkreis Cloppenburg', appointment: 'none', holidays: 'closed',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: 'https://www.lkclp.de/aktuelles-zentral?article=773',
  access: 'Selbstanlieferung von Abfällen aus Haushalten; Sperrmüll gebührenfrei nur mit aktueller Sperrmüllkarte, Grünabfall gebührenfrei mit Grünabfallkarte.',
  checked_at: '2026-12-18' };
const gruen = '€ 2,50 bis 0,25 m³; € 5,00 bis 0,5 m³; € 10,00 bis 1 m³; darüber € 10,00 je m³; mit Grünabfallkarte zweimal jährlich bis 1 m³ frei';
const klein = '€ 6,00 bis 0,25 m³; € 12,00 bis 0,5 m³; € 24,00 bis 1 m³';
const a4 = '€ 15,00 bis 0,25 m³; € 30,00 bis 0,5 m³; € 60,00 bis 1 m³';
const ez = {
  ...common, hours: H('mo-fr 08:00-12:30,13:00-16:30; sa 08:00-12:30'), source_url: ezUrl, fees_source_url: ezUrl, hazardous: true,
  payment: 'Bar- und Kartenzahlung',
  fees: [
    { item: 'Altglas, Altmetalle, Altreifen, Papier und Kartonage, Haushaltsgroß- und Kühlgeräte', price: 'gebührenfrei' },
    { item: 'Sperrmüll mit Sperrmüllkarte (zweimal jährlich bis 4 m³)', price: 'gebührenfrei' },
    { item: 'Restabfall, Sperrmüll, Baustellenabfall, Altholz A I-III, Bauschutt (bis 1 m³)', price: 'Pauschale nach Volumen' },
  ],
  limits: 'Bauschutt max. 0,5 m³; Dämmmaterial bis 2 m³ staubdicht verpackt.',
  accepts: A({
    papier: 'gebührenfrei', glas: 'Behälterglas gebührenfrei', 'grof-restafval': 'mit Sperrmüllkarte zweimal jährlich bis 4 m³ frei, sonst ' + klein,
    metaal: 'gebührenfrei', elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', kca: 'Haushaltsmengen gebührenfrei', pmd: 'gebührenfrei', textiel: 'gebührenfrei',
    cartridges: 'gebührenfrei', cd: 'gebührenfrei', kurk: 'gebührenfrei',
    restafval: klein, tuinafval: gruen, boomstronken: '€ 6,00 bis 0,25 m³; € 12,00 bis 0,5 m³; € 24,00 bis 1 m³; ab 1 m³ 65 EUR/t',
    'bouw-sloopafval': klein, puin: klein + '; max. 0,5 m³', hout: 'A I–III: ' + klein, 'c-hout': a4, dakleer: a4, mineralwolle: a4 + '; bis 2 m³, staubdicht verpackt',
    asbest: 'gebührenpflichtig, Mengen und Gebühren vorab bei der Abfallberatung erfragen', banden: 'bis 70 cm Außendurchmesser € 3,00, Felge € 3,00',
  }),
  notes: ['Schadstoffkleinmengen aus Haushalten ganzjährig kostenlos zu den Öffnungszeiten.'],
};
const ws = {
  ...common, hours: H('mi 14:00-17:00; fr 13:00-17:00; sa 09:30-15:00'),
  alt_hours: [{ label: 'Sommer (1. März bis 31. Oktober)', hours: H('mi 15:00-18:00; fr 14:00-18:00; sa 09:30-15:00'), period: { from: '03-01', to: '10-31' } }],
  source_url: wsUrl, fees_source_url: wsUrl, payment: 'Nur Barzahlung',
  phone: '04471 15-432 (Abfallberatung)', limits: 'Leichtverpackungen in haushaltsüblichen Mengen; Altreifen bis 70 cm Außendurchmesser.',
  accepts: A({ tuinafval: gruen, glas: '', papier: 'keine sperrigen Kartonagen', elektrisch: 'Haushaltskleingeräte, Bildschirme, IT- und Kommunikationsgeräte',
    pmd: 'haushaltsübliche Mengen', banden: 'bis 70 cm Außendurchmesser € 3,00, Felge € 3,00', kurk: '', metaal: '', textiel: '' }),
  not_accepted: ['koel-vries'],
  fees: [
    { item: 'Altglas, Altpapier, Elektrokleingeräte, Leichtverpackungen, Altmetall, Altkleider, Korken', price: 'kostenlos' },
    { item: 'Gartenabfälle', price: '€ 2,50 bis 0,25 m³; € 5,00 bis 0,5 m³; € 10,00 bis 1 m³; darüber € 10,00 je m³' },
    { item: 'Gartenabfälle mit Grünabfallkarte (zweimal jährlich bis 1 m³)', price: 'gebührenfrei' },
    { item: 'Altreifen bis 70 cm Außendurchmesser', price: '€ 3,00; Felge € 3,00' },
  ],
  notes: ['Keine sperrigen Kartonagen, keine Haushaltsgroß- und Kühlgeräte (dafür Entsorgungszentren).', 'Baum- und Strauchschnitt getrennt von sonstigem Grünabfall anliefern.'],
};
const W = (city, address, extra = {}) => L({ ...ws, city, site: 'wertstoffsammelstelle', name: `Wertstoffsammelstelle ${city}`, address, ...extra });
export default [
  L({ ...ez, city: 'Cloppenburg', district: 'Stapelfeld', site: 'entsorgungszentrum-stapelfeld', name: 'Entsorgungszentrum Stapelfeld', address: 'Keemoor 18, 49661 Cloppenburg', phone: '04471 933065' }),
  L({ ...ez, city: 'Saterland', district: 'Sedelsberg', site: 'entsorgungszentrum-sedelsberg', name: 'Entsorgungszentrum Sedelsberg', address: 'Friesoyther Str. 23, 26683 Sedelsberg', phone: '04492 921093',
    notes: [...ez.notes, 'Baumstubben über 12 cm Durchmesser nur hier.'] }),
  W('Barßel', 'Westmarkstraße, neben der Kläranlage, Barßel'),
  W('Bösel', 'Zu den Tannen, Bösel-Osterloh'),
  W('Cappeln', 'Am Rickels, neben der Kläranlage, Cappeln'),
  W('Emstek', 'Hesselnfelder Straße 6, Emstek', { hours_note: 'Vorübergehender Standort (ehemals Hofanlage Suing); die Sammelstelle zieht um.' }),
  W('Essen (Oldenburg)', 'Ahauser Straße, neben der Kläranlage, Essen (Oldb.)', { name: 'Wertstoffsammelstelle Essen' }),
  W('Friesoythe', 'Grüne Straße, Nähe Bauhof, Friesoythe'),
  W('Garrel', 'Zu den Auen, neben der Kläranlage, Garrel'),
  W('Lastrup', 'Wilhelm-Busch-Straße, neben der Kläranlage, Lastrup'),
  W('Löningen', 'Lodberger Straße, Löningen'),
  W('Molbergen', 'Peheimer Straße, neben der Kläranlage, Molbergen'),
];
