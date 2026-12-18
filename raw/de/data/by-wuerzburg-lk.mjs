import { H, X, L, A } from '../lib.mjs';
// Wertstoffhof Zell a. Main (Nördliches Maintal, Fahrmannstraße) closes on 30.12.2026 per team orange; left out on purpose.
const src = 'https://www.team-orange.info/wertstoffhoefe/index.html';
const flyer = 'https://www.team-orange.info/media/www.team-orange.info/org/med_1846/4048_wie_wo_was_wsh.pdf';
// Annahme per Hof from the team orange Wertstoffhof finder (src), read 2026-12-18.
const HOF = {"Eibelstadt":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Gelchsheim":["metaal","c-hout","hout","papier","puin","elektrisch","tuinafval","harde-kunststof","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Höchberg":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Kürnach":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Ochsenfurt":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Reichenberg":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Rimpar":["metaal","hout","papier","puin","elektrisch","tuinafval","harde-kunststof","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Röttingen":["metaal","c-hout","hout","papier","puin","elektrisch","tuinafval","harde-kunststof","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Rottendorf":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Uettingen":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Veitshöchheim":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"],"Waldbüttelbrunn":["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval","batterijen","frituurvet","glas","textiel","banden","cd","cartridges","kurk"]};
const GRUEN = {"Eibelstadt":"bis 5 m³","Gelchsheim":"bis 1 m³","Höchberg":"bis 1 m³","Kürnach":"bis 5 m³","Ochsenfurt":"bis 5 m³","Reichenberg":"bis 5 m³","Rimpar":"bis 1 m³","Röttingen":"bis 5 m³","Rottendorf":"","Uettingen":"bis 5 m³","Veitshöchheim":"bis 5 m³","Waldbüttelbrunn":"bis 5 m³"};
const NOTE = {
  metaal: 'unbegrenzt', hout: 'Innenbereich, 1 m³ frei', 'c-hout': 'Außenbereich, 1 m³ frei', papier: '500 l frei', puin: 'unbelastet, 100 l frei', elektrisch: 'unbegrenzt', 'harde-kunststof': 'außer Verpackungen, 2 m³ frei',
  'bouw-sloopafval': '100 l frei', 'grof-restafval': '2 m³ frei', banden: '€ 10,00 bis 78 cm', batterijen: 'Akkus und Batterien', frituurvet: 'Altfett', textiel: 'Altkleider', cartridges: 'Druckerpatronen, Toner', kurk: 'Korken',
};
const ALL = ["metaal","c-hout","hout","papier","puin","elektrisch","koel-vries","lampen","tuinafval","harde-kunststof","zonnepanelen","bouw-sloopafval","grof-restafval"];
const acc = (city) => A(Object.fromEntries(HOF[city].map((k) => [k, k === 'tuinafval' ? GRUEN[city] + ' frei' : (NOTE[k] || '')])));
const FEES = [
  { item: 'Altmetall, Elektroaltgeräte', price: 'kostenlos, unbegrenzt' },
  { item: 'Altholz innen/außen (je 1 m³ frei)', price: 'darüber € 5,00 je angefangene 500 l' },
  { item: 'Altpapier (500 l frei)', price: 'darüber € 5,00 je angefangene 100 l' },
  { item: 'Bauschutt unbelastet, sonstige Baustellenabfälle (je 100 l frei)', price: 'darüber € 5,00 je angefangene 50 l' },
  { item: 'Grüngut (1 bzw. 5 m³ frei), Kunststoffe (2 m³ frei), Sperrmüll (2 m³ frei)', price: 'darüber € 5,00 je angefangenen m³' },
  { item: 'Restmüll', price: '€ 5,00 je angefangene 50 l' },
  { item: 'Altreifen bis 78 cm / über 78 cm', price: '€ 10,00 / € 150,00 pro Stück' },
];
const BIG = 'di 09:00-18:00; mi 07:00-12:00; do-fr 09:00-18:00; sa 09:00-14:00';
const common = {
  kreis: '09679', operator: 'team orange – Kommunalunternehmen des Landkreises Würzburg', appointment: 'none',
  access: 'Nur für Bürgerinnen und Bürger des Landkreises Würzburg, unabhängig vom Wohnort an jedem Hof. Nachweis (Personalausweis oder Abfallgebührenbescheid) kann verlangt werden.',
  limits: 'Haushaltsübliche Mengen. Freimengen: Altholz je 1 m³, Altpapier 500 l, Bauschutt 100 l, sonstige Baustellenabfälle 100 l, Kunststoffe 2 m³, Sperrmüll 2 m³, Grüngut 1 bzw. 5 m³ (je nach Hof); Altmetall und Elektrogeräte unbegrenzt. Übermengen kostenpflichtig. Teile max. 2 m × 1 m.',
  hours_note: 'Am 15. August, 24. und 31. Dezember sowie an Sonn- und Feiertagen geschlossen.',
  notes: ['Problemmüll nur zu den Standzeiten des Schadstoffmobils.', 'Abfälle vorsortiert und zerlegt anliefern; Zerlegen auf dem Hof nicht erlaubt.'],
  phone: '0931 6156 400', fees: FEES, fees_source_url: flyer, accepts_source_url: src, holidays: 'closed', holidays_source_url: src, none: ['payment'], checked_at: '2026-12-18',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: src,
  source_url: src,
};
const w = (city, site, title, address, hours, extra = {}) => {
  const na = ALL.filter((k) => !HOF[city].includes(k));
  return L({ ...common, city, site, name: `Wertstoffhof ${title}`, address, hours: H(hours), accepts: acc(city), ...(na.length ? { not_accepted: na } : {}), ...extra });
};
export default [
  w('Eibelstadt', 'suedliches-maintal', 'Südliches Maintal', 'Mainparkring 1, 97246 Eibelstadt', 'di 14:00-18:00; do 14:00-18:00; sa 09:00-14:00'),
  w('Gelchsheim', 'gaubahn', 'Gaubahn', 'Bahnhofstr. 4, 97255 Gelchsheim', 'di 14:00-18:00; sa 09:00-14:00'),
  w('Höchberg', 'matzenhecke', 'Matzenhecke', 'Otto-Hahn-Str. 7, 97204 Höchberg', BIG),
  w('Kürnach', 'wachtelberg', 'Wachtelberg', 'Industriepark 4, 97273 Kürnach', BIG),
  w('Ochsenfurt', 'baerental', 'Bärental', 'Am Ladehof 21, 97199 Ochsenfurt', BIG),
  w('Reichenberg', 'klingholz', 'Klingholz', 'Rudolf-Diesel-Str. 1, 97234 Reichenberg', BIG),
  w('Rimpar', 'scheuerberg', 'Scheuerberg', 'Ketteler Str. 74, 97222 Rimpar', 'mi 14:00-18:00; fr 09:00-18:00'),
  w('Röttingen', 'taubertal', 'Taubertal', 'Neubronner Str., 97285 Röttingen', 'mi 14:00-18:00; fr 09:00-18:00'),
  w('Rottendorf', 'woellrieder-hof', 'Wöllrieder Hof', 'Gut Wöllried 17, 97228 Rottendorf', BIG),
  w('Uettingen', 'aalbachtal', 'Aalbachtal', 'Mittlere Stämmig 7, 97292 Uettingen', BIG),
  w('Veitshöchheim', 'schleehof', 'Schleehof', 'Robert-Bosch-Str. 3, 97209 Veitshöchheim', BIG),
  w('Waldbüttelbrunn', 'kiesaecker', 'Kiesäcker', 'Industriestr. 9, 97297 Waldbüttelbrunn', BIG),
];
