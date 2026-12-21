// Validates English translations of German free text. A translation is rejected when any number, money amount,
// date or unit-bearing quantity differs from the German, so a translation can never change a fee or a limit.
// Usage: node scripts/check-en.mjs            -> checks src/data/translations-en.json
//        node scripts/check-en.mjs --merge    -> validates raw/en/done-*.json and merges the good ones in
//        node scripts/check-en.mjs --chunk 07 -> only reports problems in raw/en/done-07.json (no merge)
import fs from 'node:fs';

// "16 Uhr" = "16:00" and "2,00 €" = "€2.00" (trailing :00/.00/,00 dropped); separators are ignored.
const nums = (s) => (s.replace(/(\d)[:.,]00(?!\d)/g, '$1').match(/\d+(?:[.,]\d+)*/g) || [])
  .map((n) => n.replace(/[.,]/g, '').replace(/^0+(?=\d)/, '')).sort(); // "08:00" = "8 Uhr"
const money = (s) => /€|\bEUR\b(?![-\s]?pal)|\bEuros?\b(?![-\s]?pal)/i.test(s); // word-bounded: "teurer", "Euro pallet" are not amounts

export function problem(de, en) {
  if (typeof en !== 'string' || !en.trim()) return 'empty';
  const a = nums(de), b = nums(en);
  if (a.join('|') !== b.join('|')) return `numbers differ: [${a}] vs [${b}]`;
  if (money(de) !== money(en)) return 'currency mention differs';
  if (/[äöüß]/i.test(en) && !/[äöüß]/i.test(de)) return 'umlaut appeared';
  if (en.length > de.length * 2.2 + 25) return 'suspiciously long';
  return null;
}

const path = 'src/data/translations-en.json';
const TR = JSON.parse(fs.readFileSync(path, 'utf8'));

const ci = process.argv.indexOf('--chunk');
if (ci > 0) {
  const n = process.argv[ci + 1];
  const todo = JSON.parse(fs.readFileSync(`../raw/en/todo-${n}.json`, 'utf8'));
  const d = JSON.parse(fs.readFileSync(`../raw/en/done-${n}.json`, 'utf8'));
  const miss = todo.map((_, i) => i).filter((i) => !(String(i) in d));
  const bad = Object.entries(d).map(([i, en]) => [i, todo[Number(i)], en, todo[Number(i)] === undefined ? 'index not in todo' : problem(todo[Number(i)], en)]).filter((x) => x[3]);
  bad.forEach(([i, de, en, p]) => console.log(`- [${i}] ${p}
  DE: ${de}
  EN: ${en}`));
  console.log(`chunk ${n}: ${Object.keys(d).length}/${todo.length} translated, ${miss.length} missing${miss.length ? ' (' + miss.slice(0, 20).join(',') + ')' : ''}, ${bad.length} problems`);
} else if (process.argv.includes('--merge')) {
  const dir = '../raw/en';
  let ok = 0;
  const bad = [];
  for (const f of fs.readdirSync(dir).filter((f) => /^done-\d+\.json$/.test(f)).sort()) {
    // done-NN.json maps the index in todo-NN.json to the English text, so German keys are never retyped.
    const todo = JSON.parse(fs.readFileSync(`${dir}/${f.replace('done', 'todo')}`, 'utf8'));
    const d = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
    for (const [i, en] of Object.entries(d)) {
      const de = todo[Number(i)];
      if (de === undefined) { bad.push({ f, i, en, p: 'index not in todo' }); continue; }
      const p = problem(de, en);
      if (p) bad.push({ f, de, en, p });
      else { TR[de] = en.trim(); ok++; }
    }
  }
  const sorted = Object.fromEntries(Object.entries(TR).sort(([a], [b]) => (a < b ? -1 : 1)));
  fs.writeFileSync(path, JSON.stringify(sorted, null, 1) + '\n');
  fs.writeFileSync(`${dir}/rejected.json`, JSON.stringify(bad, null, 1));
  console.log(`merged ${ok}, rejected ${bad.length} (raw/en/rejected.json), total ${Object.keys(TR).length}`);
} else {
  const bad = Object.entries(TR).map(([de, en]) => [de, en, problem(de, en)]).filter((x) => x[2]);
  bad.slice(0, 20).forEach(([de, en, p]) => console.log(`- ${p}\n  DE: ${de}\n  EN: ${en}`));
  console.log(`${Object.keys(TR).length} translations, ${bad.length} problems`);
  if (bad.length) process.exit(1);
}
