// Writes the German free-text strings that still need an English translation to raw/en/todo-NN.json
// (chunks of CHUNK strings, a JSON array). Translate each chunk into raw/en/done-NN.json ({"index": "english"}),
// then run `npm run merge-en` to validate and merge into src/data/translations-en.json.
import fs from 'node:fs';
const CHUNK = Number(process.argv[2] || 600);
const L = JSON.parse(fs.readFileSync('src/data/locations-de.json', 'utf8')).locations;
const TR = JSON.parse(fs.readFileSync('src/data/translations-en.json', 'utf8'));
const set = new Set();
const add = (s) => { if (typeof s === 'string' && s.trim() && /[A-Za-zÄÖÜäöüß]/.test(s) && !TR[s]) set.add(s); };
for (const l of L) {
  [l.location_hint, l.hours_note, l.access, l.payment, l.limits, l.seasonal].forEach(add);
  for (const f of l.fees || []) { add(f.item); add(f.price); }
  for (const n of l.notes || []) add(n);
  for (const a of l.accepts || []) add(a.price);
  for (const a of l.alt_hours || []) if (!a.period) add(a.label);
}
const all = [...set].sort();
const dir = '../raw/en';
for (const f of fs.readdirSync(dir)) if (/^todo-\d+\.json$/.test(f)) fs.unlinkSync(`${dir}/${f}`);
for (let i = 0; i * CHUNK < all.length; i++) {
  fs.writeFileSync(`${dir}/todo-${String(i + 1).padStart(2, '0')}.json`, JSON.stringify(all.slice(i * CHUNK, (i + 1) * CHUNK), null, 1));
}
console.log(`${all.length} strings to translate in ${Math.ceil(all.length / CHUNK)} chunks of ${CHUNK} (raw/en/todo-NN.json)`);
