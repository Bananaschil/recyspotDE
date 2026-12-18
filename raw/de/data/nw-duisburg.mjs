import { H, X, L, A } from '../lib.mjs';
// Wirtschaftsbetriebe Duisburg (WBD). General info: wbd-recyclinghoefe.live2.kaiserberg.net (iframe on wb-duisburg.de); details per Hof on its own page.
const base = 'https://wbd-recyclinghoefe.live2.kaiserberg.net/';
const fees = [
  { item: 'Wertstoffe, Sperrmüll, Elektrogeräte, Grünabfälle, Schadstoffe aus Haushalten, bis 5 Pkw-Altreifen', price: 'kostenlos' },
  { item: 'Hausmüll, Bauschutt, Bauholz/A-IV-Holz: Kleinstmenge bis 0,1 m³', price: '2,00 Euro' },
  { item: 'Hausmüll, Bauschutt, Bauholz/A-IV-Holz: bis 0,5 m³', price: '7,50 Euro' },
  { item: 'Hausmüll, Bauschutt, Bauholz/A-IV-Holz: bis 1,0 m³ (ab 1 m³ je angefangener m³)', price: '15,00 Euro' },
  { item: 'Pkw-Altreifen ab dem 6. Stück, ohne/mit Felge', price: '3,50 / 8,00 Euro pro Stück' },
  { item: 'Altöl (bis 20 l)', price: '1 Euro pro kg' },
  { item: 'Nur Mitte und Nord: Teerpappe/Bitumen / Dämmwolle / Asbestzement (je bis 1 m³)', price: '€ 0,17 / € 0,93 / € 0,37 pro kg' },
];
const common = {
  kreis: '05112', city: 'Duisburg', operator: 'Wirtschaftsbetriebe Duisburg - AöR', appointment: 'none',
  hours: H('mo-sa 08:00-18:00'), hours_note: 'Abladeschluss 18:00 Uhr; je nach Auslastung ab 17:45 Uhr nur eingeschränkte Zufahrt.',
  access: 'Nur Abfälle aus dem Duisburger Stadtgebiet; ggf. Herkunft mit Gebührenbescheid und Ausweis nachweisen. Gewerbliche Anlieferungen möglich.',
  fees, fees_source_url: base, hazardous: true, phone: '(0203) 283 - 3000',
  limits: 'Hausmüll und Bauschutt max. 1 m³, Bauholz/A-IV-Holz max. 3 m³; mehr als 20 Elektrogeräte nur nach telefonischer Terminvereinbarung.',
  payment: 'Kartenzahlung möglich.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: 'https://www.wb-duisburg.de/allgemein/info-weihnachtstage',
  accepts_source_url: base, checked_at: '2026-12-18', none: ['holidays'],
};
const accBase = { glas: 'kostenlos', papier: 'kostenlos', metaal: 'ölfrei, kostenlos', pmd: 'kostenlos', 'grof-restafval': 'kostenlos (Tapeten und Laminat kostenpflichtig)', matrassen: 'kostenlos', tapijt: 'kostenlos',
  elektrisch: 'kostenlos (mehr als 20 Geräte nur mit Termin)', 'koel-vries': 'kostenlos', banden: 'Pkw bis 5 Stück kostenlos, danach € 3,50 / € 8,00 mit Felge', kca: 'Haushaltsschadstoffe kostenlos', batterijen: 'kostenlos', tuinafval: 'kostenlos',
  restafval: 'bis 0,1 m³ € 2,00; bis 0,5 m³ € 7,50; bis 1 m³ € 15,00', puin: 'nur reiner Bauschutt, bis 0,1 m³ € 2,00 … bis 1 m³ € 15,00', hout: 'Bauholz € 2,00 bis 0,1 m³ … € 15,00 je m³ (max. 3 m³)', 'c-hout': 'A IV € 2,00 bis 0,1 m³ … € 15,00 je m³ (max. 3 m³)', altolie: 'bis 20 l, € 1,00 pro kg' };
const sonderAcc = { dakleer: 'bis 1 m³, € 0,17 pro kg', mineralwolle: 'staubdicht verpackt, bis 1 m³, € 0,93 pro kg', asbest: 'staubdicht verpackt, bis 1 m³, € 0,37 pro kg' };
const sonder = 'Nur in Mitte und Nord: Teerpappe/Bitumen, verpackte Dämmwolle und Asbestzement (je bis 1 m³, kostenpflichtig nach Gewicht; vorher Kapazität erfragen).';
export default [
  L({ ...common, site: 'mitte', district: 'Hochfeld', name: 'Recyclingzentrum Mitte', address: 'Vygenstraße 6, 47053 Duisburg-Hochfeld', accepts: A({ ...accBase, ...sonderAcc, zonnepanelen: 'max. 20 Stück' }),
    notes: [sonder, 'Annahme alter Photovoltaikmodule (max. 20 Stück).', 'Terminspur „AbfallExpress“: Anlieferung online buchen und vorab bezahlen.'],
    source_url: base + 'recyclinghof-mitte' }),
  L({ ...common, site: 'nord', name: 'Recyclinghof Nord', address: 'Im Holtkamp 84, 47167 Duisburg', accepts: A({ ...accBase, ...sonderAcc, batterijen: 'kostenlos, auch defekte Lithiumbatterien über 500 g' }),
    notes: [sonder, 'Annahme defekter Lithiumbatterien über 500 g.'], source_url: base + 'recyclinghof-nord' }),
  L({ ...common, site: 'sued', district: 'Huckingen', name: 'Recyclinghof Süd', address: 'Kaiserswerther Straße 210-212, 47259 Duisburg-Huckingen', accepts: A({ ...accBase, kca: 'nur Kleinstmengen aus Privathaushalten' }), not_accepted: ['dakleer', 'mineralwolle', 'asbest'],
    notes: ['Schadstoffe nur in Kleinstmengen aus Privathaushalten.'], source_url: base + 'recyclinghof-sued' }),
  L({ ...common, site: 'west', district: 'Bergheim', name: 'Recyclinghof West', address: 'Schauenstr. 40, 47228 Duisburg-Bergheim', accepts: A({ ...accBase, kca: 'nur Kleinstmengen aus Privathaushalten' }), not_accepted: ['dakleer', 'mineralwolle', 'asbest'],
    notes: ['Schadstoffe nur in Kleinstmengen aus Privathaushalten.'], source_url: base + 'recyclinghof-west' }),
];
