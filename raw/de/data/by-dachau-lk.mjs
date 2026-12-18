import { H, X, L, A } from '../lib.mjs';
// Landkreis Dachau: 20 Recyclinghöfe, betrieben von der Kommunalen Abfallwirtschaft des Landratsamts.
// Quelle der Öffnungszeiten/Adressen: Abfall-App-Webversion (AWIDO), eingebunden auf der Landkreis-Seite "Alle Entsorgungsanlagen im Landkreis".
const src = 'https://www.landratsamt-dachau.de/Abfall-Naturschutz-Umwelt/Kommunale-Abfallwirtschaft/Recyclingh%C3%B6fe-Entsorgungsanlagen/Alle-Entsorgungsanlagen-im-Landkreis/';
const feeSrc = 'https://www.landratsamt-dachau.de/Abfall-Naturschutz-Umwelt/Kommunale-Abfallwirtschaft/Abfallgeb%C3%BChren/';
const fees = [
  { item: 'Bauschutt, Flachglas, Holz, Kunststoffe, Porenbeton, Rigips, Teppiche, Sperrmüll (zusammen, bis 31.12.2026)', price: 'bis ¼ m³ kostenlos; bis ½ m³ € 5,00; bis ¾ m³ € 7,50; bis 1 m³ € 10,00' },
  { item: 'Dieselben Abfälle ab 01.01.2027', price: 'bis ¼ m³ € 5,00; bis ½ m³ € 10,00; bis ¾ m³ € 15,00; bis 1 m³ € 20,00' },
  { item: 'Reifen ohne Felgen', price: '€ 2,50 pro Stück (ab 01.01.2027: € 5,00)' },
  { item: 'Restmüll (lose oder im Sack)', price: '€ 2,50 pro 70-Liter-Müllsack (ab 01.01.2027: € 5,00)' },
  { item: 'Batterien, Elektrogeräte, Gartenabfälle, Glas, Papier, Metalle, Verpackungen u. a.', price: 'kostenlos' },
];
const common = {
  kreis: '09174', operator: 'Landratsamt Dachau, Kommunale Abfallwirtschaft', appointment: 'none',
  phone: '08131 74-0',
  fees, fees_source_url: feeSrc,
  limits: 'Gebührenpflichtige Abfälle jeweils max. 1 m³ pro Woche.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: src,
  hours_note: 'An allen Feiertagen sowie am 24.12. und 31.12. geschlossen.',
  source_url: src,
  // Round 8 (2026-12-18): accepted list from the Landratsamt page "Recyclinghöfe & Entsorgungsanlagen"; fees incl. 2027 from the Abfallgebühren page.
  fees_year: 2027, holidays: 'closed', accepts_source_url: 'https://www.landratsamt-dachau.de/Abfall-Naturschutz-Umwelt/Kommunale-Abfallwirtschaft/Recyclingh%C3%B6fe-Entsorgungsanlagen/',
  none: ['payment', 'access'], checked_at: '2026-12-18',
};
const PAIDTXT = 'gebührenpflichtig nach Menge (alle Gebührenabfälle zusammen): 2027 bis ¼ m³ € 5,00, bis 1 m³ € 20,00; max. 1 m³ pro Woche';
const FREE = { batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos', kurk: 'Flaschenkorken', tuinafval: 'kostenlos', glas: 'kostenlos', textiel: 'Kleider und Schuhe', metaal: 'kostenlos', papier: 'kostenlos', cartridges: 'Tonerkartuschen', pmd: 'Verpackungen, kostenlos' };
const PAIDMAP = { Bauschutt: 'puin', Flachglas: 'vlakglas', Holz: 'hout', Kunststoffe: 'harde-kunststof', Rigips: 'gips', Sperrmüll: 'grof-restafval' };
const accOf = (notes = []) => {
  const o = { ...FREE };
  const m = (notes[0] || '').match(/^Gebührenpflichtig an diesem Hof: (.*).$/);
  if (m) for (const t of m[1].split(', ')) {
    if (t === 'Reifen') o.banden = 'Pkw- und Motorradreifen ohne Felgen: € 2,50 pro Stück (ab 01.01.2027: € 5,00)';
    else if (PAIDMAP[t]) o[PAIDMAP[t]] = PAIDTXT;
  }
  const x = notes.join(' ');
  if (/Kühlgeräte/.test(x)) o['koel-vries'] = '';
  if (/Leuchtstoffröhren/.test(x)) o.lampen = '';
  if (/Photovoltaik/.test(x)) o.zonnepanelen = '';
  return A(o);
};
const full = 'di-fr 09:00-12:00,13:00-18:00; sa 09:00-14:00';
const std = 'di-fr 15:00-18:00; sa 09:00-14:00';
const paid = (s) => `Gebührenpflichtig an diesem Hof: ${s}.`;
const hof = (city, site, name, address, hours, lat, lng, extra = {}) => L({ ...common, city, site, name, address, hours: H(hours), lat, lng, accepts: accOf(extra.notes), ...extra });
export default [
  hof('Altomünster', 'recyclinghof', 'Recyclinghof Altomünster', 'Stumpfenbacher Straße 51, 85250 Altomünster', 'di-fr 15:00-18:00; do 10:00-12:00,15:00-18:00; sa 09:00-14:00', 48.379179, 11.261167, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Porenbeton, Reifen, Rigips, Sperrmüll')] }),
  hof('Bergkirchen', 'guending', 'Recyclinghof Bergkirchen', 'Günding, Neufeldstraße, am Bauhof, 85232 Bergkirchen', 'mi,fr 15:00-18:00; sa 09:00-13:00', 48.250681, 11.39509, { district: 'Günding', notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Sperrmüll')] }),
  hof('Dachau', 'ost', 'Recyclinghof Dachau Ost', 'Otto-Hahn-Straße, 85221 Dachau', full, 48.26929, 11.472476, { notes: [paid('Bauschutt, Flachglas, Holz, Porenbeton, Reifen, Rigips, Sperrmüll'), 'Auch Kühlgeräte und Leuchtstoffröhren.'] }),
  hof('Dachau', 'sued', 'Recyclinghof Dachau Süd', 'Äußere Gröbenrieder Straße, 85221 Dachau', full, 48.239149, 11.431865, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Porenbeton, Reifen, Rigips, Sperrmüll'), 'Auch Kühlgeräte und Leuchtstoffröhren.'] }),
  hof('Dachau', 'webling', 'Recyclinghof Dachau Webling', 'Von Dachau aus kommend am Ortsschild rechts, 85221 Dachau', full, 48.269471, 11.423843, { district: 'Webling', notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Rigips, Sperrmüll'), 'Auch Feuerlöscher, Photovoltaikmodule, Röntgenbilder und Kühlgeräte.'] }),
  hof('Erdweg', 'guggenberg', 'Recyclinghof Erdweg', 'Guggenberg, Staatsstraße 2054, 85253 Guggenberg b. Erdweg', std, 48.335969, 11.286768, { district: 'Guggenberg', notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Sperrmüll')] }),
  hof('Haimhausen', 'recyclinghof', 'Recyclinghof Haimhausen', 'Amperpettenbacher Straße, 85778 Haimhausen', std, 48.318356, 11.549497, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Sperrmüll')] }),
  hof('Hebertshausen', 'ampermoching', 'Recyclinghof Hebertshausen', 'Ampermoching, Grießlstraße (bei Kläranlage), 85241 Hebertshausen', std, 48.302255, 11.497868, { district: 'Ampermoching', notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Rigips, Sperrmüll')] }),
  hof('Hilgertshausen-Tandern', 'gumpersdorf', 'Recyclinghof Hilgertshausen-Tandern', 'Gumpersdorf, Freisinger Straße, 86567 Hilgertshausen-Tandern', 'di,fr 16:00-18:00; sa 09:00-13:00', 48.429761, 11.369362, { district: 'Gumpersdorf', notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Rigips, Sperrmüll')] }),
  hof('Karlsfeld', 'wehrstaudenstrasse', 'Recyclinghof Karlsfeld (Wehrstaudenstraße)', 'Wehrstaudenstraße 81, 85757 Karlsfeld', 'mi 16:00-18:00; fr 15:00-18:00; sa 09:00-13:30', 48.22199, 11.456721, { notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Sperrmüll')] }),
  hof('Karlsfeld', 'rothschwaige', 'Recyclinghof Karlsfeld (Rothschwaige)', 'Alte Münchner Straße, Rothschwaige, Karlsfeld', full, 48.230651, 11.461751, { district: 'Rothschwaige', notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Rigips, Sperrmüll')] }),
  hof('Karlsfeld', 'feldstrasse', 'Recyclinghof Karlsfeld Feldstraße', 'Feldstraße, 85757 Karlsfeld', 'di,fr 16:00-18:00; sa 10:00-13:00', 48.239738, 11.479038, { accepts: A({ batterijen: 'kostenlos', elektrisch: 'kostenlos', tuinafval: 'kostenlos', glas: 'kostenlos', papier: 'kostenlos', metaal: 'kostenlos', pmd: 'Verpackungen, kostenlos' }), not_accepted: ['grof-restafval', 'puin', 'hout'], fees: [{ item: 'Wertstoffe', price: 'kostenlos' }], notes: ['Kleiner Hof: nur kostenlose Wertstoffe (u. a. Batterien, Elektroschrott, Gartenabfälle, Glas, Papier, Metalle, Verpackungen); kein Sperrmüll, Bauschutt oder Holz. Keine Müllsäcke erhältlich.'] }),
  hof('Markt Indersdorf', 'recyclinghof', 'Recyclinghof Markt Indersdorf', 'Heinrich-Lanz-Straße 12, Gewerbegebiet, 85229 Markt Indersdorf', full, 48.352101, 11.376583, { notes: [paid('Bauschutt, Flachglas, Holz, Porenbeton, Reifen, Rigips, Sperrmüll')] }),
  hof('Petershausen', 'recyclinghof', 'Recyclinghof Petershausen', 'Heimweg, 85238 Petershausen', std, 48.408458, 11.479861, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Rigips, Sperrmüll')] }),
  hof('Pfaffenhofen an der Glonn', 'recyclinghof', 'Recyclinghof Pfaffenhofen a.d.Glonn', 'Gerda-Hasselfeldt-Ring, 85235 Pfaffenhofen an der Glonn', std, 48.302066, 11.18018, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Porenbeton, Reifen, Rigips, Sperrmüll')] }),
  hof('Röhrmoos', 'recyclinghof', 'Recyclinghof Röhrmoos', 'Schlammerstraße, 85244 Röhrmoos', std, 48.334997, 11.43915, { notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Rigips, Sperrmüll')] }),
  hof('Schwabhausen', 'recyclinghof', 'Recyclinghof Schwabhausen', 'Arnbacher Straße, 85247 Schwabhausen', 'di 15:00-18:00; mi 09:00-12:00; do-fr 15:00-18:00; sa 09:00-14:00', 48.311427, 11.352764, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Rigips, Sperrmüll')] }),
  hof('Sulzemoos', 'recyclinghof', 'Recyclinghof Sulzemoos', 'Ohmstraße 24, Ziegelstadel, 85254 Sulzemoos', 'di,fr 15:00-18:00; sa 08:00-12:00', 48.283281, 11.261063, { notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Rigips, Sperrmüll')] }),
  hof('Vierkirchen', 'recyclinghof', 'Recyclinghof Vierkirchen', 'Glonntalstraße 22, 85256 Vierkirchen', 'di-fr 15:00-18:00; sa 10:00-15:00', 48.366879, 11.448785, { notes: [paid('Bauschutt, Flachglas, Holz, Kunststoffe, Reifen, Rigips, Sperrmüll')] }),
  hof('Weichs', 'recyclinghof', 'Recyclinghof Weichs', 'Georg-Seyfang-Straße 4, 85258 Weichs', 'mi 16:00-18:00; fr 15:00-18:00; sa 09:00-13:00', 48.383448, 11.422982, { notes: [paid('Bauschutt, Flachglas, Holz, Reifen, Sperrmüll')] }),
];
