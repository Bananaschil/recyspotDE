import { H, X, L, A } from '../lib.mjs';
// Kreis Bergstraße (06431): ZAKB – Zweckverband Abfallwirtschaft Kreis Bergstraße. AWZ Heppenheim + Wertstoffhöfe.
// Pure Elektroschrott-Sammelplätze (Hirschhorn, Neckarsteinach, Wald-Michelbach, Mörlenbach, Lampertheim-Hüttenfeld) and the
// Grünschnittsammelstelle Mörlenbach are not included.
const src = 'https://www.zakb.de/wertstoffhoefe';
const pl = 'https://www.zakb.de/fileadmin/user_upload/B_DOWNLOADS/03_Preislisten/';
const base = [
  { item: 'Papier, Pappe, Kartonage, Altmetall, Kunststoffe (Rohre, Stangen max. 120 cm), Folien', price: 'kostenlos' },
  { item: 'Batterien, Verpackungsstyropor (haushaltsübliche Mengen)', price: 'kostenlos' },
  { item: 'Grünschnitt bis 1 m³', price: 'kostenlos; je weiterer angef. m³ 14,00 €' },
  { item: 'Altholz A I-A III', price: '3,00 € je angef. 100 l' },
  { item: 'Bauschutt (verwertbar, unbelastet)', price: '5,00 € je 100 l; 25,00 € pro 0,5 m³; 50,00 € pro m³' },
  { item: 'Restabfall', price: '6,00 € bis 80 l; 9,00 € je angefangene 120 l' },
  { item: 'PKW-Reifen ohne / mit Felge', price: '2,50 € / 4,50 € pro Stück' },
];
const extra = [
  { item: 'Baustyropor', price: '35,70 € pro m³' },
  { item: 'Gipsbaustoffe / verunreinigter Bauschutt, Wurzelholz', price: '10,00 € je 100 l' },
];
// Preislisten Stand 16.12.2026 (Grünschnitt über 1 m³ und Restabfall teurer als zuvor).
const acc = (big) => A({ papier: 'kostenlos', metaal: 'kostenlos', 'harde-kunststof': 'kostenlos (Rohre, Stangen max. 120 cm)', folie: 'kostenlos', batterijen: 'kostenlos (haushaltsübliche Mengen)',
  piepschuim: big ? 'Verpackungsstyropor kostenlos; Baustyropor 35,70 € pro m³' : 'kostenlos (Verpackungsstyropor, haushaltsübliche Mengen)', tuinafval: 'bis 1 m³ kostenlos; je weiterer angef. m³ 14,00 €',
  hout: '3,00 € je angef. 100 l (A I-A III)', puin: '5,00 € je 100 l; 25,00 € pro 0,5 m³; 50,00 € pro m³', restafval: '6,00 € bis 80 l; 9,00 € je angefangene 120 l', banden: '2,50 € / 4,50 € pro Pkw-Reifen (ohne / mit Felge)',
  ...(big ? { grond: '5,00 € je 100 l; 25,00 € pro 0,5 m³; 50,00 € pro m³', gips: '10,00 € je 100 l', boomstronken: '10,00 € je 100 l' } : {}),
  ...(big === 'awz' ? { vlakglas: '10,00 € je 100 l', asbest: 'besondere Annahmebedingungen und Preise', mineralwolle: 'besondere Annahmebedingungen und Preise' } : {}) });
