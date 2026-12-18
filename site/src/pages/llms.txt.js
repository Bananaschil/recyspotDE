import { SITE_URL, SITE_NAME } from '../config.mjs';
import { locations, cities, provinces, provinceUrl, sundayUrl, holidayUrl } from '../lib/data.mjs';

// Short llms.txt (seo-geo skill, section 4: harmless when small; no llms-full.txt or markdown mirrors).
// Generated from the data so the numbers never go stale.
export function GET() {
  const u = (p) => new URL(p, SITE_URL).href;
  const be = locations.filter((l) => l.country === 'be').length;
  const nl = locations.filter((l) => l.country === 'nl').length;
  const provs = provinces().sort((a, b) => a.nl.localeCompare(b.nl, 'nl'));
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> Opening hours, appointment rules, access rules and fees of ${be} recycling parks (recyclageparken / containerparken / recyparcs) in Belgium and ${nl} milieustraten in the Netherlands, in Dutch and French. Every value comes from the municipality or the waste operator, with a source link and check date per location.`,
    '',
    `- ${cities('be').length + cities('nl').length} municipalities, one page per municipality per language.`,
    '- Locations with an unresolved data question are marked noindex until confirmed.',
    '',
    '## Overview pages',
    `- [Home (Dutch)](${u('/')})`,
    `- [Accueil (French)](${u('/fr/')})`,
    `- [Recycling parks open on Sunday (Dutch)](${u(sundayUrl('nl'))})`,
    `- [Recyparcs ouverts le dimanche (French)](${u(sundayUrl('fr'))})`,
    `- [Recycling parks over Christmas and New Year (Dutch)](${u(holidayUrl('nl'))})`,
    `- [Recyparcs pendant les fêtes (French)](${u(holidayUrl('fr'))})`,
    '',
    '## Provinces',
    ...provs.map((p) => `- [${p.nl} / ${p.fr}](${u(provinceUrl(p, 'nl'))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
