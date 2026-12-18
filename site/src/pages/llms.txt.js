import { SITE_URL, SITE_NAME } from '../config.mjs';
import { locations, orte, hasEn, kreise, laender, landUrl, wasteTypes, wasteUrl, wasteLabel, wasteIndexUrl, isOpenLoc, GUIDE_URL } from '../lib/data.mjs';

// Short llms.txt, generated from the data so the numbers never go stale.
export function GET() {
  const u = (p) => new URL(p, SITE_URL).href;
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> Opening hours, fees, appointment rules and accepted waste streams of ${locations.filter(isOpenLoc).length} Wertstoffhöfe and Recyclinghöfe (public recycling centres) in Germany. Every value comes from the district (Landkreis), the city or the public waste operator, with a source link and check date per location.`,
    '',
    `- ${orte().length} town pages in German (/wertstoffhof/), ${kreise().filter((k) => k.locations.length).length} districts and cities covered.`,
    `- English pages for the ${orte().filter(hasEn).length} towns in independent cities (/en/recycling-centre/), plus states, waste streams and a guide.`,
    '- Pages with an unresolved data question are marked noindex until confirmed.',
    '',
    '## Overview pages',
    `- [Home (German)](${u('/')})`,
    `- [Home (English)](${u('/en/')})`,
    `- [Guide: how German recycling centres work (English)](${u(GUIDE_URL)})`,
    `- [What each centre accepts (per waste stream)](${u(wasteIndexUrl('en'))})`,
    '',
    '## States',
    ...laender().map((L) => `- [${L.name}](${u(landUrl(L, 'en'))})`),
    '',
    '## Waste streams',
    ...wasteTypes().map((w) => `- [${wasteLabel(w.type, 'en')}](${u(wasteUrl(w.type, 'en'))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
