import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Vorpommern-Greifswald: VEVG (Ver- und Entsorgungsgesellschaft des Landkreises) lists 17 Wertstoffhöfe, one page each. Read 2026-12-07.
const u = (p) => `https://www.vevg-karlsburg.de/${p}.html`;
const W = { from: '11-01', to: '02-28' };   // "1.11. bis 28.02." (hours = 1.03.–31.10.)
const W2 = { from: '10-01', to: '03-31' };  // "01.10. - 31.03." (hours = 01.04.–30.09.)
const common = {
  kreis: '13075', operator: 'VEVG Ver- und Entsorgungsgesellschaft des Landkreises Vorpommern-Greifswald', appointment: 'none',
  fees: [
    { item: 'Sperrmüll inkl. Haushalts- und Kühlgeräte bis 5 m³ (an die Abfallentsorgung des Landkreises angeschlossen), Grünabfälle bis 2 m³/Tag, Verpackungen, Papier, Glas, Metalle, Elektrogeräte, Altkleider', price: 'kostenlos' },
    { item: 'Grünabfälle über der Höchstmenge', price: '€ 11,00 pro m³' },
    { item: 'Restmüll', price: '€ 75,00 pro m³' },
  ],
  limits: 'Grünabfälle bis 2 m³ pro Tag (Astdurchmesser max. 10 cm); Sperrmüll kostenlos bis 5 m³.',
  notes: ['Wenn die Container voll sind, kann die Annahme verweigert werden.'],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  fees_year: 2026,
  access: 'Kostenlose Annahme von Sperrmüll für Haushalte, die an die Abfallentsorgung des Landkreises Vorpommern-Greifswald angeschlossen sind.',
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
};
// Round 8: Annahme- und Preislisten je Hof (Preisliste 01.01.2026 auf der jeweiligen Hof-Seite).
const P = {
  tuinafval: 'bis 2 m³ pro Tag kostenlos (Äste max. 10 cm, keine Speisereste), darüber € 11,00 pro m³',
  pmd: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos (kein Fensterglas)', metaal: 'kostenlos',
  'grof-restafval': 'bis 5 m³ kostenlos (inkl. Haushaltsgeräte)', 'koel-vries': 'kostenlos (mit dem Sperrmüll bis 5 m³)',
  elektrisch: 'kostenlos', kca: 'kostenlos, Gebinde max. 20 kg bzw. 30 l', cd: 'kostenlos', textiel: 'kostenlos',
  zonnepanelen: 'aus Privathaushalten kostenlos', batterijen: 'kostenlos (keine Kfz-Batterien)',
  restafval: '€ 75,00 pro m³', puin: 'Beton, Ziegel, Fliesen, Keramik: € 70,00 pro m³', 'bouw-sloopafval': '€ 85,00 pro m³',
  hout: 'A I–A III (nicht aus Sperrmüll) € 85,00 pro m³', piepschuim: 'Baustyropor € 85,00 pro m³', 'c-hout': '€ 135,00 pro m³',
  asbest: 'nur im Big Bag verpackt € 165,00 pro m³, einzelne Platte € 7,50', dakleer: 'Teer- und Bitumenpappe € 450,00 pro m³',
  mineralwolle: 'nur im Big Bag verpackt € 80,00 pro m³', banden: 'Pkw-Reifen ohne Felge € 3,50, mit Felge € 7,00',
};
const rem = 'bei REMONDIS auf dem Gelände (Mo, Mi 08:00–15:30, Fr 08:00–14:00 Uhr), Preise dort erfragen';
const base = ['tuinafval', 'pmd', 'papier', 'glas', 'grof-restafval', 'koel-vries', 'metaal'];
const bau = ['restafval', 'puin', 'bouw-sloopafval', 'hout'];
const voll = [...base, 'elektrisch', 'textiel', ...bau, 'piepschuim', 'c-hout', 'asbest', 'dakleer', 'mineralwolle', 'banden'];
const acc = (keys, extra = {}) => A({ ...Object.fromEntries(keys.map((k) => [k, P[k]])), ...extra });
const ACC = {
  'wertstoffhof-anklam': acc([...voll, 'kca', 'cd', 'zonnepanelen'], { batterijen: 'kostenlos, auch Kfz-Batterien (ohne Pfandrückerstattung)' }),
  'wertstoffhof-ducherow': acc([...base, 'elektrisch', 'textiel', 'batterijen', 'restafval', 'bouw-sloopafval', 'hout', 'banden']),
  'wertstoffhof-greifswald-eckhardsberg-uhgw': acc([...base, 'elektrisch', 'kca', 'restafval'], { folie: 'Kunststofffolien (keine Verpackungen) ' + rem, hout: rem, asbest: rem, dakleer: 'Teerpappe ' + rem, mineralwolle: rem }),
  'wertstoffhof-greifswald-ladebower-chaussee-uhgw': acc(base),
  'wertstoffhof-guetzkow': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau]),
  'wertstoffhof-helmshagen': acc([...base, 'elektrisch', 'textiel', ...bau]),
  'wertstoffhof-jatznick': acc(['tuinafval', 'pmd', 'papier', 'glas', 'metaal', 'textiel', ...bau], { 'grof-restafval': 'bis 5 m³ kostenlos' }),
  'wertstoffhof-kemnitz': acc([...voll, 'zonnepanelen', 'batterijen']),
  'wertstoffhof-loecknitz': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau, 'banden']),
  'wertstoffhof-loitz': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau, 'piepschuim', 'banden']),
  'wertstoffhof-neppermin': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau, 'piepschuim', 'asbest', 'dakleer', 'mineralwolle', 'banden']),
  'wertstoffhof-pasewalk': acc([...voll, 'cd', 'zonnepanelen'], { batterijen: 'kostenlos, auch Kfz-Batterien (ohne Pfandrückerstattung)' }),
  'wertstoffhof-strasburg': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau, 'banden']),
  'wertstoffhof-torgelow': acc([...base, 'elektrisch', 'textiel', 'batterijen', ...bau, 'banden']),
  'wertstoffhof-ueckermuende': acc([...base, 'elektrisch', 'restafval', 'puin', 'bouw-sloopafval', 'banden'], { hout: 'A I–A III (nicht aus Sperrmüll) € 85,00 pro m³; weiteres Altholz ' + rem, folie: 'Kunststofffolien (keine Verpackungen) ' + rem, asbest: rem, dakleer: 'Teerpappe ' + rem, mineralwolle: rem }),
  'wertstoffhof-wolgast': acc([...voll, 'cd', 'zonnepanelen', 'batterijen']),
  'wertstoffhof-zinnowitz': acc([...base, 'elektrisch', 'cd', 'textiel', 'batterijen', ...bau, 'piepschuim', 'c-hout', 'mineralwolle', 'banden']),
};
const hof = (p, r) => L({ ...common, fees_source_url: u(p), exceptions_source_url: u(p), source_url: u(p), accepts: ACC[p], ...r });
const lunch = 'Mittagspause 12:00–12:30 Uhr.';
const evenSa = (t) => `Zusätzlich samstags ${t} Uhr, nur in geraden Kalenderwochen.`;
const oddSa = (t) => `Zusätzlich samstags ${t} Uhr, nur in ungeraden Kalenderwochen.`;
const satEven = [R('sa 08:00-12:00', { weeks: 'even' })];
const satOdd = [R('sa 08:00-12:00', { weeks: 'odd' })];

