import { H, L } from '../lib.mjs';
// Landkreis Emmendingen: 12 Recyclinghöfe (Landratsamt, Abfallwirtschaft). No Sperrmüll on the Höfe.
const SRC = 'https://www.landkreis-emmendingen.de/verwaltung-service/abfallwirtschaft/annahmestellen/recyclinghoefe';
const A = 'fr 13:00-17:00; sa 09:00-13:00';
const B = 'fr 13:00-17:00; sa 09:00-14:00';
const hof = (city, site, address, hours, o = {}) => L({
  kreis: '08316', city, site, name: `Recyclinghof ${o.label || city}`,
  operator: 'Landratsamt Emmendingen, Abfallwirtschaft',
  address, hours: H(hours),
  appointment: 'none',
  phone: '07641 451-9700',
  access: 'Für die Bevölkerung aus dem Landkreis Emmendingen kostenlos. Verpackungsmaterial aus Gewerbebetrieben in größeren Mengen ausgeschlossen.',
  fees: [{ item: 'Wertstoffe', price: 'kostenlos' }],
  fees_source_url: SRC,
  limits: 'Max. 0,5 m³ je Woche und Wertstoffart.',
  notes: [
    'Angenommen: Glas, Zeitungen, Kartonagen/Altpapier, Metallschrott, Elektrogeräte (ohne Kühlgeräte und Leuchtkörper), Aluminium, Korken, Altkleider und Schuhe, Folien, Gerätebatterien, große Kunststoffteile.',
    'Kein Sperrmüll, keine Kühlgeräte, keine Autobatterien.',
  ],
  source_url: SRC,
  ...(o.district ? { district: o.district } : {}),
});
export default [
  hof('Bahlingen am Kaiserstuhl', 'recyclinghof', 'Bahnhofstraße (beim Bauhof), Bahlingen', A, { label: 'Bahlingen' }),
  hof('Elzach', 'recyclinghof', 'Am Rißlersberg (Richtung Yach), Elzach', A),
  hof('Riegel am Kaiserstuhl', 'recyclinghof', 'Im Oberwald 9, Riegel', A, { label: 'Riegel' }),
  hof('Sasbach am Kaiserstuhl', 'recyclinghof', 'Alte Kläranlage, Sasbach', A, { label: 'Sasbach' }),
  hof('Denzlingen', 'recyclinghof', 'Gewann Mattstein, Kreisstraße nach Vörstetten, Denzlingen', B),
  hof('Emmendingen', 'recyclinghof', 'Denzlinger Straße, Emmendingen', B),
  hof('Endingen am Kaiserstuhl', 'recyclinghof', 'Marckolsheimer Straße, Endingen', B, { label: 'Endingen' }),
  hof('Gutach im Breisgau', 'bleibach', 'Hintermatte 2 (beim Bauhof), Gutach-Bleibach', B, { label: 'Gutach-Bleibach', district: 'Bleibach' }),
  hof('Herbolzheim', 'recyclinghof', 'beim Klärwerk/Rasthof, Herbolzheim', B),
  hof('Kenzingen', 'recyclinghof', 'bei der Kläranlage, Kenzingen', B),
  hof('Waldkirch', 'recyclinghof', 'Brunnenrain 1 (Auffahrt zur B294 Richtung Freiburg), Waldkirch', B),
  hof('Teningen', 'recyclinghof', 'Wiedlemattenweg (beim Bauhof), Teningen', 'do 16:30-18:30; sa 09:00-13:00'),
];
