// Which opening-hours schedule applies on a given day. Shared by the city-page script (browser) and the tests.

// Calendar date and time in Brussels, via formatToParts (parsing a locale string back into a Date fails in some browsers).
export function brusselsNow(date = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, day: p.weekday.slice(0, 3).toLowerCase(), mins: (+p.hour % 24) * 60 + +p.minute };
}

// Last Sunday of a month (EU clock changes happen on the last Sunday of March and October), as a UTC day number.
const dayNo = (y, m, d) => Date.UTC(y, m - 1, d) / 86400000;
function lastSunday(y, m) {
  const last = new Date(Date.UTC(y, m, 0)); // day 0 of next month = last day of month m
  return dayNo(y, m, last.getUTCDate() - last.getUTCDay());
}

// period: { from: 'MM-DD', to: 'MM-DD' } (inclusive, may wrap past new year)
//      or { wintertime: true, offset_days: n } (from n days after the October clock change until n days after the March one)
export function periodActive(period, { y, m, d }) {
  if (!period) return false;
  if (period.wintertime) {
    const n = period.offset_days || 0;
    const today = dayNo(y, m, d);
    return today >= lastSunday(y, 10) + n || today < lastSunday(y, 3) + n;
  }
  const md = `${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return period.from <= period.to ? md >= period.from && md <= period.to : md >= period.from || md <= period.to;
}

// Index of the schedule that applies: the first alternative whose period covers today, otherwise 0 (the main schedule).
export function activeSchedule(periods, now) {
  const i = periods.findIndex((p, idx) => idx > 0 && periodActive(p, now));
  return i > 0 ? i : 0;
}

const toMin = (s) => { const [h, mi] = s.split(':').map(Number); return h * 60 + mi; };
export const isOpenAt = (hours, day, mins) => (hours[day] || []).some((span) => { const [a, b] = span.split('-'); return mins >= toMin(a) && mins < toMin(b); });

// Holiday closures / early closing for one day: [{date:'YYYY-MM-DD', closed:true} | {date, closes:'HH:MM'}].
export const isoDate = ({ y, m, d }) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

// ISO 8601 calendar week (Kalenderwoche) of a date.
export function isoWeek({ y, m, d }) {
  const t = new Date(Date.UTC(y, m - 1, d));
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7) + 3); // Thursday of this week
  const w1 = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  w1.setUTCDate(w1.getUTCDate() - ((w1.getUTCDay() + 6) % 7) + 3); // Thursday of week 1
  return 1 + Math.round((t - w1) / 604800000);
}

// Openings without a fixed weekly rhythm (used by the DE data). Each rule adds `spans` on the days it matches:
//   { day: 'sat', weeks: 'even' | 'odd', spans }   even/odd ISO calendar weeks ("gerade/ungerade KW")
//   { day: 'sat', nth: [1, 3], spans }             n-th weekday of the month; -1 = last ("1. und 3. Samstag")
//   { dates: ['2027-01-09', ...], spans }          explicit dates (a published list of Termine)
// Optional `period` (same shape as alt_hours periods) limits a rule to a season.
const WD = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
export function ruleMatches(r, now) {
  if (r.period && !periodActive(r.period, now)) return false;
  if (r.dates) return r.dates.includes(isoDate(now));
  const day = now.day || WD[new Date(Date.UTC(now.y, now.m - 1, now.d)).getUTCDay()];
  if (r.day !== day) return false;
  if (r.weeks) return isoWeek(now) % 2 === (r.weeks === 'even' ? 0 : 1);
  if (r.nth) {
    const last = now.d + 7 > new Date(Date.UTC(now.y, now.m, 0)).getUTCDate();
    return r.nth.some((n) => (n === -1 ? last : Math.ceil(now.d / 7) === n));
  }
  return false;
}
export const ruleSpans = (rules, now) => (rules || []).filter((r) => ruleMatches(r, now)).flatMap((r) => r.spans);

// The next `count` dates (from `now`, inclusive, within `days` days) on which a rule opens, for "Nächste Termine".
export function nextRuleDates(rules, now, count = 3, days = 120) {
  const out = [];
  for (let i = 0; i < days && out.length < count; i++) {
    const t = new Date(Date.UTC(now.y, now.m - 1, now.d + i));
    const day = { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), day: WD[t.getUTCDay()] };
    const spans = ruleSpans(rules, day);
    if (spans.length) out.push({ date: isoDate(day), day: day.day, spans });
  }
  return out;
}

export function isOpenNow(hours, exceptions, now, rules) {
  const ex = (exceptions || []).find((e) => e.date === isoDate(now));
  if (ex?.closed) return false;
  const spans = [...(hours[now.day] || []), ...ruleSpans(rules, now)];
  const open = spans.some((span) => { const [a, b] = span.split('-'); return now.mins >= toMin(a) && now.mins < toMin(b); });
  if (ex?.closes) return open && now.mins < toMin(ex.closes);
  return open;
}
