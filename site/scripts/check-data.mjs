// Validates locations.json and lists what still needs checking before a city can be indexed.
import fs from 'node:fs';
const file = 'locations-de.json';
const data = JSON.parse(fs.readFileSync(new URL('../src/data/' + file, import.meta.url)));
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const span = /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/;
let errors = 0;
const ids = new Set();
for (const l of data.locations) {
  const err = (m) => { errors++; console.log(`ERROR ${l.id}: ${m}`); };
  if (ids.has(l.id)) err('duplicate id');
  ids.add(l.id);
  for (const f of ['country', 'city', 'name', 'operator', 'address', 'hours', 'source_url', 'checked_at']) if (!l[f]) err(`missing ${f}`);
  if (l.country !== 'de') err('country must be de');
  for (const d of DAYS) {
    if (!Array.isArray(l.hours?.[d])) { err(`hours.${d} missing`); continue; }
    for (const s of l.hours[d]) {
      if (!span.test(s)) err(`bad span ${d} ${s}`);
      else if (s.split('-')[0] >= s.split('-')[1]) err(`span ends before it starts ${d} ${s}`);
    }
  }
  // Holiday closures: {date:'YYYY-MM-DD', closed:true} or {date, closes:'HH:MM'}, with a source.
  for (const e of l.exceptions || []) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) err(`exception has a bad date: ${JSON.stringify(e)}`);
    if (!e.closed && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.closes || '')) err(`exception needs closed:true or closes:'HH:MM': ${JSON.stringify(e)}`);
  }
    // Seasonal schedules need a machine-readable period, or the "open now" badge can't pick the right one.
  for (const a of l.alt_hours || []) {
    const p = a.period;
    const md = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
    if (!p) err(`alt_hours "${a.label}" has no period`);
    else if (p.wintertime) { if (p.offset_days !== undefined && !Number.isInteger(p.offset_days)) err(`alt_hours "${a.label}" offset_days must be an integer`); }
    else if (!md.test(p.from || '') || !md.test(p.to || '')) err(`alt_hours "${a.label}" period needs from/to as MM-DD`);
    for (const d of DAYS) for (const s of a.hours?.[d] || []) if (!span.test(s)) err(`bad span in alt_hours "${a.label}" ${d} ${s}`);
  }
}
const todo = data.locations.filter((l) => l.verify);
console.log(`${data.locations.length} locations, ${errors} errors`);
console.log(`\nStill to verify ([2027] = fees not yet published, page stays indexed; other tags = noindex):`);
for (const l of todo) console.log(`- ${l.id}: ${l.verify}`);
process.exit(errors ? 1 : 0);
