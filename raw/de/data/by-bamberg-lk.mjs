import { H, L, A } from '../lib.mjs';
// Landkreis Bamberg: 11 Wertstoffhöfe of the Landkreis (list "Wertstoffhöfe im Landkreis Bamberg", Stand 5/2025).
const src = 'https://www.landkreis-bamberg.de/media/custom/1633_1243_1.PDF';
const info = 'https://www.landkreis-bamberg.de/media/custom/1633_3277_1.PDF';
const page = 'https://www.landkreis-bamberg.de/Landratsamt/B%C3%BCrgerservice-2025/Wertstoffh%C3%B6fe.php?ModID=10&FID=2892.45.1';
// Accepted list, Bauschutt rule (max. 250 l/Tag) and Baurestabfall/Asbest fees from the Landkreis page "Wertstoffhöfe" (checked 2026-12-18).
const base = {
  glas: '', papier: '', metaal: 'Metallschrott, Dosen/Weißblech, Aluminiumverpackungen', batterijen: 'Gerätebatterien, Knopfzellen, Akkus (keine Starterbatterien)',
  puin: 'max. 250 Liter pro Tag (Kategorie I und II getrennt), kostenlos', vlakglas: 'max. eine 30-Liter-Mörtelwanne',
  elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'Gasentladungslampen', cd: '', kurk: 'Flaschenkorken',
  piepschuim: 'nur saubere Styroporverpackungen', cartridges: '',
};
const bauA = {
  gips: 'Kleinmengen bis 200 kg pro Öffnungstag, gestaffelt nach Gewicht (€ 3,00 unter 10 kg bis € 55,00 für 151–200 kg)',
  mineralwolle: 'bis 1.000 Liter pro Öffnungstag in staubdichten Säcken; bis 100 l € 5,00, bis 250 l € 13,00, bis 500 l € 25,00, bis 750 l € 38,00, bis 1.000 l € 50,00',
  asbest: 'nur Asbestzement, Kleinmengen bis 200 kg pro Öffnungstag, in Folie verpackt; gestaffelt nach Gewicht (€ 3,00 bis € 55,00)',
};
const bauFees = [
  { item: 'Baurestabfälle und Asbestzement unter 10 kg', price: '€ 3,00' },
  { item: 'Baurestabfälle und Asbestzement 11–25 kg', price: '€ 7,50' },
  { item: 'Baurestabfälle und Asbestzement 26–50 kg', price: '€ 15,00' },
  { item: 'Baurestabfälle und Asbestzement 51–75 kg', price: '€ 22,00' },
  { item: 'Baurestabfälle und Asbestzement 76–100 kg', price: '€ 29,00' },
  { item: 'Baurestabfälle und Asbestzement 101–150 kg', price: '€ 43,00' },
  { item: 'Baurestabfälle und Asbestzement 151–200 kg', price: '€ 55,00' },
  { item: 'Dämmmaterial (Glas-/Steinwolle) bis 100 Liter', price: '€ 5,00' },
  { item: 'Dämmmaterial 101–250 Liter', price: '€ 13,00' },
  { item: 'Dämmmaterial 251–500 Liter', price: '€ 25,00' },
  { item: 'Dämmmaterial 501–750 Liter', price: '€ 38,00' },
  { item: 'Dämmmaterial 751–1.000 Liter', price: '€ 50,00' },
];
const freeFee = [{ item: 'Wertstoffe, Elektrogeräte und Bauschutt bis 250 Liter', price: 'kostenlos' }];
const common = {
  kreis: '09471', operator: 'Landkreis Bamberg (Landratsamt, Fachbereich Abfallwirtschaft)', appointment: 'none',
  access: 'Für alle Landkreisbürger unabhängig vom Wohnort sowie für Gewerbebetriebe, die mit einem Restabfallbehälter an die Abfallwirtschaft des Landkreises Bamberg angeschlossen sind.',
  limits: 'Nur haushaltsübliche Mengen. Bauschutt max. 250 Liter pro Tag (darüber keine Annahme); Flachglas max. eine 30-Liter-Mörtelwanne; Baurestabfälle/Asbest max. 200 kg, Dämmmaterial max. 1.000 Liter pro Öffnungstag. Kein Sperrmüll (Abholung nach Voranmeldung).',
  phone: '0951 85-706', accepts_source_url: page, checked_at: '2026-12-18',
  not_accepted: ['grof-restafval', 'grond'],
  none: ['exceptions', 'holidays'],
  hours_note: 'Sommerzeit/Winterzeit = Europäische Sommer-/Winterzeit.',
  source_url: src,
};
const W = (city, site, address, summer, winter, o = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${o.title || city}`, address, hours: H(summer),
  alt_hours: [{ label: 'Winterzeit', hours: H(winter), period: { wintertime: true, offset_days: 0 } }],
  accepts: A({ ...base, ...(o.hk !== false ? { 'harde-kunststof': 'nur PE und PP' } : {}), ...(o.pv ? { zonnepanelen: '' } : {}), ...(o.bau !== false ? bauA : {}) }),
  ...(o.bau !== false
    ? { fees: [...freeFee, ...bauFees], fees_source_url: page, payment: 'Gebühr für Baurestabfälle/Asbest/Dämmmaterial vorab an der Kasse der Gemeinde des Wertstoffhofs bezahlen; Quittung am Wertstoffhof vorlegen.' }
    : { fees: freeFee, fees_source_url: page, none: ['exceptions', 'holidays', 'payment'], notes: ['Keine Annahme von Baurestabfällen und asbesthaltigen Abfällen.'] }),
  ...(o.hk === false ? { notes: [...(o.bau === false ? ['Keine Annahme von Baurestabfällen und asbesthaltigen Abfällen.'] : []), 'Keine Annahme von Hartkunststoffen.'] } : {}),
  ...o.extra,
});
export default [
  W('Breitengüßbach', 'b4', 'an der B 4 Richtung Rattelsdorf, Breitengüßbach', 'di,do 15:00-18:00; sa 10:00-15:00', 'di 14:00-16:00; do 13:00-16:00; sa 10:00-14:00'),
  W('Burgebrach', 'kapellenfeld', 'Kapellenfeld 7 (Industriegebiet Ost), Burgebrach', 'di,do 15:00-18:00; sa 09:00-14:00', 'di 15:00-17:00; do 15:00-18:00; sa 10:00-13:00'),
  W('Hallstadt', 'seebachmarter', 'Seebachmarter 16 (neben Bauhof), Hallstadt', 'di,do 15:00-18:00; sa 09:00-13:00', 'di,do 14:00-17:00; sa 10:00-13:00', { bau: false, pv: true }),
  W('Heiligenstadt i. OFr.', 'winkelleite', 'Winkelleite 6, Heiligenstadt i. OFr.', 'di 14:00-17:00; sa 09:00-12:00', 'di 14:00-16:00; sa 09:00-12:00', { title: 'Heiligenstadt' }),
  W('Hirschaid', 'maximilianstrasse', 'Maximilianstraße 52 (zwischen Hirschaid und Seigendorf), Hirschaid', 'di,do 14:00-18:00; sa 09:00-15:00', 'di,do 14:00-16:00; sa 10:00-15:00', { pv: true }),
  W('Memmelsdorf', 'poedeldorfer-strasse', 'Pödeldorfer Straße 100 (neben dem Kreisbauhof), 96117 Memmelsdorf', 'mi,fr 15:00-18:00; sa 09:00-14:00', 'mi 15:00-17:00; fr 15:00-18:00; sa 09:00-13:00', { title: 'Memmelsdorf/Litzendorf',
    extra: { source_url: 'https://www.litzendorf.de/de/leben-wohnen/ver-entsorgung/abfall', checked_at: '2026-12-18' } }),
  W('Oberhaid', 'bauhof', 'Bürgermeister-Weyrauther-Straße 10 (Bauhof), Oberhaid', 'di 16:00-18:00; do 15:00-18:00; sa 10:00-15:00', 'di,do 15:00-17:00; sa 10:00-14:00', { bau: false, hk: false }),
  W('Scheßlitz', 'austrasse', 'Austraße (neben Bauhof), Scheßlitz', 'do 15:00-19:00; sa 10:00-14:00', 'do 15:00-18:00; sa 10:00-13:00'),
  W('Schlüsselfeld', 'debersdorfer-strasse', 'Debersdorfer Straße 4 (nach Fa. Dennert), Schlüsselfeld', 'di 14:00-18:00; sa 09:00-14:00', 'di 14:00-17:00; sa 09:00-13:00'),
  W('Stegaurach', 'waizendorf', 'Waizendorf-Kaifeck 1A, Stegaurach', 'mi 14:00-18:00; sa 09:00-14:00', 'mi 14:00-17:00; sa 10:00-13:00', { bau: false }),
  W('Viereth-Trunstadt', 'bauhof', 'Steigerwaldstraße 1 (Bauhof), Viereth-Trunstadt', 'mi 16:30-19:00; sa 09:00-13:00', 'mi 16:30-18:00; sa 09:00-12:00', { bau: false, hk: false }),
];
