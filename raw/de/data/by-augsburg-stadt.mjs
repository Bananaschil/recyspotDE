import { H, X, L } from '../lib.mjs';
const base = 'https://aws.augsburg.de/abfallentsorgung-wertstoffsammlung/wertstoff-servicepunkte/';
const hoursSrc = 'https://aws.augsburg.de/fileadmin/user_upload/Infoblaetter/Kundeninformation_2026.pdf';
const xmas = 'https://aws.augsburg.de/aktuelles-termine/detail?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=283&cHash=cf4c23fe5ecd0479b945545b889b7503';
const common = {
  kreis: '09761', city: 'Augsburg', operator: 'Abfallwirtschafts- und Stadtreinigungsbetrieb Augsburg (AWS)', appointment: 'none',
  hours: H('di-mi 08:00-12:00,13:00-15:00; do 08:00-12:00,13:00-18:00; fr-sa 08:00-12:00,13:00-15:00'),
  hours_note: 'Letzte Zufahrt 15 Minuten vor der Mittagspause und vor Betriebsende.',
  access: 'Nur für Gebührenzahler der Stadt Augsburg; Nachweis mitbringen (Personalausweis, Abfallgebührenbescheid oder Nebenkostenabrechnung). Bei abweichender Adresse von Anlieferer und Abfallerzeuger unterschriebener Anlieferschein nötig.',
  fees: [{ item: 'Wertstoffe, Sperrmüll und Grüngut', price: 'kostenlos' }],
  fees_source_url: base + 'uebersicht',
  limits: 'Haushaltsübliche Mengen; Fahrzeuge bis 3,5 t zulässiges Gesamtgewicht.',
  notes: ['Nicht angenommen: Bauschutt, Fenster/Türen mit Glas, A-IV-Holz, Dachpappe, Gasflaschen, Restmüll, Altöl, Asbest.'],
  phone: '0821 324 4884',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: xmas,
};
export default [
  L({ ...common, site: 'holzweg', district: 'Oberhausen', name: 'Wertstoff- & Servicepunkt Holzweg', address: 'Holzweg 32, 86156 Augsburg',
    exceptions: X({ '2026-12-10': '15:00', '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
    source_url: base + 'holzweg' }),
  L({ ...common, site: 'johannes-haag-strasse', name: 'Wertstoff- & Servicepunkt Johannes-Haag-Straße', address: 'Johannes-Haag-Straße 29, 86153 Augsburg', source_url: base + 'johannes-haag-strasse' }),
  L({ ...common, site: 'unterer-talweg', district: 'Haunstetten', name: 'Wertstoff- & Servicepunkt Unterer Talweg', address: 'Unterer Talweg 89, 86179 Augsburg', source_url: base + 'unterer-talweg' }),
  L({ ...common, site: 'oberer-auweg', name: 'Wertstoff- & Servicepunkt Deponie Augsburg-Nord', address: 'Oberer Auweg 11, 86169 Augsburg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 09:00-12:00'),
    access: common.access + ' Bürger des Landkreises Augsburg dürfen hier (nur hier) Wertstoffe anliefern, aber kein Grüngut.',
    serves: ['09772'],
    notes: [...common.notes, 'Zufahrt über Gersthofer Straße.', 'Nachtspeicherheizgeräte (unzerlegt, luftdicht verpackt) nur hier.', 'Speiseöl wird angenommen.'],
    source_url: base + 'oberer-auweg' }),
];
