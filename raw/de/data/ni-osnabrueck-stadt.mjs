import { H, L, X, A } from '../lib.mjs';
// Stadt Osnabrück: Osnabrücker ServiceBetrieb (OSB). Three Recyclinghöfe + Abfallwirtschaftszentrum Piesberg.
// The 15 Gartenabfallplätze (seasonal, garden waste + some containers) are not included.
const flyer = 'https://nachhaltig.osnabrueck.de/fileadmin/nachhaltig/Dokumente/Flyer_Wertstoffhoefe_neues_Logo_07-2025.pdf';
const op = 'Stadt Osnabrück, Osnabrücker ServiceBetrieb';
// Round 8: Meldung 15.12.2026 (Recyclinghöfe und AWZ an Heiligabend, Silvester und Feiertagen geschlossen); Flyer 07/2025; AWZ-Seite. Keine Gebührenbeträge veröffentlicht, keine Zahlungsart.
const x = { exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://nachhaltig.osnabrueck.de/de/aktuelles/muellabfuhr-zu-weihnachten-und-silvester-3/', holidays: 'closed', checked_at: '2026-12-18' };
const awz = 'https://nachhaltig.osnabrueck.de/de/abfall/abfallwirtschaftszentrum-piesberg-awz/';
const rh = (district, site, name, address, hint) => L({
  kreis: '03404', city: 'Osnabrück', district, site, name, operator: op, address, location_hint: hint,
  hours: H('mo,mi,fr 10:00-16:00; di,do 12:00-18:00; sa 11:00-17:00'), appointment: 'none', phone: '0541 323-3300',
  hours_note: 'Ganzjährig geöffnet.', ...x, none: ['payment', 'access'], hazardous: false, accepts_source_url: flyer,
  limits: 'Elektrokleingeräte max. 50 cm Kantenlänge; Restmüll nur in Säcken bis 120 Liter.',
  accepts: A({ glas: '', textiel: 'auch Schuhe', metaal: '', papier: '', batterijen: 'keine Autobatterien', cd: '', elektrisch: 'nur Kleingeräte bis 50 cm, keine Bildschirme, Mikrowellen, Kühlgeräte',
    lampen: 'nur Energiesparlampen, keine Leuchtstoffröhren', folie: '', tuinafval: '', kurk: '', piepschuim: 'nur Formteile', 'harde-kunststof': 'nur PE und PP', restafval: 'nur Säcke bis 120 Liter, kostenpflichtig' }),
  not_accepted: ['grof-restafval', 'koel-vries', 'kca'],
  fees: [{ item: 'Restmüllsäcke bis 120 Liter', price: 'kostenpflichtig' }],
  notes: ['Angenommen: Altglas, Altkleider/Schuhe, Altmetall, Altpapier/Pappe, Batterien (keine Autobatterien), CDs/DVDs, Elektrokleingeräte bis 50 cm Kantenlänge (keine Bildschirme, Mikrowellen, Kühlgeräte), Energiesparlampen (keine Leuchtstoffröhren), Folien, Gartenabfälle, Kork, Styropor-Formteile, Hartkunststoffe (PE/PP).', 'Kein Sperrmüll; dieser zum Abfallwirtschaftszentrum Piesberg.'],
  source_url: flyer,
});
export default [
  rh('Dodesheide', 'ellerstrasse', 'Recyclinghof Ellerstraße/Knollstraße', 'Ellerstraße/Knollstraße, Osnabrück'),
  rh('Sutthausen', 'st-florian-strasse', 'Recyclinghof St.-Florian-Straße', 'St.-Florian-Straße, Osnabrück', 'Am Sutthauser Bahnhof.'),
  rh('Wüste', 'limberger-strasse', 'Recyclinghof Limberger Straße', 'Limberger Straße, Osnabrück', 'Am Moskaubad.'),
  L({
    kreis: '03404', city: 'Osnabrück', district: 'Piesberg', site: 'awz-piesberg', name: 'Abfallwirtschaftszentrum Piesberg (AWZ)', operator: op,
    address: 'Fürstenauer Weg 152, 49090 Osnabrück', phone: '0541 323-1480', appointment: 'none',
    hours: H('mo-fr 07:30-16:30; sa 09:00-12:00'), hazardous: true, ...x, none: ['payment'], accepts_source_url: awz,
    access: 'Private und gewerbliche Anlieferer; gebührenfreie Annahme vieler Wertstoffe nur für Privatanlieferer mit Wohnsitz in Stadt oder Landkreis Osnabrück (haushaltsübliche Mengen, sortenrein).',
    limits: 'Grünabfälle bis 1 m³ und Schadstoffe aus Haushalten bis 20 kg gebührenfrei; darüber gebührenpflichtig.',
    accepts: A({ elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', lampen: 'gebührenfrei, auch Leuchtstoffröhren', cartridges: 'gebührenfrei', papier: 'gebührenfrei', piepschuim: 'Formteile gebührenfrei, Baustoff-Styropor gebührenpflichtig',
      glas: 'Behälterglas, gebührenfrei für Privat', textiel: 'gebührenfrei für Privat', cd: 'ohne Hüllen', kurk: '', metaal: 'gebührenfrei für Privat', pmd: 'Gelber Sack gebührenfrei',
      kca: 'Haushalte bis 20 kg gebührenfrei', batterijen: 'Autobatterien gebührenpflichtig', tuinafval: 'bis 1 m³ gebührenfrei für Privat',
      'grof-restafval': 'gebührenpflichtig', restafval: 'gebührenpflichtig', hout: 'gebührenpflichtig', 'c-hout': 'Bahnschwellen gebührenpflichtig', banden: 'gebührenpflichtig', asbest: 'gebührenpflichtig',
      puin: 'gebührenpflichtig', 'bouw-sloopafval': 'gebührenpflichtig', grond: 'Boden und Steine gebührenpflichtig', vlakglas: 'gebührenpflichtig', folie: 'gebührenpflichtig', dakleer: 'Bitumenabfälle gebührenpflichtig', gft: 'Bioabfälle gebührenpflichtig' }),
    serves: ['03459'],
    fees: [
      { item: 'Elektro- und Kühlgeräte, Energiesparlampen/Leuchtstoffröhren, Tonerkartuschen, Altpapier/Pappe, Styropor-Formteile', price: 'kostenlos' },
      { item: 'Altglas, Altkleider, CDs/DVDs, Kork, Altmetall, Gelber Sack, Grünabfälle bis 1 m³, Schadstoffe bis 20 kg (Privatanlieferer aus Stadt und Landkreis Osnabrück, haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Sperrmüll, Hausmüll, Altholz, Bauschutt, Altreifen, Asbest, Flachglas, größere Grünabfallmengen, Schadstoffe über 20 kg', price: 'gebührenpflichtig' },
    ],
    fees_source_url: 'https://nachhaltig.osnabrueck.de/de/abfall/abfallwirtschaftszentrum-piesberg-awz/',
    notes: ['Abfälle getrennt anliefern, damit sie sortiert entladen werden können.'],
    source_url: 'https://nachhaltig.osnabrueck.de/de/abfall/abfallwirtschaftszentrum-piesberg-awz/',
  }),
];
