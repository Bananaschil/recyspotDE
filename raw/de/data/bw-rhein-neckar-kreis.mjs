import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.avr-kommunal.de/unternehmen/wir-fuer-sie/standorte';
const info = 'https://www.avr-kommunal.de/leistungen/entsorgung/anlieferung-auf-den-avr-anlagen';
const xmas = 'https://www.avr-kommunal.de/news-detail/avr-informiert-geaenderte-abfuhrtermine-oeffnungszeiten-schliessungen-ueber-den-jahreswechsel-5';
const satzung = 'https://www.avr-kommunal.de/fileadmin/user_upload/flyer_plakate/20260128_abfallwirtschaftssatzung_2026_digital_01.pdf';
const SPERR = 'Sperrmüll und Altholz zusammen bis 4 m³ pro Tag gebührenfrei';
const FREE = 'kostenfrei';
const common = {
  kreis: '08226', operator: 'AVR Kommunal AöR', appointment: 'none', payment: 'Nur Bar- oder EC-Kartenzahlung',
  phone: '07261 931-510',
  access: 'Für Einwohnerinnen und Einwohner des Rhein-Neckar-Kreises. Bei der Anlieferung die Herkunft der Abfälle nachweisen; Grünschnitt und Papier nur aus privaten Haushalten.',
  limits: 'Sperrmüll und Altholz zusammen bis 4 m³ pro Tag gebührenfrei; Grünschnitt getrennt nach holzig und krautig anliefern.',
  fees: [
    { item: 'Sperrmüll und Altholz aus Haushalten (zusammen bis 4 m³ pro Tag)', price: 'gebührenfrei' },
    { item: 'Grünschnitt, getrennt nach holzig und krautig', price: 'gebührenfrei' },
    { item: 'Grünschnitt-Mischanlieferung (holzig und krautig gemischt)', price: 'gebührenpflichtig (Betrag nicht online genannt)' },
    { item: 'Elektrogeräte, Autobatterien, Energiesparlampen, LEDs und Leuchtstoffröhren', price: 'kostenfrei' },
  ],
  fees_year: 2026,
  fees_source_url: satzung,
  accepts: A({
    'grof-restafval': SPERR, hout: SPERR, matrassen: SPERR, tapijt: SPERR,
    elektrisch: FREE, 'koel-vries': FREE, metaal: '',
    tuinafval: 'getrennt nach holzig und krautig gebührenfrei; Mischanlieferungen gebührenpflichtig',
    textiel: '', lampen: FREE, kurk: 'nur Naturkork', cd: '', batterijen: 'auch Autobatterien, kostenfrei',
    'harde-kunststof': '', cartridges: '', papier: '',
  }),
  accepts_source_url: info,
  hazardous: false,
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: xmas,
  none: ['holidays'],
  notes: [
    'Auch PU-Schaumdosen werden angenommen.',
    'Schadstoffe nicht an den Anlagen, sondern beim Schadstoffmobil der AVR.',
    'Abfallsäcke für Restmüll, Biomüll und Wertstoffe sind hier erhältlich.',
    'Warnweste und festes Schuhwerk empfohlen.',
  ],
  source_url: src,
  checked_at: '2026-12-18',
};
const mo_sa = H('mo-fr 08:00-16:00; sa 08:00-12:00');
const mo_fr = H('mo-fr 08:00-12:00,12:45-16:00');
export default [
  L({ ...common, city: 'Sinsheim', site: 'avr-anlage', name: 'AVR Anlage Sinsheim', address: 'Gewann Saugrund (An der B 292), 74889 Sinsheim', hours: mo_sa, lat: 49.273329, lng: 8.895555 }),
  L({ ...common, city: 'Wiesloch', site: 'avr-anlage', name: 'AVR Anlage Wiesloch', address: 'Bruchwiesen 8, 69168 Wiesloch', hours: mo_sa, lat: 49.303621, lng: 8.671096 }),
  L({ ...common, city: 'Ketsch', site: 'avr-anlage', name: 'AVR Anlage Ketsch', address: 'An der L 722, 68775 Ketsch', hours: mo_fr, lat: 49.339073, lng: 8.519164 }),
  L({ ...common, city: 'Hirschberg an der Bergstraße', site: 'avr-anlage', name: 'AVR Anlage Hirschberg', address: 'Lobdengaustr. 21, 69493 Hirschberg', hours: mo_fr, lat: 49.510513, lng: 8.636022 }),
  // Gemeinde-run sites (round 3)
  L({
    kreis: '08226', city: 'Walldorf', site: 'rennbahnstrasse', name: 'Schnittgut- und Recyclingplatz Walldorf', operator: 'Stadt Walldorf',
    address: 'Rennbahnstraße (nach der A5-Unterführung, Richtung Reit- und Rennverein), Walldorf', appointment: 'none',
    hours: H('mi 15:00-17:00; sa 09:00-13:00'),
    alt_hours: [{ label: 'Mai bis Oktober', hours: H('mi 16:00-18:00; sa 09:00-13:00'), period: { from: '05-01', to: '10-31' } }],
    access: 'Nur mit Berechtigungsausweis der Stadt Walldorf (Antrag bei der Stadt); nur Abfälle aus dem Stadtgebiet in haushaltsüblichen Mengen.',
    limits: 'Je Wertstoff eine Anlieferung pro Öffnungstag; Grünschnitt bis 1 m³ gebührenfrei (Stücke max. 1,5 m lang, 10 cm dick), Bauschutt bis 0,5 m³ (Kantenlänge max. 80 cm), Metallschrott bis 0,5 m³ bzw. 50 kg (Einzelstücke max. 2 m), max. 4 PKW-Reifen ohne Felge.',
    fees: [
      { item: 'Kleinmengen (Grünschnitt bis 1 m³, Laub, Bauschutt, Glas, Metall, Batterien, Energiesparlampen, Korken, Reifen)', price: 'kostenlos' },
      { item: 'Grünschnitt über 1 m³ (Privatpersonen)', price: '5,00 € je angefangenem m³' },
      { item: 'Grünschnitt (gewerbliche Nutzer)', price: '8,00 € je angefangenem m³' },
    ],
    fees_source_url: 'https://www.walldorf.de/rathaus/buergerservice/schnittgut-und-recyclingplatz',
    payment: 'Entgelt für Grünschnitt bar bei der Anlieferung.',
    phone: '06227 35-0',
    accepts: A({
      tuinafval: 'bis 1 m³ kostenlos (Privatpersonen), darüber 5,00 € je angefangenem m³; auch Laub',
      puin: 'bis 0,5 m³ kostenlos; ohne Gips und Anhaftungen', lampen: 'nur Energiesparlampen, kostenlos', batterijen: 'nur Haushaltsbatterien, kostenlos',
      kurk: 'nur Naturkork, kostenlos', glas: 'nur Behälterglas, kostenlos', metaal: 'bis 0,5 m³ bzw. 50 kg, kostenlos',
      banden: 'nur PKW-Reifen ohne Felge, max. 4 Stück, kostenlos',
    }),
    not_accepted: ['elektrisch', 'koel-vries', 'vlakglas', 'gips'],
    hazardous: false,
    none: ['exceptions', 'holidays'],
    notes: ['Kein Elektro- oder Elektronikschrott; diesen bei den AVR-Anlagen abgeben.', 'Bodenhilfsstoff wird nach Verfügbarkeit lose abgegeben.'],
    source_url: 'https://www.walldorf.de/rathaus/buergerservice/schnittgut-und-recyclingplatz',
    checked_at: '2026-12-18',
  }),
];
