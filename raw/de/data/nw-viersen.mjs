import { H, X, L, A } from '../lib.mjs';
// Kreis Viersen: Abfallbetrieb des Kreises runs 3 Höfe for all residents; Brüggen, Grefrath, Kempen, Tönisvorst, Willich have own Höfe.
const k = '05166';
const src = 'https://www.abfallbetrieb-kreis-viersen.de/entsorgungsstandorte/wertstoffhoefe';
const press = 'https://www.presse-service.de/data.aspx/static/1234752.html';
// Feiertagsschließungen laut Pressemeldung des Kreises vom 16.12.2026; Rosenmontag 2027 aus der Regel "an Rosenmontag geschlossen".
const kreisX = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-02-08': 0 });
const k27 = (a, b) => `€ ${a} bis 0,5 m³; ab 0,5 m³ € ${b} je angefangenen m³`;
const free27 = { textiel: 'kostenfrei', glas: 'Verpackungsglas, kostenfrei', batterijen: 'aus Elektrogeräten kostenfrei; Starterbatterien € 10 (max. 2 Stück)', cartridges: 'kostenfrei',
  elektrisch: 'haushaltsübliche Mengen kostenfrei, größere Mengen nach Voranmeldung', 'koel-vries': 'kostenfrei', lampen: 'kostenfrei', pmd: 'Gelber Sack, kostenfrei', metaal: 'kostenfrei', papier: 'kostenfrei',
  frituurvet: 'pflanzlich, kostenfrei', kca: 'nur an bestimmten Terminen, kostenfrei', altolie: 'nur an Schadstoffterminen, € 2 pro Liter, max. 10 Liter', banden: 'Pkw/Motorrad € 10 pro Stück',
  tuinafval: k27(5, 10), hout: 'A I–III ' + k27(5, 10), 'grof-restafval': k27(10, 20), 'c-hout': 'A IV ' + k27(30, 60), restafval: 'inkl. Dispersionsfarbe ' + k27(30, 60) };
const fees27 = [
  { item: 'Altkleider, Altglas, Batterien aus Elektrogeräten, Druckerpatronen, Elektrogeräte, Lampen, Gelber Sack, Metalle, Papier, Speiseöl/-fett, Schadstoffe (außer Altöl)', price: 'kostenfrei' },
  { item: 'Altöl (max. 10 Liter)', price: '€ 2 pro Liter' }, { item: 'Starterbatterien (max. 2 Stück)', price: '€ 10' }, { item: 'Altreifen Pkw/Motorrad', price: '€ 10 pro Stück' },
  { item: 'Grünschnitt, Altholz A I–III', price: k27(5, 10) }, { item: 'Sperrmüll', price: k27(10, 20) },
  { item: 'Bauschutt mit Störstoffen, Altholz A IV, Restabfall', price: k27(30, 60) },
];
const holX = X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 });
const kreis = { kreis: k, operator: 'Abfallbetrieb des Kreises Viersen', appointment: 'none', source_url: src, checked_at: '2026-12-18',
  access: 'Für alle Einwohner des Kreises Viersen; nur Abfälle aus Privathaushalten in haushaltsüblichen Mengen.', holidays: 'closed',
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Geschlossen an Feiertagen, Rosenmontag, 24.12. und 31.12.',
  exceptions: kreisX, exceptions_source_url: press, fees_source_url: src };
const willich = 'https://www.stadt-willich.de/service/dienstleistungen/abfall-wertstoffhof';
const gem = { kreis: k, appointment: 'none', source_url: src, checked_at: '2026-12-18', holidays: 'closed',
  access: 'Wertstoffhof der Kommune für die eigenen Einwohner; nur Abfälle aus Privathaushalten.',
  exceptions: holX, exceptions_source_url: src };
