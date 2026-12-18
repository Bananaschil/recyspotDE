import { cities, cityName, provinceOf } from '../lib/data.mjs';

// Compact index for the header search, fetched only when someone focuses the search box.
// Row: [name NL, name FR, province NL, province FR, number of locations, slug, country]
export function GET() {
  const rows = ['be', 'nl'].flatMap((country) => cities(country).map((c) => {
    const p = country === 'be' ? provinceOf(c.locations[0]) : null;
    return [cityName(c.city, 'nl'), cityName(c.city, 'fr'), p ? p.nl : 'Nederland', p ? p.fr : 'Pays-Bas', c.locations.length, c.slug, country];
  }));
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
