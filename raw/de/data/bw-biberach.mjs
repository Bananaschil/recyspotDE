import { H, X, L, A } from '../lib.mjs';
// Landkreis Biberach (AWB): 6 Recyclingzentren, 2 Wertstoffannahmestellen, 3 Entsorgungszentren (Biberach and Unlingen
// share the site with the Recyclingzentrum). Hours/coords from the AWB location servlet (OSM opening_hours per site).
const SRC = 'https://www.biberach.de/abfallwirtschaftsbetrieb/abfall-entsorgen/entsorgungseinrichtungen';
const APP = 'https://abfallwirtschaftsbetrieb.biberach.de/WasteManagementBiberach/WasteManagementServlet?SubmitAction=Entsein&InFrameMode=TRUE';
const FEES = 'https://www.biberach.de/abfallwirtschaftsbetrieb/abfallgebuehren/entsorgungszentren';
const XMAS = 'https://www.biberach.de/de/Service-Verwaltung/Das-Landratsamt/Unsere-aemter/Abfallwirtschaftsbetrieb/Nachrichten/Nachricht?view=publish&item=article&id=5017';
const WS = 'Wertstoffe (Papier/Pappe, Altholz unbelastet, Schrott, Elektrogeräte, Flachglas, technische Kunststoffe u. a.)';
// Annahmespektrum je Standort aus dem Standort-Servlet (APP), abgerufen 2026-12-18.
const RZ = { hout: 'unbelastet, kostenfrei', batterijen: '', cartridges: 'Druckerpatronen', cd: 'Datenträger', elektrisch: 'Groß- und Kleingeräte', vlakglas: '', papier: '', metaal: '', 'harde-kunststof': 'technische Kunststoffe' };
const RZ_FULL = { ...RZ, pmd: 'Gelber Sack', 'koel-vries': 'Direktanlieferung', lampen: 'Leuchtkörper' };
const EZ = { 'c-hout': 'Altholz Klasse IV gebührenpflichtig', 'bouw-sloopafval': 'gebührenpflichtig', restafval: 'gebührenpflichtig', 'grof-restafval': 'mit Abgabeschein kostenfrei, sonst gebührenpflichtig' };
const base = (o) => L({
  kreis: '08426',
  operator: 'Landratsamt Biberach, Abfallwirtschaftsbetrieb',
  appointment: 'none',
  phone: '07351 52-6555',
  exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: XMAS,
  hours_note: 'An gesetzlichen Feiertagen geschlossen. An Heiligabend und Silvester 2026 gelten die regulären Öffnungszeiten, ab 12 Uhr sind aber alle Einrichtungen geschlossen.',
  checked_at: '2026-12-18',
  source_url: APP,
  accepts_source_url: APP,
  holidays: 'closed',
  hazardous: false,
  none: ['limits', 'payment', 'access'],
  ...o,
});
const rz = (o) => base({
  accepts: A(RZ_FULL), not_accepted: ['grof-restafval', 'restafval', 'puin'],
  fees: [{ item: WS, price: 'kostenlos' }],
  notes: ['Sperrmüll und Restmüll nur auf den Entsorgungszentren Biberach, Laupheim und Unlingen.'],
  ...o,
});
const ezFees = [
  { item: 'Hausmüll, Gewerbemüll, Sperrmüll (Laupheim/Unlingen)', price: '9,00 € bis 50 kg; 34,00 € bis 100 kg; 56,00 € bis 150 kg; 78,00 € bis 200 kg; darüber 450,00 € je Tonne' },
  { item: 'Altholz Schadstoffklasse IV (Laupheim/Unlingen)', price: '11,00 € bis 50 kg; 29,00 € bis 100 kg; 47,00 € bis 150 kg; 68,00 € bis 200 kg; darüber 400,00 € je Tonne' },
];
const ezNotes = ['Sperrmüll aus Privathaushalten mit online beantragtem Abgabeschein kostenfrei (im Rahmen des Jahreskontingents), sonst gebührenpflichtig.'];
export default [
  base({
    city: 'Biberach an der Riß', district: 'Mittelbiberacher Steige', site: 'lehmgrube',
    name: 'Recycling- und Entsorgungszentrum Biberach (Bei der Lehmgrube)',
    address: 'Bei der Lehmgrube 8, 88400 Biberach',
    hours: H('mo 13:00-17:00; di-fr 09:00-12:00,13:00-17:00; sa 09:00-12:00'),
    hazardous: true,
    accepts: A({ ...RZ_FULL, ...EZ, batterijen: 'auch E-Bike-Akkus', glas: '', textiel: '', gft: 'Bioabfall', tuinafval: 'holzig und saftend', kca: 'Problemstoffe aus Haushalten, ganzjährig', puin: 'Kleinmengen 2,00 € je 10 Liter; Erdaushub bis 100 Liter' }),
    limits: 'Erdaushub nur Kleinmengen bis 100 Liter; Sperrmüll mit Abgabeschein im Rahmen von 2 m³ pro Jahr.',
    access: 'Sperrmüll aus Privathaushalten mit online beantragtem Abgabeschein kostenfrei; Haushaltsauflösungen gebührenpflichtig.',
    none: [],
    fees: [
      { item: WS, price: 'kostenlos' },
      { item: 'Hausmüll, Sperrmüll', price: '8,80 € je 100 Liter (88 € je m³)' },
      { item: 'Altholz Schadstoffklasse IV', price: '9,10 € je 100 Liter (91 € je m³)' },
      { item: 'Bauschutt (Kleinmengen)', price: '2,00 € je 10 Liter' },
    ],
    fees_source_url: FEES,
    payment: 'EC-, Kredit- oder Debitkarte (auch per NFC)',
    notes: [...ezNotes, 'Ganzjährige Annahme von Problemstoffen aus Haushalten.', 'Auch Bioabfall, Grüngut, Altglas, Altkleider und E-Bike-Akkus.'],
    lat: 48.09379, lng: 9.76462,
  }),
  rz({
    city: 'Biberach an der Riß', district: 'Ulmer Straße', site: 'ulmer-strasse',
    name: 'Recyclingzentrum Biberach (Ulmer Straße)',
    address: 'Ulmer Straße, 88400 Biberach',
    hours: H('di-do 09:00-17:00; fr 09:00-18:00; sa 09:00-16:00'),
    lat: 48.1094, lng: 9.80289,
  }),
  rz({
    city: 'Laupheim', site: 'recyclingzentrum',
    name: 'Recyclingzentrum Laupheim',
    address: 'Bahnhofstraße, 88471 Laupheim',
    hours: H('mo-do 14:00-17:00; fr 14:00-18:00; sa 09:00-16:00'),
    alt_hours: [{ label: 'März bis November', hours: H('mo-do 09:00-17:00; fr 09:00-18:00; sa 09:00-16:00'), period: { from: '03-01', to: '11-30' } }],
    lat: 48.22764, lng: 9.86562,
  }),
  base({
    city: 'Laupheim', site: 'entsorgungszentrum',
    name: 'Entsorgungszentrum Laupheim',
    address: 'Vorholzstraße 41, 88471 Laupheim',
    hours: H('mo 13:00-17:00; di-fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    fees: ezFees, fees_source_url: FEES,
    payment: 'EC-, Kredit- oder Debitkarte (auch per NFC)',
    accepts: A({ ...EZ, puin: 'unbelastet; Erdaushub bis 100 Liter', mineralwolle: 'Dämmstoffe', gips: 'gipshaltige Bauabfälle', elektrisch: 'Groß- und Kleingeräte', 'koel-vries': 'Direktanlieferung', lampen: 'Leuchtkörper', banden: 'Pkw/Motorrad', metaal: '', boomstronken: '' }),
    access: 'Sperrmüll aus Privathaushalten mit online beantragtem Abgabeschein kostenfrei, sonst gebührenpflichtig.',
    limits: 'Sperrmüll mit Abgabeschein im Rahmen von 2 m³ pro Jahr; Erdaushub nur bis 100 Liter.',
    none: [],
    notes: [...ezNotes, 'Auch Bauschutt, Baustellenabfälle, Dämmstoffe, gipshaltige Abfälle, Elektrogeräte, Kühlgeräte, Reifen und Wurzelstöcke.'],
    lat: 48.23526, lng: 9.87032,
  }),
  base({
    city: 'Unlingen', site: 'recycling-entsorgungszentrum',
    name: 'Recycling- und Entsorgungszentrum Unlingen',
    address: 'Göffinger Straße 15, 88527 Unlingen',
    hours: H('mo,mi,fr 09:00-12:00,13:00-17:00; di,do 13:00-17:00; sa 09:00-12:00'),
    fees: [{ item: WS, price: 'kostenlos' }, ...ezFees], fees_source_url: FEES,
    payment: 'EC-, Kredit- oder Debitkarte (auch per NFC)',
    accepts: A({ ...RZ_FULL, ...EZ, gips: 'gipshaltige Bauabfälle', kca: 'einzelne Problemstoffe' }),
    not_accepted: ['puin'],
    access: 'Sperrmüll aus Privathaushalten mit online beantragtem Abgabeschein kostenfrei, sonst gebührenpflichtig.',
    limits: 'Sperrmüll mit Abgabeschein im Rahmen von 2 m³ pro Jahr.',
    none: [],
    notes: [...ezNotes, 'Einzelne Problemstoffe werden angenommen (vorher im Abfall-ABC prüfen).'],
    lat: 48.16389, lng: 9.52803,
  }),
  rz({
    city: 'Bad Buchau', site: 'recyclingzentrum',
    name: 'Recyclingzentrum Bad Buchau',
    address: 'Unterbachstraße 34, 88422 Bad Buchau',
    hours: H('di-do 15:00-17:00; fr 15:00-18:00; sa 10:00-16:00'),
    lat: 48.06348, lng: 9.59324,
  }),
  rz({
    city: 'Ochsenhausen', site: 'recyclingzentrum',
    name: 'Recyclingzentrum Ochsenhausen',
    address: 'Güterbahnhof, 88416 Ochsenhausen',
    hours: H('di,mi 15:00-17:00; do 09:00-11:00; fr 15:00-18:00; sa 10:00-16:00'),
    accepts: A({ ...RZ_FULL, gft: 'Bioabfall' }),
    lat: 48.07586, lng: 9.94479,
  }),
  rz({
    city: 'Bad Schussenried', site: 'wertstoffannahmestelle',
    name: 'Wertstoffannahmestelle Bad Schussenried',
    address: 'Karl-Etzel-Straße 13, 88427 Bad Schussenried',
    hours: H('mi 16:00-18:00; sa 09:00-14:00'),
    alt_hours: [{ label: 'März bis November', hours: H('mi 16:00-19:00; sa 09:00-14:00'), period: { from: '03-01', to: '11-30' } }],
    accepts: A(RZ),
    lat: 48.00578, lng: 9.66672,
  }),
  rz({
    city: 'Erolzheim', site: 'wertstoffannahmestelle',
    name: 'Wertstoffannahmestelle Erolzheim',
    address: 'Daimlerstraße, 88453 Erolzheim',
    hours: H('mi-fr 16:00-18:00; sa 09:00-14:00'),
    accepts: A({ ...RZ, piepschuim: 'weißes Verpackungsstyropor' }),
    lat: 48.08624, lng: 10.07532,
  }),
];