export default [
  L({ ...kreis, city: 'Nettetal', site: 'zillessen-allee', name: 'Wertstoffhof Nettetal im WLZ', address: 'Zillessen-Allee 5, 41334 Nettetal', phone: '02162 39-1212',
    hours: H('mo-fr 07:00-17:00; sa 07:30-13:00'), payment: 'Nur bargeldlose Zahlung', hazardous: true,
    hours_note: 'Ab 4. Januar 2027 Montag bis Freitag 7:00–17:00 Uhr, Samstag 7:30–13:00 Uhr (letzter Einlass 15 Minuten vorher); bis Ende 2026 montags geschlossen und Di–Fr ab 9:00 Uhr. An Feiertagen, Rosenmontag, 24.12. und 31.12. geschlossen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-02-08': 0 }),
    limits: 'Ab 2027 max. 5 m³ je Anlieferung, nur Fahrzeuge bis 3,5 t Gesamtgewicht.',
    fees: fees27, fees_year: 2027,
    accepts: A({ ...free27, cd: 'kostenfrei', 'harde-kunststof': 'kostenfrei', kurk: 'kostenfrei', puin: 'mineralisch ohne Störstoffe ' + k27(10, 20) + '; mit Störstoffen ' + k27(30, 60), gips: 'Rigips ' + k27(30, 60) }),
    not_accepted: ['zonnepanelen'],
    notes: ['Schadstoffabgabe nur an festen Terminen.', 'Ab 2027 neue Gebührenstaffel (Kleinmenge bis 0,5 m³ und je angefangenen m³).'] }),
  L({ ...kreis, city: 'Schwalmtal', district: 'Waldniel', site: 'huehnerkamp', name: 'Wertstoffhof Schwalmtal', address: 'Hühnerkamp 5, 41366 Schwalmtal-Waldniel', phone: '02163 9873451',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'), hazardous: false,
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-02-08': 0 }),
    fees: [{ item: 'Elektrogeräte, Papier/Pappe, Altglas, Altkleider', price: 'kostenfrei' }], fees_year: 2027,
    accepts: A({ elektrisch: 'haushaltsübliche Mengen, kostenfrei (keine Kühlgeräte, Lampen, PV-Module, Rauchmelder)', papier: 'kostenfrei', glas: 'Verpackungsglas, kostenfrei', textiel: 'kostenfrei' }),
    not_accepted: ['koel-vries', 'lampen', 'zonnepanelen'],
    limits: 'Nur haushaltsübliche Mengen; Fahrzeuge bis 3,5 t Gesamtgewicht.', none: ['payment'],
    notes: ['Ab 2027 nennt der Kreis hier nur noch Elektrogeräte, Papier, Altglas und Altkleider; Grünschnitt und Sperrmüll (2026 noch kostenfrei) stehen nicht mehr in der Liste.'] }),
  L({ ...kreis, city: 'Viersen', district: 'Süchteln', site: 'hindenburgstrasse', name: 'Wertstoffhof Viersen', address: 'Hindenburgstraße 160, 41749 Viersen-Süchteln', phone: '02162 10324-15',
    hours: H('mo-fr 07:00-17:00; sa 07:30-13:00'), hazardous: true, payment: 'Nur bargeldlose Zahlung (ab 2027)',
    limits: 'Ab 2027 max. 3 m³ je Anlieferung, nur Fahrzeuge bis 3,5 t Gesamtgewicht.',
    fees: [...fees27, { item: 'Dämmmaterial/KMF (in festen, durchsichtigen Säcken)', price: k27(30, 60) }], fees_year: 2027,
    accepts: A({ ...free27, puin: 'mineralisch mit Störstoffen ' + k27(30, 60), mineralwolle: 'in festen, durchsichtigen, zugeschnürten Säcken; ' + k27(30, 60) }),
    not_accepted: ['zonnepanelen'],
    notes: ['Mit Kompostierungsanlage auf dem Gelände.', 'Ab 2027 neue Gebührenstaffel (Kleinmenge bis 0,5 m³ und je angefangenen m³).'] }),
  L({ ...gem, city: 'Brüggen', district: 'Bracht', site: 'stiegstrasse', name: 'Wertstoffhof Brüggen', operator: 'Burggemeinde Brüggen', address: 'Stiegstraße 72, 41379 Brüggen-Bracht',
    hours: H('mo-fr 08:30-17:00; sa 09:00-13:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.',
    accepts: A({ elektrisch: 'Elektrokleingeräte', textiel: '', papier: '' }), accepts_source_url: 'https://www.brueggen.de/rathaus/rat-verwaltung/dienstleistungen/abfallentsorgung',
    notes: ['Betrieben von der Lankes Entsorgung GmbH & Co. KG.'], hazardous: false, none: ['fees', 'payment', 'phone', 'limits'] }),
  L({ ...gem, city: 'Grefrath', site: 'an-der-plueschweberei', name: 'Bauhof Grefrath', operator: 'Gemeinde Grefrath', address: 'An der Plüschweberei 17, 47929 Grefrath',
    hours: H('mo-do 08:00-12:00,13:00-16:00; fr 08:00-11:30'), hours_note: 'An gesetzlichen Feiertagen geschlossen.',
    accepts: A({ elektrisch: 'nur Elektrokleingeräte' }), hazardous: false, limits: 'Ausschließlich Elektrokleingeräte; andere Abfälle werden nicht angenommen.', none: ['fees', 'payment', 'phone'] }),
  L({ ...gem, city: 'Kempen', site: 'am-selder', name: 'Wertstoffhof Kempen', operator: 'Stadt Kempen', address: 'Am Selder 9, 47906 Kempen',
    hours: H('mo-fr 09:30-18:00; sa 08:00-13:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen.', hazardous: true,
    notes: ['Einmal im Monat Schadstoffmobil auf dem Wertstoffhof (Termine im Entsorgungskalender).'],
    none: ['accepts', 'fees', 'payment', 'phone', 'limits'] }),
  L({ ...gem, city: 'Tönisvorst', site: 'lenenweg', name: 'Wertstoffhof Tönisvorst', operator: 'Stadt Tönisvorst', address: 'Lenenweg 39, 47918 Tönisvorst',
    hours: H('mo-fr 07:00-17:00; sa 08:00-13:00'), hours_note: 'An Rosenmontag und gesetzlichen Feiertagen geschlossen.', hazardous: false,
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-02-08': 0 }),
    fees: [{ item: 'Metalle, Papier/Pappe, kleine Elektrogeräte', price: 'kostenfrei' }, { item: 'Grünschnitt bis 3 Säcke à 70 l', price: '€ 5,00' }, { item: 'Grünschnitt, Sperrmüll/Holz aus Sperrmüll, Restabfall bis 0,5 m³', price: '€ 10,00' }],
    accepts: A({ metaal: 'kostenfrei', papier: 'kostenfrei', tuinafval: 'bis 3 Säcke à 70 l € 5,00; bis 0,5 m³ € 10,00', 'grof-restafval': 'bis 0,5 m³ € 10,00', elektrisch: 'kleine Elektrogeräte, kostenfrei', restafval: 'bis 0,5 m³ € 10,00' }),
    limits: 'Gebührenpflichtige Abfälle bis 0,5 m³.', none: ['payment', 'phone'] }),
  L({ ...gem, city: 'Willich', site: 'hanns-martin-schleyer-strasse', name: 'Wertstoffhof Willich', operator: 'Stadt Willich', address: 'Hanns-Martin-Schleyer-Straße 1, 47877 Willich',
    hours: H('di-fr 09:00-17:00; sa 09:00-14:00'), hours_note: 'An gesetzlichen Feiertagen geschlossen. Jeden letzten Samstag im Monat Schadstoffsammlung.', hazardous: true,
    source_url: willich, phone: '02154 9535167', payment: 'Nur Barzahlung (Kartenzahlung in Planung)',
    access: 'Preise gelten für Willicher Bürgerinnen und Bürger (nur haushaltsübliche Mengen); Gewerbe und Auswärtige zahlen € 10 Aufschlag pro Anlieferung.',
    limits: 'Nur haushaltsübliche Mengen.',
    fees: [
      { item: 'Altpapier (Kleinmenge), Hohlglas, Korken, Gelber Sack, Elektrogeräte, Altkleider', price: 'frei' },
      { item: 'Restabfall, Bioabfall, Grünabfall, unbelastetes Altholz, Metall, Sperrgut, Flachglas, Folien/Styropor, Verpackungen ohne Grünen Punkt, Altpapier (größere Menge)', price: '€ 10 bzw. € 15 je nach Menge' },
      { item: 'Altreifen', price: '€ 5 pro Stück' },
      { item: 'Bauschutt rein', price: '€ 10 / € 20 / € 50 / Anhänger € 120 je m³ (Kleinmenge / Kofferraum / Kombi / Anhänger)' },
      { item: 'Bauschutt gemischt', price: '€ 15 / € 30 / € 120 / Anhänger € 180 je m³' },
      { item: 'Aufschlag für Gewerbe und Auswärtige', price: '€ 10 pro Anlieferung' },
    ], fees_source_url: willich,
    accepts: A({ restafval: '€ 10 bzw. € 15', gft: '€ 10 bzw. € 15', tuinafval: '€ 10 bzw. € 15', hout: 'unbelastet, € 10 bzw. € 15', banden: '€ 5 pro Stück', puin: 'rein ab € 10; gemischt ab € 15', metaal: '€ 10 bzw. € 15',
      'grof-restafval': '€ 10 bzw. € 15', papier: 'Kleinmenge frei, sonst € 10 bzw. € 15', glas: 'Hohlglas frei', vlakglas: '€ 10 bzw. € 15', kurk: 'frei', folie: '€ 10 bzw. € 15', piepschuim: '€ 10 bzw. € 15', pmd: 'Grüner Punkt frei',
      elektrisch: 'Groß- und Kleingeräte frei', 'koel-vries': 'frei', textiel: 'Altkleidercontainer, frei', kca: 'jeden letzten Samstag im Monat' }) }),
];
