import { H, X, L, A } from '../lib.mjs';
const local = { papier: 'kostenlos (max. 0,5 m³)', cd: 'kostenlos', cartridges: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos (Energiesparlampen, LEDs, Leuchtstoffröhren)', pmd: 'kostenlos (Gelbe Säcke)', glas: 'kostenlos (Behälterglas)',
  tuinafval: 'kostenlos (bis 0,5 m³; größere Mengen in Framersheim)', batterijen: 'kostenlos (Haushaltsbatterien)', kurk: 'kostenlos', 'harde-kunststof': 'kostenlos (bis 60 cm)', metaal: 'kostenlos' };
// Abfallwirtschaftsbetrieb des Landkreises Alzey-Worms: Zentraler Wertstoffhof Gundersheim + 12 örtliche Wertstoffhöfe.
// Grünschnittannahme Framersheim (only green waste > 0,5 m³) is out of scope.
const SRC = 'https://www.abfall-alzey-worms.de/mein-anliegen/termine/oeffnungszeiten-der-wertstoffhoefe/';
const INFO = 'https://www.abfall-alzey-worms.de/fileadmin/Mein_Anliegen/Downloads/Infoblatt_WSH-2.pdf';
const EXC = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-31': 0, '2027-01-01': 0 });
const hof = (city, site, address, hours, extra = {}) => L({
  kreis: '07331', city, site, name: `Wertstoffhof ${city}`, operator: 'Abfallwirtschaftsbetrieb des Landkreises Alzey-Worms', address, hours,
  appointment: 'none',
  access: 'Für private Haushalte aus dem Landkreis Alzey-Worms. Ohne AZ-Kennzeichen bitte unaufgefordert den Personalausweis zeigen.',
  limits: 'An den örtlichen Wertstoffhöfen meist max. 0,5 m³ je Abfallart; Abfälle vorsortiert und zerlegt anliefern. Grünabfälle ab 0,5 m³ nach Framersheim.',
  fees_source_url: INFO,
  hours_note: 'Bitte spätestens 15 Minuten vor Ende der Öffnungszeit anliefern.',
  exceptions: EXC, exceptions_source_url: SRC,
  phone: '06731 408-2828', source_url: SRC,
  accepts: A(local), not_accepted: ['banden', 'asbest', 'restafval', 'c-hout'],
  fees: [{ item: 'Papier, Elektrogeräte, Energiesparlampen, Gelbe Säcke, Glas, Batterien, Kork, Kunststoff, Metall, CDs, Druckerpatronen', price: 'kostenlos' }],
  none: ['payment', 'holidays'], checked_at: '2026-12-18', ...extra,
});
const season = (label, from, to, h) => [{ label, hours: H(h), period: { from, to } }];
export default [
  hof('Gundersheim', 'zentral', 'An der Weidenmühle 14, Gundersheim', H('mo-fr 08:30-12:30,13:00-16:30; sa 08:30-12:30'), {
    name: 'Zentraler Wertstoffhof Gundersheim',
    hours_note: 'Annahmeschluss 12:15 Uhr bzw. 16:15 Uhr.',
    limits: 'Je Abfallart meist max. 2 m³; Asbestzementplatten max. 240 l pro Woche, in Folie verpackt. Abfälle vorsortiert und zerlegt anliefern.',
    fees_source_url: 'https://www.abfall-alzey-worms.de/fileadmin/user_upload/Infoblatt_Das_nimmt_der_WSH_Gundersheim_an.pdf',
    notes: ['Nimmt auch Bauschutt, Asbestzement, Altholz, Restabfall, Kunststoff und gewerblichen Sperrabfall an (teils gebührenpflichtig).'],
    accepts: A({ ...local, papier: 'kostenlos (max. 2 m³)', tuinafval: 'kostenlos (haushaltsüblich)', 'harde-kunststof': 'kleine Mengen kostenlos, größere Mengen gestaffelt (max. 2 m³)', 'grof-restafval': 'kostenlos (sperriger Hausrat, zerlegt)',
      asbest: '5,00 € bis 120 l, 7,00 € bis 240 l (max. 240 l pro Woche, in Folie)', restafval: 'gestaffelt nach Volumen, 14,00 € bis 55,00 € (max. 2 m³)', 'bouw-sloopafval': 'Renovierungsabfälle gestaffelt nach Volumen, 14,00 € bis 55,00 € (max. 2 m³)',
      puin: 'recyclingfähig: kleine Mengen kostenlos, sonst gestaffelt (max. 2 m³, nur privat)', hout: 'gestaffelt nach Volumen (max. 2 m³)', 'c-hout': 'gebührenpflichtig (Holz aus dem Außenbereich)', banden: '3,60 € bis 80 cm Durchmesser' }),
    not_accepted: ['gips'],
    fees: [{ item: 'Sperriger Hausrat (haushaltsübliche Menge)', price: 'kostenlos' }, { item: 'Asbestzementplatten bis 120 l / 240 l', price: '5,00 € / 7,00 €' }, { item: 'Restabfall, Renovierungsabfälle (max. 2 m³)', price: 'gestaffelt nach Volumen, 14,00 € bis 55,00 €' }, { item: 'Altreifen ohne Felge bis 80 cm Durchmesser', price: '3,60 €' }],
    payment: 'EC-Karte oder Kreditkarte (auch per Smartphone)', none: ['holidays'],
  }),
  hof('Alzey', 'albiger-strasse', 'Albiger Straße (am Ende der Straße), Alzey', H('di 10:00-14:00,16:00-18:00; do 14:00-18:00; sa 08:00-13:00')),
  hof('Dittelsheim-Heßloch', 'hessloch', 'Alte Kläranlage, Ortsteil Heßloch', H('di,do 15:00-17:00; sa 08:00-12:00'), {
    district: 'Heßloch', alt_hours: season('März bis Oktober', '03-01', '10-31', 'di,do 16:00-18:00; sa 08:00-12:00'),
  }),
  hof('Eich', 'altrheingaerten', 'In den Altrheingärten, Eich', H('di,do 16:00-18:00; sa 08:00-12:00')),
  hof('Eppelsheim', 'bahnhof', 'Am Bahnhof, Eppelsheim', H('di,do 15:00-17:00; sa 09:00-13:00'), {
    alt_hours: season('März bis Oktober', '03-01', '10-31', 'di,do 16:00-18:00; sa 09:00-13:00'),
  }),
  hof('Flonheim', 'klaeranlage', 'An der Kläranlage, Flonheim', H('di,do 15:00-17:00; sa 08:00-12:00'), {
    alt_hours: season('März bis Oktober', '03-01', '10-31', 'di,do 16:00-18:00; sa 08:00-12:00'),
  }),
  hof('Gau-Odernheim', 'klaeranlage', 'Kläranlage hinter der Petersberghalle, Gau-Odernheim', H('di,do 15:00-17:00; sa 09:00-12:00'), {
    alt_hours: season('April bis September', '04-01', '09-30', 'di,do 16:00-18:00; sa 08:00-13:00'),
  }),
  hof('Mauchenheim', 'klaeranlage', 'Ehemalige Kläranlage, Mauchenheim', H('di,do 16:00-18:00; sa 08:00-12:00')),
  hof('Monsheim', 'bauhof', 'Beim Bauhof der VG, Umgehungsstraße, Monsheim', H('di,do 16:00-18:00; sa 08:00-12:00')),
  hof('Osthofen', 'schumannstrasse', 'Verlängerte Schumannstraße, 67574 Osthofen', H('di,do 16:00-18:00; sa 08:00-12:00')),
  hof('Saulheim', 'ostring', 'Ehemalige Kläranlage, Am Ostring, Saulheim', H('di,do 15:00-17:00; sa 09:00-13:00'), {
    alt_hours: season('März bis September', '03-01', '09-30', 'di,do 17:00-19:00; sa 09:00-13:00'),
  }),
  hof('Wöllstein', 'maria-hilf-strasse', 'Maria-Hilf-Straße, Wöllstein', H('di,do 15:00-17:00; sa 08:00-12:00'), {
    alt_hours: season('März bis September', '03-01', '09-30', 'di,do 16:00-18:00; sa 08:00-12:00'),
  }),
  hof('Wörrstadt', 'schwimmbad', 'Am Schwimmbad, Wörrstadt', H('mi 14:00-16:00; fr 13:30-16:30; sa 09:30-12:30')),
];
