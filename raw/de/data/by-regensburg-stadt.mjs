import { A, H, L, X } from '../lib.mjs';
const src = 'https://www.regensburg.de/leben/umwelt/abfall-und-recycling/recyclinghof';
const bo = 'https://www.regensburg.de/fm/121/recyclinghof-benutzerordnung.pdf';
export default [
  L({
    kreis: '09362', city: 'Regensburg', site: 'recyclinghof', name: 'Städtischer Recyclinghof Regensburg',
    operator: 'Stadt Regensburg, Amt für Kreislaufwirtschaft, Stadtreinigung und Flottenmanagement',
    address: 'Markomannenstraße 3, 93053 Regensburg',
    hours: H('di-fr 08:00-12:00,13:00-17:30; sa 09:00-13:00'),
    hours_note: 'Einfahrt nur bis 11:45 und 17:15 Uhr (Samstag bis 12:45 Uhr); danach schließt der Entladebereich und das Gelände muss verlassen werden.',
    appointment: 'none',
    access: 'Für Bürgerinnen und Bürger der Stadt Regensburg, nur haushaltsübliche Mengen; Kinder unter 14 Jahren nur in Begleitung Erziehungsberechtigter. Anlieferungen mit gewerblichen Fahrzeugen sind entgeltpflichtig.',
    phone: '0941 507-1709',
    hazardous: true,
    accepts: A({
      'grof-restafval': 'kostenlos (Möbel, Haushaltsgegenstände)', matrassen: 'kostenlos (als Sperrmüll)', tapijt: 'kostenlos (als Sperrmüll)',
      restafval: '€ 5,50 pro 100 l',
      puin: '€ 5,00 pro Anlieferung, nur reiner Bauschutt bis ca. 250 l',
      gips: '€ 9,00 pro Anlieferung, Gipskarton und Leichtbetonsteine bis ca. 250 l',
      papier: '', pmd: 'kostenlos (Kunststoffverpackungen, Dosen, Aluminium, Getränkeverbundkartons)', folie: 'nur saubere Folien',
      piepschuim: 'nur sauberes Verpackungs-Styropor, keine Dämmplatten', glas: '',
      'harde-kunststof': 'große Kunststoffteile (z. B. Gartenstühle, Wäschekörbe)', tuinafval: '', metaal: '', textiel: '', kurk: '', cd: '',
      frituurvet: '', elektrisch: '', 'koel-vries': '', lampen: '', zonnepanelen: '', cartridges: '',
      kca: 'kostenlos, nur haushaltsübliche Mengen', batterijen: 'Gerätebatterien und Akkus',
      kringloop: 'Flohmarkthalle (Annahme Mi–Fr 9:00–11:30 und 13:30–15:00 Uhr)',
    }),
    not_accepted: ['banden', 'altolie', 'gasflessen', 'c-hout', 'hout', 'asbest', 'mineralwolle'],
    fees: [
      { item: 'Sperrmüll, Problemmüll, Wertstoffe (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Restmüll', price: '5,50 € pro 100 l' },
      { item: 'Fenster- und Türstöcke (kein A IV-Holz)', price: 'Restmüllgebühr' },
      { item: 'Bauschutt (bis ca. 250 l)', price: '5,00 € pro Anlieferung' },
      { item: 'Gipskartonplatten, Leichtbetonsteine (bis ca. 250 l)', price: '9,00 € pro Anlieferung' },
    ],
    fees_source_url: src,
    limits: 'Bauschutt und Gipskarton nur in Kleinmengen bis ca. 250 l (Pkw-Kofferraum); Problemmüll und Wertstoffe nur in haushaltsüblichen Mengen.',
    payment: 'Gebühren bar beim Aufsichtspersonal',
    exceptions: X({ '2026-12-11': '12:00', '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: src,
    notes: ['Flohmarkt des Recyclinghofs: Mittwoch bis Freitag 9:00–11:30 und 13:30–15:00 Uhr.', 'Nicht angenommen: Altreifen, Altöl, Gasflaschen, Feuerlöscher, Autobatterien, A IV-Holz, Holz- und Kunststoffreste, Asbest, Mineralwolle, Nachtspeicheröfen, Dämmplatten, Bodenbeläge.', 'Haushaltsgroßgeräte können nach Terminvereinbarung kostenlos abgeholt werden (Tel. 0941 507-2705).'],
    none: ['holidays'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
