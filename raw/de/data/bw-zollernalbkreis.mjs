import { H, X, L, A } from '../lib.mjs';
// Zollernalbkreis: 10 Wertstoffzentren run by the Landratsamt (Abfallwirtschaft). Deponien Albstadt/Balingen are not listed
// here (no Wertstoff/Sperrmüll annahme documented on the page).
const SRC = 'https://www.zollernalbkreis.de/landratsamt/aemter++und+organisation/Wertstoffzentren';
const LIST = 'https://www.zollernalbkreis.de/site/LRA-ZAK-2017/get/documents_E1049550279/lra_zak/LRA-ZAK-2018-Objekte/Amt/Abfallwirtschaftsamt/Einrichtungen/Wertstoffe_Liste_barrierefrei_Stand2025.pdf';
const AWZ = 'https://www.zollernalbkreis.de/landratsamt/aemter++und+organisation/Kreismuelldeponie';
const AWZ_FEES = 'https://www.zollernalbkreis.de/site/LRA-ZAK-2017/get/documents_E-387645175/lra_zak/LRA-ZAK-2018-Objekte/Amt/Abfallwirtschaft/Abfallgeb%C3%BChren/Geb%C3%BChren_ab_01.01.2026_Selbstanlieferer_final.pdf';
// "Übersicht Wertstoffe" (Stand 2025)
const ACC = {
  glas: 'nach Farben getrennt', hout: 'auch gestrichen oder beschichtet; Möbel zerlegt', 'c-hout': 'Fenster und Türen max. 0,5 m³', textiel: 'nur brauchbare, in Säcken; Schuhe paarweise',
  papier: 'auch große Kartons', metaal: 'auch Alu-Verpackungen und Konservendosen', batterijen: 'Haushaltsbatterien und Starterbatterien', cd: '', cartridges: '',
  elektrisch: 'alle Arten, auch Großgeräte und Bildschirme', 'koel-vries': '', vlakglas: 'keine Spiegel, keine Autoscheiben', lampen: 'Leuchtstoffröhren, Energiesparlampen, LED',
  tuinafval: 'holzige Grünabfälle und frischer Rasenschnitt', kurk: '', frituurvet: '', piepschuim: 'nur weiße, saubere Formteile',
};
const NOT = ['puin', 'gft', 'grof-restafval', 'restafval', 'harde-kunststof', 'matrassen', 'tapijt'];
const wz = (city, site, address, hours, extra = {}) => L({
  kreis: '08417', city, site, name: `Wertstoffzentrum ${extra.label || city}`,
  operator: 'Landratsamt Zollernalbkreis, Abfallwirtschaft',
  address, hours: H(hours),
  appointment: 'none',
  phone: '07433 921321',
  limits: 'Nur haushaltsübliche Mengen (Pkw-Kofferraum bzw. max. 1 m³); Fenster und Türen max. 0,5 m³.',
  accepts: A(ACC), accepts_source_url: LIST, not_accepted: NOT, hazardous: false,
  none: ['fees', 'payment', 'access', 'holidays'],
  checked_at: '2026-12-18',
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
    o: {
      hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung. Asbest und Mineralwolle nur Mo-Do 7:30-16 Uhr, Fr 7:30-11 Uhr, samstags nicht.',
      accepts: A({ ...ACC, 'grof-restafval': '163,00 EUR/t, bis 200 kg 32,00 EUR', restafval: '308,00 EUR/t, bis 200 kg 55,00 EUR', gft: 'gebührenpflichtig', tuinafval: 'holzige Grünabfälle bis 2 m³ und Rasenschnitt bis 1 m³ kostenlos; Laub, Heu u. a. gebührenpflichtig', boomstronken: 'Wurzelwerk bis 25 cm Durchmesser kostenlos (max. 2 m³)', asbest: 'nur Kleinmengen in staubdichten Säcken', mineralwolle: 'nur Kleinmengen in staubdichten Säcken', banden: 'Pkw 7,00 / 9,00 EUR, Lkw 30,00 / 37,00 EUR je Stück (ohne / mit Felge)' }),
      not_accepted: ['puin', 'harde-kunststof', 'tapijt'],
      fees: [
        { item: 'Wertstoffe, Kühlgeräte und Bildschirme (Einzelstücke), holzige Grünabfälle bis 2 m³, Rasenschnitt bis 1 m³', price: 'kostenlos' },
        { item: 'Sperrmüll', price: '163,00 EUR je 1000 kg; bis 200 kg pauschal 32,00 EUR' },
        { item: 'Sperrmüll, Altholz und Metallschrott mit Formular (1x pro Jahr je Grundstück, je bis 3 m³, eine Fuhre)', price: 'kostenlos' },
        { item: 'Abfälle zur thermischen Entsorgung (Restmüll)', price: '308,00 EUR/t; Mindestgebühr 55,00 EUR' },
        { item: 'Pkw-Reifen ohne / mit Felge', price: '7,00 / 9,00 EUR je Stück' },
        { item: 'Lkw-Reifen ohne / mit Felge', price: '30,00 / 37,00 EUR je Stück' },
        { item: 'Asbest-Säcke (BigBag oder Plattensack) / KMF-Säcke', price: '11,00 / 2,80 EUR je Stück' },
      ],
      fees_source_url: AWZ_FEES, fees_year: 2026,
      limits: 'Wertstoffe in haushaltsüblichen Mengen (max. 1 m³); holzige Grünabfälle max. 2 m³, Rasenschnitt max. 1 m³; Kühl- und Bildschirmgeräte nur Einzelstücke; Asbest und Mineralwolle nur Kleinmengen.',
      access: 'Asbest auf Kanthölzern und Mineralwolle nur in staubdichten Spezialsäcken (vor Ort erhältlich).',
      none: ['payment', 'holidays'],
      source_url: AWZ,
    },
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
