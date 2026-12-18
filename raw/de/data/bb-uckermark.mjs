import { H, X, L, A } from '../lib.mjs';
// UDG Uckermärkische Dienstleistungsgesellschaft mbH: 14 Wertstoffannahmehöfe im Landkreis Uckermark.
// Hours from the Öffnungszeiten page (Dec 2026, several marked "Winterzeiten"); coordinates from the official route links.
const list = 'https://www.udg-uckermark.de/abfallentsorgung/wertstoffannahmehoefe';
const hrs = 'https://www.udg-uckermark.de/oeffnungszeiten';
const common = {
  kreis: '12073',
  operator: 'UDG Uckermärkische Dienstleistungsgesellschaft mbH',
  appointment: 'none',
  fees: [
    { item: 'Altglas (Hohlglas), Alttextilien, Kfz-Batterien, Elektroaltgeräte, Grünschnitt, Leuchtstoffröhren, Papier/Pappe, Schrott, Sperrmüll', price: 'kostenlos' },
    { item: 'Bauschutt', price: '78,00 € pro t' },
    { item: 'Pkw-Reifen', price: '2,00 € ohne Felge, 2,50 € mit Felge pro Stück' },
    { item: 'Fahrradreifen / Kraftradreifen', price: '0,50 € / 1,00 € pro Stück' },
  ],
  fees_source_url: 'https://www.udg-uckermark.de/component/content/article/angermuende?catid=10',
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung. An gesetzlichen Feiertagen geschlossen.',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
  exceptions_source_url: hrs,
  notes: ['Keine gewerblichen Abfälle von Transport- und Entrümpelungsfirmen.', 'Auf einigen Höfen keine Kartenzahlung möglich.'],
  source_url: hrs,
  holidays: 'closed',
  access: 'Abfälle aus Haushalten, vorübergehend genutzten Objekten und gewerblichen Einrichtungen im Landkreis Uckermark in handelsüblichen Kleinmengen; keine Annahme von gewerblichen Transport- und Entrümpelungsfirmen.',
  limits: 'Nur handelsübliche Kleinmengen; größere Anlieferungen vorab telefonisch anmelden.',
  payment: 'Bar, möglichst passend; Kartenzahlung nicht auf allen Höfen möglich.',
  phone: '03984 8350 (UDG)',
  checked_at: '2026-12-18',
};
// Round 8: "Wir nehmen an" und Preisliste UDG auf den einzelnen Hof-Seiten (Dezember 2026).
const hp = (slug) => `https://www.udg-uckermark.de/${slug}`;
const accHof = ({ glas = false, textiel = true, puin = true, extra = {} } = {}) => A({
  ...(glas ? { glas: 'nur Hohlglas, kostenlos' } : {}), ...(textiel ? { textiel: 'kostenlos; unbrauchbare Alttextilien 1,50 € je 60-l-Sack' } : {}),
  batterijen: 'Blei- und Kfz-Batterien kostenlos', elektrisch: 'kostenlos', tuinafval: 'Grünschnitt kostenlos', lampen: 'Leuchtstoffröhren kostenlos',
  papier: 'kostenlos', metaal: 'Schrott kostenlos', 'grof-restafval': 'kostenlos',
  banden: 'Pkw 2,00 €, Lkw 7,70 € (mit Felge 11,50 €), Fahrrad 0,50 €, Kraftrad 1,00 € je Stück',
  ...(puin ? { puin: '78,00 € pro t' } : {}), ...extra,
});
const deponie = (site) => ({
  asbest: site === 'pinnow' ? '72,00 € pro t' : '130,00 € pro t',
  'c-hout': 'belastetes Altholz 190,00 € pro t',
  dakleer: site === 'prenzlau' ? 'teerhaltig 1.000,00 € pro t; asbestfrei mit Probennachweis 357,00 € pro t' : 'teerhaltig ohne Probennachweis 1.000,00 € pro t',
  'bouw-sloopafval': '295,00 € pro t',
  ...(site === 'pinnow' ? { mineralwolle: '72,00 € pro m³', puin: '48,00 € pro t' } : {}),
});
const kein = ['restafval'];
const winter = { verify: '[saison] UDG-Seiten zeigen für diesen Hof nur "Winterzeiten"; Sommerzeiten derzeit nicht veröffentlicht.' };
const big = { notes: [...common.notes, 'Behandeltes Holz (Zäune, Fensterrahmen, Türen, Gartenmöbel) nur in Schwedt/Oder, Angermünde, Templin und Prenzlau.'] };
const R = (site, city, name, address, h, lat, lng, extra = {}) => L({ ...common, city, site, name, address, hours: H(h), lat, lng, ...extra });
const X8 = {
  'Wertstoffannahmehof Angermünde': { slug: 'component/content/article/angermuende?catid=10', acc: accHof({ glas: true, extra: { 'c-hout': 'mit Holzschutzmitteln behandeltes Holz' } }), phone: '03331 22448' },
  'Wertstoffannahmehof Boitzenburg': { slug: 'wertstoffannahmehof-boitzenburg', acc: accHof(), phone: '03984 8350' },
  'Wertstoffannahmehof Brüssow': { slug: 'component/content/article/wertstoffannahmehof-bruessow?catid=10', acc: accHof({ glas: true, textiel: false }), phone: '039742 80543' },
  'Wertstoffannahmehof Fürstenwerder': { slug: 'wertstoffannahmehof-fuerstenwerder', acc: accHof({ glas: true }) },
  'Wertstoffannahmehof Gartz (Oder)': { slug: 'component/content/article/wertstoffannahmehof-gartz?catid=10', acc: accHof({ glas: true }) },
  'Wertstoffannahmehof Gerswalde': { slug: 'wertstoffannahmehof-gerswalde', acc: accHof({ puin: false }), no: ['puin'] },
  'Wertstoffannahmehof Gramzow': { slug: 'wertstoffannahmehof-gramzow', acc: accHof(), phone: '03984 8350' },
  'Wertstoffannahmehof Lychen': { slug: 'component/content/article/wertstoffannahmehof-lychen?catid=10', acc: accHof(), phone: '03984 8350' },
  'Wertstoffannahmehof Milmersdorf': { slug: 'wertstoffannahmehof-milmersdorf', acc: accHof() },
  'Wertstoffannahmehof Passow': { slug: 'wertstoffannahmehof-passow', acc: accHof(), phone: '03984 835293' },
  'Wertstoffannahmehof Pinnow': { slug: 'wertstoffannahmehof-pinnow', acc: accHof({ extra: deponie('pinnow') }), phone: '03331 24017' },
  'Wertstoffannahmehof Prenzlau': { slug: 'component/content/article/wertstoffannahmehof-prenzlau?catid=10', acc: accHof({ extra: { ...deponie('prenzlau'), kca: 'nur Montag bis Freitag während der Öffnungszeiten' } }), phone: '03984 835293', haz: true },
  'Wertstoffannahmehof Schwedt/Oder': { slug: 'wertstoffannahmehof-schwedt-oder', acc: accHof({ extra: { 'c-hout': 'mit Holzschutzmitteln behandeltes Holz' } }), phone: '03332 538440' },
  'Wertstoffannahmehof Templin': { slug: 'component/content/article/wertstoffannahmehof-templin?catid=10', acc: accHof({ extra: deponie('templin') }), phone: '03987 2009175' },
};
const post = (r) => {
  const x = X8[r.name];
  return { ...r, accepts: x.acc, accepts_source_url: hp(x.slug), not_accepted: [...kein, ...(x.no || [])], hazardous: !!x.haz, ...(x.phone ? { phone: x.phone } : {}) };
};
export default [
  R('wertstoffannahmehof', 'Angermünde', 'Wertstoffannahmehof Angermünde', 'Oderberger Straße 31, 16278 Angermünde', 'mo-fr 10:00-17:00; sa 09:00-13:00', 53.0056215, 13.9997199, { ...winter, ...big, phone: '03331 22448' }),
  R('wertstoffannahmehof', 'Boitzenburger Land', 'Wertstoffannahmehof Boitzenburg', 'Herzfelder Weg, 17268 Boitzenburg', 'fr 10:00-16:00; sa 08:00-12:00', 53.2565123, 13.6097688, { ...winter, district: 'Boitzenburg' }),
  R('wertstoffannahmehof', 'Brüssow', 'Wertstoffannahmehof Brüssow', 'Löcknitzer Straße 8, 17326 Brüssow', 'di 13:00-17:00; sa 08:00-12:00', 53.4009005, 14.1241142),
  R('wertstoffannahmehof', 'Nordwestuckermark', 'Wertstoffannahmehof Fürstenwerder', 'Grüner Weg, 17291 Nordwestuckermark OT Fürstenwerder', 'mo 12:00-16:00; do 12:00-15:00; sa 09:00-12:00', 53.3928927, 13.5896912, { ...winter, district: 'Fürstenwerder' }),
  R('wertstoffannahmehof', 'Gartz (Oder)', 'Wertstoffannahmehof Gartz (Oder)', 'Am Bahnhof, 16307 Gartz (Oder)', 'di,do 12:00-16:00; sa 09:00-12:00', 53.211322, 14.3789163, winter),
  R('wertstoffannahmehof', 'Gerswalde', 'Wertstoffannahmehof Gerswalde', 'Dorfmitte 13b, 17268 Gerswalde', 'mo 13:00-16:00; do 11:00-16:00; sa 08:00-12:00', 53.169919, 13.7477165, winter),
  R('wertstoffannahmehof', 'Gramzow', 'Wertstoffannahmehof Gramzow', 'Prenzlauer Straße 7, 17291 Gramzow', 'di,fr 12:00-16:00; sa 08:00-12:00', 53.2128982, 13.9925842, { ...winter, location_hint: 'Ehemaliges ACZ-Gelände.' }),
  R('wertstoffannahmehof', 'Lychen', 'Wertstoffannahmehof Lychen', 'Grüner Weg, 17279 Lychen', 'di 12:00-17:00; sa 08:00-12:00', 53.1968154, 13.3204846, winter),
  R('wertstoffannahmehof', 'Milmersdorf', 'Wertstoffannahmehof Milmersdorf', 'Bahnhofstraße 6, 17268 Milmersdorf', 'mo,mi,fr 13:00-17:00', 53.1008492, 13.6337158),
  R('wertstoffannahmehof-passow', 'Schwedt/Oder', 'Wertstoffannahmehof Passow', 'Grünower Straße 7, 16306 Schwedt/Oder OT Passow', 'di 13:00-16:00; fr 10:00-16:00; sa 09:00-12:00', 53.1396906, 14.1073244, { district: 'Passow' }),
  R('wertstoffannahmehof', 'Pinnow', 'Wertstoffannahmehof Pinnow', 'Angermünder Weg, 16278 Pinnow', 'mi 08:00-17:00; sa 08:00-12:00', 53.0407687, 14.0725834),
  R('wertstoffannahmehof', 'Prenzlau', 'Wertstoffannahmehof Prenzlau', 'Franz-Wienholz-Straße 25 a, 17291 Prenzlau', 'mo-fr 10:00-17:00; sa 09:00-13:00', 53.3301132, 13.8703097, { ...winter, ...big }),
  R('wertstoffannahmehof', 'Schwedt/Oder', 'Wertstoffannahmehof Schwedt/Oder', 'Kuhheide 15, 16303 Schwedt/Oder', 'mo-fr 09:00-17:00; sa 08:00-12:00', 53.0813097, 14.3086651, { ...winter, ...big, operator: 'ALBA Uckermark GmbH im Auftrag der UDG Uckermark' }),
  R('wertstoffannahmehof', 'Templin', 'Wertstoffannahmehof Templin', 'Milmersdorfer Chaussee 77, 17268 Templin', 'mo-fr 10:00-17:00; sa 09:00-13:00', 53.125327, 13.539322, { ...winter, ...big }),
].map(post);
