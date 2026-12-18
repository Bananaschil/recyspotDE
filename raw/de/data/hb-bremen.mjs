import { H, X, L, A } from '../lib.mjs';
// Die Bremer Stadtreinigung (DBS): 9 Recycling-Stationen + 7 Grün-Stationen.
// Hours from the overview page; addresses + coordinates from the DBS location map (/api/poi/search, same data as /karte).
// Accepted waste per station: list "Annahme von Abfällen auf den Recycling- und Grün-Stationen" on the overview page (checked 2026-12-18).
const src = 'https://www.die-bremer-stadtreinigung.de/recycling-stationen';
const rules = 'https://www.die-bremer-stadtreinigung.de/Datei-Uploads/Flyer-Leistungen/DBS_RS_Benutzungsbedingungen_Flyer_mehrsprachig_web.pdf';
const common = {
  kreis: '04011', city: 'Bremen', operator: 'Die Bremer Stadtreinigung', appointment: 'none',
  access: 'Für Abfälle aus privaten Haushalten der Stadtgemeinde Bremen. Das Personal kann einen Herkunftsnachweis und einen amtlichen Ausweis oder den Gebührenbescheid verlangen.',
  limits: 'Anlieferung nur mit Fahrzeugen bis 3,5 t zulässiges Gesamtgewicht. Gartenabfälle bis 1 m³.',
  payment: 'EC-Karte oder bar',
  phone: '0421 361-3611',
  hours_note: 'Bei hohem Andrang kann der letzte Einlass 15 Minuten vor Schließung sein. Container teils nur über Stufen erreichbar.',
  holidays: 'closed',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: src, source_url: src, accepts_source_url: src, checked_at: '2026-12-18',
};
const rsHours = H('mo-fr 09:00-17:00; sa 09:00-14:00');
const gsHours = H('mo,fr,sa 09:00-14:00; do 12:00-17:00');
const fees = [
  { item: 'Gartenabfälle bis 1 m³, Metalle, Glas, Elektrogeräte, Gelber Sack', price: 'kostenlos' },
  { item: 'Bauabfälle und Bauschutt', price: '€ 4,00 pro angef. 100 Liter (max. 1 m³ = € 40,00)' },
  { item: 'Restmüll', price: '€ 15,00 bis 120 Liter' },
];
const bau = '€ 4,00 pro angef. 100 Liter (max. 1 m³)';
const base = { tuinafval: 'bis 1 m³', metaal: '', glas: '', pmd: 'Gelber Sack', elektrisch: 'kleine Elektrogeräte', textiel: 'Textilien und Schuhe' };
// keys: extra waste types for this station (from the per-type station lists on the overview page)
const acc = (o) => A({ ...base, ...o });
const rsStd = { papier: '', restafval: '€ 15,00 bis 120 Liter', 'grof-restafval': 'bis 2 m³', hout: '', puin: bau, 'bouw-sloopafval': bau };
const rs = (site, district, street, zip, lat, lng, extra = {}) => L({
  ...common, site, district, name: `Recycling-Station ${district}`, address: `${street}, ${zip} Bremen`, hours: rsHours, lat, lng,
  fees, fees_source_url: 'https://www.die-bremer-stadtreinigung.de/abfallwirtschaft/abfallarten/bauabfaelle-und-bauschutt', ...extra,
});
// Grün-Stationen: Winterpause 15.12.2026 bis einschließlich 14.02.2027 (Hinweis auf der Übersichtsseite, Stand 16.12.2026).
const gsWinter = [];
for (let d = new Date(Date.UTC(2026, 11, 15)); d <= new Date(Date.UTC(2027, 1, 14)); d.setUTCDate(d.getUTCDate() + 1)) gsWinter.push(d.toISOString().slice(0, 10));
const gs = (site, district, street, zip, lat, lng, extra = {}) => L({
  ...common, site, district, name: `Grün-Station ${district}`, address: `${street}, ${zip} Bremen`, hours: gsHours, lat, lng,
  exceptions: X(Object.fromEntries(gsWinter.map((d) => [d, 0]))),
  hours_note: 'Winterpause vom 15.12.2026 bis einschließlich 14.02.2027. ' + common.hours_note,
  fees: [{ item: 'Gartenabfälle bis 1 m³, Papier, Metalle, Glas, kleine Elektrogeräte, Gelber Sack', price: 'kostenlos' }], fees_source_url: src,
  accepts: acc({ papier: '' }), not_accepted: ['grof-restafval'], hazardous: false,
  notes: ['Grün-Station: Gartenabfälle, Glas, Metalle, kleine Elektrogeräte, Textilien und Schuhe; kein Sperrmüll.'], ...extra,
});
const sperr2 = 'Sperrmüll bis 2 m³ (Möbel getrennt von Holz, großen Elektrogeräten und Metall).';
export default [
  rs('blockland', 'Blockland', 'Fahrwiesendamm 100', '28219', 53.1195, 8.7992, { hazardous: true,
    accepts: acc({ ...rsStd, 'grof-restafval': 'auch in größeren Mengen', dakleer: 'gegen Gebühr', 'c-hout': 'gegen Gebühr', asbest: 'gegen Gebühr, luftdicht in Folie verpackt', mineralwolle: 'gegen Gebühr, im Gewebesack', kca: '' }),
    notes: ['Sperrmüll auch in größeren Mengen.', 'Einzige Station für Asbest und künstliche Mineralfasern (gegen Gebühr; Asbest luftdicht in Folie, KMF im Gewebesack, vor Ort erhältlich).', 'Auch Dachpappe und Holz aus dem Außenbereich (A IV) gegen Gebühr.'] }),
  rs('blumenthal', 'Blumenthal', 'Am Knick 7', '28777', 53.1943312, 8.5532935, { hazardous: true,
    accepts: acc({ ...rsStd, dakleer: 'gegen Gebühr', 'c-hout': 'gegen Gebühr', kca: '' }),
    notes: [sperr2, 'Auch Dachpappe und Holz aus dem Außenbereich (A IV) gegen Gebühr.'] }),
  rs('borgfeld', 'Borgfeld', 'Hamfhofsweg 61', '28357', 53.12975, 8.890879, { hazardous: false,
    accepts: acc({ restafval: '€ 15,00 bis 120 Liter', 'grof-restafval': 'bis 2 m³', hout: '' }), not_accepted: ['puin', 'bouw-sloopafval'],
    notes: [sperr2, 'Keine Bauabfälle, keine großen Elektrogeräte.'] }),
  rs('burglesum', 'Burglesum', 'Steindamm 2', '28719', 53.1661571, 8.7078541, { hazardous: false,
    accepts: acc(rsStd),
    notes: [sperr2, 'Kleintierkörper gegen Gebühr.'] }),
  rs('hastedt', 'Hastedt', 'Bennigsenstraße 28', '28207', 53.073979, 8.858552, { hazardous: true,
    accepts: acc({ ...rsStd, dakleer: 'gegen Gebühr', 'c-hout': 'gegen Gebühr', kca: '' }),
    notes: [sperr2, 'Auch Dachpappe, Holz aus dem Außenbereich (A IV) und Kleintierkörper gegen Gebühr.'] }),
  rs('hohentor', 'Hohentor', 'Am Hohentorsplatz 8', '28199', 53.07376, 8.78782, { hazardous: false,
    accepts: acc({ ...rsStd, 'c-hout': 'gegen Gebühr' }),
    notes: [sperr2, 'Holz aus dem Außenbereich (A IV) gegen Gebühr.'] }),
  rs('kirchhuchting', 'Kirchhuchting', 'Obervielander Straße 43', '28259', 53.0525158, 8.7356676, { hazardous: false,
    accepts: acc({ ...rsStd, 'c-hout': 'gegen Gebühr' }),
    notes: [sperr2, 'Holz aus dem Außenbereich (A IV) gegen Gebühr.'] }),
  rs('oberneuland', 'Oberneuland', 'Rockwinkeler Landstraße 105', '28325', 53.0785915, 8.9399156, { hazardous: false,
    accepts: acc({ ...rsStd, 'c-hout': 'gegen Gebühr' }),
    notes: [sperr2, 'Holz aus dem Außenbereich (A IV) gegen Gebühr. Keine großen Elektrogeräte.'] }),
  rs('osterholz', 'Osterholz', 'An Krietes Park 7', '28307', 53.05236559206, 8.9650685022557, { hazardous: false, accepts: acc(rsStd), notes: [sperr2] }),
  gs('findorff', 'Findorff', 'Kissinger Straße 1a', '28215', 53.1017709, 8.8029062, { hours: rsHours, exceptions: common.exceptions, hours_note: common.hours_note,
    verify: '[quelle] Benutzungsbedingungen-Flyer nennt Grün-Station Findorff, Übersichtsseite führt Findorff bei den Recycling-Stationen (Mo-Fr 9-17, Sa 9-14); ob die Winterpause der Grün-Stationen gilt, ist offen.' }),
  gs('aumund', 'Aumund', 'Martinsheide 6', '28757', 53.18245, 8.62936),
  gs('hemelingen', 'Hemelingen', 'Hermann-Funk-Straße 4', '28309', 53.055126, 8.88174),
  gs('horn', 'Horn', 'Achterstraße 4', '28359', 53.0982328, 8.8625829),
  gs('huchting', 'Huchting', 'Wardamm 114', '28259', 53.062931, 8.7453021),
  gs('obervieland', 'Obervieland', 'Fritz-Thiele-Straße 20', '28279', 53.049464191169, 8.8440691898028),
  gs('oslebshausen', 'Oslebshausen', 'Oslebshauser Landstraße 30', '28239', 53.1319369, 8.734752),
];
