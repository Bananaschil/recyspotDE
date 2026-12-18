import { H, X, L } from '../lib.mjs';
// Kreis Segeberg: WZV (Wege-Zweckverband der Gemeinden des Kreises Segeberg) runs 4 Recyclinghöfe;
// the Stadt Norderstedt (Betriebsamt) runs its own Wertstoffhof.
const wzv = 'https://www.wzv.de/entsorgung/recyclinghof';
const wzvFees = 'https://www.wzv.de/wzv/docs/recyclinghoefe/Preisliste_RH_Privatkunden.pdf';
const common = {
  kreis: '01060', operator: 'WZV Wege-Zweckverband der Gemeinden des Kreises Segeberg', appointment: 'none',
  access: 'Für private und gewerbliche Kunden. Abfälle selbst in die gekennzeichneten Container sortieren.',
  payment: 'Bar oder EC-Karte', hazardous: true, source_url: wzv,
};
const fees = [
  { item: 'Sperrmüll', price: '2 m³ gebührenfrei, danach € 35,00 pro m³' },
  { item: 'Grünabfälle, Reet', price: '2 m³ gebührenfrei, danach € 10,00 pro m³' },
  { item: 'Metall, Papier/Pappe', price: 'kostenlos' },
  { item: 'Sonderabfälle in haushaltsüblichen Mengen (bis 20 kg)', price: 'kostenlos' },
  { item: 'Restabfälle', price: '€ 60,00 pro m³' },
  { item: 'Holz A I-III', price: '€ 15,00 pro m³' },
  { item: 'Holz A IV (Fenster, Türen, Zäune)', price: '€ 35,00 pro m³' },
  { item: 'Bauschutt unbelastet', price: '€ 150,00 pro m³ (mind. 0,05 m³ / € 7,50)' },
  { item: 'Asbestzement (in Big Bags)', price: '€ 255,00 pro m³' },
  { item: 'Pkw-Reifen', price: '€ 4,00 ohne Felge, € 8,00 mit Felge' },
];
const wzvPriv = {
  fees, fees_source_url: wzvFees, limits: 'Max. 2 m³ pro Anlieferung; größere Mengen vorher telefonisch absprechen. Abrechnung je 0,1 m³.',
};
const summer = (h) => [{ label: 'März bis Oktober ("langer Donnerstag")', hours: h, period: { from: '03-01', to: '10-31' } }];
const std = H('mo-fr 08:00-17:00; sa 08:00-13:00');
const long = summer(H('mo-mi,fr 08:00-17:00; do 08:00-18:00; sa 08:00-13:00'));
export default [
  L({ ...common, ...wzvPriv, city: 'Bad Segeberg', site: 'am-wasserwerk', name: 'Recyclinghof Bad Segeberg',
    address: 'Am Wasserwerk 3, 23795 Bad Segeberg', phone: '04551 909 264', hours: std, alt_hours: long,
    notes: ['Nachtspeicheröfen (asbesthaltig, staubdicht verpackt) nur hier, Preis auf Anfrage.', 'Verkauf von Kompost und Häckselgut.'] }),
  L({ ...common, ...wzvPriv, city: 'Schmalfeld', site: 'dammberg', name: 'Recyclinghof Schmalfeld',
    address: 'Dammberg, an der L 234, 24640 Schmalfeld', phone: '04191 5984', hours: std, alt_hours: long,
    notes: ['Verkauf von Kompost und Häckselgut.'] }),
  L({ ...common, ...wzvPriv, city: 'Tensfeld', site: 'damsdorf-tensfeld', name: 'Recyclinghof Damsdorf/Tensfeld',
    address: 'Tarbeker Landstraße 6, 23824 Tensfeld', phone: '04323 802600', hours: std, alt_hours: long,
    notes: ['Verkauf von Kompost und Häckselgut.'] }),
  L({ ...common, city: 'Norderstedt', site: 'oststrasse', name: 'Recyclinghof Norderstedt (WZV)',
    address: 'Oststraße 144, 22844 Norderstedt', phone: '040 5227452', hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    notes: ['Die WZV-Preisliste für Privatkunden gilt nicht für Norderstedt; Preise vor Ort erfragen.'] }),
  L({ kreis: '01060', city: 'Norderstedt', site: 'friedrich-ebert-strasse', name: 'Wertstoffhof Norderstedt',
    operator: 'Betriebsamt der Stadt Norderstedt', address: 'Friedrich-Ebert-Straße 76, 22848 Norderstedt',
    hours: H('mo 10:00-17:00; di-fr 09:00-16:00; sa 08:00-13:00'), appointment: 'none',
    access: 'Gewerbebetriebe nur gegen Entgelt und in haushaltsüblichen Mengen.',
    payment: 'Bar oder bevorzugt EC-Karte, Kreditkarte, Smartphone/Smartwatch',
    fees: [{ item: 'Schadstoffe von Privatpersonen (haushaltsübliche Mengen, max. 10-kg-Gebinde)', price: 'kostenlos' }],
    limits: 'Bretter, Pfähle u. Ä. max. 2,50 m lang. Asbest und KMF nur in beim Betriebsamt gekauften Big Bags (gegen Gebühr).',
    hazardous: true, phone: '040 - 535 95 800',
    notes: ['Kein Altglas, kein Mutterboden, keine E-Bike-/Roller-Akkus über 500 g.',
      'Mineralischer Bauschutt seit 2026 nur mit schriftlichem Nachweis der Asbestfreiheit (Ausnahme: offensichtlich unbelasteter Bauschutt wie Dachziegel, Pflastersteine).',
      'Weniger Andrang Dienstag bis Donnerstag.'],
    hours_note: 'An gesetzlichen Feiertagen geschlossen.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.betriebsamt-norderstedt.de/Abfall/Service/Wertstoffhof/',
    source_url: 'https://www.betriebsamt-norderstedt.de/Abfall/Service/Wertstoffhof/' }),
];
