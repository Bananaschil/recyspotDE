import { H, L, R, A } from '../lib.mjs';
// Landkreis Heidenheim (Kreisabfallwirtschaftsbetrieb): Entsorgungszentrum Mergelstetten + 14 Wertstoff-Zentren.
// Deponien (Bauschutt only) and Grüngut containers are out of scope. The 5 Wertstoff-Zentren not in the default listing
// were read through the page's Gemeinde filter (?jsf=jet-engine:standort_gemeinde_listing&tax=standort-gemeinde:<id>).
// Round 8: accepts/fees from the Abfallsorten pages (abfall-hdh.de/abfallsorten/...) and the price flyer "Stand Januar 2025".
// No published rule on holidays, Christmas closures, payment methods or who may use the sites (checked Standorte, Abfallsorten, FAQ, News).
const SRC = 'https://www.abfall-hdh.de/abfuhr-und-entsorgung/standorte-zeiten/';
const SORTEN = 'https://www.abfall-hdh.de/abfallsorten/';
const PREISE = 'https://www.abfall-hdh.de/wp-content/uploads/2025/02/Entsorgungszentrum2025.pdf';
const F = (id) => `${SRC}?jsf=jet-engine:standort_gemeinde_listing&tax=standort-gemeinde:${id}`;
const common = {
  kreis: '08135', operator: 'Kreisabfallwirtschaftsbetrieb Heidenheim', appointment: 'none', phone: '07321 9505-0', checked_at: '2026-12-18',
  none: ['payment', 'access', 'exceptions', 'holidays'],
};
// Small Wertstoff-Zentren
const wzAccepts = (o) => A({
  papier: 'haushaltsübliche Mengen kostenlos', pmd: 'Verpackungen sortiert abgeben', metaal: 'Kleinschrott (Dosen, Töpfe, Besteck, Alufolie u. a.)',
  elektrisch: 'Elektrokleingeräte unter 50 cm', lampen: o.roehren ? 'Energiesparlampen, LEDs und Leuchtstoffröhren in haushaltsüblichen Mengen' : 'Energiesparlampen und LEDs in haushaltsüblichen Mengen',
  batterijen: 'Lithiumbatterien mit abgeklebten Polen', 'harde-kunststof': 'haushaltsübliche Mengen kostenlos (kein PVC, keine großen Behälter)',
  hout: 'Altholz A I–A III ohne schädliche Verunreinigungen bis eine Pkw-Kofferraumladung', textiel: 'nur tragbare Kleidung und paarweise Schuhe',
  cd: 'kostenlos', cartridges: 'kostenlos', frituurvet: 'kostenlos, nicht in Glasbehältern', kurk: 'kostenlos',
  ...(o.griesstrasse ? {} : { puin: 'Keramik, Fliesen und Steine bis max. 10 Eimer: € 0,50 je 10-Liter-Eimer; Waschbecken € 1,50, WC € 2,00' }),
  ...(o.glas ? { glas: '' } : {}),
});
const wzFees = (o) => [
  { item: 'Wertstoffe (Papier, Kunststoffe, Kleinschrott, CDs, Kork, Fette u. a.)', price: 'kostenlos (bis 100 kg im Monat)' },
  ...(o.griesstrasse ? [] : [
    { item: 'Keramik / Bauschutt-Kleinmenge (max. 10 Eimer)', price: '€ 0,50 je 10-Liter-Eimer' },
    { item: 'Keramikwaschbecken', price: '€ 1,50 je Stück' },
    { item: 'Toilettenschüssel', price: '€ 2,00 je Stück' },
  ]),
];
const wz = (city, site, name, address, hours, o = {}) => L({
  ...common, city, site, name, address, hours: H(hours),
  ...(o.sat2 ? { rules: [R('sa 08:00-11:30', { nth: [2] })], hours_note: 'Zusätzlich am 2. Samstag im Monat von 8:00 bis 11:30 Uhr geöffnet.' } : {}),
  accepts: wzAccepts(o), accepts_source_url: SORTEN,
  fees: wzFees(o), fees_source_url: 'https://www.abfall-hdh.de/abfallsorten/sonstiges/',
  limits: 'Nur Kleinmengen in haushaltsüblichen Mengen; Wertstoffe bis 100 kg im Monat kostenlos. Altholz bis eine Pkw-Kofferraumladung; große Kunststoffbehälter (z. B. Regentonnen) nur im Entsorgungszentrum.'
    + (o.griesstrasse ? '' : ' Keramik/Bauschutt max. 10 Eimer.'),
  notes: ['Sperrmüll, Restmüll, Problemstoffe, Elektrogroßgeräte, Flachglas und Reifen werden im Entsorgungszentrum Mergelstetten angenommen.', 'Ausgabe Gelber Säcke.'],
  source_url: o.src || SRC,
  ...(o.district ? { district: o.district } : {}),
});
export default [
  L({
    ...common, city: 'Heidenheim an der Brenz', district: 'Mergelstetten', site: 'mergelstetten',
    name: 'Entsorgungszentrum Mergelstetten',
    address: 'Zoeppritzstraße 100, 89522 Heidenheim',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:30'),
    alt_hours: [{ label: 'Winter (16.11.2026 bis 31.03.2027)', hours: H('mo-fr 08:00-17:00; sa 08:00-12:30'), period: { from: '11-16', to: '03-31' } }],
    hazardous: true,
    hours_note: 'Einlass bis 15 Minuten vor Schließung. Problemstoffsammelstelle nur Mo 8:00–12:00 und Do 13:00–16:45 Uhr. Asbestzement nur dienstags 8:00–15:30 Uhr.',
    accepts: A({
      'grof-restafval': 'je 2 m³ kostenlos mit Sperrmüllkarte/Gutschein; sonst bis 100 kg € 20,00, darüber € 250,00 je t',
      restafval: 'bis 100 kg € 20,00, darüber € 250,00 je t', 'bouw-sloopafval': 'Baustellenabfall € 250,00 je t',
      puin: 'max. 10 Eimer: € 0,50 je Eimer (mit Putz € 1,50 je Eimer)', gips: '€ 110,00 je t',
      asbest: 'nur fest gebundener Asbestzement mit Annahmeerklärung, € 150,00 je t',
      hout: 'A I–A III bis 100 kg kostenlos, darüber € 80,00 je t', 'c-hout': 'A IV bis 100 kg € 2,50, darüber € 155,00 je t',
      tuinafval: 'bis 100 kg kostenlos; darüber € 65,00 je t, verholzt € 35,00 je t', gft: 'bis 100 kg € 7,50, darüber € 150,00 je t',
      glas: '', vlakglas: 'bis 100 kg kostenlos, darüber € 79,00 je t; Fenster bis 100 kg € 29,50, bis 200 kg € 49,50 (zzgl. MwSt.)',
      papier: '', pmd: 'saubere Kunststoffverpackungen, Getränkekartons, Aluminiumverpackungen', piepschuim: 'Styroporverpackungen (kein Baustyropor)',
      'harde-kunststof': 'sauber, kein PVC', metaal: 'Altmetalle und Kabelschrott, auch in größeren Mengen', elektrisch: 'Groß- und Kleingeräte in haushaltsüblichen Mengen',
      'koel-vries': '', lampen: 'Energiesparlampen, LEDs und Leuchtstoffröhren', batterijen: 'Haushaltsbatterien; Akkus und Autobatterien an der Problemstoffsammelstelle',
      banden: 'Pkw ohne Felge € 4,00, mit Felge € 7,00, Lkw ohne Felge € 25,00 je Stück', kca: 'haushaltsübliche Mengen kostenlos (Problemstoffsammelstelle)',
      textiel: '', kurk: 'nur Naturkork', frituurvet: 'nicht in Glasbehältern', cd: '', cartridges: '',
    }),
    accepts_source_url: PREISE,
    fees: [
      { item: 'Sperrmüll mit Sperrmüllkarte/Gutschein', price: 'kostenlos (je 2 m³)' },
      { item: 'Sperrmüll / Restmüll / Baustellenabfall', price: 'bis 100 kg pauschal € 20,00, darüber € 250,00 je t' },
      { item: 'Altholz A I–A III', price: 'bis 100 kg kostenlos, darüber € 80,00 je t' },
      { item: 'Altholz A IV', price: 'bis 100 kg pauschal € 2,50, darüber € 155,00 je t' },
      { item: 'Gartenabfälle', price: 'bis 100 kg kostenlos, darüber € 65,00 je t (verholzt € 35,00 je t)' },
      { item: 'Bioabfälle', price: 'bis 100 kg pauschal € 7,50, darüber € 150,00 je t' },
      { item: 'Flachglas', price: 'bis 100 kg kostenlos, darüber € 79,00 je t' },
      { item: 'Fenster (zzgl. MwSt.)', price: 'bis 100 kg € 29,50, bis 200 kg € 49,50, darüber € 179,00 je t' },
      { item: 'Gipskarton und gipshaltige Baustoffe', price: '€ 110,00 je t' },
      { item: 'Asbestzementabfälle', price: '€ 150,00 je t' },
      { item: 'Bauschutt im Eimer (max. 10 Eimer)', price: '€ 0,50 je Eimer; mit Putz € 1,50 je Eimer' },
      { item: 'Keramikwaschbecken / Toilettenschüssel', price: '€ 1,50 / € 2,00 je Stück' },
      { item: 'Altreifen Pkw ohne / mit Felge', price: '€ 4,00 / € 7,00 je Stück' },
      { item: 'Altreifen Lkw ohne Felge', price: '€ 25,00 je Stück' },
      { item: 'Feuerlöscher', price: '€ 10,00 je Stück' },
      { item: 'Problemstoffe aus Haushalten', price: 'kostenlos' },
    ],
    fees_source_url: PREISE,
    limits: 'Sperrmüll je Karte 2 m³; Bauschutt nur bis 10 Eimer; Problemstoffe und Elektrogeräte in haushaltsüblichen Mengen. Größere Mengen werden gewogen.',
    notes: ['Annahme u. a. von Bauabfällen, Sperrmüll, Restmüll, Gartenabfällen, Bioabfall, Elektrogeräten, Holz, Metall, Papier, Glas und Kunststoff.', 'Für Asbestzement vorher eine Annahmeerklärung beim Kreisabfallwirtschaftsbetrieb beantragen.'],
    source_url: SRC,
  }),
  wz('Heidenheim an der Brenz', 'griesstrasse', 'Wertstoff-Zentrum Heidenheim', 'Griesstraße 8, 89518 Heidenheim', 'mo,di,do,fr 09:00-12:00,14:00-17:00; mi 15:00-18:00; sa 09:00-12:30', { griesstrasse: true, roehren: true }),
  wz('Heidenheim an der Brenz', 'grosskuchen', 'Wertstoff-Zentrum Großkuchen', 'Im Bauhof, 89520 Heidenheim-Großkuchen', 'mo 14:00-18:00', { sat2: true, district: 'Großkuchen' }),
  wz('Giengen an der Brenz', 'im-ried', 'Wertstoff-Zentrum Giengen', 'Im Ried (bei der Kläranlage), 89537 Giengen', 'mo 09:00-13:00; mi 13:00-17:00; fr 13:00-18:00; sa 09:00-13:00'),
  wz('Giengen an der Brenz', 'burgberg', 'Wertstoff-Zentrum Burgberg', 'Bei der Kläranlage, 89537 Giengen-Burgberg', 'di 14:00-18:00', { sat2: true, glas: true, district: 'Burgberg' }),
  wz('Dettingen am Albuch', 'wertstoff-zentrum', 'Wertstoff-Zentrum Dettingen', 'Querstraße 11, 89547 Dettingen', 'do 13:00-17:00', { glas: true }),
  wz('Dischingen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Dischingen', 'Beim alten Bahnhof, 89561 Dischingen', 'di 16:00-18:00; sa 08:00-12:00', { glas: true }),
  wz('Gerstetten', 'wertstoff-zentrum', 'Wertstoff-Zentrum Gerstetten', 'Carl-Zeiss-Straße, Gerstetten', 'fr 13:30-17:30', { sat2: true }),
  wz('Herbrechtingen', 'im-saun', 'Wertstoff-Zentrum Herbrechtingen', 'Im Saun, 89542 Herbrechtingen', 'mi 13:00-17:00'),
  wz('Hermaringen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Hermaringen', 'Im Bauhof, 89568 Hermaringen', 'fr 15:00-17:00'),
  wz('Steinheim am Albuch', 'wertstoff-zentrum', 'Wertstoff-Zentrum Steinheim', 'Im Bauhof, 89555 Steinheim', 'do 13:00-17:00', { sat2: true, glas: true, src: F(33) }),
  wz('Steinheim am Albuch', 'soehnstetten', 'Wertstoff-Zentrum Söhnstetten', 'Am Bullenberg (Alte Kläranlage), 89555 Steinheim-Söhnstetten', 'di 14:00-18:00', { sat2: true, src: F(33), district: 'Söhnstetten' }),
  wz('Niederstotzingen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Niederstotzingen', 'Raiffeisenstraße, 89168 Niederstotzingen', 'di 14:00-18:00', { sat2: true, src: F(34) }),
  wz('Nattheim', 'wertstoff-zentrum', 'Wertstoff-Zentrum Nattheim', 'Dieselstraße, 89564 Nattheim', 'do 14:00-18:00', { sat2: true, src: F(30) }),
  wz('Königsbronn', 'wertstoff-zentrum', 'Wertstoff-Zentrum Königsbronn', 'Wiesenstraße, 89551 Königsbronn', 'di 13:00-18:00', { sat2: true, src: F(29) }),
];
