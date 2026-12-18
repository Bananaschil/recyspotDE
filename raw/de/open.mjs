// Lists the Kreise that are still open (no records, or a partial/blocked/todo status line), grouped by Land.
// Usage: node raw/de/open.mjs   (run node raw/de/build.mjs first)
import fs from 'node:fs';
const kreise = JSON.parse(fs.readFileSync('raw/de/kreise.json', 'utf8'));
const { locations } = JSON.parse(fs.readFileSync('site/src/data/locations-de.json', 'utf8'));
const rnd = (f) => +(f.match(/-r(\d+)\.json$/)?.[1] || 1);
const sfiles = fs.readdirSync('raw/de/status').filter((f) => f.endsWith('.json')).sort((a, b) => (rnd(a) - rnd(b)) || a.localeCompare(b));
const status = Object.assign({}, ...sfiles.map((f) => JSON.parse(fs.readFileSync('raw/de/status/' + f, 'utf8'))));
for (const [k, v] of Object.entries(status)) if (/^done/i.test(v)) delete status[k];
const has = new Set(locations.map((l) => l.kreis));
const open = kreise.filter((k) => (!has.has(k.code) || status[k.code]) && !/^none/i.test(status[k.code] || ''));
const byLand = {};
for (const k of open) (byLand[k.land] ||= []).push(k);
for (const [land, list] of Object.entries(byLand)) {
  console.log(`\n${land} (${list.length})`);
  for (const k of list) console.log(`  ${k.code}${has.has(k.code) ? '*' : ' '} ${k.name.padEnd(40)} ${status[k.code] ? status[k.code].slice(0, 90) : ''}`);
}
console.log(`\nopen: ${open.length} Kreise, ${(open.reduce((s, k) => s + k.pop, 0) / 1e6).toFixed(1)}M people  (* = has records but a status note)`);
