import { H, L, X, A } from '../lib.mjs';
// Landkreisbetriebe Neuburg-Schrobenhausen: 21 Wertstoffhöfe. Hours + coordinates from the official AWIDO app (embedded on landkreisbetriebe.de/oeffnungszeiten.html).
const src = 'https://www.landkreisbetriebe.de/oeffnungszeiten.html';
const pdf = 'https://www.landkreisbetriebe.de/files/lkb/dokumente/Merkblaetter/WSTH%20%C3%96ffnungszeiten_15.10.2025.pdf';
const common = {
  kreis: '09185', operator: 'Landkreisbetriebe Neuburg-Schrobenhausen',
  appointment: 'none',
  notes: ['Angenommen werden Wertstoffe (Glas, Papier, Altkleider, Schrott u. a.), Sperrmüll, Elektroschrott, Bauschutt, Baum- und Strauchschnitt sowie Grüngut.'],
  hours_note: 'Kurzfristige Schließungen werden auf landkreisbetriebe.de und in der Landkreisbetriebe-App bekanntgegeben.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: pdf,
  // Round 8 (2026-12-18): Wertstoffhof fees and rules from the LKB "Preise und Gebühren" and "Sperrmüll" pages.
  accepts: A({ 'grof-restafval': 'nur Privathaushalte, max. 1 m³ pro Öffnungstag', puin: 'mineralischer Bauschutt: 50 Liter frei, je weitere angefangene 50 Liter € 5,00, max. 200 Liter',
    'c-hout': 'Altholz A IV aus Bau-/Außenbereich: € 3,00 je angefangene 100 Liter, max. 1 m³', restafval: '€ 5,00 je 60 Liter (auch Tapeten)',
    tuinafval: 'Baum- und Strauchschnitt sortenrein bis 3 m³ kostenfrei; übrige Gartenabfälle 1 m³ frei, dann € 12,00 je m³', gips: 'als brennbarer Kleinmengen-Abfall: € 3,00 je angefangene 100 Liter',
    dakleer: '€ 3,00 je angefangene 100 Liter', folie: 'Baufolien: € 3,00 je angefangene 100 Liter', glas: '', papier: '', textiel: 'Altkleider', metaal: 'Schrott', elektrisch: '' }),
  accepts_source_url: 'https://www.landkreisbetriebe.de/entsorgung/preise-und-gebuehren.html',
  fees: [
    { item: 'Restmüll, Tapeten', price: '€ 5,00 je 60 Liter' }, { item: 'Altholz A IV (Bau-/Außenbereich)', price: '€ 3,00 je angefangene 100 Liter (bis 1 m³)' },
    { item: 'Mineralischer Bauschutt', price: '50 Liter frei, je weitere angefangene 50 Liter € 5,00 (bis 200 Liter)' },
    { item: 'Baum- und Strauchschnitt sortenrein (privat, bis 3 m³)', price: 'kostenfrei' }, { item: 'Übrige Gartenabfälle', price: '1 m³ frei (privat), dann € 12,00 je angefangenen m³' },
    { item: 'Sonstige brennbare Kleinmengen (Gipskarton, Dachpappe, Baufolien u. a., bis 1 m³)', price: '€ 3,00 je angefangene 100 Liter' }, { item: 'Sperrmüll (privat, bis 1 m³ pro Öffnungstag)', price: 'kostenlos' },
  ],
  fees_source_url: 'https://www.landkreisbetriebe.de/entsorgung/preise-und-gebuehren.html',
  limits: 'Freimengen gelten pro Öffnungstag; bei Überschreitung keine Teilabladung. Sperrmüll max. 1 m³, Bauschutt max. 200 Liter, Altholz A IV max. 1 m³, Gartenabfälle max. 3 m³.',
  payment: 'Bar (keine Scheine über 50 Euro); bei unbarer Zahlung unter 50 Euro zusätzlich € 5,00 Bearbeitungsgebühr.',
  access: 'Sperrmüll und Freimengen nur für Privathaushalte.',
  none: ['phone', 'holidays'], checked_at: '2026-12-18',
};
const summer = (h) => [{ label: 'April bis November', hours: H(h), period: { from: '04-01', to: '11-30' } }];
const w = (city, district, site, address, hours, lat, lng, extra = {}) => L({
  ...common, city, ...(district ? { district } : {}), site,
  name: `Wertstoffhof ${district ? `${city} - ${district}` : city}`,
  address, hours: H(hours), lat, lng, source_url: src, ...extra,
});
export default [
  w('Aresing', null, 'aresing', 'Am Berg (ehem. Kiesgrube), Aresing', 'mo 17:00-19:00; sa 09:00-12:00', 48.5362, 11.28142),
  w('Berg im Gau', null, 'berg-im-gau', 'neben Kläranlage, Berg im Gau', 'sa 09:00-12:00', 48.63314, 11.25937),
  w('Bergheim', null, 'bergheim', 'Fährenweg, Bergheim', 'sa 09:00-12:00', 48.7562, 11.26261, { alt_hours: summer('mi 17:00-19:00; sa 09:00-12:00') }),
  w('Brunnen', null, 'brunnen', 'Gröbener Weg, Brunnen', 'sa 09:00-12:00', 48.62736, 11.31453),
  w('Burgheim', null, 'burgheim', 'Illdorfer Straße, Burgheim', 'mi 16:00-19:00; sa 09:00-12:00', 48.69338, 11.03364),
  w('Ehekirchen', null, 'ehekirchen', 'gegenüber Kläranlage, Ehekirchen', 'mi 17:00-19:00; sa 09:00-12:00', 48.63453, 11.12145),
  w('Gachenbach', 'Weilach', 'weilach', 'neben Kläranlage, Gachenbach-Weilach', 'sa 09:00-12:00', 48.4967, 11.2665, { alt_hours: summer('mi 17:00-19:00; sa 09:00-12:00') }),
  w('Karlshuld', null, 'karlshuld', 'Hauptstraße, Karlshuld', 'do 14:00-18:00; sa 09:00-12:00', 48.67673, 11.29334, { alt_hours: summer('di 16:00-18:00; do 14:00-18:00; sa 09:00-12:00') }),
  w('Karlskron', null, 'karlskron', 'Am Sportplatz, Karlskron', 'mi 15:00-19:00; sa 09:00-12:00', 48.67378, 11.41054),
  w('Königsmoos', 'Klingsmoos', 'klingsmoos', 'Sandizeller Str., Königsmoos-Klingsmoos', 'mi 15:00-19:00; sa 09:00-12:00', 48.61166, 11.15791),
  w('Langenmosen', null, 'langenmosen', 'neben Sportplatz, Langenmosen', 'sa 09:00-12:00', 48.60838, 11.19912),
  w('Neuburg a.d. Donau', 'Bittenbrunn', 'bittenbrunn', 'Schiffmühlenweg, Neuburg-Bittenbrunn', 'mi 16:00-19:00; sa 09:00-12:00', 48.74043, 11.16729),
  w('Neuburg a.d. Donau', null, 'sehensander-weg', 'Sehensander Weg 23, 86633 Neuburg/Do.', 'mo,di 16:00-19:00; do 09:00-12:00,16:00-19:00; sa 09:00-12:00', 48.7226, 11.16756, { name: 'Wertstoffhof Neuburg - Sehensander Weg', phone: '08431 612-0' }),
  w('Neuburg a.d. Donau', null, 'sudetenlandstrasse', 'Sudetenlandstraße, Neuburg', 'mo,mi,fr 16:00-19:00; sa 09:00-12:00', 48.73156, 11.20741, { name: 'Wertstoffhof Neuburg - Sudetenlandstraße' }),
  w('Oberhausen', 'Unterhausen', 'unterhausen', 'neben AZO, Oberhausen-Unterhausen', 'mi 17:00-19:00; sa 09:00-12:00', 48.71689, 11.10169),
  w('Rennertshofen', 'Hatzenhofen', 'hatzenhofen', 'ehem. Bauschuttdeponie, Rennertshofen-Hatzenhofen', 'fr 13:00-16:00; sa 09:00-12:00', 48.74616, 11.04353, { alt_hours: summer('fr 13:00-17:00; sa 09:00-12:00') }),
  w('Rohrenfels', null, 'rohrenfels', 'Frühlingstraße, Rohrenfels', 'sa 09:00-12:00', 48.68855, 11.16268),
  w('Schrobenhausen', 'Mühlried', 'muehlried', 'An der alten B 300, Schrobenhausen-Mühlried', 'mi 16:00-19:00; sa 09:00-12:00', 48.57065, 11.29677),
  w('Schrobenhausen', 'Steingriff', 'steingriff', 'Rainerau, Schrobenhausen-Steingriff', 'di,mi,fr 16:00-19:00; sa 09:00-12:00', 48.56893, 11.25351),
  w('Waidhofen', null, 'waidhofen', 'Ostendstraße 5, Waidhofen', 'sa 09:00-12:00', 48.58145, 11.34566, { alt_hours: summer('di 17:00-19:00; sa 09:00-12:00') }),
  w('Weichering', null, 'weichering', 'Weicheringer Straße 20, Weichering', 'sa 09:00-12:00', 48.7108, 11.33422, { alt_hours: summer('di 17:00-19:00; sa 09:00-12:00') }),
];
