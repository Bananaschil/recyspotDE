import { H, X, L, A } from '../lib.mjs';
// Kreis Segeberg: WZV (Wege-Zweckverband der Gemeinden des Kreises Segeberg) runs 4 Recyclinghöfe;
// the Stadt Norderstedt (Betriebsamt) runs its own Wertstoffhof. Re-checked 2026-12-18.
const wzv = 'https://www.wzv.de/entsorgung/recyclinghof';
const wzvFees = 'https://www.wzv.de/wzv/docs/recyclinghoefe/Preisliste_RH_Privatkunden.pdf';
const common = {
  kreis: '01060', operator: 'WZV Wege-Zweckverband der Gemeinden des Kreises Segeberg', appointment: 'none',
  access: 'Für private und gewerbliche Kunden. Abfälle selbst in die gekennzeichneten Container sortieren.',
  payment: 'Bar oder EC-Karte', hazardous: true, source_url: wzv, accepts_source_url: wzv,
  none: ['exceptions', 'holidays'], checked_at: '2026-12-18',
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
  { item: 'Bauschutt belastet', price: '€ 180,00 pro m³ (mind. 0,05 m³ / € 9,00)' },
  { item: 'Bodenaushub, Füllboden unbelastet', price: '€ 150,00 pro m³' },
  { item: 'Baumischabfall (z. B. Leichtbauplatten, Kunststofffenster)', price: '€ 150,00 pro m³' },
  { item: 'Gipskarton, Gipsabfall, Porenbeton', price: '€ 150,00 pro m³' },
  { item: 'Dachpappe', price: '€ 470,00 pro m³ (Teilmenge bis 0,05 m³ mind. € 25,00)' },
  { item: 'Dämmmaterial (in halbtransparenten KMF-Big-Bags)', price: '€ 150,00 pro m³' },
  { item: 'Asbestzement (in Big Bags)', price: '€ 255,00 pro m³' },
  { item: 'Stubben, Stammholz', price: '€ 60,00 pro m³' },
  { item: 'Pkw-Reifen', price: '€ 4,00 ohne Felge, € 8,00 mit Felge' },
];
const wzvAcc = A({
  'grof-restafval': '2 m³ gebührenfrei, danach € 35,00 pro m³', restafval: '€ 60,00 pro m³', tuinafval: '2 m³ gebührenfrei, danach € 10,00 pro m³ (ohne Stubben)',
  boomstronken: 'Stubben, Stammholz € 60,00 pro m³', hout: 'A I–III € 15,00 pro m³', 'c-hout': 'A IV € 35,00 pro m³',
  puin: 'unbelastet € 150,00 pro m³, belastet € 180,00 pro m³', grond: 'unbelastet € 150,00 pro m³', 'bouw-sloopafval': '€ 150,00 pro m³',
  gips: '€ 150,00 pro m³', dakleer: '€ 470,00 pro m³ (mind. € 25,00)', mineralwolle: '€ 150,00 pro m³, in halbtransparenten KMF-Big-Bags',
  asbest: '€ 255,00 pro m³, in Asbest-Big-Bags', metaal: 'kostenlos (ohne Drahtgeflecht)', papier: 'kostenlos', piepschuim: 'Styropor-Verpackungen',
  elektrisch: '', 'koel-vries': '', lampen: '', kca: 'bis 20 kg kostenlos', altolie: '', gasflessen: 'Metall-Gasflaschen',
  banden: 'Pkw-Reifen € 4,00 ohne Felge, € 8,00 mit Felge', kurk: '',
});
const wzvPriv = {
  fees, fees_year: 2026, fees_source_url: wzvFees, accepts: wzvAcc,
  limits: 'Max. 2 m³ pro Anlieferung; größere Mengen vorher telefonisch absprechen. Abrechnung je 0,1 m³.',
};
const summer = (h) => [{ label: 'März bis Oktober ("langer Donnerstag")', hours: h, period: { from: '03-01', to: '10-31' } }];
const std = H('mo-fr 08:00-17:00; sa 08:00-13:00');
const long = summer(H('mo-mi,fr 08:00-17:00; do 08:00-18:00; sa 08:00-13:00'));
const wzvNotes = ['Laut Preisliste Nettopreise in Euro.', 'E-Bike-Akkus werden nicht angenommen (Rücknahme beim Handel).'];
const nstUrl = 'https://www.betriebsamt-norderstedt.de/Abfall/Service/Wertstoffhof-Norderstedt/';
const nstFees = 'https://www.betriebsamt-norderstedt.de/media/custom/3268_361_1.PDF?1707123118=';
export default [
  L({ ...common, ...wzvPriv, city: 'Bad Segeberg', site: 'am-wasserwerk', name: 'Recyclinghof Bad Segeberg',
    address: 'Am Wasserwerk 3, 23795 Bad Segeberg', phone: '04551 909 264', hours: std, alt_hours: long,
    notes: ['Nachtspeicheröfen (asbesthaltig, staubdicht verpackt) nur hier, Preis auf Anfrage.', 'Verkauf von Kompost und Häckselgut.', ...wzvNotes] }),
  L({ ...common, ...wzvPriv, city: 'Schmalfeld', site: 'dammberg', name: 'Recyclinghof Schmalfeld',
    address: 'Dammberg, an der L 234, 24640 Schmalfeld', phone: '04191 5984', hours: std, alt_hours: long,
    notes: ['Verkauf von Kompost und Häckselgut.', ...wzvNotes] }),
  L({ ...common, ...wzvPriv, city: 'Tensfeld', site: 'damsdorf-tensfeld', name: 'Recyclinghof Damsdorf/Tensfeld',
    address: 'Tarbeker Landstraße 6, 23824 Tensfeld', phone: '04323 802600', hours: std, alt_hours: long,
    notes: ['Verkauf von Kompost und Häckselgut.', ...wzvNotes] }),
  L({ ...common, city: 'Norderstedt', site: 'oststrasse', name: 'Recyclinghof Norderstedt (WZV)',
    address: 'Oststraße 144, 22844 Norderstedt', phone: '040 5227452', hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    accepts: wzvAcc, none: ['fees', 'limits', 'exceptions', 'holidays'],
    notes: ['Die WZV-Preisliste für Privatkunden gilt nicht für Norderstedt; Preise vor Ort erfragen.', 'E-Bike-Akkus werden nicht angenommen (Rücknahme beim Handel).'] }),
  L({ kreis: '01060', city: 'Norderstedt', site: 'friedrich-ebert-strasse', name: 'Wertstoffhof Norderstedt',
    operator: 'Betriebsamt der Stadt Norderstedt', address: 'Friedrich-Ebert-Straße 76, 22848 Norderstedt',
    hours: H('mo 10:00-17:00; di-fr 09:00-16:00; sa 08:00-13:00'), appointment: 'none',
    access: 'Kostenfreie Leistungen nur für Norderstedter Privathaushalte: Personalausweis oder Reisepass mit Meldebestätigung mitbringen. Gewerbebetriebe nur gegen Entgelt und in haushaltsüblichen Mengen.',
    payment: 'Bar oder bevorzugt EC-Karte, Kreditkarte, Smartphone/Smartwatch',
    fees: [
      { item: 'Papier/Pappe, Altmetall, Kunststoff, Elektroaltgeräte, Kühlgeräte, Altkleider (Norderstedter Privathaushalte)', price: 'kostenlos' },
      { item: 'Sperrgut (Norderstedter Privathaushalte)', price: 'bis 2 m³ im Monat kostenlos' },
      { item: 'Sperriges, bündelbares Strauchwerk (Norderstedter Privathaushalte)', price: 'bis 2 m³ je Anlieferung kostenlos' },
      { item: 'Schadstoffe von Privatpersonen (haushaltsübliche Mengen, max. 10-kg-Gebinde)', price: 'kostenlos (sonst € 1,50 pro kg)' },
      { item: 'Grünabfall ohne Verunreinigungen, zerkleinert', price: '€ 2,00 pro 100 l' },
      { item: 'Restabfall', price: '€ 6,00 pro 100 l' },
      { item: 'Bauschutt, mineralisch', price: '€ 7,00 pro 100 l' },
      { item: 'Bau- und Abbruchabfälle, gemischt', price: '€ 16,00 pro 100 l' },
      { item: 'Gips, Gipskarton, Porenbeton', price: '€ 7,00 pro 100 l' },
      { item: 'Dachpappe', price: '€ 15,00 pro 100 l' },
      { item: 'Dämmmaterial (KMF), in Big Bags vom Betriebsamt', price: '€ 12,00 pro 100 l' },
      { item: 'Asbestzement, in Big Bags vom Betriebsamt', price: '€ 15,00 pro 100 l (bis 100 l kostenlos)' },
      { item: 'Holz A1–A3 (max. 2 m lang)', price: '€ 4,50 pro 100 l' },
      { item: 'Holz A4 (max. 2 m lang)', price: '€ 7,00 pro 100 l' },
      { item: 'Stubben, Stammholz', price: '€ 15,00 pro 500 l' },
      { item: 'Altreifen Pkw, Motorrad', price: '€ 5,00 pro Stück' },
      { item: 'Aktenvernichtung', price: '€ 15,00 pro 50 l' },
      { item: 'Umladeunterstützung', price: '€ 25,00 je angef. 0,25 Std.' },
    ],
    fees_source_url: nstFees,
    accepts: A({
      papier: 'kostenlos', metaal: 'kostenlos', 'harde-kunststof': 'Kunststoff, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', textiel: 'kostenlos',
      'grof-restafval': 'bis 2 m³ im Monat kostenlos', tuinafval: 'sperriges Strauchwerk bis 2 m³ kostenlos; sonst € 2,00 pro 100 l',
      boomstronken: '€ 15,00 pro 500 l', restafval: '€ 6,00 pro 100 l', puin: '€ 7,00 pro 100 l, nur mit Nachweis der Asbestfreiheit',
      'bouw-sloopafval': '€ 16,00 pro 100 l', gips: '€ 7,00 pro 100 l', dakleer: '€ 15,00 pro 100 l',
      mineralwolle: '€ 12,00 pro 100 l, in Big Bags vom Betriebsamt', asbest: '€ 15,00 pro 100 l (bis 100 l kostenlos), in Big Bags vom Betriebsamt',
      hout: 'A1–A3 € 4,50 pro 100 l', 'c-hout': 'A4 € 7,00 pro 100 l', banden: '€ 5,00 pro Stück', kca: 'haushaltsübliche Mengen kostenlos',
    }),
    accepts_source_url: nstFees,
    not_accepted: ['glas', 'grond'],
    limits: 'Bretter, Pfähle u. Ä. max. 2,50 m lang; Holz max. 2 m. Sperrgut max. 2 m³ im Monat. Asbest und KMF nur in beim Betriebsamt gekauften Big Bags (gegen Gebühr).',
    hazardous: true, phone: '040 - 535 95 800', holidays: 'closed',
    notes: ['Kein Altglas, kein Mutterboden, keine E-Bike-/Roller-Akkus über 500 g, keine Munition oder Feuerwerkskörper.',
      'Mineralischer Bauschutt seit 2026 nur mit schriftlichem Nachweis der Asbestfreiheit (Ausnahme: offensichtlich unbelasteter Bauschutt wie Dachziegel, Pflastersteine).',
      'Weniger Andrang Dienstag bis Donnerstag.'],
    hours_note: 'An gesetzlichen Feiertagen geschlossen. 2027 zusätzlich geschlossen: 2.1., 25./26.1., 27.3., 1./2.11., 24.12. und 31.12.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-25': 0, '2027-01-26': 0, '2027-03-27': 0, '2027-11-01': 0, '2027-11-02': 0, '2027-12-24': 0, '2027-12-31': 0 }),
    exceptions_source_url: nstUrl,
    verify: '[quelle] Gebühren nur aus dem Privatkunden-Faltblatt Stand 01/2024; neuere Preisliste nicht online, Nachtragssatzungen existieren.',
    source_url: nstUrl, checked_at: '2026-12-18' }),
];
