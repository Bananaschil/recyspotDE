import { H, L } from '../lib.mjs';
const src = 'https://www.avr-kommunal.de/unternehmen/wir-fuer-sie/standorte';
const info = 'https://www.avr-kommunal.de/leistungen/entsorgung/anlieferung-auf-den-avr-anlagen';
const common = {
  kreis: '08226', operator: 'AVR Kommunal AöR', appointment: 'none', payment: 'Nur Bar- oder EC-Kartenzahlung',
  notes: [
    'Angenommen werden u. a. Sperrmüll und Altholz, Elektrogeräte und Metallschrott, Grünschnitt, Alttextilien, Lampen, Batterien, CDs/DVDs, Druckerpatronen, Hartkunststoffe sowie Papier und Kartonagen.',
    'Gemischte Anlieferungen von Grünschnitt (holzig und krautig) sind gebührenpflichtig.',
    'Warnweste und festes Schuhwerk empfohlen.',
  ],
  source_url: src,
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
    access: 'Nur mit Berechtigungsausweis der Stadt Walldorf (Antrag bei der Stadt).',
    limits: 'Je Wertstoff eine Anlieferung pro Öffnungstag; Grünschnitt bis 1 m³, Bauschutt bis 0,5 m³, Metallschrott bis 0,5 m³ (max. 50 kg), max. 4 Reifen ohne Felge.',
    fees: [
      { item: 'Kleinmengen (Grünschnitt bis 1 m³, Bauschutt, Glas, Metall, Batterien, Lampen, Korken, Reifen)', price: 'kostenlos' },
      { item: 'Grünschnitt über 1 m³ (Privatpersonen)', price: '5,00 € je angefangenem m³' },
    ],
    fees_source_url: 'https://www.walldorf.de/rathaus/buergerservice/schnittgut-und-recyclingplatz',
    notes: ['Kein Elektro- oder Elektronikschrott; diesen bei den AVR-Anlagen abgeben.'],
    source_url: 'https://www.walldorf.de/rathaus/buergerservice/schnittgut-und-recyclingplatz',
  }),
];
