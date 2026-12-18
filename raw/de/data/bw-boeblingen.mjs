import { H, X, L } from '../lib.mjs';
const src = 'https://www.awb-bb.de/start/entsorgen/wertstoffhofliste.html';
const common = {
  kreis: '08115', operator: 'Abfallwirtschaftsbetrieb des Landkreises Böblingen (AWB)', appointment: 'none', phone: '07031 663-1550',
  notes: [
    'Angenommen werden u. a. Papier und Kartonage, Glas, Dosen, Aluminium, Schrott, Kork, Alttextilien, Kunststofffolie, Kunststoffflaschen und Hartkunststoff.',
    'Elektro-Großgeräte, Schadstoffe und Altreifen nur auf einem Teil der Wertstoffhöfe (siehe Legende auf der AWB-Seite).',
  ],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: src,
  source_url: src,
};
const SA = 'sa 09:00-15:00';
const R = (city, site, address, h, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${extra.label || city}`, address, hours: H(`${h}; ${SA}`), ...extra, label: undefined });
const small = 'mi,fr 15:00-18:00';
export default [
  R('Aidlingen', 'tannenweg', 'Tannenweg 32, Aidlingen', small),
  R('Altdorf', 'schulstrasse', 'Schulstraße 41, Altdorf', 'mi 15:00-18:00'),
  R('Böblingen', 'hulb', 'Hanns-Klemm-Straße 31, Böblingen', 'mo-fr 10:00-18:00', { district: 'Hulb', label: 'Böblingen-Hulb' }),
  R('Böblingen', 'schoenaicher-strasse', 'Schönaicher Straße 71, Böblingen', 'mo-fr 10:00-18:00'),
  R('Bondorf', 'boschstrasse', 'Boschstraße 22, Bondorf', small),
  R('Deckenpfronn', 'porschestrasse', 'Porschestraße 1, Deckenpfronn', 'mi 15:00-18:00'),
  R('Ehningen', 'steinwerkstrasse', 'Steinwerkstraße 4, Ehningen', small),
  R('Gärtringen', 'steingrubenweg', 'Steingrubenweg (neben Schwarzwaldhalle), Gärtringen', small),
  R('Gäufelden', 'nebringen', 'Etzwiesenallee 30, Gäufelden-Nebringen', small, { district: 'Nebringen', label: 'Gäufelden-Nebringen' }),
  R('Grafenau', 'doeffingen', 'Stegmühle 17/1, Grafenau-Döffingen', small, { district: 'Döffingen', label: 'Grafenau-Döffingen' }),
  R('Herrenberg', 'kreidlerstrasse', 'Kreidlerstraße 5, Herrenberg', 'mo-fr 10:00-18:00'),
  R('Herrenberg', 'kayh', 'Gipswerkstraße 19, Herrenberg-Kayh', 'mi,fr 10:00-18:00', { district: 'Kayh', label: 'Herrenberg-Kayh' }),
  R('Hildrizhausen', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 4, Hildrizhausen', 'mi 15:00-18:00'),
  R('Holzgerlingen', 'carl-benz-strasse', 'Carl-Benz-Straße 16, Holzgerlingen', 'mi,fr 10:00-18:00'),
  R('Jettingen', 'hohenrainstrasse', 'Hohenrainstraße 15, Jettingen', small),
  R('Leonberg', 'hertichstrasse', 'Hertichstraße 79, Leonberg', 'mo-fr 09:00-18:00'),
  R('Leonberg', 'hoefingen', 'Röntgenstraße 39, Leonberg-Höfingen', small, { district: 'Höfingen', label: 'Leonberg-Höfingen' }),
  R('Magstadt', 'rudolf-diesel-strasse', 'Rudolf-Diesel-Straße 2, Magstadt', small),
  R('Mötzingen', 'oeschelbronner-strasse', 'Öschelbronner Straße 53, Mötzingen', small),
  R('Nufringen', 'carl-benz-strasse', 'Carl-Benz-Straße 25, Nufringen', small),
  R('Renningen', 'benzstrasse', 'Benzstraße 11, Renningen', 'mo,do,fr 10:00-18:00'),
  R('Renningen', 'malmsheim', 'Bei der Erddeponie (an der K 1013), Renningen-Malmsheim', 'mo-fr 07:30-12:00,13:00-16:00', { district: 'Malmsheim', label: 'Renningen-Malmsheim' }),
  R('Rutesheim', 'im-bonholz', 'Im Bonholz 1, Rutesheim', 'mo 15:00-18:00; mi-fr 15:00-18:00'),
  R('Schönaich', 'robert-bosch-strasse', 'Robert-Bosch-Straße 3, Schönaich', small),
  R('Sindelfingen', 'schwertstrasse', 'Schwertstraße 9, Sindelfingen', 'mo-fr 10:00-18:00'),
  R('Sindelfingen', 'darmsheim', 'Dagersheimer Straße 23, Sindelfingen-Darmsheim', small, { district: 'Darmsheim', label: 'Sindelfingen-Darmsheim' }),
  R('Sindelfingen', 'maichingen', 'Talstraße 46, Sindelfingen-Maichingen', 'mo,fr 15:00-18:00; di,mi 10:00-18:00', { district: 'Maichingen', label: 'Sindelfingen-Maichingen' }),
  R('Steinenbronn', 'umgehungsstrasse', 'Umgehungsstraße 100, 71144 Steinenbronn', 'mi,fr 13:00-18:00', { label: 'Waldenbuch/Steinenbronn', source_url: 'https://www.waldenbuch.de/start/buergerservice/wertstoffhof+waldenbuch-steinenbronn.html', checked_at: '2026-12-18' }),
  R('Weil der Stadt', 'josef-beyerle-strasse', 'Josef-Beyerle-Straße 33, Weil der Stadt', 'mo-fr 10:00-18:00'),
  R('Weil im Schönbuch', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 9, Weil im Schönbuch', small),
];
