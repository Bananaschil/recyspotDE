import { H, X, L } from '../lib.mjs';
// Stadt Frankfurt (Oder): one Wertstoffhof, the Abfallentsorgungsanlage Seefichten - Wertstoffhof (page on the Frankfurter Dienstleistungsholding site).
const fdh = 'https://fdh-ffo.de/entsorgung/abfallbehandlung/wertstoffhof-seefichten/';
const city = 'https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/B%C3%BCrger-und-Unternehmensservice-A-Z/Ver%C3%A4nderte-Termine-der-Restabfall-und-Bioabfallentsorgung-zum-Jahresende-und-wechsel.php?ModID=255&FID=4071.27665.1';
const satzung = 'https://www.frankfurt-oder.de/PDF/Abfallentsorgungssatzung.PDF?ObjSvrID=2616&ObjID=2459&ObjLa=1&Ext=PDF&WTR=1&_ts=1743149942';
export default [
  L({ kreis: '12053', city: 'Frankfurt (Oder)', district: 'Seefichten', site: 'seefichten', name: 'Abfallentsorgungsanlage Seefichten - Wertstoffhof',
    operator: 'Stadt Frankfurt (Oder) / Frankfurter Dienstleistungsholding GmbH',
    address: 'Grubenstraße 10, 15234 Frankfurt (Oder)', phone: '0335 400 20 64',
    hours: H('mo-fr 07:00-16:00; sa 07:00-12:00'),
    alt_hours: [{ label: 'März bis November', hours: H('mo-fr 07:00-18:00; sa 07:00-12:00'), period: { from: '03-01', to: '11-30' } }],
    hours_note: 'Dezember bis Februar werktags nur bis 16 Uhr. 2027 außerdem geschlossen am Ostersamstag (27.03.), Heiligabend und Silvester.',
    appointment: 'unknown',
    fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen (Glas, Metall, Papier, Textilien, Batterien, Elektrogeräte, Leichtverpackungen, Kunststoffgegenstände, Grünabfall bis 1 m³)', price: 'kostenlos' }],
    fees_source_url: fdh,
    limits: 'Haushaltsübliche Mengen; Grünabfälle max. 1 m³.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: city,
    notes: [
      'Sperrmüll aus Haushalten über die Container im Eingangsbereich (laut Abfallentsorgungssatzung).',
      'Keine Annahme von Schadstoffen, Motoröl, PVC und Baustyropor; keine Küchen-/Bioabfälle.',
      'Photovoltaikmodule nur nach vorheriger Anmeldung.',
    ],
    source_url: fdh }),
];
