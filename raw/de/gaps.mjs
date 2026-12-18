// Lists missing fields per record. Usage: node raw/de/gaps.mjs raw/de/data/by-*.mjs  (no args = all files)
// A field counts as done when filled, or when the record's `none` list names it (source checked, nothing published),
// e.g. none: ['phone', 'payment'].
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const WANT = ['accepts', 'fees', 'limits', 'payment', 'phone', 'access', 'appointment', 'exceptions', 'holidays'];
const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync('raw/de/data').filter((f) => f.endsWith('.mjs')).map((f) => 'raw/de/data/' + f);
const tot = Object.fromEntries(WANT.map((k) => [k, 0]));
let n = 0;
for (const f of files) {
  for (const l of (await import(pathToFileURL(path.resolve(f)))).default) {
    n++;
    const miss = WANT.filter((k) => {
      if ((l.none || []).includes(k)) return false;
      const v = l[k];
      if (k === 'appointment') return !v || v === 'unknown';
      if (k === 'exceptions') return !(v && v.some((e) => e.date >= '2026-12-24'));
      return v == null || v === '' || (Array.isArray(v) && !v.length);
    });
    for (const k of miss) tot[k]++;
    if (miss.length) console.log(`${path.basename(f)} ${l.name}: ${miss.join(', ')}`);
  }
}
console.log(`\n${n} records; missing per field: ` + WANT.map((k) => `${k} ${tot[k]}`).join(', '));
