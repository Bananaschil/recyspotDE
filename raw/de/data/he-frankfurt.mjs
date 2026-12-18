import { H, L } from '../lib.mjs';
// FrankfurtPlus location data (FES), read in the browser: the page embeds the location list as JSON.
const src = (id) => `https://frankfurtplus.de/standorte/${id}`;
const common = { kreis: '06412', city: 'Frankfurt am Main', operator: 'FES Frankfurter Entsorgungs- und Service GmbH', appointment: 'none', hours: H('mo-sa 08:00-16:50') };
const free = [{ item: 'Papier, Grünabfälle, Sperrmüll, Elektrogeräte, Metalle (bis 1 m³; Grünabfälle bis 3 m³)', price: 'kostenlos' }];
const limits = 'Kostenfrei bis max. 1 m³, Grünabfälle bis 3 m³.';
const plus = { fees: free, limits, payment: 'Nur Kartenzahlung', notes: ['Kostenpflichtige Annahme von u. a. Bauschutt, Baumischabfällen und behandeltem Holz.', 'Kleinmengen-Anlieferung zu Fuß nur mit vorheriger Anmeldung am Container.'] };
export default [
  L({ ...common, ...plus, site: 'nord', district: 'Kalbach-Riedberg', name: 'Wertstoffhof Nord', address: 'Max-Holder-Straße 29, 60437 Frankfurt am Main', lat: 50.191489, lng: 8.646555,
    hours_note: 'Außerhalb der Öffnungszeiten Self-Service mit der MÄX-App: Mo-Sa 07:00-22:00.', source_url: src(58931) }),
  L({ ...common, fees: free, limits, site: 'ost', district: 'Bornheim', name: 'Wertstoffhof Ost', address: 'Weidenbornstraße 40, 60389 Frankfurt am Main', lat: 50.132528, lng: 8.705865, source_url: src(58934) }),
  L({ ...common, fees: free, limits, site: 'sued', district: 'Sachsenhausen', name: 'Wertstoffhof Süd', address: 'Seehofstraße 48, 60594 Frankfurt am Main', lat: 50.103308, lng: 8.696396, source_url: 'https://frankfurtplus.de/abgabeorte-kofferraumservice' }),
  L({ ...common, ...plus, site: 'west', district: 'Höchst', name: 'Wertstoffhof West', address: 'Palleskestraße 36a, 65929 Frankfurt am Main', lat: 50.105043, lng: 8.557762, source_url: 'https://frankfurtplus.de/abgabeorte-kofferraumservice' }),
  L({ ...common, fees: free, limits, notes: ['Keine Elektrogeräte.'], site: 'kleinmuellplatz-enkheim', district: 'Bergen-Enkheim', name: 'Kleinmüllplatz Barbarossastraße', address: 'Barbarossastraße, 60388 Frankfurt am Main', lat: 50.147749, lng: 8.766735, source_url: src(58924) }),
  L({ ...common, fees: free, limits, notes: ['Keine Elektrogeräte.'], site: 'kleinmuellplatz-bergen', district: 'Bergen-Enkheim', name: 'Kleinmüllplatz Landgraben', address: 'Landgraben, 60388 Frankfurt am Main', lat: 50.160084, lng: 8.74569,
    location_hint: 'Außerhalb von Bergen, nördlich der B 521 auf der rechten Seite.', hours_note: 'Self-Service mit der MÄX-App: Mo-Sa 17:10-22:00.', source_url: src(58927) }),
];
