// Helpers for the German data files in raw/de/data/*.mjs. Each data file exports `default` = array of records.
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DE = { mo: 0, di: 1, mi: 2, do: 3, fr: 4, sa: 5, so: 6 };

// H('mo-fr 08:30-16:00; sa 09:00-12:00,13:00-16:00') -> {mon:[...],...,sun:[]}
// Day parts: 'mo-sa' (range), 'di,do,sa' (list), 'mo' (single). Unlisted days are closed.
export function H(spec) {
  const out = Object.fromEntries(DAYS.map((d) => [d, []]));
  for (const part of spec.split(';').map((s) => s.trim()).filter(Boolean)) {
    const [days, spans] = part.split(/\s+/);
    const idx = [];
    for (const d of days.split(',')) {
      const [a, b] = d.split('-');
      if (!(a in DE) || (b && !(b in DE))) throw new Error(`bad day "${d}" in "${spec}"`);
      if (b) for (let i = DE[a]; i <= DE[b]; i++) idx.push(i);
      else idx.push(DE[a]);
    }
    const list = spans.split(',').map((s) => s.replace(/\./g, ':').replace(/^(\d):/, '0$1:').replace(/-(\d):/, '-0$1:'));
    for (const i of idx) out[DAYS[i]] = list;
  }
  return out;
}

// Openings without a fixed weekly rhythm -> record field `rules: [R(...), ...]` (logic in site/src/lib/season.mjs).
//   R('sa 09:00-12:00', { weeks: 'even' })          Samstag in geraden Kalenderwochen ('odd' = ungerade)
//   R('sa 10:00-12:00', { nth: [1, 3] })            1. und 3. Samstag im Monat; nth: [-1] = letzter
//   R('09:00-12:00', { dates: ['2027-01-09'] })     published list of dates (no day part)
// Options may add `period` (like alt_hours, e.g. { from: '04-01', to: '10-31' }) and `label`.
export function R(spec, opts = {}) {
  const parts = spec.trim().split(/\s+/);
  const day = parts.length > 1 ? parts.shift() : null;
  if (day && !(day in DE)) throw new Error(`bad day "${day}" in "${spec}"`);
  if (!day && !opts.dates) throw new Error(`R("${spec}") needs a day unless it has dates`);
  const spans = parts[0].split(',').map((s) => s.replace(/\./g, ':').replace(/^(\d):/, '0$1:').replace(/-(\d):/, '-0$1:'));
  return { ...(day ? { day: DAYS[DE[day]] } : {}), ...opts, spans };
}

// Christmas/New Year closures: X({ '2026-12-24': '12:00', '2026-12-25': 0 }) -> exceptions[] (0 = closed all day)
export const X = (o) => Object.entries(o).map(([date, v]) => (v ? { date, closes: v } : { date, closed: true }));

// One record. `kreis` is the 5-digit Destatis Kreis code (raw/de/kreise.json); `city` is the town/district where the Hof is.
export function L(r) {
  return { country: 'de', ...r, appointment: r.appointment || 'unknown', fees: r.fees || [], checked_at: r.checked_at || '2026-12-06' };
}
