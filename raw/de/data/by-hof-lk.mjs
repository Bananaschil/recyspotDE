import { H, L, A, X } from '../lib.mjs';
// Landkreis Hof: Wertstoffhöfe of the Abfallzweckverband Stadt und Landkreis Hof (AZV Hof).
// The Wertstoffhof Hof / ASZ Silberberg (Stadt Hof, 09464) is in by-hof-stadt.mjs.
// Coordinates from the map data on the AZV page.
const src = 'https://www.azv-hof.de/privat/sammeleinrichtungen/wertstoffhoefe.html';
const common = {
  kreis: '09475', operator: 'Abfallzweckverband Stadt und Landkreis Hof (AZV Hof)', appointment: 'none',
  fees: [{ item: 'Wertstoffe aus Privathaushalten in haushaltsüblichen Mengen', price: 'kostenlos' }],
  fees_source_url: src,
  notes: [
    'Bauschutt nur in haushaltsüblichen Kleinmengen.',
    'Restmüll, Altreifen, Akten/Datenträger und E-Bike-Akkus nur am Wertstoffhof Hof (Silberberg); Problemabfälle am Wertstoffhof Hof oder beim Problemstoffmobil.',
  ],
  accepts: A({
    hout: 'keine kompletten Fenster, Möbel zerlegt', textiel: 'Altkleider, Schuhe, Federbetten', batterijen: 'Trockenbatterien bis 500 g, Pole abkleben', puin: 'haushaltsübliche Kleinmengen, auch Porzellan',
    cd: '', elektrisch: 'Kleingeräte, Bildschirme, Haushaltsgroßgeräte', 'koel-vries': '', lampen: 'Energiesparlampen, LED, Leuchtstoffröhren unter 60 cm', vlakglas: 'ohne Rahmen',
    tuinafval: 'ohne Steine, Erde, Altholz', glas: '', 'harde-kunststof': 'kein PVC, keine Verpackungen', metaal: 'Schrott, NE-Metalle, Kabel', papier: 'Papier und Kartonagen',
    kurk: 'keine schwarzen Dämmkorkplatten', piepschuim: 'nur Verpackungen, Chips separat', cartridges: '', pmd: '', frituurvet: '',
  }),
  not_accepted: ['restafval', 'banden', 'kca', 'grond', 'boomstronken'],
  limits: 'Nur Wertstoffe aus Privathaushalten in haushaltsüblichen Mengen; Bauschutt nur Kleinmengen.',
  access: 'Wertstoffe aus Privathaushalten im Verbandsgebiet des AZV Hof (Stadt und Landkreis Hof).',
  phone: '09281 7259-95',
  exceptions: X({ '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: src,
  hours_note: 'Letzter Einlass 10 Minuten vor Betriebsende. Ostersamstag (27.03.2027) geöffnet.',
  none: ['payment', 'holidays'],
  source_url: src, checked_at: '2026-12-18',
};
const SMALL = 'fr 09:00-12:30,13:30-17:00; sa 08:00-12:00';
const w = (city, site, name, address, lat, lng, extra = {}) => L({ ...common, city, site, name, address, hours: H(SMALL), lat, lng, ...extra });
export default [
  L({ ...common, city: 'Münchberg', site: 'angermuehlenweg', name: 'Wertstoffhof Münchberg', address: 'Angermühlenweg, 95213 Münchberg',
    hours: H('mi 10:00-12:30,13:30-18:00; fr 09:00-12:30,13:30-17:00; sa 08:00-12:00'), lat: 50.1915722, lng: 11.8004537 }),
  w('Bad Steben', 'klaeranlage', 'Wertstoffhof Bad Steben', 'An der ehem. Kläranlage, 95138 Bad Steben', 50.3627486, 11.6535786),
  w('Helmbrechts', 'max-planck-strasse', 'Wertstoffhof Helmbrechts', 'Max-Planck-Straße 13, 95233 Helmbrechts', 50.231862, 11.724034),
  w('Naila', 'kalkofen', 'Wertstoffhof Naila', 'Gewerbegebiet Kalkofen, 95119 Naila', 50.319242, 11.686697),
  w('Oberkotzau', 'ziegeleistrasse', 'Wertstoffhof Oberkotzau', 'Ziegeleistraße (ehem. Ziegelwerk Schaller), 95145 Oberkotzau', 50.271355, 11.921384),
  w('Rehau', 'zehstrasse', 'Wertstoffhof Rehau', 'Zehstraße (Nähe Stadtbauhof), 95111 Rehau', 50.255534, 12.041777),
  w('Schwarzenbach an der Saale', 'siemensstrasse', 'Wertstoffhof Schwarzenbach (Saale)', 'Werner-von-Siemens-Straße, 95126 Schwarzenbach an der Saale', 50.224112, 11.943858),
  w('Schwarzenbach am Wald', 'nordstrasse', 'Wertstoffhof Schwarzenbach (Wald)', 'Nordstraße 20 (Am alten Gericht), 95131 Schwarzenbach am Wald', 50.290651, 11.633268,
    { checked_at: '2026-12-18',
      verify: '[quelle] AZV-Listen (Wertstoffhöfe, Standorte/Öffnungszeiten) markieren den Hof mit * ohne Fußnote; Bedeutung auf keiner offiziellen Seite. Adresse Nordstraße 20 laut AZV-Kartendaten.' }),
  w('Selbitz', 'stadtbauhof', 'Wertstoffhof Selbitz', 'Josef-Witt-Straße 5 (Stadtbauhof), 95152 Selbitz', 50.315852, 11.744623),
];
