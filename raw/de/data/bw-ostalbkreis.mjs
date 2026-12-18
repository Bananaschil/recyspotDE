import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.goa-online.de/leistungen/oeffnungszeiten/wertstoffhoefe/';
const anlagen = 'https://www.goa-online.de/leistungen/oeffnungszeiten/entsorgungsanlagen/';
const xmasUrl = 'https://www.goa-online.de/geaenderte-abfuhrtermine-und-oeffnungszeiten-rund-um-weihnachten-und-neujahr/';
const gebuehren = 'https://www.goa-online.de/wp-content/uploads/2025/12/Abfallgebuehren-2026.pdf';
const sperr = 'https://www.goa-online.de/leistungen/leistungen/entsorgungsmoeglichkeiten/sperrmuell-altmetall-elektrogeraete/';
// Round 8: accepted list from the GOA Sortierhilfe (Downloads), the Entsorgungsmöglichkeiten pages and the Grünabfall page;
// fees from "Abfallgebühren 2026" (no 2027 list online yet). No statement on Feiertage or on 25./26.12. and 1.1.
const KLEIN = 'bis 30 l € 4,30, bis 50 l € 5,45, bis 100 l € 11,00, bis 200 l € 21,80, bis 500 l € 42,50, bis 1.000 l € 78,75';
const BAU = 'bis 50 l € 1,90, bis 100 l € 3,80, bis 200 l € 7,60, bis 500 l € 32,10';
const baseAccepts = {
  glas: 'nach Farben sortiert', metaal: 'Weißblech und Altmetall, kostenlos', papier: 'haushaltsübliche Mengen kostenlos',
  pmd: 'Gelbe Säcke, Aluminium- und Kunststoffverpackungen, Getränkekartons', folie: 'PE-Folien', piepschuim: 'nur weiße, saubere Formteile',
  kurk: '', frituurvet: 'feste Fette im Blechbehälter', cd: 'ohne Hülle', batterijen: '', lampen: 'Energiesparlampen', elektrisch: 'kostenlos',
};
const fees = [
  { item: 'Sperrmüll mit Entsorgungsschein/-karte', price: 'kostenlos' },
  { item: 'Kleinmengenanlieferung (Sperrmüll ohne Schein)', price: KLEIN },
  { item: 'Bauschutt', price: BAU },
  { item: 'Altreifen Pkw ohne / mit Felge', price: '€ 4,80 / € 7,75 je Stück' },
  { item: 'Altmetall, Elektrogeräte, Papier, Grünabfall', price: 'kostenlos' },
];
const common = {
  kreis: '08136', operator: 'Gesellschaft im Ostalbkreis für Abfallbewirtschaftung mbH (GOA)', appointment: 'none', phone: '07174 2711-0',
  access: 'Für alle Privathaushalte aus dem Ostalbkreis. Für kostenlosen Sperrmüll den Entsorgungsschein/die Entsorgungskarte mitbringen.',
  payment: 'Bar oder EC-Karte',
  fees, fees_year: 2026, fees_source_url: gebuehren,
  accepts_source_url: sperr,
  exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: xmasUrl,
  none: ['holidays'],
  notes: ['Verkaufsstelle für Biobeutel und Restmüllzusatzsäcke.', 'Schadstoffmobil zu den im Abfuhrkalender genannten Standzeiten.'],
  source_url: src, checked_at: '2026-12-18',
};
const hofExtra = {
  accepts: A({
    ...baseAccepts,
    'grof-restafval': 'bis 2 m³ kostenlos mit Entsorgungsschein; ohne Schein bis 1 m³: ' + KLEIN,
    tuinafval: 'kostenlos, ganzjährig, bis 3 m³ je Anlieferung', puin: 'bis 0,5 m³: ' + BAU, grond: 'unbelasteter Erdaushub bis 0,5 m³',
    banden: 'Pkw ohne Felge € 4,80, mit Felge € 7,75',
  }),
  not_accepted: ['kca'], hazardous: false,
  limits: 'Sperrmüll mit Entsorgungsschein bis 2 m³, ohne Schein bis 1 m³; Altmetall und Elektrogeräte bis 1 m³; Erdaushub und Bauschutt bis 0,5 m³; Grünabfall bis 3 m³ je Anlieferung (Äste über 10 cm auf 1 m kürzen). Größere Mengen nur auf den Entsorgungsanlagen Ellert und Reutehau.',
};
const anlageExtra = (schadstoff) => ({
  accepts: A({
    ...baseAccepts, papier: 'auch größere Mengen kostenlos',
    'grof-restafval': 'kostenlos mit Entsorgungsschein; sonst ' + KLEIN + ', ab 1 m³ (über 200 kg) € 380,80 je t',
    tuinafval: 'kostenlos, auch größere Mengen aus Privathaushalten', puin: BAU + '; größere Mengen möglich', grond: 'unbelasteter Erdaushub',
    banden: 'Pkw ohne Felge € 4,80, mit Felge € 7,75',
    kca: schadstoff, altolie: '€ 1,20 je Liter (Schadstoffannahme)',
  }),
  accepts_source_url: 'https://www.goa-online.de/leistungen/leistungen/entsorgungsmoeglichkeiten/schadstoffe/',
  fees: [...fees,
    { item: 'Kleinmengen ab 1 m³ (über 200 kg)', price: '€ 380,80 je t' },
    { item: 'Altöl (Schadstoffannahme)', price: '€ 1,20 je Liter' },
    { item: 'Handfeuerlöscher bis 6 kg / 6–12 kg / über 12 kg', price: '€ 15,40 / € 21,45 / € 89,10 je Stück' },
    { item: 'Halon-Feuerlöscher bis 6 kg', price: '€ 84,15 je Stück' },
  ],
  limits: 'Größere Mengen werden ab 1 m³ verwogen; unter 200 kg Waagen-Mindestlast wird pauschal abgerechnet. Samstags keine gewerblichen Anlieferungen.',
  source_url: anlagen,
});
// winter = Nov–März (hours), summer = Apr–Okt (alt_hours)
const R = (r, winter, summer, period = { from: '04-01', to: '10-31' }, label = 'April bis Oktober') => {
  const extra = r.anlage ? anlageExtra(r.anlage) : hofExtra;
  const { anlage, ...rest } = r;
  return L({ ...common, ...extra, ...rest, hours: H(winter), alt_hours: [{ label, hours: H(summer), period }] });
};
export default [
  R({ city: 'Aalen', site: 'oesterleinstrasse', name: 'Wertstoffhof Aalen', address: 'Oesterleinstraße 19, 73430 Aalen',
    notes: [...common.notes, 'Aktenvernichtung (Selbstbedienung): 1 € pro 5 Liter.'],
    verify: '[quelle] Samstag: Desktop-Tabelle der GOA-Wertstoffhofseite nennt 08:00–15:00, die mobile Tabelle derselben Seite 08:00–13:00 Uhr; keine andere aktuelle Quelle.' },
    'mo 13:00-17:00; di-fr 09:00-17:00; sa 08:00-15:00', 'mo 13:00-18:00; di-fr 09:00-18:00; sa 08:00-15:00'),
  R({ city: 'Aalen', district: 'Unterkochen', site: 'unterkochen', name: 'Wertstoffhof Aalen-Unterkochen', address: 'Knöcklingstraße 22, 73432 Aalen' },
    'di 14:00-17:00; do 09:00-17:00; fr 13:00-17:00; sa 08:00-13:00', 'di 14:00-18:00; do 09:00-18:00; fr 13:00-18:00; sa 08:00-13:00'),
  R({ city: 'Abtsgmünd', site: 'muehlstrasse', name: 'Wertstoffhof Abtsgmünd', address: 'Mühlstraße, 73453 Abtsgmünd' },
    'mo 14:00-17:00; mi 09:00-17:00; fr 14:00-17:00; sa 08:00-13:00', 'mo 14:00-18:00; mi 09:00-18:00; fr 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Bopfingen', site: 'carl-zeiss-strasse', name: 'Wertstoffhof Bopfingen', address: 'Carl-Zeiss-Straße 8, 73441 Bopfingen' },
    'di 14:00-17:00; do 09:00-17:00; fr 14:00-17:00; sa 08:00-13:00', 'di 14:00-18:00; do 09:00-18:00; fr 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Ellwangen (Jagst)', site: 'hinterer-spitalhof', name: 'Wertstoffhof Ellwangen', address: 'Hinterer Spitalhof 4 (an der L 1060 zwischen Ellwangen und Eggenrot), 73479 Ellwangen' },
    'mo,di 14:00-17:00; mi 09:00-17:00; fr 14:00-17:00; sa 08:00-13:00', 'mo,di 14:00-18:00; mi 09:00-18:00; fr 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Essingen', site: 'alter-heerweg', name: 'Wertstoffhof Essingen', address: 'Alter Heerweg, 73457 Essingen' },
    'di,fr 14:00-17:00; sa 09:00-13:00', 'di,fr 14:00-18:00; sa 09:00-13:00'),
  R({ city: 'Gschwend', site: 'im-asperg', name: 'Wertstoffhof Gschwend', address: 'Im Asperg, 74417 Gschwend' },
    'di,fr 15:00-17:00; sa 08:00-13:00', 'di,fr 15:00-18:00; sa 08:00-13:00', { from: '03-01', to: '11-30' }, 'März bis November'),
  R({ city: 'Böbingen an der Rems', site: 'siemensstrasse', name: 'Wertstoffhof Heubach/Böbingen', address: 'Siemensstraße 6, 73560 Böbingen an der Rems' },
    'mo,di 14:00-17:00; mi 09:00-17:00; fr 14:00-17:00; sa 08:00-13:00', 'mo,di 14:00-18:00; mi 09:00-18:00; fr 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Hüttlingen', site: 'gottlieb-daimler-strasse', name: 'Wertstoffhof Hüttlingen', address: 'Gottlieb-Daimler-Straße 12, 73460 Hüttlingen' },
    'mo 14:00-17:00; di 09:00-17:00; do 14:00-17:00; sa 08:00-13:00', 'mo 14:00-18:00; di 09:00-18:00; do 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Lorch', site: 'maierhofstrasse', name: 'Wertstoffhof Lorch', address: 'Maierhofstraße 46, 73547 Lorch' },
    'mo 14:00-17:00; mi 09:00-17:00; do 14:00-17:00; sa 08:00-13:00', 'mo 14:00-18:00; mi 09:00-18:00; do 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Neresheim', site: 'im-riegel', name: 'Wertstoffhof Neresheim', address: 'Im Riegel 38, 73450 Neresheim' },
    'mo 14:00-17:00; mi 09:00-17:00; fr 14:00-17:00; sa 08:00-13:00', 'mo 14:00-18:00; mi 09:00-18:00; fr 14:00-18:00; sa 08:00-13:00'),
  R({ city: 'Oberkochen', site: 'kreuzmuehle', name: 'Wertstoffhof Oberkochen', address: 'Kreuzmühle 24, 73447 Oberkochen' },
    'di 14:00-17:00; do 09:00-17:00; sa 08:00-13:00', 'di 14:00-18:00; do 09:00-18:00; sa 08:00-13:00'),
  R({ city: 'Schwäbisch Gmünd', district: 'Gügling', site: 'guegling', name: 'Wertstoffhof Schwäbisch Gmünd-Gügling', address: 'Melitta-Bentz-Straße 1, 73529 Schwäbisch Gmünd' },
    'mo 13:00-17:00; di 09:00-17:00; do 13:00-17:00; fr 09:00-17:00; sa 08:00-13:00', 'mo 13:00-18:00; di 09:00-18:00; do 13:00-18:00; fr 09:00-18:00; sa 08:00-13:00'),
  R({ city: 'Schwäbisch Gmünd', site: 'lorcher-strasse', name: 'Wertstoffhof Schwäbisch Gmünd-Kernstadt', address: 'Lorcher Straße 143, 73525 Schwäbisch Gmünd',
    notes: [...common.notes, 'Aktenvernichtung (Selbstbedienung): 1 € pro 5 Liter.'] },
    'mo 13:00-17:00; di-fr 09:00-17:00; sa 08:00-13:00', 'mo 13:00-18:00; di-fr 09:00-18:00; sa 08:00-13:00'),
  R({ city: 'Unterschneidheim', site: 'walxheimer-strasse', name: 'Wertstoffhof Unterschneidheim', address: 'Walxheimer Str. 33, 73485 Unterschneidheim' },
    'di,fr 15:00-17:00; sa 09:00-13:00', 'di,fr 15:00-18:00; sa 09:00-13:00'),
  R({ city: 'Waldstetten', site: 'rudolf-diesel-strasse', name: 'Wertstoffhof Waldstetten', address: 'Rudolf-Diesel-Straße 5, 73550 Waldstetten' },
    'mo 14:00-17:00; mi 09:00-17:00; sa 08:00-13:00', 'mo 14:00-18:00; mi 09:00-18:00; sa 08:00-13:00'),
  R({ city: 'Essingen', site: 'wertstoffzentrum-ellert', name: 'Wertstoffzentrum Ellert', address: 'Ellertstraße 1, 73457 Essingen', hazardous: true, anlage: 'nur freitags 08:00–17:00 Uhr, haushaltsübliche Mengen (größere Mengen nur hier)',
    hours_note: 'Schadstoffannahme jeden Freitag 08:00–17:00 Uhr.' },
    'mo-fr 07:30-17:00; sa 08:00-13:00', 'mo-fr 07:30-18:00; sa 08:00-13:00'),
  R({ city: 'Ellwangen (Jagst)', site: 'wertstoffzentrum-reutehau', name: 'Wertstoffzentrum Reutehau', address: 'Reutehau 1, 73479 Ellwangen', hazardous: true, anlage: 'nur am letzten Samstag im Monat 08:00–13:00 Uhr, haushaltsübliche Mengen',
    hours_note: 'Schadstoffannahme jeden letzten Samstag im Monat 08:00–13:00 Uhr.' },
    'mo-fr 07:30-16:30; sa 08:00-13:00', 'mo-fr 07:30-16:30; sa 08:00-13:00'),
];
