import { H, X, L, A } from '../lib.mjs';
const birAcc = { hout: 'kostenpflichtig', 'c-hout': 'kostenpflichtig', textiel: 'kostenlos', 'bouw-sloopafval': 'kostenpflichtig', cd: 'kostenlos', elektrisch: 'kostenlos', pmd: 'Gelbe Säcke', metaal: 'kostenlos',
  papier: 'kostenlos', banden: 'kostenpflichtig (Pkw bis 80 cm)', restafval: 'kostenpflichtig', 'grof-restafval': 'im Rahmen der Freimengen kostenlos', cartridges: 'kostenlos' };
// AWB Nationalparklandkreis Birkenfeld: AWZ Reibertsbach plus three Saturday-only Abfall-/Wertstoffannahmestellen.
const B = 'https://www.awb-bir.de/Abfallbetrieb/(5)_Wertstoffh_oe_fe/';
const OZ = 'https://www.awb-bir.de/Abfallbetrieb/(2)_OE_ffnungszeiten/index.php';
const NEWS = 'https://www.awb-bir.de/Service/NEWS/index.php#schliesstage';
const PREIS = 'https://www.awb-bir.de/Daten/PDFs/Preisblatt_EGB_mbH.pdf';
const ACCESS = 'Für alle, die im Landkreis Birkenfeld Abfallgebühren zahlen; Personalausweis mitbringen. Für Anlieferung fremder Abfälle (z. B. von Nachbarn) ist eine Vollmacht nötig; alle anderen zahlen nach Preisblatt.';
const LAST = 'Letzte Einfahrt 15 Minuten vor Betriebsschluss.';
const small = (city, site, address, path, extra = {}) => L({
  kreis: '07134', city, site, name: `Abfall-/Wertstoffannahmestelle ${city}`, operator: 'AWB Nationalparklandkreis Birkenfeld', address,
  hours: H('sa 08:00-13:00'), hours_note: LAST, appointment: 'none', access: ACCESS,
  fees: [
    { item: 'Holz- und Restsperrabfall', price: 'im Rahmen der Freimengen kostenlos' },
    { item: 'Altholz, Baustellenabfälle, Restabfall, Pkw-Altreifen (max. 4)', price: 'kostenpflichtig (Preisblatt)' },
    { item: 'Papier, Metall, Elektrogeräte, Textilien, CDs, Toner, Gelbe Säcke', price: 'kostenlos' },
  ],
  fees_source_url: PREIS,
  limits: 'Bauschutt nur aus Privathaushalten und unter 100 kg.',
  payment: 'Bar oder Karte.',
  exceptions: X({ '2027-01-02': 0 }), exceptions_source_url: NEWS,
  notes: [
    'Nicht angenommen: Asbest, Dämmwolle (KMF), Bioabfall, Grüngut, Kfz-Teile, Problemabfälle, Holz- und Alufenster/-türen mit Glas.',
    'Ausgabe von Gelben Säcken und Bioabfalltüten; Verkauf amtlicher Restabfallsäcke.',
  ],
  accepts: A({ ...birAcc, puin: 'unter 100 kg, nur privat', banden: 'kostenpflichtig, max. 4 Pkw-Reifen' }),
  not_accepted: ['asbest', 'mineralwolle', 'gft', 'tuinafval', 'kca'],
  phone: '06782 15-9850', source_url: B + path + '/index.php', checked_at: '2026-12-18', ...extra,
});
export default [
  L({
    kreis: '07134', city: 'Reichenbach', district: 'Reibertsbach', site: 'awz-reibertsbach', name: 'Abfallwirtschaftszentrum (AWZ) Reibertsbach',
    operator: 'AWB Nationalparklandkreis Birkenfeld', address: 'An der L176 nahe Reichenbach bei Baumholder',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), hours_note: LAST,
    appointment: 'none', appointment_note: 'Anlieferungen i. d. R. ohne Anmeldung; nur für asbesthaltige Baustoffe Termin buchen.',
    access: ACCESS + ' Auch Gewerbe.',
    fees: [
      { item: 'Bauschutt bis 1,3 t, Flachglas, Holz- und Restsperrabfall', price: 'im Rahmen der Freimengen kostenlos' },
      { item: 'Altholz, Asbest, Baustellenabfälle, Baustyropor, Fenster/Türen, Gipskarton, Dämmwolle, Altreifen, Restabfall', price: 'kostenpflichtig (Preisblatt)' },
      { item: 'Papier, Metall, Elektrogeräte, Textilien, CDs, Toner, Gelbe Säcke', price: 'kostenlos' },
    ],
    fees_source_url: PREIS,
    payment: 'Beträge bis 50 Euro bar oder mit Karte vor Ort, darüber Rechnung möglich.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: NEWS,
    notes: [
      'Asbest und Dämmwolle (KMF) nur in speziellen Kunststoffsäcken (vor Ort erhältlich).',
      'Nicht angenommen: Bioabfall, Grüngut, Kfz-Teile, Problemabfälle.',
      'Keine Abkippmöglichkeit; Helfer zum Entladen mitbringen.',
    ],
    accepts: A({ ...birAcc, asbest: 'kostenpflichtig, nur in speziellen Säcken', puin: 'bis 1,3 t im Rahmen der Freimengen kostenlos', piepschuim: 'Baustyropor, kostenpflichtig', vlakglas: 'im Rahmen der Freimengen kostenlos', gips: 'kostenpflichtig', mineralwolle: 'kostenpflichtig, nur in speziellen Säcken' }),
    not_accepted: ['gft', 'tuinafval', 'kca', 'altolie'],
    phone: '06782 15-9850', source_url: B + 'AWZ_Reibertsbach/index.php', checked_at: '2026-12-18',
  }),
  small('Hoppstädten-Weiersbach', 'annahmestelle', 'Harald-Fissler-Straße 8, 55768 Hoppstädten-Weiersbach', 'Hoppst_ae_dten-Weiersbach', { district: 'Gewerbegebiet' }),
  small('Idar-Oberstein', 'almerich', 'Hauptstraße 539 A, 55743 Idar-Oberstein', 'Idar-Oberstein', { district: 'Almerich' }),
  small('Rhaunen', 'annahmestelle', 'Im Weiersweiler 21, 55624 Rhaunen', 'Rhaunen', { district: 'Gewerbegebiet' }),
];
