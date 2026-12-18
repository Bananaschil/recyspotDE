import { H, X, L } from '../lib.mjs';
// Zollernalbkreis: 10 Wertstoffzentren run by the Landratsamt (Abfallwirtschaft). Deponien Albstadt/Balingen are not listed
// here (no Wertstoff/Sperrmüll annahme documented on the page).
const SRC = 'https://www.zollernalbkreis.de/landratsamt/aemter++und+organisation/Wertstoffzentren';
const LIST = 'https://www.zollernalbkreis.de/site/LRA-ZAK-2017/get/documents_E1049550279/lra_zak/LRA-ZAK-2018-Objekte/Amt/Abfallwirtschaftsamt/Einrichtungen/Wertstoffe_Liste_barrierefrei_Stand2025.pdf';
const wz = (city, site, address, hours, extra = {}) => L({
  kreis: '08417', city, site, name: `Wertstoffzentrum ${extra.label || city}`,
  operator: 'Landratsamt Zollernalbkreis, Abfallwirtschaft',
  address, hours: H(hours),
  appointment: 'none',
  phone: '07433 921321',
  limits: 'Nur haushaltsübliche Mengen (Pkw-Kofferraum bzw. max. 1 m³); Fenster und Türen max. 0,5 m³.',
  notes: [
    'Angenommen u. a.: Altglas, Altholz, Altkleider, Altpapier, Kartons, Metallschrott, Elektrogeräte aller Art (auch Kühl- und Bildschirmgeräte), Flachglas, Fenster/Türen, Lampen, Batterien, Styropor, Speisefette, holzige Grünabfälle und frischer Rasenschnitt.',
    'Nicht angenommen: Sperrmüll, Restmüll, Bauschutt, Biomüll, Kunststoffe (außer Styropor).',
  ],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: SRC,
  source_url: SRC,
  ...extra.o,
});
export default [
  wz('Hechingen', 'abfallwirtschaftszentrum', 'An der B32, Abfallwirtschaftszentrum (Kreismülldeponie), 72379 Hechingen', 'mo-fr 07:30-17:00; sa 07:30-12:00', {
    o: { hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.' },
  }),
  wz('Albstadt', 'truchtelfingen', 'Werner-von-Siemens-Straße 9, 72461 Albstadt', 'mi,do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00', { label: 'Albstadt-Truchtelfingen', o: { district: 'Truchtelfingen' } }),
  wz('Balingen', 'ostdorf', 'Am Bangraben 11, 72336 Balingen', 'mi,do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00', { label: 'Balingen-Ostdorf', o: { district: 'Ostdorf' } }),
  wz('Bisingen', 'wertstoffzentrum', 'Hechinger Straße 79, 72406 Bisingen', 'do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Burladingen', 'wertstoffzentrum', 'Fehlabrücke 7 (Zufahrt über Mühlweg), 72393 Burladingen', 'di 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Haigerloch', 'wertstoffzentrum', 'Madertal 16 (im Bauhof, Gewerbegebiet "Im Madertal"), 72401 Haigerloch', 'do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Meßstetten', 'wertstoffzentrum', 'Keltenstraße 7, 72469 Meßstetten', 'mi 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Rosenfeld', 'wertstoffzentrum', 'Siemensstraße 23, 72348 Rosenfeld', 'do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Schömberg', 'wertstoffzentrum', 'Zeppelinstraße 24, 72355 Schömberg', 'mi 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  wz('Winterlingen', 'benzingen', 'Germanenstraße 3/1 (Zufahrt über Distelstraße), 72474 Winterlingen', 'do 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00', { label: 'Winterlingen-Benzingen', o: { district: 'Benzingen' } }),
];
