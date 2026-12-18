import { SITE_URL, SITE_NAME } from '../config.mjs';
import { locations, orte, kreise, laender, landUrl, wasteTypes, wasteUrl, WASTE_INDEX_URL, isOpenLoc } from '../lib/data.mjs';

// Short llms.txt, generated from the data so the numbers never go stale.
export function GET() {
  const u = (p) => new URL(p, SITE_URL).href;
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> Opening hours, fees, appointment rules and accepted waste streams of ${locations.filter(isOpenLoc).length} Wertstoffhöfe / Recyclinghöfe (municipal recycling centres) in Germany, in German. Every value comes from the Kreis, the city or the public waste operator, with a source link and check date per location.`,
    '',
    `- ${orte().length} town pages, ${kreise().filter((k) => k.locations.length).length} of ${kreise().length} Kreise and kreisfreie Städte covered.`,
    '- Pages with an unresolved data question are marked noindex until confirmed.',
    '',
    '## Overview pages',
    `- [Home](${u('/')})`,
    `- [What each Hof accepts (per waste stream)](${u(WASTE_INDEX_URL)})`,
    '',
    '## Länder',
    ...laender().map((L) => `- [${L.name}](${u(landUrl(L))})`),
    '',
    '## Waste streams',
    ...wasteTypes().map((w) => `- [${w.label}](${u(wasteUrl(w.type))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
