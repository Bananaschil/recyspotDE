import { H, X, L, R, A } from '../lib.mjs';
// Rems-Murr-Kreis (08119): AWRM Wertstoffhöfe + Entsorgungszentren from the AWIDO module embedded on awrm.de.
const src = 'https://www.awrm.de/muell-entsorgen/entsorgungseinrichtungen';
const xmas = 'https://www.abfallwirtschaft-rems-murr.de/unsere-awrm/neues-von-der-awrm/detail/oeffnungszeiten-der-awrm-einrichtungen-ueber-weihnachten-und-neujahr-2';
const wshBO = 'https://www.abfallwirtschaft-rems-murr.de/fileadmin/user_upload/downloads/rund-um-entsorgung-privat/awrm_wertstoffhoefe-benutzungsordnung_web.pdf';
const ezBO = 'https://www.abfallwirtschaft-rems-murr.de/fileadmin/user_upload/downloads/rund-um-entsorgung-privat/awrm_entsorgungszentren-benutzungsordnung_Stand04.25_web.pdf';
const satzung = 'https://www.abfallwirtschaft-rems-murr.de/fileadmin/user_upload/downloads/allgemeines-infomaterial/awrm_gebuehrensatzung_web2026.pdf';
// Christmas news 17.12.2026: closed on Feiertage, 24.12 and 31.12; 06.01 is a Feiertag in BW.
const xStd = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
const common = {
  kreis: '08119', operator: 'Abfallwirtschaft Rems-Murr AöR (AWRM)', appointment: 'none', phone: '07151 7072-536', source_url: src,
  holidays: 'closed', exceptions: X(xStd), exceptions_source_url: xmas, checked_at: '2026-12-18',
};
// Current page: Kühlgeräte generally not taken at Wertstoffhöfe (the 2024 Benutzungsordnung Anlage still lists them for Welzheim/Winterbach; current page wins).
const wshAccepts = { cd: '', elektrisch: 'keine Kühlgeräte', lampen: 'nur Energiesparlampen', pmd: '', glas: 'nur Glasflaschen', papier: 'Papier und Kartonagen', batterijen: 'nur Haushaltsbatterien', kurk: '', metaal: '' };
const wsh = {
  ...common,
  accepts: A(wshAccepts), accepts_source_url: src,
  not_accepted: ['restafval', 'grof-restafval', 'koel-vries', 'puin', 'hout', 'kca'],
  hazardous: false,
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }], fees_source_url: wshBO,
  payment: 'Annahme gebührenfrei, keine Zahlung nötig.',
  access: 'Für Bürgerinnen und Bürger des Rems-Murr-Kreises. Gewerbetreibende nur haushaltsübliche Kleinmengen, solange die Container reichen.',
  limits: 'Nur haushaltsübliche Mengen, sortenrein getrennt. Bei vollen Containern wird auf die Entsorgungszentren verwiesen.',
  notes: ['Kleiner Wertstoffhof: Metallschrott, Kartonagen/Papier, Verpackungen (Gelbe Tonne), Glasflaschen, Energiesparlampen, Haushaltsbatterien, Korken, CDs/DVDs, Elektrogeräte.',
    'Nicht angenommen u. a. Kühlgeräte, Rest- und Sperrmüll, Bauschutt, Holz, Autobatterien, Problemmüll.'],
};
const noBig = { limits: wsh.limits + ' Keine Elektro-Großgeräte (z. B. Waschmaschinen, Herde) und keine Röhrenbildschirme.' };
const plus = (o) => ({ accepts: A({ ...wshAccepts, ...o }), accepts_source_url: wshBO });
const ez = {
  ...common,
  fees: [{ item: 'Wertstoffe (u. a. Metall, Papier, Glas, Elektrogeräte inkl. Kühlgeräte, hochwertige Kunststoffe), Grüngut privat', price: 'kostenlos' },
    { item: 'Gemischte Abfälle bis 100 kg (Pauschale)', price: '€ 25,00' },
    { item: 'Gemischte Abfälle bis 200 kg (Pauschale)', price: '€ 50,00' },
    { item: 'Mineralische Abfälle (Erdaushub, Bauschutt, Waschbecken u. a.) bis 100 kg', price: '€ 6,00' },
    { item: 'Mineralische Abfälle bis 200 kg', price: '€ 12,00' },
    { item: 'Bauschutt, Straßenaufbruch, Altholz, Wurzelstöcke (verwogen)', price: '€ 64,00 pro Tonne' },
    { item: 'Festgebundene Asbestabfälle', price: '€ 301,00 pro Tonne' },
    { item: 'Dämmmaterial (Glas- und Steinwolle)', price: '€ 603,00 pro Tonne' },
    { item: 'Mineralische Abfälle, belastet, bis DK II', price: '€ 85,00 pro Tonne' },
    { item: 'Fenster, Holz aus Außenanlagen', price: '€ 419,00 pro Tonne' },
    { item: 'Haus-/Sperrmüll, Gewerbe-/Baustellenabfälle', price: '€ 419,00 pro Tonne' },
    { item: 'Pkw-/Motorradreifen ohne Felge (max. 4)', price: '€ 4,00 pro Stück' },
    { item: 'Lkw-Reifen ohne Felge', price: '€ 20,00 pro Stück' },
    { item: 'Grüngut gewerblich (holzig / krautig / Gras und Laub)', price: '€ 50,00 / € 55,00 / € 70,00 pro Tonne zzgl. MwSt.' }],
  fees_source_url: satzung, fees_year: 2027,
  accepts: A({
    'grof-restafval': '€ 419,00 pro Tonne; Pauschale bis 100 kg € 25,00, bis 200 kg € 50,00',
    restafval: '€ 419,00 pro Tonne; Pauschale bis 100 kg € 25,00, bis 200 kg € 50,00',
    'bouw-sloopafval': '€ 419,00 pro Tonne',
    puin: '€ 64,00 pro Tonne; bis 100 kg € 6,00, bis 200 kg € 12,00',
    grond: 'bis 100 kg € 6,00, bis 200 kg € 12,00; größere Mengen nur in Backnang-Steinbach auf Antrag',
    asbest: '€ 301,00 pro Tonne; nur festgebunden, sortenrein und staubdicht verpackt',
    mineralwolle: '€ 603,00 pro Tonne; nur sortenrein und staubdicht verpackt',
    hout: '€ 64,00 pro Tonne',
    'c-hout': 'Fenster, Holz aus Außenanlagen: € 419,00 pro Tonne',
    boomstronken: '€ 64,00 pro Tonne',
    tuinafval: 'privat kostenlos; gewerblich € 50,00 bis € 70,00 pro Tonne zzgl. MwSt.',
    papier: 'kostenlos', glas: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', metaal: 'kostenlos',
    'harde-kunststof': 'hochwertige Kunststoffe kostenlos',
    banden: 'ohne Felgen, max. 4 Stück; Pkw/Motorrad € 4,00, Lkw € 20,00 pro Stück',
  }),
  accepts_source_url: 'https://www.awrm.de/unsere-awrm/gebuehren-preise',
  not_accepted: ['gft', 'kca', 'altolie'],
  hazardous: false,
  payment: 'Bar (passendes Geld bereithalten) oder EC-Karte an der Kasse.',
  access: 'Für Anlieferer aus dem Rems-Murr-Kreis (Privat und Gewerbe). An der Kasse auf Nachfrage Kfz-Kennzeichen, Herkunftsgemeinde und Abfallart angeben.',
  limits: 'Anlieferungen über 1 Tonne vorher bei der AWRM anmelden. Über 200 kg wird verwogen. Kippfahrzeuge nur in Backnang-Steinbach. Asbest und Mineralwolle in Kleinmengen (max. Kofferraumfüllung, Kantenlänge max. 80 cm); größere Mengen nur in Backnang-Steinbach Di und Do. Max. 4 Altreifen.',
  hours: H('mo-fr 08:00-12:00,13:00-16:30; sa 09:00-14:00'),
  notes: ['Kein Bio- und Problemmüll.', 'Bei gemischten Anlieferungen gilt die Gebühr der teuersten Abfallart.', 'Zahlung und Regeln laut Benutzungsordnung der Entsorgungszentren: ' + ezBO],
};
export default [
  L({ ...wsh, ...noBig, city: 'Backnang', site: 'theodor-koerner-strasse', name: 'Wertstoffhof Backnang', address: 'Theodor-Körner-Str., Richtung Viadukt, Backnang',
    hours: H('di 09:00-12:00; fr 14:00-17:00; sa 09:00-12:00'), lat: 48.941825, lng: 9.4168061,
    hours_note: 'Vom 24.12.2026 bis einschließlich 04.01.2027 geschlossen.',
    exceptions: X({ ...xStd, '2026-12-27': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2027-01-02': 0, '2027-01-03': 0, '2027-01-04': 0 }) }),
  L({ ...wsh, ...plus({ tuinafval: 'haushaltsübliche Menge, max. 2 m³' }), city: 'Kernen im Remstal', district: 'Rommelshausen', site: 'seestrasse', name: 'Wertstoffhof Kernen-Rommelshausen', address: 'Seestr. 48, Bauhofgelände, Kernen-Rommelshausen',
    hours: H('mi 14:00-18:00; sa 09:00-15:00'), lat: 48.803028, lng: 9.3155101 }),
  L({ ...wsh, city: 'Korb', site: 'brucknerstrasse', name: 'Wertstoffhof Korb', address: 'Brucknerstraße, beim Festplatzgelände, Korb',
    hours: H(''), rules: [R('sa 08:00-12:00', { nth: [1, 3] })], hours_note: 'Jeden 1. und 3. Samstag im Monat 08:00-12:00 Uhr (Abweichungen an Feiertagen laut AWRM-Terminliste).', lat: 48.8480817, lng: 9.3559283 }),
  L({ ...wsh, ...noBig, city: 'Leutenbach', site: 'im-grund', name: 'Wertstoffhof Leutenbach', address: 'Im Grund 3, Bauhofgelände, Leutenbach',
    hours: H('sa 09:00-11:00'), lat: 48.8854254, lng: 9.3850971 }),
  L({ ...wsh, ...plus({ tuinafval: 'haushaltsübliche Menge, max. 2 m³' }), city: 'Murrhardt', site: 'weimarer-strasse', name: 'Wertstoffhof Murrhardt', address: 'Weimarer Str. 1, Fa. Schäf, Murrhardt',
    hours: H('fr 12:00-17:00'), alt_hours: [{ label: 'März bis Oktober', hours: H('fr 13:00-18:00'), period: { from: '03-01', to: '10-31' } }],
    rules: [R('12:00-17:00', { dates: ['2026-12-23', '2026-12-30'], label: 'Sonderöffnung zum Jahreswechsel' })],
    hours_note: 'Zeiten November bis Februar. Sonderöffnung am Mittwoch, 23.12. und 30.12.2026 von 12 bis 17 Uhr.', lat: 48.9806195, lng: 9.5587454 }),
  L({ ...wsh, city: 'Plüderhausen', site: 'kantstrasse', name: 'Wertstoffhof Plüderhausen', address: 'Kantstraße 12, Bauhofgelände, Plüderhausen',
    hours: H('fr 14:00-16:00; sa 09:00-13:00'), lat: 48.7905689, lng: 9.6068846, exceptions: X({ ...xStd, '2027-01-02': 0 }) }),
  L({ ...wsh, ...noBig, city: 'Remshalden', district: 'Grunbach', site: 'grunbach', name: 'Wertstoffhof Remshalden-Grunbach', address: 'Beim Bauhof, Waiblinger Str. 10, Remshalden-Grunbach',
    hours: H('sa 08:30-11:30'), lat: 48.8157784, lng: 9.4120853 }),
  L({ ...wsh, ...noBig, city: 'Urbach', site: 'austrasse', name: 'Wertstoffhof Urbach', address: 'Austraße 54, Bauhofgelände, Urbach',
    hours: H(''),
    rules: [R('fr 15:00-18:00', { nth: [2, 4] }), R('sa 09:00-12:00', { nth: [2, 4], period: { from: '06-01', to: '04-30' } }), R('09:00-12:00', { dates: ['2027-05-15', '2027-05-29'], label: 'Mai 2027 (Samstag nach dem 2./4. Freitag)' })],
    hours_note: 'An jedem 2. und 4. zusammenhängenden Freitag (15:00-18:00 Uhr) und Samstag (09:00-12:00 Uhr) im Monat, d. h. Freitag und der folgende Samstag.', lat: 48.8058224, lng: 9.5823244 }),
  L({ ...wsh, ...plus({ 'harde-kunststof': 'haushaltsübliche Menge', textiel: 'Kleider und Schuhe' }), city: 'Waiblingen', site: 'duesseldorfer-strasse', name: 'Wertstoffhof Waiblingen', address: 'Düsseldorfer Straße 10, Waiblingen',
    hours: H('di-fr 14:00-19:00; sa 09:00-14:00'), lat: 48.8167504, lng: 9.2962029,
    notes: [...wsh.notes, 'Nebenan (Düsseldorfer Straße 10/1) eine Problemmüll-Sammelstelle der AWRM mit eigenen Öffnungszeiten.'] }),
  L({ ...wsh, city: 'Weinstadt', district: 'Endersbach', site: 'endersbach', name: 'Wertstoffhof Weinstadt-Endersbach', address: 'Schorndorfer Straße 25, neben Bauhof, Weinstadt-Endersbach',
    hours: H('mi 16:30-18:30; fr 14:00-17:00; sa 09:00-13:00'), lat: 48.814302, lng: 9.3749813 }),
  L({ ...wsh, ...plus({ tuinafval: 'haushaltsübliche Menge, max. 2 m³', 'harde-kunststof': 'haushaltsübliche Menge' }),
    city: 'Welzheim', site: 'paul-dannenmann-strasse', name: 'Wertstoffhof Welzheim', address: 'Paul-Dannenmann-Straße 5/3, Welzheim',
    hours: H('di-fr 14:00-19:00; sa 09:00-14:00'), lat: 48.871491, lng: 9.624425 }),
  L({ ...wsh, ...plus({ 'harde-kunststof': 'haushaltsübliche Menge' }),
    city: 'Winterbach', site: 'ostlandstrasse', name: 'Wertstoffhof Winterbach', address: 'Ostlandstr. 20, Winterbach',
    hours: H('di-fr 14:00-19:00; sa 09:00-14:00'), lat: 48.806432, lng: 9.488026 }),
  L({ ...ez, city: 'Backnang', district: 'Steinbach', site: 'entsorgungszentrum-steinbach', name: 'Entsorgungszentrum Backnang-Steinbach', address: 'Heiligenwald, an der K1897 zwischen Steinbach und Oppenweiler',
    lat: 48.967589, lng: 9.4806435, notes: [...ez.notes, 'Abgabe von Biokompost.', 'Problemmüll-Sammelstelle der AWRM beim Entsorgungszentrum (eigene Öffnungszeiten).', 'Reifen über 1,40 m Durchmesser nur hier (€ 30,00 pro Stück).', 'Erddeponie vom 24.12. bis 10.01. geschlossen.'] }),
  L({ ...ez, city: 'Kaisersbach', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Kaisersbach', address: 'Winterhalde 2, Kaisersbach',
    lat: 48.922403, lng: 9.6481283, notes: [...ez.notes, 'Abgabe von Biokompost.'] }),
  L({ ...ez, city: 'Schorndorf', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Schorndorf', address: 'Göppinger Straße, Richtung Adelberg, Schorndorf', lat: 48.7971606, lng: 9.5495915 }),
  L({ ...ez, city: 'Winnenden', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Winnenden', address: 'Südumgehungsstraße L1140 zwischen Abzweig Breuningsweiler und Kreisel Burkhardshof, Winnenden',
    lat: 48.861952, lng: 9.4076419, notes: [...ez.notes, 'Problemmüll-Sammelstelle der AWRM beim Entsorgungszentrum (eigene Öffnungszeiten).', 'Nachtspeicheröfen in haushaltsüblicher Menge nur hier, kostenlos mit vorher genehmigtem Antrag.'] }),
];
