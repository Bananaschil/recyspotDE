import { H, L } from '../lib.mjs';
// Landkreis Bamberg: 11 Wertstoffhöfe of the Landkreis (list "Wertstoffhöfe im Landkreis Bamberg", Stand 5/2025).
const src = 'https://www.landkreis-bamberg.de/media/custom/1633_1243_1.PDF';
const info = 'https://www.landkreis-bamberg.de/media/custom/1633_3277_1.PDF';
const common = {
  kreis: '09471', operator: 'Landkreis Bamberg (Landratsamt, Fachbereich Abfallwirtschaft)', appointment: 'none',
  access: 'Für alle Haushalte und Gewerbebetriebe, die mit einem Restabfallbehälter an die Abfallwirtschaft des Landkreises Bamberg angeschlossen sind.',
  limits: 'Bauschutt max. 250 Liter pro Tag. Kein Sperrmüll (Abholung nach Voranmeldung).',
  hours_note: 'Sommerzeit/Winterzeit = Europäische Sommer-/Winterzeit.',
  source_url: src,
};
const W = (city, site, address, summer, winter, o = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${o.title || city}`, address, hours: H(summer),
  alt_hours: [{ label: 'Winterzeit', hours: H(winter), period: { wintertime: true, offset_days: 0 } }],
  ...(o.bau !== false ? { fees: [{ item: 'Baurestabfälle und asbesthaltige Abfälle (Kleinmengen bis 200 kg, Dämmmaterial bis 1 m³)', price: 'gebührenpflichtig; vorher an der Kasse der Gemeinde bezahlen, Quittung vorlegen' }], fees_source_url: info } : { notes: ['Keine Annahme von Baurestabfällen und asbesthaltigen Abfällen.'] }),
  ...o.extra,
});
export default [
  W('Breitengüßbach', 'b4', 'an der B 4 Richtung Rattelsdorf, Breitengüßbach', 'di,do 15:00-18:00; sa 10:00-15:00', 'di 14:00-16:00; do 13:00-16:00; sa 10:00-14:00'),
  W('Burgebrach', 'kapellenfeld', 'Kapellenfeld 7 (Industriegebiet Ost), Burgebrach', 'di,do 15:00-18:00; sa 09:00-14:00', 'di 15:00-17:00; do 15:00-18:00; sa 10:00-13:00'),
  W('Hallstadt', 'seebachmarter', 'Seebachmarter 16 (neben Bauhof), Hallstadt', 'di,do 15:00-18:00; sa 09:00-13:00', 'di,do 14:00-17:00; sa 10:00-13:00', { bau: false }),
  W('Heiligenstadt i. OFr.', 'winkelleite', 'Winkelleite 6, Heiligenstadt i. OFr.', 'di 14:00-17:00; sa 09:00-12:00', 'di 14:00-16:00; sa 09:00-12:00', { title: 'Heiligenstadt' }),
  W('Hirschaid', 'maximilianstrasse', 'Maximilianstraße 52 (zwischen Hirschaid und Seigendorf), Hirschaid', 'di,do 14:00-18:00; sa 09:00-15:00', 'di,do 14:00-16:00; sa 10:00-15:00'),
  W('Memmelsdorf', 'poedeldorfer-strasse', 'Pödeldorfer Straße 100 (neben dem Kreisbauhof), 96117 Memmelsdorf', 'mi,fr 15:00-18:00; sa 09:00-14:00', 'mi 15:00-17:00; fr 15:00-18:00; sa 09:00-13:00', { title: 'Memmelsdorf/Litzendorf',
    extra: { source_url: 'https://www.litzendorf.de/de/leben-wohnen/ver-entsorgung/abfall', checked_at: '2026-12-18' } }),
  W('Oberhaid', 'bauhof', 'Bürgermeister-Weyrauther-Straße 10 (Bauhof), Oberhaid', 'di 16:00-18:00; do 15:00-18:00; sa 10:00-15:00', 'di,do 15:00-17:00; sa 10:00-14:00', { bau: false }),
  W('Scheßlitz', 'austrasse', 'Austraße (neben Bauhof), Scheßlitz', 'do 15:00-19:00; sa 10:00-14:00', 'do 15:00-18:00; sa 10:00-13:00'),
  W('Schlüsselfeld', 'debersdorfer-strasse', 'Debersdorfer Straße 4 (nach Fa. Dennert), Schlüsselfeld', 'di 14:00-18:00; sa 09:00-14:00', 'di 14:00-17:00; sa 09:00-13:00'),
  W('Stegaurach', 'waizendorf', 'Waizendorf-Kaifeck 1A, Stegaurach', 'mi 14:00-18:00; sa 09:00-14:00', 'mi 14:00-17:00; sa 10:00-13:00', { bau: false }),
  W('Viereth-Trunstadt', 'bauhof', 'Steigerwaldstraße 1 (Bauhof), Viereth-Trunstadt', 'mi 16:30-19:00; sa 09:00-13:00', 'mi 16:30-18:00; sa 09:00-12:00', { bau: false }),
];
