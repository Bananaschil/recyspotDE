import { A, H, L, X } from '../lib.mjs';
// Landkreis Tirschenreuth: one central Wertstoffsammelstelle at the Abfallwirtschaftszentrum (AWZ) Steinmühle.
// Round 8: accepts from awz-tir.de/wss subpages; 2027 closures from the Abfallwegweiser 2027 (calendar).
const aww2027 = 'https://www.awz-tir.de/fileadmin/user_upload_awz/Abfallwegweiser/2611_Abfallwegweiser-Landkreis-Tirschenreuth.pdf';
export default [
  L({
    kreis: '09377', city: 'Mitterteich', district: 'Steinmühle', site: 'steinmuehle',
    name: 'Wertstoffsammelstelle AWZ Steinmühle', operator: 'Landkreis Tirschenreuth (Abfallwirtschaftszentrum Steinmühle)',
    address: 'Steinmühle 33, 95666 Mitterteich',
    hours: H('mo-fr 08:00-11:45,12:30-15:45'),
    appointment: 'required_except',
    appointment_note: 'Telefonische Voranmeldung nur für Photovoltaikmodule, Nachtspeicheröfen und mehr als 15 Elektrogroßgeräte (09633 923193-22).',
    access: 'Für Privathaushalte im Landkreis (Mieter, Eigentümer oder beauftragte Dritte); bei jeder Anlieferung wird die Müllmarkennummer der Restmülltonne benötigt, kein Formular nötig.',
    fees: [{ item: 'Sperrmüll, Elektroaltgeräte und Wertstoffe aus Privathaushalten', price: 'kostenlos' }],
    accepts: A({
      'grof-restafval': 'kostenlos (Haushaltssperrmüll, selbst sortiert)',
      elektrisch: 'kostenlos',
      'koel-vries': 'kostenlos',
      zonnepanelen: 'nur nach telefonischer Anmeldung, Kontakte abgeklebt',
      metaal: '',
      papier: 'Presscontainer für saubere Kartonagen und Papier',
      piepschuim: 'Styropor aus Verpackungen',
      glas: '',
      textiel: '',
      batterijen: 'Akkupacks bis 500 g; E-Bike-Akkus max. 2 pro Haushalt',
      lampen: '',
      cartridges: 'Tonerkartuschen aus Laserdruckern',
      cd: 'nur lose, ohne Hülle',
    }),
    accepts_source_url: 'https://www.awz-tir.de/wss/weitere-sammelcontainer',
    not_accepted: ['restafval', 'bouw-sloopafval', 'tapijt', 'banden'],
    limits: 'Sperrmüll nur in haushaltsüblichen Mengen (keine Haushaltsauflösungen); Scherben nur Kleinmengen; Batterien/Akkupacks bis 500 g, E-Bike-Akkus max. 2 pro Haushalt; Nachtspeicheröfen nur staubdicht verpackt auf Palette.',
    phone: '09633 923193-20',
    exceptions: X({ '2027-12-24': 0, '2027-12-31': 0 }),
    exceptions_source_url: aww2027,
    none: ['payment', 'holidays'],
    notes: [
      'Sperrmüll selbst sortiert in die Container einlegen; mit Rest- oder Bauabfall vermischte Anlieferungen werden nicht angenommen.',
      'Selbst abladen, das Personal hilft nicht beim Abladen.',
      'Gemischte, brennbare Abfälle gebührenpflichtig an der benachbarten Müllumladestation (ZMS).',
      'Problemabfälle nur an den Sammelterminen des Umweltmobils (auch am AWZ Steinmühle; Termine im Abfallwegweiser).',
    ],
    source_url: 'https://www.awz-tir.de/wss',
    checked_at: '2026-12-18',
  }),
];
