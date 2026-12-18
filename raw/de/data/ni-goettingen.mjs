import { H, L, R, X, A } from '../lib.mjs';
// Landkreis Göttingen (Abfallwirtschaftsbetrieb des Landkreises) + Stadt Göttingen (Göttinger Entsorgungsbetriebe, eigener Recyclinghof).
const lk = 'https://www.landkreisgoettingen.de/Themen-Leistungen/Abfall-Entsorgung/Abfallwirtschaftsbetrieb/Recyclingh%C3%B6fe-Deponien-und-Kompostanlagen/';
const sommer = (sa) => [{ label: 'März bis Oktober', hours: H(`mo-fr ${sa[0]}; sa ${sa[1]}`), period: { from: '03-01', to: '10-31' } }];
const satA = [R('08:30-11:30', { dates: ['2026-12-19', '2027-01-16', '2027-01-30', '2027-02-13', '2027-02-27'], label: 'Samstag (Winter, alle 2 Wochen)' })];
const satB = [R('08:30-11:30', { dates: ['2027-01-09', '2027-01-23', '2027-02-06', '2027-02-20'], label: 'Samstag (Winter, alle 2 Wochen)' })];
// Round 8: Gebührenflyer 2026 (same fees on all four Höfe); no 2026/27 holiday notice from the Landkreis found.
const flyer = 'https://www.landkreisgoettingen.de/PDF/Geb%C3%BChrenflyer_Abfallwirtschaft_2026.PDF?ObjSvrID=4093&ObjID=10846&ObjLa=1&Ext=PDF&WTR=1&_ts=1768458643';
const lkCommon = { kreis: '03159', operator: 'Landkreis Göttingen, Abfallwirtschaftsbetrieb', appointment: 'none', phone: '0551 525-1414',
  fees_year: 2026, fees_source_url: flyer,
  fees: [
    { item: 'Restabfall, Sperrmüll, hausmüllähnliche Gewerbeabfälle', price: 'Kleinstmenge bis 240 l 5,00 €; Kleinmenge bis 200 kg 40,80 €; 204,07 € je 1.000 kg' },
    { item: 'Grünabfall', price: 'bis 240 l 5,00 €; bis 200 kg 12,00 €; 60,29 € je 1.000 kg' },
    { item: 'Altholz A I-III / A IV', price: 'bis 200 kg 4,00 € / 10,40 €; 20,14 € / 52,36 € je 1.000 kg' },
    { item: 'Metallschrott, Papier/Pappe, Elektrogeräte', price: 'gebührenfrei' },
  ],
  none: ['payment', 'exceptions', 'holidays'], checked_at: '2026-12-18' };
const lkBig = { restafval: 'bis 200 kg 40,80 €', 'grof-restafval': 'bis 200 kg 40,80 €', elektrisch: 'gebührenfrei', tuinafval: 'Baum- und Strauchschnitt; bis 200 kg 12,00 €', metaal: 'gebührenfrei', papier: 'gebührenfrei',
  textiel: '', hout: 'A I-III bis 200 kg 4,00 €, A IV 10,40 €', banden: 'Pkw ohne Felge 3,20 €, mit Felge 6,50 €', kca: 'Altöl 1,20 €/kg, Starterbatterien 15,00 € je Stück', dakleer: 'teerhaltig', vlakglas: 'Kunststofffenster',
  gips: '', puin: '', 'bouw-sloopafval': 'gemischte Bau- und Abbruchabfälle', grond: 'Boden (Deponie)', asbest: 'Asbest und KMF (Deponie)', mineralwolle: 'Dämmmaterial (Deponie)' };
