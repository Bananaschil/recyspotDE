import { H, X, L, A } from '../lib.mjs';
// Kassel, documenta-Stadt (06611). Die Stadtreiniger Kassel run two Recyclinghöfe.
const src = 'https://www.stadtreiniger.de/dienstleistungen/inhaltsseiten/recyclinghoefe.php';
const common = {
  kreis: '06611', city: 'Kassel', operator: 'Die Stadtreiniger Kassel', appointment: 'none', source_url: src,
  hours: H('mo-fr 08:30-12:00,12:30-16:00; sa 08:30-12:30'),
  access: 'Samstags nur für Privatkunden. Nur mit geschlossenem Schuhwerk.',
  payment: 'Kontaktlose EC-Kartenzahlung empfohlen',
  fees: [
    { item: 'Sperrmüll, Elektrogeräte, Altpapier, Schrott, Grünabfälle, Hartkunststoffe u. a. (Kasseler Privathaushalte)', price: 'kostenlos' },
    { item: 'Altreifen PKW/Motorrad', price: '5,00 € pro Stück' },
    { item: 'Bauschutt mineralisch (ab Nov. 1993)', price: '1,10 € je 10 l; 110,00 € pro m³' },
    { item: 'Bauschutt brennbar / loser Abfall', price: '8,00 € bis 100 l; 86,00 € pro m³' },
    { item: 'Asbest (staubdicht verpackt, bis 50 l)', price: '15,00 € pro Stück; 51-1.000 l 86,00 € pro m³' },
    { item: 'Dämmmaterial (staubdicht verpackt)', price: '86,00 € pro m³' },
  ],
  fees_source_url: src,
  accepts: A({ glas: 'kostenlos', textiel: 'kostenlos (in Säcken)', papier: 'kostenlos', batterijen: 'kostenlos (auch Autobatterien)', tuinafval: 'kostenlos', tapijt: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos',
    vlakglas: 'kostenlos (aus Schränken, Möbeln)', folie: 'kostenlos (sauber, transparent)', 'harde-kunststof': 'kostenlos', kurk: 'kostenlos', lampen: 'kostenlos', metaal: 'kostenlos (kein Kfz-Schrott)', 'grof-restafval': 'kostenlos',
    frituurvet: 'kostenlos (in Plastikflaschen oder Kanistern)', piepschuim: 'kostenlos (rein, weiß, sauber)', banden: '5,00 € pro Pkw-Reifen', puin: '1,10 € je 10 l; 110,00 € pro m³', 'bouw-sloopafval': '8,00 € bis 100 l; 86,00 € pro m³', restafval: '8,00 € bis 100 l',
    asbest: '15,00 € bis 50 l (staubdicht verpackt)', mineralwolle: '86,00 € pro m³ (staubdicht verpackt)' }),
  none: ['limits', 'holidays'], checked_at: '2026-12-18',
};
export default [
  L({
    ...common, site: 'langes-feld', district: 'Waldau', name: 'Recyclinghof Langes Feld', address: 'Dittershäuser Straße 40, 34134 Kassel', phone: '0561 5003-350',
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Gewerbekunden nur hier.',
    exceptions: X({ '2026-12-10': '12:00' }), exceptions_source_url: src,
    notes: ['Nur hier: Baum- und Heckenschnitt über 2 m³, behandeltes Holz (A IV), Dämmmaterial, Nachtspeicheröfen (Anmeldung).', 'Wegen Umbau eingeschränkte Kapazitäten für einige Abfallarten.'],
  }),
  L({
    ...common, site: 'koeniginhofstrasse', name: 'Recyclinghof Königinhofstraße', address: 'Königinhofstraße 79, 34123 Kassel', phone: '0561 5003-373',
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Am 10.12.2026 nur 13-16 Uhr geöffnet.',
    notes: ['Größere Mengen Altpapier bitte hierher.'],
  }),
];
