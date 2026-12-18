import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Ostprignitz-Ruppin: three Abfallannahmestellen run by the Landkreis (Sachgebiet öffentlich-rechtlicher Entsorgungsträger).
// Pages: ostprignitz-ruppin.de/.../Abfallwirtschaft-Müllentsorgung/Abfallannahmestelle-<Ort>/
const B = 'https://www.ostprignitz-ruppin.de/Verwaltung/Dezernate/Dezernat-Bauen-Ordnung-und-Umwelt/Bau-und-Umweltamt/Abfallwirtschaft-M%C3%BCllentsorgung/';
const wd = '09:00-11:45,12:30-16:45';
const common = {
  kreis: '12068', operator: 'Landkreis Ostprignitz-Ruppin', appointment: 'none',
  fees: [
    { item: 'Bau- und Abbruchabfälle, Beton-/Ziegel-/Fliesengemische, gemischte Siedlungsabfälle, Gips, Holz, Kunststoff, Glas, Asbest, Dämmmaterial, Teer- und Bitumenpappe', price: 'kostenpflichtig' },
    { item: 'Sperrmüll', price: 'kostenpflichtig für Gewerbe' },
  ],
  fees_source_url: 'https://www.ostprignitz-ruppin.de/media/custom/3039_3987_1.PDF?1735890518',
  payment: 'Bar- und EC-Kartenzahlung möglich',
  limits: 'Bau- und Abbruchabfälle, Siedlungsabfälle und Teerpappe max. Kantenlänge 50 cm; kein reiner Beton- und Ziegelschutt. Abfälle getrennt anliefern.',
  notes: [
    'Keine Grünabfälle (dafür Biotonne, Grünabfallsammlung und Grüngutannahmestellen).',
    'Asbest und Dämmmaterial nur in vorgeschriebenen Transportsäcken, die an den Annahmestellen erhältlich sind.',
    'Weitere Schadstoffe nur über das Schadstoffmobil.',
  ],
  checked_at: '2026-12-18',
  none: ['access', 'holidays'],
  accepts_source_url: 'https://www.ostprignitz-ruppin.de/media/custom/3039_3987_1.PDF?1735890518',
};
// Per-tonne fees (ab 100 kg je Abfallart) from Anlage 1 der Abfallgebührensatzung vom 28.11.2024; below 100 kg volume-based flat fees.
const acc = {
  cd: 'unverpackt', elektrisch: 'kostenlos', glas: 'Verpackungsglas', vlakglas: 'Glas kostenpflichtig',
  puin: 'Gemische aus Beton, Ziegeln, Fliesen, Keramik (kein reiner Beton-/Ziegelschutt), max. 50 cm; 83,78 € pro t',
  'bouw-sloopafval': 'max. Kantenlänge 50 cm; 177,81 € pro t', restafval: 'gemischte Siedlungsabfälle, max. 50 cm; 177,81 € pro t',
  gips: '116,50 € pro t', hout: 'unbehandeltes Holz kostenpflichtig', 'c-hout': 'behandeltes Holz 110,46 € pro t',
  'harde-kunststof': 'Kunststoffabfälle 177,81 € pro t', pmd: 'Leichtverpackungen', metaal: 'Schrott und Metalle',
  'grof-restafval': 'für Privathaushalte kostenlos, für Gewerbe 182,28 € pro t',
  asbest: 'nur verpackt (Plattensack 9,00 €, Big-Bag 6,50 €); 226,37 € pro t', mineralwolle: 'nur im Mineralfasersack (2,60 €); 362,25 € pro t',
  dakleer: 'Teerpappe max. 50 cm, ab 100 kg verpackt: 908,98 € pro t; Bitumenpappe 465,57 € pro t',
};
const big = { ...acc, textiel: 'Altkleider und Schuhe', lampen: 'Energiesparlampen und Neonröhren', batterijen: 'auch E-Bike-Akkus, keine Kfz-Batterien', cartridges: 'Tonerkartuschen' };
const notAcc = ['tuinafval'];
export default [
  L({ ...common, city: 'Märkisch Linden', district: 'Werder (Temnitzpark)', site: 'temnitzpark', name: 'Abfallannahmestelle Temnitzpark (Umladestation)',
    address: 'Ahornallee 12, 16816 Märkisch Linden', phone: '033920 50583',
    hours: H(`mo-fr ${wd}`), rules: [R('sa 08:00-12:00', { nth: [1, 3] })], hours_note: 'Zusätzlich jeden 1. und 3. Samstag im Monat 08:00-12:00 geöffnet.',
    notes: [...common.notes, 'Nimmt u. a. Elektroaltgeräte, Altkleider, Papier (nur privat), Schrott, Leichtverpackungen, Energiesparlampen, PU-Schaumdosen, Tonerkartuschen und Röntgenbilder an.'], accepts: A({ ...big, papier: 'nur private Anlieferungen' }), not_accepted: notAcc,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: `${B}Abfallannahmestelle-Temnitzpark/`,
    source_url: `${B}Abfallannahmestelle-Temnitzpark/` }),
  L({ ...common, city: 'Wittstock/Dosse', district: 'Scharfenberg', site: 'scharfenberg', name: 'Abfallannahmestelle Scharfenberg (Umladestation)',
    address: 'Am Heidering 1, 16909 Wittstock (Dosse)', phone: '03394 404923',
    hours: H(`mo,di,do,fr ${wd}`), rules: [R('sa 08:00-12:00', { nth: [2] })], hours_note: 'Zusätzlich am 2. Samstag im Monat 08:00-12:00 geöffnet.',
    notes: [...common.notes, 'Nimmt u. a. Elektroaltgeräte, Altkleider, Papier, Schrott, Leichtverpackungen, Energiesparlampen, PU-Schaumdosen und Tonerkartuschen an.'], accepts: A({ ...big, papier: 'Pappe, Papier und Kartonagen' }), not_accepted: notAcc,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: `${B}Abfallannahmestelle-Scharfenberg/`,
    source_url: `${B}Abfallannahmestelle-Scharfenberg/` }),
  L({ ...common, city: 'Kyritz', district: 'Strüwe', site: 'struewe', name: 'Abfallannahmestelle Strüwe',
    address: 'Strüweweg (an der ehemaligen Deponie Strüwe), 16866 Kyritz',
    hours: H('mi 09:30-12:00,12:30-16:30'), rules: [R('sa 08:00-12:00', { nth: [4] })], hours_note: 'Zusätzlich am 4. Samstag im Monat 08:00-12:00 geöffnet.',
    notes: [...common.notes, 'Nimmt u. a. Elektroaltgeräte, Papier (nur privat), Schrott und Leichtverpackungen an; keine Altkleider.'], accepts: A({ ...acc, papier: 'nur private Anlieferungen', batterijen: 'keine Kfz-Batterien' }), not_accepted: [...notAcc, 'textiel'],
    phone: '03391 688 6764 (Team Umladestation/Deponien)',
    exceptions: X({ '2026-12-30': 0 }), exceptions_source_url: `${B}Abfallannahmestelle-Str%C3%BCwe/`,
    source_url: `${B}Abfallannahmestelle-Str%C3%BCwe/` }),
];