const lkSmall = { restafval: 'nur bis 200 kg', 'grof-restafval': 'nur bis 200 kg', metaal: 'bis 200 kg, gebührenfrei', papier: 'gebührenfrei', textiel: '', hout: 'nur bis 200 kg', elektrisch: 'gebührenfrei, keine Kühlgeräte',
  tuinafval: 'Kompostanlage', puin: 'unbelastet (Deponie)', grond: 'unbelastet (Deponie)', gips: 'Baustoffe auf Gipsbasis (Deponie)', mineralwolle: 'Dämmmaterial nur Mo-Do 08:00-14:00' };
const klein = 'Haus- und Sperrmüll, Altholz und Metalle nur bis max. 200 kg (kleine Einzelcontainer). Größere Mengen nach Hattorf am Harz oder Deiderode.';
export default [
  L({ ...lkCommon, city: 'Friedland', district: 'Deiderode', site: 'deiderode', name: 'Recyclinghof Entsorgungsanlage Deiderode (EAZD)', address: 'Auf dem Mittelberge 1, 37133 Friedland',
    hours: H('mo-fr 07:30-16:00'), alt_hours: sommer(['07:30-16:00', '08:30-11:30']), rules: satA,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 05. und 19.12.2026, 16. und 30.01.2027, 13. und 27.02.2027. Schadstoffannahme Mi 08:00-15:00, Sa 08:30-11:30.',
    limits: 'Samstags nur Kleinmengen bis max. 200 kg.', hazardous: true,
    access: 'Privat; hausmüllähnliche Gewerbeabfälle und Sonderabfallkleinmengen aus Gewerbe (unter 2.000 kg pro Jahr) werden angenommen.',
    accepts: A(Object.fromEntries(Object.entries(lkBig).filter(([k]) => !['asbest', 'mineralwolle', 'grond'].includes(k)))), accepts_source_url: lk + 'Deiderode-EAZD-/', source_url: lk + 'Deiderode-EAZD-/' }),
  L({ ...lkCommon, city: 'Hattorf am Harz', site: 'entsorgungsanlage', name: 'Recyclinghof Entsorgungsanlage Hattorf am Harz (EAH)', address: 'Mitteldorfstraße 100, 37197 Hattorf am Harz',
    location_hint: 'Abzweig von der K406 zwischen Hattorf am Harz und Wulften am Harz.',
    hours: H('mo-fr 07:30-16:00; sa 08:30-11:30'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. Schadstoffannahme Di 08:00-15:00, Sa 08:30-11:30. Asbest und Dämmmaterial nur Mo-Do 08:00-14:00.',
    hazardous: true, limits: 'Asbest, KMF und Dämmmaterial nur Mo-Do 08:00-14:00.',
    access: 'Privat; hausmüllähnliche Gewerbeabfälle und Sonderabfallkleinmengen aus Gewerbe (unter 2.000 kg pro Jahr) werden angenommen.',
    accepts: A({ ...lkBig, asbest: 'Asbest und KMF nur Mo-Do 08:00-14:00 (Deponie)', mineralwolle: 'Dämmmaterial nur Mo-Do 08:00-14:00' }), accepts_source_url: lk + 'Hattorf-am-Harz/', source_url: lk + 'Hattorf-am-Harz/' }),
  L({ ...lkCommon, city: 'Duderstadt', site: 'breitenberg', name: 'Recyclinghof Entsorgungsanlage Breitenberg (EAB)', address: 'Herzberger Straße 999, 37115 Duderstadt',
    hours: H('mo-fr 08:00-15:45'), alt_hours: sommer(['08:00-15:45', '08:30-11:30']), rules: satA,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 05. und 19.12.2026, 16. und 30.01.2027, 13. und 27.02.2027.',
    limits: klein, notes: ['Keine Kühlgeräte.'],
    accepts: A({ ...lkSmall, asbest: 'nur Do 08:00-14:00 (Deponie)' }), not_accepted: ['koel-vries'], accepts_source_url: lk + 'Breitenberg/',
    none: ['payment', 'exceptions', 'holidays', 'access'], source_url: lk + 'Breitenberg/' }),
  L({ ...lkCommon, city: 'Dransfeld', site: 'imbser-weg', name: 'Recyclinghof Entsorgungsanlage Dransfeld (EAD)', address: 'Imbser Weg 999, 37127 Dransfeld',
    hours: H('mo-fr 08:00-15:45'), alt_hours: sommer(['08:00-15:45', '08:30-11:30']), rules: satB,
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. November bis Februar samstags (08:30-11:30) nur alle 2 Wochen: 12.12.2026, 09. und 23.01.2027, 06. und 20.02.2027.',
    limits: klein, notes: ['Keine Kühlgeräte.'],
    accepts: A({ ...lkSmall, asbest: 'nur Di 08:00-14:00 (Deponie)' }), not_accepted: ['koel-vries'], accepts_source_url: lk + 'Dransfeld/',
    none: ['payment', 'exceptions', 'holidays', 'access'], source_url: lk + 'Dransfeld/' }),
  L({ kreis: '03159', city: 'Göttingen', site: 'rudolf-wissell-str', name: 'Recyclinghof der Göttinger Entsorgungsbetriebe', operator: 'Göttinger Entsorgungsbetriebe (GEB)',
    address: 'Rudolf-Wissell-Str. 5, 37079 Göttingen', appointment: 'none', phone: '0551 400-5400',
    hours: H('mo-do 08:00-12:00,12:45-17:00; fr 08:00-14:00'),
    access: 'Nur für Bürgerinnen und Bürger der Stadt Göttingen; Herkunftsnachweis kann verlangt werden. Schadstoffe auch kostenlos aus dem Landkreis Göttingen.',
    fees: [
      { item: 'Sperrige Abfälle (privat)', price: 'bis 2 m³ (unverpresst) kostenfrei' },
      { item: 'Altholz A I - A III (privat)', price: 'bis 2 m³ (unverpresst) kostenfrei' },
      { item: 'Baum- und Strauchschnitt', price: '€ 15,00 pro m³; in Säcken € 3,40 pro Sack' },
      { item: 'Abfall zur Beseitigung im Sack (ca. 80 l)', price: '€ 5,60 pro Sack' },
      { item: 'Bauschutt-Kleinmengen (bis 1 m³)', price: '€ 15,00 pro 100 l' },
      { item: 'Glas, Papier, Kartonagen, Schrott, Verkaufsverpackungen, Elektrogeräte (haushaltsüblich)', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.geb-goettingen.de/abfall/recyclinghof/informationen/',
    hazardous: true,
    limits: 'Sperrmüll und Altholz kostenfrei bis 2 m³ (unverpresst); Bauschutt nur Kleinmengen bis 1 m³.',
    accepts: A({ 'grof-restafval': 'privat bis 2 m³ kostenfrei', hout: 'A I-III bis 2 m³ kostenfrei', tuinafval: '€ 15,00 pro m³, im Sack € 3,40', restafval: 'im Sack (ca. 80 l) € 5,60', puin: 'bis 1 m³, € 15,00 pro 100 l',
      glas: 'kostenlos', papier: 'kostenlos', metaal: 'kostenlos', pmd: 'kostenlos', elektrisch: 'haushaltsübliche Mengen kostenlos', kca: 'kostenlos, auch aus dem Landkreis Göttingen', kringloop: 'Gebrauchtwarenbörse' }),
    accepts_source_url: 'https://www.geb-goettingen.de/portal/seiten/informationen-recyclinghof-schadstoffannahme-1027-149.html',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://www.geb-goettingen.de/portal/meldungen/oeffnungszeiten-und-nachholtage-1043-149.html?rubrik=900000003',
    none: ['payment', 'holidays'], checked_at: '2026-12-18',
    notes: ['Gebrauchtwarenbörse Mo-Fr 08:00-14:00.', 'Verkauf von Kompost in Kleinmengen (bis 0,5 m³).'],
    source_url: 'https://www.geb-goettingen.de/abfall/recyclinghof/informationen/' }),
];
