import { A, H, L, X } from '../lib.mjs';
const info = 'https://www.kaufbeuren.de/PortalData/17/Resources/pdf/Infoblatt_zur_Hoehe_der_Abfallentsorgungsgebuehr.pdf';
const broschuere = 'https://www.kaufbeuren.de/PortalData/17/Resources/pdf/sonstiges/Abfallbroschuere.pdf';
const post = 'https://www.kaufbeuren.de/PortalData/17/Resources/wirtschaft/pdf/Rathaus-Post_Abfallplaner_2026.pdf';
// Stadt Kaufbeuren: Wertstoffzentrum Kaufbeuren (WZK), the city's single central facility since 24.06.2024.
const opening = 'https://www.kaufbeuren.de/desktopdefault.aspx/tabid-1838/3034_read-24903/';
const holidays = 'https://www.kaufbeuren.de/desktopdefault.aspx/tabid-1955/2400_read-26614/';
export default [
  L({
    kreis: '09762', city: 'Kaufbeuren', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Kaufbeuren (WZK)',
    operator: 'Stadt Kaufbeuren', address: 'Buronstraße 86, 87600 Kaufbeuren', phone: '08341 437-513',
    hours: H('mo-do 09:00-16:30; fr 09:00-18:00; sa 09:00-14:30'), appointment: 'none',
    hours_note: 'An Heiligabend 8–12 Uhr geöffnet, am 31.12. geschlossen.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': 0 }),
    exceptions_source_url: holidays,
    notes: ['Zentrale Entsorgungseinrichtung auf dem Gelände der Kläranlage: alle Wertstoffe von Altglas bis Zeitungen an einem Standort.', 'Presscontainer für Großkartonagen und größere Styroporteile.'],
    access: 'Für Bürgerinnen und Bürger der Stadt Kaufbeuren. Gewerbliche Anlieferer und Anlieferer mit zweifelhafter Abfallherkunft (z. B. auswärtiges Kennzeichen) müssen eine Herkunftserklärung abgeben.',
    accepts: A({
      papier: '', glas: '', pmd: 'Gelbe Säcke', metaal: '', hout: 'Altholz A I–A III', 'c-hout': 'lackiertes und imprägniertes Altholz', 'grof-restafval': 'kostenfrei',
      'harde-kunststof': 'PP und PE, keine Verpackungen', vlakglas: 'ohne Rahmen', elektrisch: 'kostenfrei', 'koel-vries': '', lampen: '', batterijen: 'Akkus bis 500 g kostenfrei; auch Autobatterien',
      zonnepanelen: '', tuinafval: 'Grüngut, Äste bis 15 cm', restafval: '€ 0,43 pro kg (thermisch verwertbar)', puin: '€ 0,41 pro kg (inert); bis 10 Liter gebührenfrei',
      gips: 'Rigips, € 0,41 pro kg', mineralwolle: '€ 0,65 pro kg, staubdicht verpackt', asbest: 'kostenpflichtig, staubdicht verpackt',
      kca: 'nur beim Giftmobil am WZK (letzter Samstag im Monat, 09:30–13:00 Uhr)',
    }),
    accepts_source_url: broschuere,
    fees: [
      { item: 'Thermisch verwertbares Material (z. B. Restmüll)', price: '€ 0,43 pro kg' },
      { item: 'Sonstiges inertes Material (z. B. Bauschutt, Rigips)', price: '€ 0,41 pro kg' },
      { item: 'Künstliche Mineralfaserabfälle', price: '€ 0,65 pro kg' },
      { item: 'Mindestgebühr', price: '€ 20,00' },
      { item: 'Sperrmüll, Elektro-Altgeräte, Wertstoffe', price: 'kostenfrei' },
    ],
    fees_source_url: info,
    payment: 'Kostenpflichtige Abfälle bar oder mit EC-Karte.',
    hazardous: true,
    none: ['limits', 'holidays'],
    source_url: opening, checked_at: '2026-12-18',
  }),
];
