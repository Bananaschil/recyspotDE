// Validates one or more raw/de/data files. Usage: node raw/de/check-file.mjs raw/de/data/be-bsr.mjs [...]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { WASTE } from './lib.mjs';
const codes = new Set(JSON.parse(fs.readFileSync('raw/de/kreise.json', 'utf8')).map((k) => k.code));
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const span = /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/;
const APPT = ['required', 'required_except', 'none', 'unknown'];
let errors = 0;
for (const f of process.argv.slice(2)) {
  const recs = (await import(pathToFileURL(path.resolve(f)))).default;
  for (const l of recs) {
    const err = (m) => { errors++; console.log(`ERROR ${f} ${l.name || '?'}: ${m}`); };
    for (const k of ['kreis', 'city', 'site', 'name', 'operator', 'address', 'hours', 'source_url']) if (!l[k]) err(`missing ${k}`);
    if (!codes.has(l.kreis)) err(`unknown kreis code "${l.kreis}"`);
    for (const g of l.serves || []) if (!codes.has(g)) err(`unknown kreis code in serves: "${g}"`);
    if (!APPT.includes(l.appointment)) err(`appointment must be one of ${APPT}`);
    if (!/^https?:\/\//.test(l.source_url || '')) err('source_url must be a URL');
    for (const d of DAYS) for (const s of l.hours?.[d] || []) if (!span.test(s) || s.split('-')[0] >= s.split('-')[1]) err(`bad span ${d} ${s}`);
    for (const a of l.alt_hours || []) if (!a.period) err(`alt_hours "${a.label}" needs a period`);
    for (const e of l.exceptions || []) if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date)) err(`bad exception date ${e.date}`);
    for (const a of l.accepts || []) if (!(a.type in WASTE)) err(`unknown accepts type ${a.type}`);
    for (const t of l.not_accepted || []) if (!(t in WASTE)) err(`unknown not_accepted type ${t}`);
    for (const t of l.not_accepted || []) if ((l.accepts || []).some((a) => a.type === t)) err(`${t} is in accepts and not_accepted`);
    if (l.accepts && new Set(l.accepts.map((a) => a.type)).size !== l.accepts.length) err('duplicate type in accepts');
    if (l.fees_year != null && ![2026, 2027].includes(l.fees_year)) err('fees_year must be 2026 or 2027');
    if (l.holidays != null && !['closed', 'open'].includes(l.holidays)) err("holidays must be 'closed' or 'open'");
    if (l.lat != null && !(l.lat > 47.2 && l.lat < 55.1 && l.lng > 5.8 && l.lng < 15.1)) err('lat/lng outside DE');
    for (const k of ['source_url', 'fees_source_url', 'exceptions_source_url', 'accepts_source_url', 'appointment_url']) if (l[k] != null && !/^https?:\/\//.test(l[k])) err(`${k} must be a URL`);
    if (l.verify != null && !/^\[(quelle|2027|saison|neu|blocked)\] /.test(l.verify)) err('verify must start with a tag: [quelle] [2027] [saison] [neu] [blocked]');
    for (const r of l.rules || []) {
      const kinds = ['weeks', 'nth', 'dates'].filter((k) => r[k]);
      if (kinds.length !== 1) err(`rule needs exactly one of weeks/nth/dates: ${JSON.stringify(r)}`);
      if (r.weeks && !['even', 'odd'].includes(r.weeks)) err(`rule weeks must be even/odd`);
      if (r.nth && !(Array.isArray(r.nth) && r.nth.every((n) => [1, 2, 3, 4, 5, -1].includes(n)))) err(`rule nth must be a list of 1-5 or -1`);
      if (r.dates && !(Array.isArray(r.dates) && r.dates.length && r.dates.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))) err(`rule dates must be YYYY-MM-DD`);
      if (!r.dates && !DAYS.includes(r.day)) err(`rule needs a day`);
      if (!r.spans?.length) err(`rule needs spans`);
      for (const s of r.spans || []) if (!span.test(s) || s.split('-')[0] >= s.split('-')[1]) err(`bad rule span ${s}`);
    }
    // No opening times at all is only allowed for appointment-only Höfe (hours_note must say how to book).
    const anyHours = DAYS.some((d) => l.hours?.[d]?.length) || (l.alt_hours || []).some((a) => DAYS.some((d) => a.hours?.[d]?.length)) || (l.rules || []).length;
    if (!anyHours && l.appointment !== 'required') console.log(`WARN ${f} ${l.name}: no opening times; use rules (R) or appointment: 'required' + hours_note`);
    if (!anyHours && l.appointment === 'required' && !l.hours_note && !l.appointment_url) err('appointment-only Hof needs hours_note or appointment_url');
  }
  console.log(`${f}: ${recs.length} records`);
}
console.log(errors ? `${errors} errors` : 'OK');
process.exit(errors ? 1 : 0);