export default [
  hof('wertstoffhof-anklam', { city: 'Anklam', site: 'wertstoffhof', name: 'Wertstoffhof Anklam', address: 'Heinrich-Hertz-Straße 6, 17389 Anklam', phone: '03971 / 831011',
    hours: H('mo 08:00-12:00,12:30-18:00; mi,fr 08:00-12:00,12:30-16:00; do 09:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('mo,mi,fr 08:00-12:00,12:30-16:00; do 09:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W }],
    hours_note: lunch, hazardous: true, lat: 53.8383, lng: 13.71365 }),
  hof('wertstoffhof-ducherow', { city: 'Ducherow', site: 'wertstoffhof', name: 'Wertstoffhof Ducherow', address: 'Pommernstraße 2, 17398 Ducherow', phone: '039726 / 258662',
    hours: H('di 08:00-12:00,12:30-18:00; do 08:00-12:00,12:30-16:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('di,do 08:00-12:00,12:30-16:00'), period: W }],
    rules: satEven, hours_note: `${lunch} ${evenSa('08:00–12:00')}`, lat: 53.75972, lng: 13.77912 }),
  hof('wertstoffhof-greifswald-eckhardsberg-uhgw', { city: 'Greifswald', site: 'wertstoffhof-eckhardsberg', name: 'Wertstoffhof Greifswald Eckhardsberg',
    operator: 'Entsorgungsgesellschaft Vorpommern Greifswald mbH', address: 'Eckhardsberg 8-10, 17489 Greifswald', phone: '03834 / 584026',
    hours: H('mo-fr 06:00-18:00; sa 08:00-13:00'),
    hours_note: 'Schadstoffannahme: Mo und Fr 12:00–18:00 Uhr, Sa 08:00–12:00 Uhr.', hazardous: true,
    location_hint: 'Betriebsgelände REMONDIS Vorpommern Greifswald GmbH.', lat: 54.06658, lng: 13.37351 }),
  hof('wertstoffhof-greifswald-ladebower-chaussee-uhgw', { city: 'Greifswald', site: 'wertstoffhof-ladebower-chaussee', name: 'Wertstoffhof Greifswald Ladebower Chaussee',
    operator: 'Entsorgungsgesellschaft Vorpommern Greifswald mbH', address: 'Ladebower Chaussee, 17489 Greifswald', phone: '03834 / 584011',
    hours: H('mo-fr 08:00-16:30; sa 08:00-12:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('mo-fr 08:00-16:00; sa 09:00-11:00'), period: W }],
    fees: common.fees.slice(0, 2),
    location_hint: 'Betriebsgelände REMONDIS Vorpommern Greifswald GmbH, NL Greifswald.', lat: 54.1062728, lng: 13.4078521 }),
  hof('wertstoffhof-guetzkow', { city: 'Gützkow', site: 'wertstoffhof', name: 'Wertstoffhof Gützkow', address: 'Am Kleinbahnhof 6, 17506 Gützkow', phone: '0171 / 3854499',
    hours: H('mo 08:00-12:00,12:30-18:00; mi 08:00-12:00,12:30-16:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('mo,mi 08:00-12:00,12:30-16:00'), period: W }],
    rules: satOdd, hours_note: `${lunch} ${oddSa('08:00–12:00')}`, lat: 53.94428, lng: 13.4036 }),
  hof('wertstoffhof-helmshagen', { city: 'Helmshagen', site: 'wertstoffhof', name: 'Wertstoffhof Helmshagen', address: 'Am Voßberg 10, 17498 Helmshagen', phone: '03834 / 4398515',
    hours: H('mo-fr 08:00-12:00,12:30-15:30'), rules: satEven, hours_note: evenSa('08:00–12:00'), lat: 54.04902, lng: 13.37288 }),
  hof('wertstoffhof-jatznick', { city: 'Jatznick', site: 'wertstoffhof', name: 'Wertstoffhof Jatznick', address: 'Bahnhof, Betriebsgelände OVVD, 17309 Jatznick', phone: '039741 / 80118',
    hours: H('mo-fr 07:00-16:30'), lat: 53.60301, lng: 13.93617 }),
  hof('wertstoffhof-kemnitz', { city: 'Kemnitz', site: 'wertstoffhof', name: 'Wertstoffhof Kemnitz', address: 'Rappenhäger Straße 1, 17509 Kemnitz', phone: '038352 / 662426',
    hours: H('di 08:00-12:00,12:30-18:00; do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('di,do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W }],
    hours_note: lunch, lat: 54.0729, lng: 13.5533 }),
  hof('wertstoffhof-loecknitz', { city: 'Löcknitz', site: 'wertstoffhof', name: 'Wertstoffhof Löcknitz', address: 'Prenzlauer Straße 3 (ehemaliges KfL), 17321 Löcknitz', phone: '0171 / 5344798',
    hours: H('di 08:00-12:00,12:30-18:00; do 08:00-12:00,12:30-16:00'),
    alt_hours: [{ label: '01.10. bis 31.03.', hours: H('di,do 08:00-12:00,12:30-16:00'), period: W2 }],
    rules: satOdd, hours_note: oddSa('08:00–12:00'), lat: 53.4535, lng: 14.19938 }),
  hof('wertstoffhof-loitz', { city: 'Loitz', site: 'wertstoffhof', name: 'Wertstoffhof Loitz', address: 'Sandfeldstraße 20 (Gelände Bauhof), 17121 Loitz', phone: '0151 / 51188448',
    hours: H('di 08:00-12:00,12:30-18:00; do 08:00-12:00,12:30-16:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('di,do 08:00-12:00,12:30-16:00'), period: W }],
    rules: satEven, hours_note: `${lunch} ${evenSa('08:00–12:00')}`, lat: 53.9755, lng: 13.1475 }),
  hof('wertstoffhof-neppermin', { city: 'Neppermin', site: 'wertstoffhof', name: 'Wertstoffhof Neppermin', address: 'An der Landstraße 1, 17429 Neppermin', phone: '038379 / 22999',
    hours: H('mo,di,do,fr 08:00-15:30; mi 08:00-17:00'), rules: [R('sa 08:00-12:00', { nth: [-1] })], hours_note: 'Zusätzlich am letzten Samstag im Monat 08:00–12:00 Uhr.', lat: 53.9233, lng: 14.02801 }),
  hof('wertstoffhof-pasewalk', { city: 'Pasewalk', site: 'wertstoffhof', name: 'Wertstoffhof Pasewalk', address: 'Industriestraße 2, 17309 Pasewalk', phone: '03973 / 2520189',
    hours: H('mo 08:00-12:00,12:30-18:00; mi,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: '01.10. bis 31.03.', hours: H('mo,mi,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W2 }],
    lat: 53.510455, lng: 14.01783 }),
  hof('wertstoffhof-strasburg', { city: 'Strasburg (Uckermark)', site: 'wertstoffhof', name: 'Wertstoffhof Strasburg', address: 'Thomas-Müntzer-Straße 11, 17335 Strasburg', phone: '0171 / 5344798',
    hours: H('mi 08:00-12:00,12:30-18:00; fr 08:00-12:00,12:30-16:00'),
    alt_hours: [{ label: '01.10. bis 31.03.', hours: H('mi,fr 08:00-12:00,12:30-16:00'), period: W2 }],
    rules: satEven, hours_note: evenSa('08:00–12:00'), lat: 53.5058, lng: 13.7315 }),
  hof('wertstoffhof-torgelow', { city: 'Torgelow', site: 'wertstoffhof', name: 'Wertstoffhof Torgelow', address: 'Ukranenstraße 24, 17358 Torgelow', phone: '03976 / 2569050',
    hours: H('di 08:00-12:00,12:30-18:00; do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: '01.10. bis 31.03.', hours: H('di,do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W2 }],
    lat: 53.631611, lng: 14.0028865 }),
  hof('wertstoffhof-ueckermuende', { city: 'Ueckermünde', site: 'wertstoffhof', name: 'Wertstoffhof Ueckermünde', address: 'Feldstraße 7 (Betriebsgelände REMONDIS), 17373 Ueckermünde', phone: '039771 / 5100',
    hours: H('mo,mi,fr 08:00-12:00,12:30-16:30'),
    rules: [R('sa 08:00-12:00', { weeks: 'odd', period: { from: '03-01', to: '10-31' } }), R('sa 09:00-12:00', { weeks: 'odd', period: { from: '11-01', to: '02-29' } })],
    hours_note: 'Zusätzlich samstags in ungeraden Kalenderwochen: 1.03.–31.10. 08:00–12:00 Uhr, 1.11.–28.02. 09:00–12:00 Uhr.', lat: 53.73333, lng: 14.06496 }),
  hof('wertstoffhof-wolgast', { city: 'Wolgast', site: 'wertstoffhof', name: 'Wertstoffhof Wolgast', address: 'Karriner Straße 9, 17438 Wolgast', phone: '03836 / 233255',
    hours: H('di 08:00-12:00,12:30-18:00; mi,do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('di-fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W }],
    hours_note: lunch, lat: 54.06793, lng: 13.76867 }),
  hof('wertstoffhof-zinnowitz', { city: 'Zinnowitz', site: 'wertstoffhof', name: 'Wertstoffhof Zinnowitz', address: 'Neuendorfer Weg 6, 17454 Zinnowitz', phone: '038377 / 36320',
    hours: H('mo 09:00-12:00,12:30-16:00; di 08:00-12:00,12:30-18:00; do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-14:00'),
    alt_hours: [{ label: 'Winter (1.11. bis 28.02.)', hours: H('mo 09:00-12:00,12:30-16:00; di,do,fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'), period: W }],
    hours_note: lunch, lat: 54.0575251, lng: 13.896718 }),
];
