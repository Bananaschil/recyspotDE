import { H, L, X, A } from '../lib.mjs';
// Landkreis Spree-Neiße: Eigenbetrieb Abfallwirtschaft des Landkreises. 5 Wertstoffhöfe.
// Each site page: eigenbetrieb-abfallwirtschaft.de/Wertstoffhoefe/<n>-wertstoffhof-<ort>.html
const base = 'https://www.eigenbetrieb-abfallwirtschaft.de/Wertstoffhoefe/';
const fees = [
  { item: 'Alttextilien, Schuhe, CDs/DVDs, Elektro(nik)kleingeräte, Gerätebatterien, Papier/Pappe, PU-Schaumdosen, Schrott', price: 'gebührenfrei' },
  { item: 'Boden und Bauschutt, Sperrmüll, Grünabfall bis 0,5 m³ (Pauschale bis max. 2 m³)', price: '6,00 €' },
  { item: 'Boden und Bauschutt, Sperrmüll, Grünabfall über 0,5 bis 1,0 m³', price: '12,00 €' },
  { item: 'je weitere 0,5 m³ (bis 2 m³)', price: '6,00 €' },
  { item: 'Altreifen, Asbest, A-IV-Holz, Dachpappe, Dämmmaterial, Baustellenabfälle, Fenster und Türen', price: 'gebührenpflichtig (Abfallgebührensatzung)' },
];
const common = {
  kreis: '12071', operator: 'Eigenbetrieb Abfallwirtschaft des Landkreises Spree-Neiße', appointment: 'none',
  fees, fees_source_url: `${base}3-wertstoffhof-forst.html`,
  limits: 'Dämmmaterial nur verpackt in verschlossenen, haushaltsüblichen Abfallsäcken.',
  notes: [
    'Nicht angenommen: Restabfall und hausmüllähnlicher Gewerbeabfall, produktionsspezifische Gewerbeabfälle, Auto- und Motorradteile, Feuerlöscher, Gasflaschen, Gummi-Fördergurte.',
    'Big Bags und Arbeitsschutzmittel für Mineralfaserabfälle sowie Restabfallsäcke erhältlich (kostenpflichtig).',
  ],
  checked_at: '2026-12-18',
  access: 'Nur Abfälle aus dem Landkreis Spree-Neiße; auf Nachfrage Herkunft bzw. Wohnsitz nachweisen (Personalausweis oder Vollmacht des Abfallerzeugers).',
  access_source_url: 'https://www.eigenbetrieb-abfallwirtschaft.de/Wertstoffhoefe.html',
  payment: 'Nur bar', payment_source_url: 'https://www.eigenbetrieb-abfallwirtschaft.de/Wertstoffhoefe.html',
  none: ['holidays'],
};
const pausch = 'Pauschale bis 2 m³: bis 0,5 m³ 6,00 €, über 0,5 bis 1,0 m³ 12,00 €, je weitere 0,5 m³ 6,00 €';
const accBase = {
  textiel: 'gebührenfrei; sauber und trocken in Säcken, Schuhe paarweise verknüpft', cd: 'gebührenfrei', batterijen: 'Gerätebatterien gebührenfrei',
  papier: 'gebührenfrei', metaal: 'Schrott gebührenfrei',
  banden: 'mit und ohne Felge, gebührenpflichtig', asbest: 'gebührenpflichtig', puin: 'Bauschutt und Bodenaushub: ' + pausch, grond: 'Bodenaushub: ' + pausch,
  'c-hout': 'A-IV-Holz, Fenster und Türen gebührenpflichtig', dakleer: 'teerhaltige Dachpappe gebührenpflichtig',
  mineralwolle: 'nur in verschlossenen, haushaltsüblichen Abfallsäcken; gebührenpflichtig', 'bouw-sloopafval': 'Baustellenabfälle gebührenpflichtig',
  tuinafval: pausch,
};
const sperr = { 'grof-restafval': pausch };
const notBase = ['restafval', 'gasflessen'];
const notSmall = [...notBase, 'zonnepanelen', 'kca'];
const xmasForst = X({ '2026-12-24': 0, '2026-12-31': 0 });
const xsrc = 'https://www.eigenbetrieb-abfallwirtschaft.de/aktuelles/1584-schliesszeiten-zwischen-weihnachten-und-neujahr.html';
const small2 = { accepts: A({ ...accBase, ...sperr, elektrisch: 'nur Elektro(nik)kleingeräte, gebührenfrei' }), not_accepted: notSmall, hazardous: false,
  none: ['holidays', 'exceptions'] };
const small = [...common.notes, 'Keine Elektro-Großgeräte, Photovoltaikmodule, Nachtspeicheröfen und Schadstoffe (Farben, Lacke) – diese nur in Forst bzw. über das Schadstoffmobil.'];
export default [
  L({ ...common, city: 'Forst (Lausitz)', site: 'zur-deponie', name: 'Wertstoffhof Forst', address: 'Zur Deponie 1, 03149 Forst (Lausitz)', phone: '03562 6925-206',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'),
    hazardous: true, exceptions: xmasForst, exceptions_source_url: xsrc,
    accepts: A({ ...accBase, ...sperr, elektrisch: 'Groß- und Kleingeräte gebührenfrei', kca: 'Schadstoffsammelstelle ganzjährig; haushaltsübliche Mengen kostenlos' }), not_accepted: notBase,
    notes: [...common.notes, 'Elektro(nik)-Großgeräte nur hier. Schadstoffsammelstelle ganzjährig; haushaltsübliche Mengen kostenlos.'],
    source_url: `${base}3-wertstoffhof-forst.html` }),
  L({ ...common, city: 'Guben', site: 'wilschwitzer-weg', name: 'Wertstoffhof Guben', address: 'Wilschwitzer Weg, 03172 Guben', phone: '03562 6925-202',
    hours: H('di,sa 08:00-12:00,13:00-16:00'),
    ...small2, accepts: A({ ...accBase, elektrisch: 'nur Elektro(nik)kleingeräte, gebührenfrei' }),
    notes: [...small, 'Komposterde zum Selbstbeladen (kostenpflichtig).'],
    verify: '[quelle] Guben-Seite führt Sperrmüll nicht in der Annahmeliste, aber in der Pauschalgebühr (Forst/Spremberg nennen ihn in beiden).',
    source_url: `${base}4-wertstoffhof-guben.html` }),
  L({ ...common, city: 'Spremberg', site: 'buckower-weg', name: 'Wertstoffhof Spremberg', address: 'Buckower Weg, 03130 Spremberg/Grodk', phone: '03562 6925-203',
    hours: H('mi,sa 08:00-12:00,13:00-16:00'), ...small2, notes: small,
    source_url: `${base}5-wertstoffhof-spremberg.html` }),
  L({ ...common, city: 'Welzow', site: 'steinweg', name: 'Wertstoffhof Welzow', address: 'Steinweg, 03119 Welzow/Wjelcej', phone: '03562 6925-204',
    hours: H('fr 10:00-12:00,13:00-18:00'), ...small2, notes: small,
    source_url: `${base}6-wertstoffhof-welzow.html` }),
  L({ ...common, city: 'Werben', site: 'cottbuser-strasse', name: 'Wertstoffhof Werben', address: 'Cottbuser Straße 35, 03096 Werben/Wjerbno', phone: '03562 6925-205',
    hours: H('fr 10:00-12:00,13:00-18:00'), ...small2, notes: small,
    source_url: `${base}7-wertstoffhof-werben.html` }),
];
