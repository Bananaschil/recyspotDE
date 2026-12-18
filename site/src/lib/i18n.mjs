// UI strings for recyspot.de in German and English. Data fields (access rules, notes, fees) stay in German,
// exactly as the official source words them; English pages say so.
export const T = {
  de: {
    locale: 'de-DE', htmlLang: 'de', home: 'Start', skip: 'Zum Inhalt',
    days: { mon: 'Montag', tue: 'Dienstag', wed: 'Mittwoch', thu: 'Donnerstag', fri: 'Freitag', sat: 'Samstag', sun: 'Sonntag' },
    closed: 'geschlossen', and: ' und ', today: 'heute', validNow: 'gilt jetzt', openNow: 'Jetzt geöffnet', closedNow: 'Jetzt geschlossen',
    hours: 'Öffnungszeiten', operatedBy: 'betrieben von', practical: 'Gut zu wissen',
    apptQ: 'Termin nötig?', apptYes: 'Ja, nur mit Termin', apptPart: 'Für einen Teil der Abfälle', apptNo: 'Nein, Anlieferung ohne Termin',
    access: 'Wer darf anliefern?', pay: 'Bezahlen', limits: 'Mengen', hazardous: 'Schadstoffe', hazardousYes: 'Annahme von Schadstoffen (Problemabfällen) an diesem Hof',
    apptButton: 'Termin buchen →', route: 'Route planen',
    fees: (y) => `Gebühren${y ? ` ${y}` : ''}`, fees2027: 'Die Gebühren für 2027 sind noch nicht veröffentlicht. Gebühren ändern sich meist zum 1. Januar.',
    exceptions: 'Feiertage und abweichende Zeiten', holidaysClosed: 'An gesetzlichen Feiertagen geschlossen.',
    exClosed: 'geschlossen', exCloses: (h) => `geöffnet bis ${h}`, source: 'Quelle', sourceAccepts: 'Quelle Abfallarten',
    acceptsH: 'Was wird hier angenommen?', notAccepted: 'Nicht angenommen', officialPage: 'offizielle Seite', feesWord: 'Gebühren',
    checkedOn: 'geprüft am', reportError: 'Fehler gefunden?', correction: 'Korrektur', alsoFor: 'Auch für Einwohner von',
    permClosed: 'Dauerhaft geschlossen', tempClosed: 'Vorübergehend geschlossen',
    rulesH: 'Zusätzliche Öffnungstage', rulesOnlyH: 'Öffnungstage', nextDates: 'Nächste Termine (ohne Feiertage)',
    menu: 'Hauptmenü', states: 'Bundesländer', wasteMenu: 'Was wird angenommen?',
    search: 'Ort oder Landkreis suchen', searchShort: 'Ort oder Landkreis suchen…', searchEmpty: 'Nichts gefunden',
    tagline: 'Alle Wertstoff- und Recyclinghöfe in Deutschland', footer: 'Alle Angaben stammen direkt vom Landkreis, der Stadt oder dem öffentlichen Entsorger, mit Quelle und Prüfdatum für jeden Hof.',
    byState: 'Nach Bundesland', siteInfo: 'Über diese Seite', rights: 'Unabhängiges Projekt, nicht verbunden mit einer Kommune oder einem Entsorger.',
    otherLang: 'English', otherLangShort: 'EN', sponsored: 'Anzeige',
    leadTitle: (c) => `Zu viel für eine Fahrt zum Wertstoffhof${c ? ` in ${c}` : ''}?`,
  },
  en: {
    locale: 'en-GB', htmlLang: 'en', home: 'Home', skip: 'Skip to content',
    days: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
    closed: 'closed', and: ' and ', today: 'today', validNow: 'applies now', openNow: 'Open now', closedNow: 'Closed now',
    hours: 'Opening hours', operatedBy: 'run by', practical: 'Good to know',
    apptQ: 'Appointment needed?', apptYes: 'Yes, by appointment only', apptPart: 'For some types of waste', apptNo: 'No, just drive up',
    access: 'Who can use it', pay: 'Payment', limits: 'Amounts', hazardous: 'Hazardous waste', hazardousYes: 'Hazardous household waste is accepted here',
    apptButton: 'Book an appointment →', route: 'Get directions',
    fees: (y) => `Fees${y ? ` ${y}` : ''}`, fees2027: 'The 2027 fees have not been published yet. Fees usually change on 1 January.',
    exceptions: 'Public holidays and special hours', holidaysClosed: 'Closed on public holidays.',
    exClosed: 'closed', exCloses: (h) => `open until ${h}`, source: 'Source', sourceAccepts: 'Source for waste types',
    acceptsH: 'What can you bring here?', notAccepted: 'Not accepted', officialPage: 'official page', feesWord: 'fees',
    checkedOn: 'checked on', reportError: 'spotted a mistake?', correction: 'Correction', alsoFor: 'Also open to residents of',
    permClosed: 'Permanently closed', tempClosed: 'Temporarily closed',
    rulesH: 'Extra opening days', rulesOnlyH: 'Opening days', nextDates: 'Next dates (excluding public holidays)',
    menu: 'Main menu', states: 'States', wasteMenu: 'What can I bring?',
    search: 'Search your town', searchShort: 'Search your town…', searchEmpty: 'Nothing found',
    tagline: 'Every recycling centre in Germany', footer: 'All information comes straight from the district, the city or the public waste company, with a source and check date for every location.',
    byState: 'By state', siteInfo: 'About this site', rights: 'Independent project, not affiliated with any municipality or waste company.',
    otherLang: 'Deutsch', otherLangShort: 'DE', sponsored: 'Sponsored',
    leadTitle: (c) => `Too much for one trip to the recycling centre${c ? ` in ${c}` : ''}?`,
  },
};
export const DAY_NAMES = T.de.days;
const DAY_SHORT = { de: { mon: 'Mo', tue: 'Di', wed: 'Mi', thu: 'Do', fri: 'Fr', sat: 'Sa', sun: 'So' }, en: { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' } };
const MONTHS = {
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export function appointmentText(l, lang = 'de') {
  const t = T[lang];
  if (l.appointment === 'required') return lang === 'de' ? (l.appointment_note || t.apptYes) : t.apptYes;
  if (l.appointment === 'required_except') return l.appointment_note || t.apptPart;
  if (l.appointment === 'none') return lang === 'de' ? (l.appointment_note || t.apptNo) : t.apptNo;
  return l.appointment_note || null;
}

// Period {from:'MM-DD', to:'MM-DD'} or {wintertime} as text.
export function periodText(p, lang = 'de') {
  if (!p) return '';
  if (p.wintertime) return lang === 'en' ? 'during winter time' : 'während der Winterzeit';
  const f = (md) => { const [m, d] = md.split('-').map(Number); return lang === 'en' ? `${d} ${MONTHS.en[m - 1]}` : `${d}. ${MONTHS.de[m - 1]}`; };
  return lang === 'en' ? `from ${f(p.from)} to ${f(p.to)}` : `vom ${f(p.from)} bis ${f(p.to)}`;
}
// Seasonal schedule heading: the German label from the source, or the period in English.
export function periodLabel(a, lang = 'de') {
  if (lang !== 'en' || !a.period) return a.label;
  const s = periodText(a.period, 'en');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Irregular openings (rules) as text: "jeden 1. und 3. Samstag im Monat" / "1st and 3rd Saturday of the month".
export function ruleText(r, lang = 'de') {
  const t = T[lang];
  const day = t.days[r.day];
  let s;
  if (lang === 'en') {
    const ord = (n) => (n === -1 ? 'last' : `${n}${['', 'st', 'nd', 'rd'][n] || 'th'}`);
    s = r.dates ? 'on set dates'
      : r.weeks ? `${day} in ${r.weeks === 'even' ? 'even' : 'odd'} calendar weeks`
      : r.nth ? `${r.nth.map(ord).join(r.nth.length > 2 ? ', ' : ' and ')} ${day} of the month`
      : day;
  } else {
    const nth = (n) => (n === -1 ? 'letzten' : `${n}.`);
    s = r.dates ? 'an einzelnen Terminen'
      : r.weeks ? `${day} in ${r.weeks === 'even' ? 'geraden' : 'ungeraden'} Kalenderwochen`
      : r.nth ? `jeden ${r.nth.map(nth).join(r.nth.length > 2 ? ', ' : ' und ')} ${day} im Monat`
      : day;
  }
  if (r.period) s += ` (${periodText(r.period, lang)})`;
  return s;
}
export const spansText = (spans, lang = 'de') => spans.join(T[lang].and).replaceAll('-', ' – ');
export const dayShort = (d, lang = 'de') => DAY_SHORT[lang][d];

// Site pages: path and menu label per language. The Impressum is German only (legal notice).
export const INFO_PAGES = {
  about: { de: ['/ueber-uns/', 'Über Recyspot'], en: ['/en/about/', 'About Recyspot'] },
  contact: { de: ['/kontakt/', 'Kontakt'], en: ['/en/contact/', 'Contact'] },
  disclaimer: { de: ['/haftungsausschluss/', 'Haftungsausschluss'], en: ['/en/disclaimer/', 'Disclaimer'] },
  privacy: { de: ['/datenschutz/', 'Datenschutz'], en: ['/en/privacy/', 'Privacy'] },
  imprint: { de: ['/impressum/', 'Impressum'], en: ['/impressum/', 'Impressum (legal notice)'] },
};