const lsack = ['bensheim', 'buerstadt', 'einhausen', 'fuerth', 'heppenheim', 'lampertheim', 'lorsch', 'rimbach', 'viernheim'];
const xmas = X({ '2026-12-24': 0, '2026-12-31': 0 });
const hof = (site, city, name, address, hours, lat, lng, extraFields = {}) => L({
  kreis: '06431', site, city, name, address, hours: H(hours), lat, lng,
  operator: 'ZAKB – Zweckverband Abfallwirtschaft Kreis Bergstraße', appointment: 'none', phone: '06256 851-881',
  fees: [...base, ...(lsack.includes(site) ? [{ item: 'Gelbe Säcke (Leichtverpackungen, max. 6 Stück)', price: 'kostenlos' }] : [])],
  fees_source_url: pl + 'Preisliste_WSH_privat.pdf',
  access: 'Kostenlose Abgabe von Wertstoffen in Kleinmengen aus Privathaushalten.',
  hours_note: 'Am 24.12. und 31.12. geschlossen.', exceptions: xmas, exceptions_source_url: src,
  notes: ['Kartons nur bis 1 x 1 m Kantenlänge, größere bitte zerkleinern.'],
  accepts: [...acc(false), ...(lsack.includes(site) ? A({ pmd: 'Gelbe Säcke, max. 6 Stück, kostenlos' }) : [])], accepts_source_url: pl + 'Preisliste_WSH_privat.pdf',
  limits: 'Kostenlose Abgabe nur in Kleinmengen aus Privathaushalten; Grünschnitt bis 1 m³ kostenlos; Kartons max. 1 x 1 m Kantenlänge.',
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
  source_url: src, ...extraFields,
});
export default [
  hof('heppenheim', 'Heppenheim', 'Abfallwirtschaftszentrum Heppenheim (AWZ)', 'Ratsäckerweg 12, 64646 Heppenheim', 'mo-fr 07:00-17:00; sa 08:00-13:00', 49.638332, 8.60645, {
    fees: [...base, ...extra, { item: 'Gelbe Säcke (Leichtverpackungen, max. 6 Stück)', price: 'kostenlos' }], fees_source_url: pl + 'Preisliste_AWZ_privat.pdf', accepts: [...acc('awz'), ...A({ pmd: 'Gelbe Säcke, max. 6 Stück, kostenlos' })], accepts_source_url: pl + 'Preisliste_AWZ_privat.pdf',
    access: 'Für Bürgerinnen und Bürger sowie Gewerbetreibende.',
    notes: ['Asbest und Mineralwolle-Dämmstoffe nur hier (besondere Annahmebedingungen und Preise).', 'Verkauf von Kompost, Rindenmulch und Big-Bags.', 'Kartons nur bis 1 x 1 m Kantenlänge.'] }),
  hof('bensheim', 'Bensheim', 'Wertstoffhof Bensheim', 'Neuwiesenfeld 2, 64625 Bensheim', 'mo,mi 13:00-16:30; di,do,fr 08:30-12:30,13:00-16:30; sa 09:30-15:00', 49.68962, 8.59419),
  hof('biblis', 'Biblis', 'Wertstoffhof Biblis', 'Am Werrtor 38, 68647 Biblis', 'do 14:00-17:00; sa 09:00-12:00', 49.683222, 8.4603),
  hof('birkenau', 'Birkenau', 'Wertstoffhof Birkenau', 'Forststraße 14, 69488 Birkenau OT Nieder-Liebersbach', 'mo 16:00-18:00; fr 12:30-16:30', 49.580094, 8.69342, { district: 'Nieder-Liebersbach' }),
  hof('buerstadt', 'Bürstadt', 'Wertstoffhof Bürstadt', 'Zur Biogasanlage 1, 68642 Bürstadt', 'mi 08:30-12:00,12:30-16:30; sa 09:30-15:00', 49.652901, 8.447644, {
    notes: ['Neuer Wertstoffhof öffnet voraussichtlich im Februar 2027; bis dahin Grünschnitt nur in Ausnahmefällen und bis max. 120 l.'],
    verify: '[neu] Neuer Wertstoffhof Bürstadt öffnet laut ZAKB voraussichtlich im Februar 2027; danach Zeiten und Adresse prüfen.', checked_at: '2026-12-18' }),
  hof('einhausen', 'Einhausen', 'Wertstoffhof Einhausen', 'Außerhalb, Kläranlage, 64683 Einhausen', 'do 14:00-17:30; sa 09:30-15:00', 49.673336, 8.5327),
  hof('fuerth', 'Fürth', 'Wertstoffhof Fürth', 'Am Linnenbach 53, 64658 Fürth/Linnenbach', 'mi,fr 08:30-12:30,13:00-17:30; sa 09:30-15:00', 49.64493, 8.76263, { district: 'Linnenbach' }),
  hof('gorxheimertal', 'Gorxheimertal', 'Wertstoffhof Gorxheimertal', 'Oberflockenbacher Straße 48 (Bauhof der Gemeinde), 69517 Gorxheimertal', 'sa 09:30-15:00', 49.52523, 8.734032),
  hof('grasellenbach', 'Grasellenbach', 'Wertstoffhof Grasellenbach', 'Überwälder Weg 2b (Bauhof der Gemeinde), 64689 Grasellenbach/OT Unter-Scharbach', 'sa 09:00-12:00', 49.614723, 8.840093, { district: 'Unter-Scharbach' }),
  hof('gross-rohrheim', 'Groß-Rohrheim', 'Wertstoffhof Groß-Rohrheim', 'Riedstraße 8, 68649 Groß-Rohrheim', 'sa 08:30-12:30', 49.71873, 8.46843),
  hof('lampertheim', 'Lampertheim', 'Wertstoffhof Lampertheim', 'Klärwerkstraße 6 - 8, 68623 Lampertheim', 'mo,mi 13:00-16:30; di,do,fr 08:30-12:30,13:00-16:30; sa 09:30-15:00', 49.610377, 8.45139, {
    fees: [...base, ...extra, { item: 'Gelbe Säcke (Leichtverpackungen, max. 6 Stück)', price: 'kostenlos' }], fees_source_url: pl + 'Preisliste_WSH_LA_privat.pdf', accepts: [...acc('la'), ...A({ pmd: 'Gelbe Säcke, max. 6 Stück, kostenlos' })], accepts_source_url: pl + 'Preisliste_WSH_LA_privat.pdf' }),
  hof('lampertheim-hofheim', 'Lampertheim', 'Wertstoffhof Lampertheim-Hofheim', 'Kläranlage, Außerhalb Marau 1, 68623 Lampertheim-Hofheim', 'sa 09:30-15:00', 49.655507, 8.39443, { district: 'Hofheim' }),
  hof('lindenfels', 'Lindenfels', 'Wertstoffhof Lindenfels', 'Kamsbachweg (Bauhof der Gemeinde), 64678 Lindenfels', 'di 14:00-17:00; sa 09:00-12:30', 49.681043, 8.78988),
  hof('lorsch', 'Lorsch', 'Wertstoffhof Lorsch', 'Rödchesgasse 34, 64653 Lorsch', 'mi,fr 13:00-17:30; sa 09:30-15:00', 49.655568, 8.55342),
  hof('rimbach', 'Rimbach', 'Wertstoffhof Rimbach', 'Aspenklahm, an der L 3409, 64668 Rimbach', 'di,do 08:30-12:30,13:00-17:30; sa 09:30-15:00', 49.596387, 8.76124),
  hof('viernheim', 'Viernheim', 'Wertstoffhof Viernheim', 'Am Lampertheimer Weg, bei der Oberlück, Nähe Schrebergärten, 68519 Viernheim', 'mo 13:00-16:30; di,mi,fr 08:30-12:30,13:00-16:30; sa 09:30-15:00', 49.551456, 8.55502),
  hof('zwingenberg', 'Zwingenberg', 'Wertstoffhof Zwingenberg', 'Melibokusstraße 27 / Ecke Wiesenstraße, 64673 Zwingenberg', 'do 14:00-17:30; sa 09:30-13:00', 49.721124, 8.61034),
];
