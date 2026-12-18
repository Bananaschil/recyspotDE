import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Schweinfurt: the Landkreis runs two Wertstoffhöfe (Rothmühle near Geldersheim/Bergrheinfeld and Gerolzhofen).
// Gemeinden only have container sites, Häckselplätze and Bauschutt-Sammelstellen (Faltblatt Wertstoffhof).
const hoursPage = 'https://www.landkreis-schweinfurt.de/landratsamt/serviceleistungen-informationen/details/detail/oeffnungszeiten-der-abfallwirtschaftlichen-einrichtungen-1652';
const leaflet = 'https://www.landkreis-schweinfurt.de/fileadmin/inhalt_service-info/SG43_Abfallwirtschaft/Bestellung_Infomaterial_Abfallwirtschaft/Faltblatt_Wertstoffhof.pdf';
void leaflet;
const prices = 'https://www.landkreis-schweinfurt.de/fileadmin/inhalt_service-info/SG43_Abfallwirtschaft/pdf-Formulare/Preisliste.pdf';
const common = {
  checked_at: '2026-12-18', kreis: '09678', operator: 'Landratsamt Schweinfurt (Abfallwirtschaft)', appointment: 'none',
  fees_source_url: prices, accepts_source_url: prices, payment: ['cash', 'card'], payment_note: 'Bar- oder Kartenzahlung.',
  access: 'Kostenfreie Abfälle aus Privathaushalten sowie Gewerbe in haushaltsüblicher Art und Menge.', none: ['exceptions', 'holidays'],
};
const FREE = {
  glas: 'Glasverpackungen', textiel: 'Altkleider und Schuhe', cd: 'CDs, DVDs, Blu-rays', cartridges: 'Druckertoner', elektrisch: 'inkl. Kabel', lampen: 'Leuchtstoffröhren, Energiesparlampen, LED',
  metaal: 'Metallschrott', papier: 'sauber', batterijen: 'auch Starter- und E-Bike-Akkus', kca: 'haushaltsüblich bis 25 kg',
};
export default [
  L({
    ...common, city: 'Bergrheinfeld', district: 'Rothmühle', site: 'rothmuehle', name: 'Wertstoffhof Rothmühle',
    address: 'Rothmühle 2, 97493 Bergrheinfeld',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'),
    alt_hours: [{ label: 'März bis Oktober', hours: H('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-13:00'), period: { from: '03-01', to: '10-31' } }],
    limits: 'Nur Kleinmengen (max. ein Pkw-Anhänger, max. 1 m³). Gewerbliche und größere Mengen nur am Abfallwirtschaftszentrum (Mo–Fr 08:00–16:00 Uhr).',
    hazardous: true, phone: '09721 388544-0',
    fees: [
      { item: 'Altglas, Altkleider, Elektro- und Kühlgeräte, PV-Module, Metall, Kunststoffe, Folien, Papier, Problemmüll bis 25 kg, Speisefett', price: 'kostenlos' },
      { item: 'Altholz Innenbereich A I–A III / Außenbereich A IV', price: '€ 5,00 / € 9,50 je 100 l' },
      { item: 'Bau- und Abbruchabfälle mit brennbaren Anteilen', price: '€ 5,00 je 100 l (mineralisch bis € 10,00)' },
      { item: 'Bauschutt und Boden, unbelastet', price: '€ 2,50 je 100 l' },
      { item: 'Gipsabfälle (Rigips, Ytong, Putze)', price: '€ 9,50 je 100 l' },
      { item: 'Grün- und Gartenabfälle', price: 'bis 1 m³ Grasschnitt bzw. 10 m³ Strauchschnitt pro Tag kostenlos; darüber € 1,50 je 100 l' },
      { item: 'Künstliche Mineralfasern (verpackt)', price: '€ 3,50 je 100 l' },
      { item: 'Restmüll / Sperrmüll-Kleinmenge zur Verbrennung', price: '€ 5,00 je 100 l' },
      { item: 'Altreifen ohne/mit Felge bis 0,70 m', price: '€ 3,00 / € 5,00 pro Stück' },
      { item: 'Altfenster', price: '€ 4,00–16,00 pro Stück je nach Größe' },
    ],
    accepts: A({
      ...FREE, 'koel-vries': '', zonnepanelen: '', 'harde-kunststof': 'PE/PP, PVC, sonstige Kunststoffe', pmd: 'Verpackungskunststoffe', folie: 'sauber, klar und bunt', frituurvet: 'Speisefett und -öl, flüssig',
      hout: '€ 5,00 je 100 l', 'c-hout': '€ 9,50 je 100 l', banden: 'ab € 3,00', 'bouw-sloopafval': '€ 5,00 je 100 l', puin: '€ 2,50 je 100 l', grond: '€ 2,50 je 100 l', gips: '€ 9,50 je 100 l',
      tuinafval: 'Kleinmengen kostenlos', mineralwolle: 'nur verpackt, € 3,50 je 100 l', restafval: '€ 5,00 je 100 l', 'grof-restafval': '€ 5,00 je 100 l, Sofa/Matratze € 7,50–10,00 pro Teil',
      vlakglas: 'Altfenster ab € 4,00 pro Stück',
    }),
    notes: [
      'Liegt beim Abfallwirtschaftszentrum Rothmühle (bei Geldersheim).',
      'Viele Wertstoffe kostenlos; kostenpflichtig u. a. brennbarer Sperrmüll, Restmüll, Altholz, Flachglas, Gips, Mineralwolle, Bauschutt, Altreifen (Preise laut Preisliste).',
      'Auch Annahme mancher Problemabfälle (z. B. Lacke, Feuerlöscher, PU-Schaumdosen).',
    ],
    exceptions: X({ '2026-12-16': '12:00' }), exceptions_source_url: 'https://www.landkreis-schweinfurt.de/landratsamt/serviceleistungen-informationen/details/detail/wertstoffhof-rothmuehle-1513',
    source_url: hoursPage,
  }),
  L({
    ...common, city: 'Gerolzhofen', site: 'kompostanlage', name: 'Kompostanlage und Wertstoffhof Gerolzhofen',
    address: 'Verlängerung der Dreimühlenstraße, 97447 Gerolzhofen',
    hours: H('di 13:00-16:00; fr 08:00-12:00,13:00-16:00'),
    alt_hours: [{ label: 'März bis Oktober', hours: H('di 13:00-16:00; fr 08:00-12:00,13:00-16:00; sa 08:30-14:00'), period: { from: '03-01', to: '10-31' } }],
    rules: [
      R('sa 08:30-14:00', { nth: [1], period: { from: '11-01', to: '12-31' }, label: 'November und Dezember' }),
      R('sa 08:30-14:00', { nth: [2], period: { from: '01-01', to: '01-31' }, label: 'Januar' }),
      R('sa 08:30-14:00', { nth: [1], period: { from: '02-01', to: '02-29' }, label: 'Februar' }),
    ],
    hours_note: 'November bis Februar zusätzlich am 1. Samstag im Monat 08:30–14:00 Uhr (im Januar am 2. Samstag).',
    phone: '09721 388544-56', limits: 'Grüngut bis 1 m³ Grasschnitt bzw. 10 m³ Strauchschnitt pro Tag kostenlos; Problemmüll bis 25 kg; Elektrogeräte unter 50 cm.',
    fees: [
      { item: 'Grün- und Gartenabfälle', price: 'bis 1 m³ Grasschnitt bzw. 10 m³ Strauchschnitt pro Tag kostenlos; darüber € 1,50 je 100 l bzw. ab € 2,50 pro Pkw-Anhänger' },
      { item: 'Altglas, Altkleider, Elektrokleingeräte, Metall, Papier, Problemmüll bis 25 kg', price: 'kostenlos' },
    ],
    accepts: A({ ...FREE, elektrisch: 'Elektrokleingeräte unter 50 cm', tuinafval: 'Grün- und Gartenabfälle, Strauchschnitt' }),
    not_accepted: ['koel-vries', 'zonnepanelen', 'puin', 'grof-restafval', 'restafval'],
    notes: ['Kostenlos u. a. Gartenabfälle (bis 1 m³ kompostierbar, bis 10 m³ Baum-/Strauchschnitt), Papier, Glas, Metall, Elektrogeräte; kostenpflichtige Abfälle (Sperrmüll, Bauschutt usw.) nur am Wertstoffhof Rothmühle.'],
    source_url: hoursPage,
  }),
];
// Address and accepted materials from the Faltblatt Wertstoffhof (Stand Mai 2018), `leaflet`.
