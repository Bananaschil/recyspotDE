import { H, X, L, A } from '../lib.mjs';
// Heidekreis: Abfallwirtschaft Heidekreis (AHK, AöR). Wertstoffhöfe Hillern, Honerdingen and Abfallannahme Schwarmstedt.
const src = 'https://www.ahk-heidekreis.de/fuer-privatkunden/oeffnungszeiten-annahmestellen.html';
const feeUrl = 'https://www.ahk-heidekreis.de/_Resources/Persistent/b/c/6/2/bc62dd7a1373386726acdb4c75b4234bc6d55f99/Anlieferung_Wertstoffhoefe_2027.pdf';
const sperr = 'https://www.ahk-heidekreis.de/sperrmuell-1/selber-bringen.html';
const common = {
  kreis: '03358', operator: 'Abfallwirtschaft Heidekreis (AHK)', appointment: 'none', phone: '0800 1123811',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-03': 0 }),
  exceptions_source_url: src, source_url: src,
  // Round 8: Anlieferungsgebühren Wertstoffhöfe 2027 (Flyer mit Häkchen je Standort; zweifach markierte Posten den beiden Wertstoffhöfen zugeordnet).
  fees_source_url: feeUrl, accepts_source_url: feeUrl, fees_year: 2027,
  access: 'Selbstanlieferung mit gültigem Personalausweis; Sperrmüll-Freimenge 6 m³ je gezahlter Grundgebühr und Kalenderjahr.',
  limits: 'Kleinmengen bis 1 m³ pauschal je 0,25 m³; Sperrmüll frei im Rahmen von max. 6 m³ je Haushalt und Jahr; Sonderabfälle bis 50 kg pro Haushalt und Jahr kostenlos.',
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
};
const fees = [
  { item: 'Kleinmengen bis 1 m³ (z. B. Restabfall, Bauschutt)', price: '7,50 € je 0,25 m³' },
  { item: 'Restabfall', price: '204,95 € je t bzw. 76,86 € je m³' },
  { item: 'Sperrmüll', price: '204,95 € je t; im Rahmen der Freimenge (6 m³ je Haushalt und Jahr) 0,00 €' },
  { item: 'Bauschutt', price: '49,09 € je t' }, { item: 'Baustellenabfälle', price: '204,95 € je t' }, { item: 'Gipsabfälle', price: '60,00 € je t' },
  { item: 'Asbestabfälle (nicht samstags, im Asbestsack)', price: '86,34 € je t; Plattensack 10,00 €, großer Sack 8,60 €' },
  { item: 'Dämmwolle', price: '54,00 € je m³ bzw. 600,00 € je t' }, { item: 'Grüngut', price: '5,00 € je 0,5 m³' },
  { item: 'Baumstubben, Wurzelstöcke', price: '80,88 € je t' }, { item: 'Altholz A IV', price: '158,37 € je t' },
  { item: 'Sonderabfälle, Altöl (bis 50 kg pro Haushalt und Jahr / darüber)', price: '0,00 € / 1,50 € je kg' },
  { item: 'Altmetall, E-Geräte, Altholz A I–III, CDs, Druckerkartuschen, Papier, Glas, Altkleider, Verpackungen', price: '0,00 €' },
];
const all3 = { 'grof-restafval': 'Freimenge 6 m³ je Haushalt und Jahr, sonst 204,95 € je t', restafval: 'bis 1 m³ 7,50 € je 0,25 m³, sonst 204,95 € je t',
  'bouw-sloopafval': '204,95 € je t (z. B. Fenster, Türen, Tapeten)', metaal: '0,00 €', elektrisch: '0,00 €', hout: 'A I–III 0,00 €', papier: '0,00 €' };
const two = { puin: '49,09 € je t (Kleinmengen 7,50 € je 0,25 m³)', gips: '60,00 € je t', mineralwolle: '54,00 € je m³, staubdicht verpackt', tuinafval: '5,00 € je 0,5 m³',
  kca: 'bis 50 kg pro Haushalt und Jahr 0,00 €, darüber 1,50 € je kg', 'c-hout': '158,37 € je t', cd: '0,00 €', cartridges: '0,00 €', glas: '0,00 €',
  textiel: 'in Säcken, 0,00 €', pmd: 'nur in transparenten Säcken, 0,00 €' };
const hillern = { asbest: '86,34 € je t, nur im Asbestsack, nicht samstags', boomstronken: '80,88 € je t', altolie: 'bis 50 kg pro Haushalt und Jahr 0,00 €, darüber 1,50 € je kg' };
const whHours = H('mo,di 09:00-16:30; mi 09:00-13:30; do,fr 09:00-16:30; sa 09:00-12:30');
const sperrNote = 'Sperrmüll-Selbstanlieferung mit Personalausweis; jährliche Freimenge 6 m³ je gezahlter Grundgebühr (gilt für Abholung und Selbstanlieferung zusammen).';
export default [
  L({ ...common, city: 'Schneverdingen', district: 'Hillern', site: 'wertstoffhof-hillern', name: 'Wertstoffhof Schneverdingen-Hillern', address: 'Hillern Nr. 11, 29640 Schneverdingen',
    hours: whHours, hours_note: 'Samstags keine Annahme von Asbestabfällen.', fees, accepts: A({ ...all3, ...two, ...hillern }), hazardous: true,
    notes: [sperrNote] }),
  L({ ...common, city: 'Walsrode', district: 'Honerdingen', site: 'wertstoffhof-honerdingen', name: 'Wertstoffhof Walsrode-Honerdingen', address: 'Eisenweg 4, 29664 Walsrode',
    hours: whHours, hours_note: 'Samstags keine landwirtschaftlichen Silofolien.', fees, accepts: A({ ...all3, ...two }), hazardous: true,
    not_accepted: ['banden', 'asbest', 'boomstronken', 'altolie', 'grond'],
    notes: [sperrNote, 'Keine Annahme von Altreifen, Asbest, Baumstubben, Altöl/Kraftstoffen und Bodenaushub.'] }),
  L({ ...common, city: 'Schwarmstedt', site: 'abfallannahme', name: 'Abfallannahme Schwarmstedt', address: 'Am Varrenbruch 16, 29690 Schwarmstedt',
    hours: H('mi,fr 13:00-16:30'), fees, accepts: A(all3), hazardous: false,
    not_accepted: ['banden', 'asbest', 'boomstronken', 'puin', 'grond', 'folie', 'pmd', 'tuinafval', 'kca'],
    notes: ['Keine Annahme von Altreifen, Asbest, Baumstubben, Bauschutt, Bodenaushub, landwirtschaftlichen Folien, Gelben Säcken, Grüngut und Sonderabfällen.'] }),
];
