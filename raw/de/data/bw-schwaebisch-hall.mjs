import { H, X, L, A } from '../lib.mjs';
// Landkreis Schwäbisch Hall: 2 Entsorgungszentren (Hasenbühl, Blaufelden) and 16 further Wertstoffhöfe.
// Wertstoffhof hours from the PDF "Öffnungszeiten Wertstoffhöfe" (10/2025), read from the rendered table.
const SRC = 'https://www.lrasha.de/abfall/standorte-entsorgungseinrichtungen/entsorgungszentren';
const WSH = 'https://www.lrasha.de/abfall/standorte-entsorgungseinrichtungen/wertstoffhoefe';
const OZ = 'https://www.lrasha.de/fileadmin/Website/Dateien/03_Abfall/Standorte_Einrichtungen/%C3%96ffnungszeiten_Wertstoffh%C3%B6fe_10_2025.pdf';
const FEES = 'https://www.lrasha.de/fileadmin/Website/Dateien/03_Abfall/Standorte_Einrichtungen/Geb%C3%BChren%C3%BCbersicht_ab_01.01.2026.pdf';
const SUMMER = { from: '04-01', to: '10-31' };
const INFO = 'https://www.lrasha.de/fileadmin/Website/Dateien/03_Abfall/Bildungsangebote/Wertstoffhof_Stand_11-2025_-WEB.pdf';
const BO = 'https://www.lrasha.de/fileadmin/Website/Dateien/01_Landkreis/Satzungen_und_Verordnungen/Benutzungsordnung_WSH_und_EZ_01.05.2024_mit_Anlage_1.pdf';
// Source: "Karsamstag, Heiligabend und Silvester sind alle Entsorgungseinrichtungen geschlossen" (Feiertage not stated).
const CLOSED = X({ '2026-12-24': 0, '2026-12-31': 0, '2027-03-27': 0 });
// Annahmekatalog matrix (Wertstoffhof-Flyer 11/2025): everything below is taken at all 18 Höfe and both Entsorgungszentren.
const tyreTxt = 'Mofa/Roller/Fahrrad kostenfrei; Motorrad/Pkw bis 65 cm € 3,00 ohne, € 5,00 mit Felge; Pkw/Lkw 70-100 cm € 15,00 / € 20,00; Schlepper bis 120 cm € 25,00, darüber € 50,00 je Stück; max. 12 Reifen';
const ALL = {
  textiel: 'tragbare Kleidung und Schuhe, in Säcken', banden: tyreTxt, frituurvet: 'ohne Verpackung in die Fässer', batterijen: '',
  puin: 'Kleinmenge bis 25 Liter oder ein Einzelteil kostenfrei', vlakglas: 'Kleinmenge bis 25 Liter kostenfrei', cd: 'ohne Hülle',
  elektrisch: 'haushaltsübliche Geräte aus dem Landkreis', 'koel-vries': 'ohne Inhalt, aus dem Landkreis', lampen: '', gasflessen: '',
  pmd: 'Gelbe Säcke und Verkaufsverpackungen', glas: 'Hohlglas, farbsortiert', tuinafval: 'bis 2 m³ kostenfrei', metaal: 'inkl. Kabelschrott',
  kurk: 'nur Naturkorken', papier: '', piepschuim: 'nur sauberes, weißes Styropor', cartridges: '',
};
const SPERR_TXT = 'max. 1 m³: € 18,00 pro m³, € 12,00 je Einzelteil';
const KUNST = ['Crailsheim', 'Gaildorf', 'Ilshofen', 'Schwäbisch Hall'];
const LI_NONE = ['Fichtenberg', 'Frankenhardt', 'Wallhausen'];
const LI_ALL = ['Crailsheim', 'Gaildorf'];
const tyres = { item: 'Altreifen Motorrad/Pkw (bis 65 cm)', price: '3,00 € ohne Felge, 5,00 € mit Felge (je Stück)' };
const tyres2 = [{ item: 'Altreifen Pkw/Lkw (70 bis 100 cm)', price: '15,00 € ohne Felge, 20,00 € mit Felge (je Stück)' },
  { item: 'Altreifen Schlepper u. Sonstige bis 120 cm / über 120 cm', price: '25,00 € / 50,00 € je Stück' },
  { item: 'Altreifen Mofa, Mokick, Roller, Fahrrad', price: 'gebührenfrei' }];
const ezFees = [
  { item: 'Sperrmüll', price: '25,00 € pro 100 kg (Holzteile 10,00 € pro 100 kg), Mindestgebühr 10,00 €' },
  { item: 'Altholz A4, Altfenster', price: '100,00 € pro Tonne' },
  tyres, ...tyres2,
  { item: 'Restmüll', price: '25,00 € pro 100 kg, Mindestgebühr 10,00 €' },
  { item: 'Grünabfälle (über Waage)', price: 'gebührenfrei bis 500 kg, darüber 7,50 € pro 100 kg' },
  { item: 'Bauschutt-Kleinmengen (bis 25 l oder ein Einzelteil)', price: 'gebührenfrei' },
];
const ezAccepts = A({ ...ALL, 'harde-kunststof': 'kein PVC',
  'grof-restafval': '€ 25,00 pro 100 kg (Holzteile € 10,00 pro 100 kg), Mindestgebühr € 10,00', restafval: '€ 25,00 pro 100 kg, Mindestgebühr € 10,00',
  hout: 'Altholz und Holzteile € 100,00 pro Tonne', 'c-hout': 'Altholz A4 und Altfenster: € 100,00 pro Tonne', tuinafval: 'bis 500 kg kostenfrei, darüber € 7,50 pro 100 kg' });
