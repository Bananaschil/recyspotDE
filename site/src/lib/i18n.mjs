// UI strings (German only). Data fields stay exactly as the official source words them.
export const DAY_NAMES = { mon: 'Montag', tue: 'Dienstag', wed: 'Mittwoch', thu: 'Donnerstag', fri: 'Freitag', sat: 'Samstag', sun: 'Sonntag' };
const DAY_SHORT = { mon: 'Mo', tue: 'Di', wed: 'Mi', thu: 'Do', fri: 'Fr', sat: 'Sa', sun: 'So' };
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

export function appointmentText(l) {
  if (l.appointment === 'required') return l.appointment_note || 'Ja, nur mit Termin';
  if (l.appointment === 'required_except') return l.appointment_note || 'Für einen Teil der Abfälle';
  if (l.appointment === 'none') return l.appointment_note || 'Nein, Anlieferung ohne Termin';
  return l.appointment_note || null;
}

// Period {from:'MM-DD', to:'MM-DD'} or {wintertime} as text.
export function periodText(p) {
  if (!p) return '';
  if (p.wintertime) return 'während der Winterzeit';
  const f = (md) => { const [m, d] = md.split('-').map(Number); return `${d}. ${MONTHS[m - 1]}`; };
  return `vom ${f(p.from)} bis ${f(p.to)}`;
}

// Irregular openings (rules) as text: "jeden 1. und 3. Samstag im Monat", "Samstag in ungeraden Kalenderwochen".
export function ruleText(r) {
  const day = DAY_NAMES[r.day];
  const nth = (n) => (n === -1 ? 'letzten' : `${n}.`);
  let s = r.dates ? 'an einzelnen Terminen'
    : r.weeks ? `${day} in ${r.weeks === 'even' ? 'geraden' : 'ungeraden'} Kalenderwochen`
    : r.nth ? `jeden ${r.nth.map(nth).join(r.nth.length > 2 ? ', ' : ' und ')} ${day} im Monat`
    : day;
  if (r.period) s += ` (${periodText(r.period)})`;
  return s;
}
export const spansText = (spans) => spans.join(' und ').replaceAll('-', ' – ');
export const dayShort = (d) => DAY_SHORT[d];

// Site pages (about, contact, disclaimer, privacy): path and menu label.
export const INFO_PAGES = {
  about: ['/ueber-uns/', 'Über Recyspot'],
  contact: ['/kontakt/', 'Kontakt'],
  disclaimer: ['/haftungsausschluss/', 'Haftungsausschluss'],
  privacy: ['/datenschutz/', 'Datenschutz'],
  imprint: ['/impressum/', 'Impressum'],
};
