import { H, L } from '../lib.mjs';
// Stadt Osnabrück: Osnabrücker ServiceBetrieb (OSB). Three Recyclinghöfe + Abfallwirtschaftszentrum Piesberg.
// The 15 Gartenabfallplätze (seasonal, garden waste + some containers) are not included.
const flyer = 'https://nachhaltig.osnabrueck.de/fileadmin/nachhaltig/Dokumente/Flyer_Wertstoffhoefe_neues_Logo_07-2025.pdf';
const op = 'Stadt Osnabrück, Osnabrücker ServiceBetrieb';
const rh = (district, site, name, address, hint) => L({
  kreis: '03404', city: 'Osnabrück', district, site, name, operator: op, address, location_hint: hint,
  hours: H('mo,mi,fr 10:00-16:00; di,do 12:00-18:00; sa 11:00-17:00'), appointment: 'none', phone: '0541 323-3300',
  hours_note: 'Ganzjährig geöffnet.',
  fees: [{ item: 'Restmüllsäcke bis 120 Liter', price: 'kostenpflichtig' }],
  notes: ['Angenommen: Altglas, Altkleider/Schuhe, Altmetall, Altpapier/Pappe, Batterien (keine Autobatterien), CDs/DVDs, Elektrokleingeräte bis 50 cm Kantenlänge (keine Bildschirme, Mikrowellen, Kühlgeräte), Energiesparlampen (keine Leuchtstoffröhren), Folien, Gartenabfälle, Kork, Styropor-Formteile, Hartkunststoffe (PE/PP).', 'Kein Sperrmüll; dieser zum Abfallwirtschaftszentrum Piesberg.'],
  source_url: flyer,
});
export default [
  rh('Dodesheide', 'ellerstrasse', 'Recyclinghof Ellerstraße/Knollstraße', 'Ellerstraße/Knollstraße, Osnabrück'),
  rh('Sutthausen', 'st-florian-strasse', 'Recyclinghof St.-Florian-Straße', 'St.-Florian-Straße, Osnabrück', 'Am Sutthauser Bahnhof.'),
  rh('Wüste', 'limberger-strasse', 'Recyclinghof Limberger Straße', 'Limberger Straße, Osnabrück', 'Am Moskaubad.'),
  L({
    kreis: '03404', city: 'Osnabrück', district: 'Piesberg', site: 'awz-piesberg', name: 'Abfallwirtschaftszentrum Piesberg (AWZ)', operator: op,
    address: 'Fürstenauer Weg 152, 49090 Osnabrück', phone: '0541 323-1480', appointment: 'none',
    hours: H('mo-fr 07:30-16:30; sa 09:00-12:00'), hazardous: true,
    serves: ['03459'],
    fees: [
      { item: 'Elektro- und Kühlgeräte, Energiesparlampen/Leuchtstoffröhren, Tonerkartuschen, Altpapier/Pappe, Styropor-Formteile', price: 'kostenlos' },
      { item: 'Altglas, Altkleider, CDs/DVDs, Kork, Altmetall, Gelber Sack, Grünabfälle bis 1 m³, Schadstoffe bis 20 kg (Privatanlieferer aus Stadt und Landkreis Osnabrück, haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Sperrmüll, Hausmüll, Altholz, Bauschutt, Altreifen, Asbest, Flachglas, größere Grünabfallmengen, Schadstoffe über 20 kg', price: 'gebührenpflichtig' },
    ],
    fees_source_url: 'https://nachhaltig.osnabrueck.de/de/abfall/abfallwirtschaftszentrum-piesberg-awz/',
    notes: ['Abfälle getrennt anliefern, damit sie sortiert entladen werden können.'],
    source_url: 'https://nachhaltig.osnabrueck.de/de/abfall/abfallwirtschaftszentrum-piesberg-awz/',
  }),
];