const base = (o) => L({
  kreis: '08127',
  operator: 'Landratsamt Schwäbisch Hall, Abfallwirtschaft',
  appointment: 'none',
  phone: '0791 755-8822',
  exceptions: CLOSED,
  exceptions_source_url: OZ,
  fees: ezFees,
  fees_source_url: FEES, fees_year: 2026,
  accepts: ezAccepts, accepts_source_url: INFO,
  payment: 'Bar, mit Scheckkarte (EC) oder auf Rechnung.',
  access: 'Private und gewerbliche Anlieferer; nur Abfälle, die im Landkreis Schwäbisch Hall angefallen sind. An der Eingangskontrolle Kfz-Kennzeichen, Adresse und Abfallart angeben.',
  limits: 'Sperrmüll in unbegrenzter Menge. Sonst haushaltsübliche Mengen (Pkw-Kofferraum oder Anhänger bis 2 m³ je Fraktion), ausgenommen Elektrogeräte und Altmetall. Max. 12 Altreifen pro Anlieferung.',
  none: ['holidays'], checked_at: '2026-12-18',
  notes: ['Restmüll und größere Mengen Sperrmüll werden nur in den Entsorgungszentren Hasenbühl und Blaufelden gegen Gebühr angenommen.', 'Karsamstag, Heiligabend und Silvester geschlossen.'],
  source_url: SRC,
  ...o,
});
const SPERR = ['Crailsheim', 'Fichtenau', 'Gerabronn', 'Ilshofen', 'Mainhardt', 'Oberrot', 'Rot am See', 'Satteldorf', 'Schwäbisch Hall', 'Schrozberg', 'Sulzbach-Laufen', 'Gaildorf', 'Kreßberg'];
const wsh = (city, address, hours, extra = {}) => base({
  city, site: 'wertstoffhof', name: `Wertstoffhof ${extra.label || city}`, address, hours: H(hours),
  fees: [
    { item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'gebührenfrei' },
    { item: 'Grünabfälle bis 2 m³', price: 'gebührenfrei' + (extra.gruenGross ? '; darüber 10,00 € pro m³' : '') },
    { item: 'Bauschutt-Kleinmengen (bis 25 l oder ein Einzelteil)', price: 'gebührenfrei' },
    ...(SPERR.includes(city) ? [{ item: 'Sperrmüll (max. 1 m³)', price: '18,00 € pro m³; 12,00 € für Einzelteile' }] : []),
    tyres, ...tyres2,
  ],
  accepts: A({ ...ALL,
    batterijen: LI_NONE.includes(city) ? 'keine Lithium-Akkus' : LI_ALL.includes(city) ? 'Lithium-Akkus auch über 500 g' : 'Lithium-Akkus nur unter 500 g',
    ...(extra.gruenGross ? { tuinafval: 'bis 2 m³ kostenfrei, darüber € 10,00 pro m³' } : {}),
    ...(KUNST.includes(city) ? { 'harde-kunststof': 'kein PVC' } : {}),
    ...(SPERR.includes(city) ? { 'grof-restafval': SPERR_TXT } : {}) }),
  accepts_source_url: INFO,
  not_accepted: ['restafval', 'hout', 'c-hout', ...(SPERR.includes(city) ? [] : ['grof-restafval'])],
  payment: 'Gebühren vor dem Entladen bar bezahlen; andere Zahlungsarten nach Vereinbarung.',
  access: 'Private und gewerbliche Anlieferer. Elektro- und Kühlgeräte nur aus dem Landkreis Schwäbisch Hall. Art und Menge der Anlieferung dem Personal mitteilen.',
  limits: 'Haushaltsübliche Mengen: max. 2 m³ (Pkw-Kofferraum oder Anhänger) pro Anlieferung und Fraktion; ausgenommen Elektrogeräte und Altmetall. Sperrmüll max. 1 m³, Altreifen max. 12 Stück.',
  notes: ['Altfenster, Altholz A4, Restmüll und größere Mengen Sperrmüll nur in den Entsorgungszentren Hasenbühl und Blaufelden.', 'Karsamstag, Heiligabend und Silvester geschlossen.', ...(extra.gruen ? ['Mit Sammelplatz für Baum- und Strauchschnitt.'] : [])],
  source_url: OZ,
  ...extra.o,
});
export default [
  base({
    city: 'Schwäbisch Hall', district: 'Hessental', site: 'hasenbuehl',
    name: 'Entsorgungszentrum Hasenbühl',
    address: 'Im Hasenbühl 10, Schwäbisch Hall (an der L 1060 zwischen Hessental und Sulzdorf)',
    hours: H('mo 09:00-12:00,13:00-17:00; mi 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-17:00; sa 09:00-12:00,13:00-16:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 09:00-12:00,13:00-17:00; mi 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-17:00; sa 09:00-12:00,13:00-18:00'), period: SUMMER }],
    hazardous: true,
    accepts: [...ezAccepts, ...A({ zonnepanelen: 'nur aus Haushalten, max. 10 Module, nach Terminabsprache' })],
    hours_note: 'Die Problemstoffsammelstelle ist nur mittwochs von 13:00 bis 18:00 Uhr geöffnet. Samstagnachmittag Nov.–März bis 16:00, Apr.–Okt. bis 18:00.',
    notes: ['Restmüll und größere Mengen Sperrmüll werden nur in den Entsorgungszentren Hasenbühl und Blaufelden gegen Gebühr angenommen.', 'Photovoltaikmodule aus Haushalten (max. 10) nur hier nach Terminabsprache.', 'Mit Sammelplatz für Baum- und Strauchschnitt.', 'Karsamstag, Heiligabend und Silvester geschlossen.'],
  }),
  base({
    city: 'Blaufelden', site: 'entsorgungszentrum',
    name: 'Entsorgungszentrum Blaufelden',
    address: 'Kaiserstraße 80, Blaufelden (Ortsausgang Richtung Bad Mergentheim)',
    hours: H('di,do 13:00-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('di,do 13:00-16:30; sa 08:00-12:30'), period: SUMMER }],
  }),
  wsh('Bühlertann', 'Breitwiesenweg, Bühlertann', 'mi 16:00-18:00; sa 09:00-12:00'),
  wsh('Crailsheim', 'Friedrich-Bergius-Str. 21, Crailsheim', 'di 09:00-12:00; mi 09:00-12:00,13:00-17:00; do 13:00-18:00; sa 08:00-12:30'),
  wsh('Fichtenau', 'Erddeponie Gemeinde Fichtenau', 'mi 15:00-18:00; sa 09:00-12:00', { gruen: true }),
  wsh('Fichtenberg', 'Industriegebiet Obere Riedwiesen, Fichtenberg', 'mo 16:00-18:00; fr 15:00-18:00'),
  wsh('Frankenhardt', 'Gaildorfer Str., Frankenhardt-Gründelhardt', 'fr 15:00-17:30; sa 09:00-12:00', { o: { district: 'Gründelhardt' } }),
  wsh('Gaildorf', 'Münstermühle 1, Gaildorf-Münster', 'di,do 09:00-12:00,13:00-17:00; sa 09:00-14:00', { gruen: true, label: 'Gaildorf-Münster', o: { district: 'Münster' } }),
  wsh('Gerabronn', 'Haller Str. 20, Gerabronn', 'mi 15:00-18:00; sa 09:00-12:00'),
  wsh('Ilshofen', 'Almarstr. 2, Ilshofen-Großallmerspann', 'mi 15:00-18:00; sa 09:00-14:00', { gruen: true, gruenGross: true, o: { district: 'Großallmerspann' } }),
  wsh('Kreßberg', 'Kornmarktstr. 18, Kreßberg-Marktlustenau', 'di 16:00-18:00; sa 09:00-12:00', { o: { district: 'Marktlustenau' } }),
  wsh('Mainhardt', 'Im Seetal 45, Mainhardt', 'mi 16:00-18:00; sa 09:00-12:00', { gruen: true, o: { alt_hours: [{ label: 'April bis Oktober', hours: H('mi 16:00-18:00; sa 09:00-14:00'), period: SUMMER }] } }),
  wsh('Oberrot', 'Strietwiesen, Oberrot', 'mi 17:00-19:00; sa 09:00-12:00', { gruen: true }),
  wsh('Rot am See', 'Bauhof, Crailsheimer Str. 30, Rot am See', 'mi 15:00-18:00; fr 16:00-19:00'),
  wsh('Satteldorf', 'Bauhof, Ellrichshäuser Str., Satteldorf', 'do 17:00-19:00; sa 09:00-12:00'),
  wsh('Schrozberg', 'Sigisweiler Straße 2, Schrozberg', 'mi 15:00-18:00; sa 09:00-14:00', { gruen: true }),
  wsh('Schwäbisch Hall', 'Breiteichstr. 101, Schwäbisch Hall', 'di,do 09:00-12:00,13:00-17:00; sa 09:00-16:00', { gruen: true, gruenGross: true, label: 'Schwäbisch Hall-West', o: { site: 'west', district: 'West' } }),
  wsh('Sulzbach-Laufen', 'Kocherweg 21/1 (bei der Kläranlage), Sulzbach-Laufen', 'mi 16:00-18:00; sa 09:00-12:00', { gruen: true }),
  wsh('Untermünkheim', 'Bauhof Enslingen, Talstr. 28, Untermünkheim', 'mi 16:00-18:00; sa 09:00-12:00', { o: { district: 'Enslingen' } }),
  wsh('Wallhausen', 'Bauhof, Heidweg 10, Wallhausen', 'mo,fr 16:00-18:00'),
];
