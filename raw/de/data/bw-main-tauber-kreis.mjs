import { H, L, R } from '../lib.mjs';
// Main-Tauber-Kreis (Abfallwirtschaftsbetrieb Main-Tauber-Kreis, AWMT): 10 Recyclinghöfe and 2 Recyclinginseln.
// Recyclinghof Heegwald sits on the Kreismülldeponie; one merged record with the Deponie page as second source.
const SRC = 'https://www.main-tauber-kreis.de/Recyclingh%C3%B6fe';
const DEP = 'https://www.main-tauber-kreis.de/Service/Kreism%C3%BClldeponie.php?object=tx,2894.31367.1&kuo=1&sub=0';
const SUMMER = (h) => [{ label: 'März bis Oktober', hours: H(h), period: { from: '03-01', to: '10-31' } }];
const FEES = [
  { item: 'Mischkunststoffe, Papier/Kartonagen, Altholz A I–A III (bis 0,5 m³ je Anlieferungstag)', price: 'kostenfrei' },
  { item: 'Altmetall, Kleider, Altglas, Elektroschrott', price: 'kostenfrei' },
  { item: 'Garten- und Grünabfälle (je angefangener m³)', price: '3,00 €' },
  { item: 'Bauschutt/Baustellenabfälle (bis 100 l je Anlieferungstag)', price: 'kostenfrei' },
  { item: 'Bauschutt/Baustellenabfälle (je weitere angefangene 100 l)', price: '12,00 €' },
  { item: 'Mischkunststoffe / Altholz A I–A III (je weitere angefangene 0,5 m³)', price: '30,00 €' },
  { item: 'Papier und Kartonagen (je weitere angefangene 0,5 m³)', price: '18,00 €' },
  { item: 'Altholz A IV (je angefangene 0,5 m³)', price: '30,00 €' },
  { item: 'Sperrmüll (je angefangene 0,5 m³)', price: '18,00 €' },
  { item: 'Pkw-Reifen ohne / mit Felge (je Stück)', price: '3,00 € / 4,00 €' },
  { item: 'Hausmüll nur im AWMT-Restmüllsack', price: '5,00 € je Sack' },
];
const common = {
  kreis: '08128', operator: 'Abfallwirtschaftsbetrieb Main-Tauber-Kreis (AWMT)', appointment: 'none',
  phone: '09341 82-4002', fees: FEES, fees_source_url: SRC, source_url: SRC,
};
const hof = (city, site, address, hours, o = {}) => L({
  ...common, city, site, name: `Recyclinghof ${o.label || city}`, address, hours: H(hours),
  payment: o.card ? 'Bar oder Karte' : 'Nur bar',
  hours_note: 'Späteste Annahme 15 Minuten vor Ende der Öffnungszeit.',
  ...(o.summer ? { alt_hours: SUMMER(o.summer) } : {}),
  ...(o.district ? { district: o.district } : {}),
});
const insel = (city, site, name, address, hours, accepted, o = {}) => L({
  ...common, city, site, name, address, hours: H(hours),
  access: 'Nur für private Anlieferungen.',
  payment: 'Nur bar',
  notes: [`Angenommen: ${accepted}.`],
  ...(o.summer ? { alt_hours: SUMMER(o.summer) } : {}),
  ...(o.district ? { district: o.district } : {}),
});
export default [
  hof('Bad Mergentheim', 'wilhelm-frank-strasse', 'Wilhelm-Frank-Straße 45, Bad Mergentheim', 'di,do 13:00-17:00; sa 09:00-14:00', { summer: 'di,do 13:00-17:00; sa 09:00-17:00' }),
  hof('Boxberg', 'unterschuepf', 'Gelände der Kläranlage Unterschüpf, Boxberg', 'mi 15:00-17:00; sa 09:00-11:00', { district: 'Unterschüpf' }),
  hof('Creglingen', 'streichental', 'Von Creglingen Richtung Streichental, Creglingen', 'mi 13:00-16:00; sa 09:00-12:00', { summer: 'mi 13:00-17:00; sa 09:00-12:00' }),
  hof('Grünsfeld', 'philipp-holzmann-strasse', 'Philipp-Holzmann-Straße 5, Grünsfeld', 'mi 16:00-18:00; sa 09:00-13:00', { summer: 'mi 16:00-19:00; sa 09:00-13:00' }),
  L({
    ...common, city: 'Wertheim', district: 'Dörlesberg', site: 'heegwald',
    name: 'Recyclinghof und Kreismülldeponie Heegwald',
    address: 'Kreismülldeponie Heegwald, an der L 508 zwischen Külsheim/Hundheim und Wertheim/Vockenrot, Wertheim-Dörlesberg',
    hours: H('mo-do 09:00-12:00,12:30-16:00; fr 09:00-12:00,12:30-15:00'),
    alt_hours: SUMMER('mo-do 08:30-12:00,12:30-16:00; fr 08:30-12:00,12:30-15:00'),
    rules: [R('sa 09:00-12:00', { nth: [2] })],
    hours_note: 'Zusätzlich am 2. Samstag im Monat von 9:00 bis 12:00 Uhr. Späteste Annahme 15 Minuten vor Ende der Öffnungszeit. Gilt nicht für den Kompostplatz Sonderriet daneben.',
    payment: 'Bar oder Karte',
    notes: ['Auf der Deponie u. a. gebührenpflichtig: Rest-, Haus- und Sperrmüll, Bauschutt, Bodenaushub, Asbest (staubdicht verpackt), Reifen, Altholz; Tarife je Tonne, Mindestgebühr für Pkw-Kleinanlieferer 25 €.'],
    source_url: DEP,
  }),
  hof('Lauda-Königshofen', 'tauberstrasse', 'Tauberstraße, Lauda-Königshofen', 'mo 15:00-17:00; mi 14:30-17:00; sa 09:00-13:00', { summer: 'mo 15:00-17:30; mi 14:30-17:30; sa 09:00-13:00' }),
  hof('Niederstetten', 'frickentalstrasse', 'Frickentalstraße, Niederstetten', 'mi 16:00-19:00; fr 13:00-15:00; sa 09:00-13:00'),
  hof('Tauberbischofsheim', 'ernst-bauer-strasse', 'Ernst-Bauer-Straße 4, Tauberbischofsheim', 'mo,do 08:30-12:00,14:00-18:00; di,mi,fr 08:30-12:00,14:00-16:30; sa 08:30-12:00', { card: true }),
  hof('Weikersheim', 'kelterstrasse', 'Kelterstraße, Weikersheim', 'di 14:30-16:30; fr 14:00-16:00; sa 09:00-12:00', { summer: 'di 15:30-17:30; fr 14:00-16:00; sa 09:00-12:00' }),
  hof('Wertheim', 'hafenstrasse', 'Hafenstraße, Wertheim', 'di,fr 13:00-16:00; sa 09:00-14:00', { summer: 'di,fr 15:00-18:00; sa 09:00-14:00' }),
  insel('Assamstadt', 'recyclinginsel', 'Recyclinginsel Assamstadt', 'Kompostplatz Assamstadt, Richtung Windischbuch, Assamstadt', 'di 13:00-15:00; sa 10:00-12:00', 'Sperrmüll, Altholz A I–A IV, Bauschutt'),
  insel('Wittighausen', 'recyclinginsel', 'Recyclinginsel Wittighausen', 'Grenzmühlenweg 1, Oberwittighausen', 'di 15:00-17:00; sa 13:00-15:00', 'Grüngut, Sperrmüll, Altholz A I–A IV, Bauschutt, Altmetall', { summer: 'di 17:00-19:00; sa 13:00-15:00', district: 'Oberwittighausen' }),
];
