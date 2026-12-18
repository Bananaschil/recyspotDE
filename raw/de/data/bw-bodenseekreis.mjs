import { H, L, A } from '../lib.mjs';
// Bodenseekreis: 22 Wertstoffhöfe (incl. WertstoffhofPLUS Friedrichshafen-Ailingen). Hours from the Kreis table,
// addresses from the Kreis overview PDF. Hagnau closed end of 2017 (not included).
const list = 'https://www.bodenseekreis.de/umwelt-landnutzung/abfallentsorgung-privat/entsorgungsmoeglichkeiten/wertstoffhoefe/';
const pdf = 'https://www.bodenseekreis.de/fileadmin/03_umwelt_landnutzung/abfallwirtschaftsamt/info_merkblaetter/WSH_und_WSHplus.pdf';
const AO = { from: '04-01', to: '10-31' };
// Liste "Wertstoffe die Sie anliefern können" auf den Standortseiten (Stand 2026-12-18).
const ACC = {
  frituurvet: 'Speiseöle und -fette', glas: 'Weiß-, Braun- und Grünglas', textiel: 'nur tragfähige Kleidung und Schuhe', metaal: 'auch Buntmetalle, Kabel, Dosen und Aluminium',
  papier: '', cd: 'ohne Hülle', elektrisch: 'Haushaltsgroß- und -kleingeräte, PC ohne Monitor', lampen: 'nur Energiesparlampen, keine Leuchtstoffröhren',
  tuinafval: 'haushaltsübliche Mengen bis ca. 80 kg', batterijen: 'Haushaltsbatterien', hout: 'Möbel- und Pressspanholz', kurk: '',
  pmd: 'Kunststoffverpackungen (Folien und Behälter)', folie: 'Verpackungsfolien', piepschuim: 'weiße, saubere Formteile', cartridges: 'Tonerkartuschen',
};
const R8 = {
  accepts: A(ACC), accepts_source_url: list + 'bermatingen/', not_accepted: ['tapijt', 'vlakglas', 'grof-restafval'], hazardous: false,
  phone: '07541 204-5199',
  none: ['fees', 'payment', 'access', 'exceptions', 'holidays'],
  checked_at: '2026-12-18',
};
const std = 'fr 15:00-17:00; sa 09:00-12:00';
const w = (city, slug, address, hours, extra = {}) => L({
  kreis: '08435', city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`,
  operator: 'Landratsamt Bodenseekreis, Abfallwirtschaftsamt', address, hours: H(hours), appointment: 'none',
  limits: 'Nur haushaltsübliche Mengen; Gartenabfälle bis ca. 80 kg.',
  ...R8,
  notes: ['Annahme u. a. von Altglas, Altpapier, Altkleidern, Altmetall, Dosen/Aluminium, Elektrogeräten, Energiesparlampen, Holz, Gartenabfällen, Kork, CDs, Speiseöl/-fett, Haushaltsbatterien, Verpackungsfolien und -styropor.'],
  source_url: list + slug + '/', verify: extra.verifyAddr ? 'Adresse aus Übersichts-PDF (ohne PLZ).' : undefined,
  ...extra,
});
const records = [
  w('Bermatingen', 'bermatingen', 'Ziegeleistraße 39, Bermatingen', std),
  w('Daisendorf', 'daisendorf', 'Ortsstraße 21 (beim Bauhof), Daisendorf', std),
  w('Deggenhausertal', 'deggenhausertal', 'Untersiggingen (beim Bauhof), Deggenhausertal', std, { district: 'Untersiggingen' }),
  w('Eriskirch', 'eriskirch', 'Quellenweg/Erlenweg (Schlatt, beim Bauhof), Eriskirch', std),
  w('Frickingen', 'frickingen', 'Gewerbestraße, Frickingen', std),
  w('Friedrichshafen', 'fn-kluftern', 'Gangolfstraße (beim Bauhof), Friedrichshafen-Kluftern', std, { district: 'Kluftern', site: 'kluftern', name: 'Wertstoffhof Friedrichshafen-Kluftern' }),
  w('Heiligenberg', 'heiligenberg', 'Gewerbestraße 5 (Gewerbegebiet Hattenweiler), Heiligenberg', std),
  w('Immenstaad am Bodensee', 'immenstaad', 'Herrenweiherweg, Immenstaad', 'mo 15:00-17:00; ' + std),
  w('Kressbronn am Bodensee', 'kressbronn-a-b', 'Im Haidach 21 (Gewerbegebiet), Kressbronn', std, {
    alt_hours: [{ label: 'April bis Oktober', hours: H('mi 17:00-19:00; ' + std), period: AO }] }),
  w('Langenargen', 'langenargen', 'Lindauer Straße 141 (beim Bauhof), Langenargen', std, {
    alt_hours: [{ label: 'April bis Oktober', hours: H('mi 15:00-17:00; ' + std), period: AO }] }),
  w('Markdorf', 'markdorf', 'Gewerbegebiet Riedwiesen (Zufahrt über Röntgenstraße), Markdorf', std, {
    alt_hours: [{ label: 'April bis Oktober', hours: H('fr 14:00-17:00; sa 09:00-12:00'), period: AO }] }),
  w('Meckenbeuren', 'meckenbeuren', 'Dieselstraße 15 (Gewerbegebiet), Meckenbeuren', 'mo 15:00-17:00; ' + std, {
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 15:00-17:00; mi 16:00-18:00; ' + std), period: AO }] }),
  w('Meersburg', 'meersburg', 'Dr.-Zimmermann-Straße, Meersburg', 'mo,mi,fr 15:00-17:00; sa 09:00-12:00'),
  w('Neukirch', 'neukirch', 'Essacher Straße (beim Bauhof), Neukirch', std),
  w('Oberteuringen', 'oberteuringen', 'Teuringer Straße 24 (beim Bauhof), Oberteuringen', std, {
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 15:00-17:00; ' + std), period: AO }] }),
  w('Owingen', 'owingen', 'Kreuzstraße (Gewerbegebiet), Owingen', std),
  w('Salem', 'salem', 'Im Lehen 1c, Mimmenhausen (beim Bauhof), Salem', 'fr 14:00-17:00; sa 09:00-12:00', { district: 'Mimmenhausen',
    alt_hours: [{ label: 'April bis Oktober', hours: H('mi 16:00-18:00; fr 14:00-18:00; sa 09:00-12:00'), period: AO }] }),
  w('Sipplingen', 'sipplingen', 'Gewerbegebiet Längerach (beim Bauhof), Sipplingen', std),
  w('Stetten', 'stetten', 'Dysenbachweg (beim Sportplatz), Stetten', std),
  w('Überlingen', 'ueberlingen', 'Obertorstraße 17 (beim Bauhof), Überlingen', 'mo,mi,fr 14:00-17:00; sa 09:00-12:00', { name: 'Wertstoffhof Überlingen Obertorstraße' }),
  w('Uhldingen-Mühlhofen', 'uhldingen-muehlhofen', 'Tüfinger Straße (beim Bauhof), Uhldingen-Mühlhofen', 'mo,mi,fr 15:00-17:00; sa 09:00-12:00', {
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 15:00-17:00; mi 15:00-18:00; fr 15:00-17:00; sa 09:00-12:00'), period: AO }] }),
  w('Friedrichshafen', 'fn-ailingen', 'Habratsweilerstraße, 88048 Friedrichshafen', 'mo,mi,fr 14:00-18:00; sa 09:00-13:00', {
    district: 'Ailingen', site: 'ailingen-plus', name: 'WertstoffhofPLUS Friedrichshafen-Ailingen',
    notes: ['Zusätzlich: Sperrmüll-Kleinmengen bis 100 kg mit Anlieferungsgutschein, Fernseher, PC-Bildschirme, Keramik, Autobatterien und Leuchtstoffröhren.', 'Problemstoffe nur zu festen Terminen.'],
    accepts: A({ ...ACC, 'grof-restafval': 'Kleinmengen bis 100 kg mit Anlieferungsgutschein', elektrisch: 'auch Fernseher und PC-Bildschirme', lampen: 'Energiesparlampen und Leuchtstoffröhren', batterijen: 'Haushalts- und Autobatterien', kca: 'nur zu festen Terminen' }),
    accepts_source_url: list + 'fn-ailingen/', not_accepted: ['tapijt', 'vlakglas'], hazardous: true,
    access: 'Sperrmüll nur mit Anlieferungsgutschein (Sperrmüll-Portal).',
    limits: 'Haushaltsübliche Mengen; Sperrmüll bis 100 kg je Anlieferung.',
    none: ['payment', 'exceptions', 'holidays'],
    fees: [{ item: 'Sperrmüll bis 100 kg mit Anlieferungsgutschein (Sperrmüllkarte)', price: 'kostenlos' }], fees_source_url: pdf }),
];
export default records.map(({ verify, ...r }) => (verify ? { ...r, verify } : r));
