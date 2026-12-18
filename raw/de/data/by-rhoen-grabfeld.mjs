import { H, L, R, A } from '../lib.mjs';
// Landkreis Rhön-Grabfeld: Kommunalunternehmen des Landkreises Rhön-Grabfeld (AöR), abfallinfo-rhoen-grabfeld.de.
// Wertstoffzentrum Bad Neustadt-Brendlorenzen, Umladestation Herbstadt and four Wertstoffhöfe that open only on listed dates
// (13:30–16:30); those four have no weekly hours: their dates are a `dates` rule (only dates from the PDFs, from 16.12.2026).
const base = 'http://abfallinfo-rhoen-grabfeld.de/standorte/oeffnungszeiten/';
const wshPage = base + 'wertstoffhoefe';
const dates27 = 'http://abfallinfo-rhoen-grabfeld.de/fileadmin/user_upload/abfallwirtschaft/Standorte_Oeffnungszeiten/Wertstoffzentrum_Gebuehrenverwaltung/%C3%96ffnungszeiten_Wertstoffh%C3%B6fe_2027.pdf';
// 2026 dates (Dec. 2026 entries): http://abfallinfo-rhoen-grabfeld.de/fileadmin/user_upload/abfallwirtschaft/Standorte_Oeffnungszeiten/Wertstoffhoefe/%C3%96ffnungszeiten_Wertstoffh%C3%B6fe_2026.pdf
const OP = 'Kommunalunternehmen des Landkreises Rhön-Grabfeld (AöR)';
const WSH_FEES = [
  { item: 'Altmetall/Schrott, Elektrogeräte jeder Größe, Kühlgeräte, Problemmüll, Kunststoffe PE/PP, Sperrmüll (Kleinmengen bis max. Pkw-Anhänger)', price: 'kostenlos' },
  { item: 'Altholz, Restmüll', price: 'kostenpflichtig' },
];
const NONE = ['payment', 'exceptions', 'holidays'];
const accHof = (ostheim) => A({
  metaal: 'Altmetall, Schrott', elektrisch: 'jeder Größe, haushaltsübliche Mengen', 'koel-vries': '', kca: 'Problemmüll in haushaltsüblichen Mengen', 'harde-kunststof': 'Kunststoffe PE und PP',
  'grof-restafval': 'Kleinmengen bis Pkw-Anhänger, kostenlos', hout: 'kostenpflichtig', restafval: 'kostenpflichtig', ...(ostheim ? { puin: 'mineralisch, bis 100 kg, kostenpflichtig' } : {}),
});
// D(2027, '07.01. 13.01.') -> ['2027-01-07', '2027-01-13']
const D = (y, s) => s.trim().split(/\s+/).map((d) => `${y}-${d.slice(3, 5)}-${d.slice(0, 2)}`);
const hof = (city, site, address, dates, extra = {}) => L({
  kreis: '09673', city, site, name: `Wertstoffhof ${city}`, operator: OP, address,
  hours: H(''), rules: [R('13:30-16:30', { dates })], appointment: 'none',
  hours_note: 'Kein fester Wochenrhythmus: geöffnet nur an einzelnen Terminen (Terminliste des Kommunalunternehmens), jeweils 13:30–16:30 Uhr.',
  limits: 'Anlieferungen nur bis 100 kg; Problemabfälle und Elektrogeräte nur in haushaltsüblichen Mengen.',
  fees: WSH_FEES, fees_source_url: wshPage, hazardous: true, phone: '09771 63690-13',
  accepts: accHof(false), accepts_source_url: wshPage, not_accepted: ['puin'], none: NONE,
  access: 'Für Bürgerinnen und Bürger des Landkreises Rhön-Grabfeld; Gewerbe in größeren Mengen nur nach Voranmeldung.',
  notes: ['Gewerbliche Abfälle in größeren Mengen nur nach Voranmeldung (Kundenberatung 09771 63690-13).'],
  source_url: dates27, checked_at: '2026-12-18', ...extra,
});
export default [
  L({
    kreis: '09673', city: 'Bad Neustadt a. d. Saale', district: 'Brendlorenzen', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Bad Neustadt-Brendlorenzen',
    operator: OP, address: 'Am Aspen 1, 97616 Bad Neustadt a. d. Saale', phone: '09771 63690-13', appointment: 'none',
    hours: H('di-fr 10:00-12:00,13:00-17:00'),
    rules: [R('09:00-12:00', { dates: [...D(2026, '19.12.'), ...D(2027, '09.01. 23.01. 06.02. 20.02. 06.03. 20.03. 03.04. 17.04. 15.05. 29.05. 12.06. 26.06. 10.07. 24.07. 07.08. 21.08. 04.09. 18.09. 02.10. 16.10. 30.10. 13.11. 27.11. 11.12.')], label: 'Samstagstermine' })],
    hours_note: 'Zusätzlich an einzelnen Samstagen 9:00–12:00 Uhr (Samstagstermine als PDF auf der Seite).',
    hazardous: true,
    fees: [
      { item: 'Altmetall, Papier/Kartonagen, Altmedikamente, Batterien, Elektrogeräte, Gelbe-Tonne-Verpackungen, Grüngut, Hohlglas, Kabel, Kühlgeräte, Kunststoffe PE/PP, Problemmüll', price: 'kostenlos' },
      { item: 'Sperrmüll bis 6 m³', price: 'kostenlos' },
      { item: 'Altholz, Altöl, Bauschutt mineralisch, Fenster mit Glas, Flachglas, Folien, Mineralfaserabfälle, ölverschmierte Betriebsmittel, Restmüll', price: 'kostenpflichtig' },
    ],
    fees_source_url: base + 'wertstoffzentrum/gebuehrenverwaltung', accepts_source_url: base + 'wertstoffzentrum/gebuehrenverwaltung', none: NONE,
    limits: 'Sperrmüll bis 6 m³ kostenlos; ölverschmutzte Betriebsmittel nur in haushaltsüblicher Menge.', access: 'Für Bürgerinnen und Bürger sowie Betriebe des Landkreises Rhön-Grabfeld.',
    accepts: A({
      metaal: 'Altmetall, Schrott, Kabelabfälle', papier: '', batterijen: '', elektrisch: 'jeder Größe', 'koel-vries': '', pmd: 'Gelbe-Tonne-Verpackungen', tuinafval: 'Grüngut, auch astiges Material', glas: 'Hohlglas',
      'harde-kunststof': 'Kunststoffe PE und PP', kca: 'Problemmüll, Altmedikamente', 'grof-restafval': 'bis 6 m³ kostenlos', hout: 'kostenpflichtig', altolie: 'kostenpflichtig; Ölfilter und Öllappen kostenlos',
      puin: 'mineralisch, kostenpflichtig', vlakglas: 'Flachglas und Fenster mit Glas, kostenpflichtig', folie: 'kostenpflichtig', mineralwolle: 'kostenpflichtig', restafval: 'kostenpflichtig',
    }),
    source_url: base + 'wertstoffzentrum/gebuehrenverwaltung', checked_at: '2026-12-18',
  }),
  L({
    kreis: '09673', city: 'Herbstadt', site: 'umladestation', name: 'Umladestation Herbstadt', operator: OP,
    address: 'Am Gest 1, 97633 Herbstadt', phone: '09761 6729', appointment: 'none',
    hours: H('mo-fr 08:45-12:00,13:00-16:45'), hours_note: 'Samstag geschlossen.',
    fees: [
      { item: 'Pkw-Kofferraum bis max. 100 kg (Restmüll, Bauschutt)', price: '€ 5,00' },
      { item: 'Gemischte Siedlungsabfälle (Restmüll) je 100 kg', price: '€ 20,50' },
      { item: 'Bauschutt mineralisch / gipshaltig je 100 kg', price: '€ 9,00 / € 14,50' },
      { item: 'Holzfenster / Kunststofffenster je 100 kg', price: '€ 13,00 / € 20,50' },
      { item: 'Altholz A1–A3 je 100 kg', price: '€ 10,00' },
      { item: 'Altholz A4 je 100 kg', price: '€ 13,00' },
      { item: 'Dämmwolle je 100 kg', price: '€ 21,00' },
      { item: 'Asbest je 100 kg (nur im Big-Bag)', price: '€ 15,00' },
    ],
    fees_source_url: base + 'umladestadion-herbstadt',
    notes: ['Annahme von Restmüll, Sperrmüll, Altholz, Bauschutt, Fenstern, Dämmwolle und Asbest gegen Gebühr.'],
    accepts: A({ restafval: '€ 20,50 je 100 kg', 'grof-restafval': '', puin: '€ 9,00 je 100 kg', gips: 'gipshaltiger Bauschutt € 14,50 je 100 kg', hout: 'A1–A3 € 10,00 je 100 kg', 'c-hout': 'A4 € 13,00 je 100 kg', mineralwolle: 'Dämmwolle € 21,00 je 100 kg', asbest: 'nur im Big-Bag, € 15,00 je 100 kg', pmd: 'Gelber Sack' }),
    accepts_source_url: base + 'umladestadion-herbstadt', none: [...NONE, 'access'], limits: 'Pkw-Kofferraum bis 100 kg pauschal € 5,00; darüber nach Gewicht.',
    source_url: base + 'umladestadion-herbstadt', checked_at: '2026-12-18',
  }),
  hof('Bad Königshofen i. Gr.', 'industriestrasse', 'Industriestr. 27, 97631 Bad Königshofen i. Gr.',
    [...D(2026, '17.12. 23.12.'), ...D(2027, '07.01. 13.01. 21.01. 27.01. 04.02. 10.02. 18.02. 24.02. 04.03. 10.03. 18.03. 24.03. 01.04. 14.04. 15.04. 28.04. 12.05. 20.05. 26.05. 03.06. 09.06. 17.06. 23.06. 01.07. 14.07. 15.07. 28.07. 05.08. 11.08. 19.08. 25.08. 02.09. 08.09. 16.09. 22.09. 07.10. 13.10. 21.10. 27.10. 04.11. 10.11. 18.11. 24.11. 02.12. 08.12. 16.12. 22.12.')]),
  hof('Mellrichstadt', 'lohstrasse', 'Lohstr. 4-6, 97638 Mellrichstadt',
    D(2027, '05.01. 19.01. 28.01. 02.02. 16.02. 25.02. 02.03. 16.03. 25.03. 06.04. 20.04. 22.04. 04.05. 18.05. 01.06. 15.06. 24.06. 06.07. 20.07. 22.07. 03.08. 17.08. 26.08. 07.09. 21.09. 23.09. 05.10. 19.10. 28.10. 02.11. 16.11. 25.11. 07.12. 21.12. 23.12.')),
  hof('Bischofsheim i. d. Rhön', 'querenteichstrasse', 'Querenteichstraße, 97653 Bischofsheim i.d.Rhön',
    [...D(2026, '16.12.'), ...D(2027, '20.01. 03.02. 17.02. 03.03. 17.03. 07.04. 21.04. 05.05. 19.05. 02.06. 16.06. 07.07. 21.07. 04.08. 18.08. 01.09. 15.09. 06.10. 20.10. 03.11. 17.11. 01.12. 15.12.')]),
  hof('Ostheim v. d. Rhön', 'bauhof', 'Unter der Stadt (Bauhof), 97645 Ostheim v.d.Rhön',
    [...D(2026, '22.12.'), ...D(2027, '12.01. 26.01. 09.02. 23.02. 09.03. 23.03. 13.04. 27.04. 11.05. 25.05. 08.06. 22.06. 13.07. 27.07. 10.08. 24.08. 14.09. 28.09. 12.10. 26.10. 09.11. 23.11. 14.12. 28.12.')],
    { fees: [...WSH_FEES, { item: 'Bauschutt mineralisch (nur hier, bis 100 kg)', price: 'kostenpflichtig' }], accepts: accHof(true), not_accepted: undefined }),
];
