import { H, X, L } from '../lib.mjs';
const src = 'https://www.goa-online.de/leistungen/oeffnungszeiten/wertstoffhoefe/';
const xmasUrl = 'https://www.goa-online.de/geaenderte-abfuhrtermine-und-oeffnungszeiten-rund-um-weihnachten-und-neujahr/';
const common = {
  kreis: '08136', operator: 'Gesellschaft im Ostalbkreis für Abfallbewirtschaftung mbH (GOA)', appointment: 'none',
  access: 'Für alle Privathaushalte aus dem Ostalbkreis.',
  payment: 'Bar oder EC-Karte',
  notes: ['Verkaufsstelle für Biobeutel und Restmüllzusatzsäcke.', 'Schadstoffmobil zu den im Abfuhrkalender genannten Standzeiten.'],
  source_url: src,
};
// winter = Nov–März (hours), summer = Apr–Okt (alt_hours)
const R = (r, winter, summer, period = { from: '04-01', to: '10-31' }, label = 'April bis Oktober') => {
  const hours = H(winter);
  const ex = hours.thu.length ? { exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: xmasUrl } : {};
  return L({ ...common, ...r, hours, alt_hours: [{ label, hours: H(summer), period }], ...ex });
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
  R({ city: 'Essingen', site: 'wertstoffzentrum-ellert', name: 'Wertstoffzentrum Ellert', address: 'Ellertstraße 1, 73457 Essingen', hazardous: true,
    hours_note: 'Schadstoffannahme jeden Freitag 08:00–17:00 Uhr.' },
    'mo-fr 07:30-17:00; sa 08:00-13:00', 'mo-fr 07:30-18:00; sa 08:00-13:00'),
  R({ city: 'Ellwangen (Jagst)', site: 'wertstoffzentrum-reutehau', name: 'Wertstoffzentrum Reutehau', address: 'Reutehau 1, 73479 Ellwangen', hazardous: true,
    hours_note: 'Schadstoffannahme jeden letzten Samstag im Monat 08:00–13:00 Uhr.' },
    'mo-fr 07:30-16:30; sa 08:00-13:00', 'mo-fr 07:30-16:30; sa 08:00-13:00'),
];
