import { H, X, L, A } from '../lib.mjs';
// Stadtkreis Pforzheim: Entsorgungszentrum Hohberg + 3 Wertstoffhöfe der Abfallwirtschaft Pforzheim.
const SRC = 'https://www.abfallwirtschaft-pforzheim.de/abfallannahmestellen';
const SPERR = 'https://www.abfallwirtschaft-pforzheim.de/sperrmuell-1'; // source of the free Berechtigungsschein rule
const HOME = 'https://www.abfallwirtschaft-pforzheim.de/';
const FEE_PAGE = 'https://www.abfallwirtschaft-pforzheim.de/abfallwirtschaft/deponiegebuehren-1';
// Fees: § 23 Selbstanlieferung is an image on FEE_PAGE (read from a browser screenshot 2026-12-18; no year stated on it).
const SP = 'bis 3 m³ bzw. unter 100 kg: bis 0,5 m³ 7,00 €, bis 1 m³ 14,00 €, jeder weitere m³ 14,00 €; über 3 m³ 438,20 € je Tonne';
const FEES = [
  { item: 'Sperrmüll mit Berechtigungsschein (bis 3 m³, einmal pro Jahr)', price: 'kostenlos' },
  { item: 'Restsperrmüll und Altholz (A I–A III) ohne Berechtigungsschein', price: SP },
  { item: 'Brennbarer Gewerbemüll, brennbare Bauabfälle', price: '268,59 € je Tonne über 100 kg; unter 100 kg pauschal 27,00 €' },
  { item: 'Brennbarer Hausmüll', price: '268,59 € je Tonne über 100 kg; unter 100 kg pauschal 27,00 €' },
  { item: 'Bioabfall', price: '233,45 € je Tonne über 100 kg; unter 100 kg pauschal 23,40 €' },
  { item: 'Mineralische Baurestmassen (Bauschutt)', price: '110,32 € je Tonne über 100 kg; unter 100 kg pauschal 11,00 €' },
  { item: 'Mineralische Baurestmassen asbesthaltig', price: '209,62 € je Tonne über 100 kg; unter 100 kg pauschal 21,00 €' },
  { item: 'Mineralische Dämmmaterialien', price: '606,78 € je Tonne über 100 kg; unter 100 kg pauschal 60,70 €' },
  { item: 'Erdaushub (unbelastet)', price: '15,50 € je Tonne über 100 kg; unter 100 kg pauschal 10,00 €' },
  { item: 'Ohne Waage (Ausfall oder Annahmestelle ohne Waage), je m³', price: 'Gewerbe-/Hausmüll und brennbare Bauabfälle 27,00 €, Sperrmüll/Altholz über 3 m³ 14,00 €, Bioabfall 23,40 €, Baurestmassen 11,00 €, asbesthaltig 21,00 €, Dämmmaterial 60,70 €, Erdaushub 10,00 €' },
  { item: 'Pkw-Altreifen mit Felge / ohne Felge', price: '5,00 € / 3,00 € je Stück' },
  { item: 'Grüngut aus Haushaltungen', price: 'kostenlos' },
  { item: 'Mehraufwand (z. B. nicht korrekt verpackter Asbest)', price: '25,00 € Pauschale' },
];
// Columns of the acceptance table on SRC: Büchenbronn | Eutingen | Huchenfeld | Hohberg Müllumschlagstation | Hohberg Wertstoffhof.
const SMALL = {
  'grof-restafval': 'max. 3 m³; mit Berechtigungsschein bis 3 m³ einmal jährlich kostenlos, sonst bis 0,5 m³ 7,00 €, bis 1 m³ 14,00 €, jeder weitere m³ 14,00 €',
  matrassen: 'als Sperrmüll',
  tapijt: 'als Sperrmüll',
  hout: 'Altholz A I–A III (ohne Holz aus dem Außenbereich), max. 3 m³; bis 0,5 m³ 7,00 €, bis 1 m³ 14,00 €, jeder weitere m³ 14,00 €',
  metaal: '',
  elektrisch: 'Kleingeräte',
  vlakglas: '',
  batterijen: 'Haushaltsbatterien und Autobatterien (Blei)',
  cd: '',
  cartridges: '',
  kurk: '',
  pmd: 'Gelbe Säcke',
  papier: '',
};
const base = (o) => L({
  kreis: '08231', city: 'Pforzheim',
  operator: 'Stadt Pforzheim, Eigenbetrieb Abfallwirtschaft',
  appointment: 'none',
  phone: '07231 39 1393',
  access: 'Sperrmüll bis 3 m³ einmal im Jahr kostenlos mit Berechtigungsschein vom Service-Center Abfallwirtschaft (Heinrich-Witzenmann-Str. 13). Kleingewerbe und freie Berufe bei Elektrogeräten max. 3 m³ pro Tag, keine reinen Gewerbegeräte.',
  hours_note: 'Anlieferung muss spätestens 10 Minuten vor Ende der Öffnungszeit abgeschlossen sein. Am 24.12. und 31.12. geschlossen.',
  fees: FEES, fees_source_url: FEE_PAGE,
  accepts_source_url: SRC,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: HOME,
  hazardous: false,
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
  source_url: SRC,
  ...o,
});
const COMMON = ['Abfälle vorsortiert anliefern; das Personal darf beim Abladen nicht helfen.', 'Problemstoffe nur bei den Problemstoffsammlungen.'];
export default [
  base({
    district: 'Hohberg', site: 'hohberg', name: 'Entsorgungszentrum Hohberg (Wertstoffhof und Müllumschlagstation)',
    address: 'Bauschlotter Straße 105a, 75177 Pforzheim',
    hours: H('mo 07:30-12:00,13:00-17:00; di-fr 07:30-12:00,13:00-16:00; sa 09:00-13:00'),
    limits: 'Bauschutt, gipshaltiger Bauschutt und Asbest max. 1,5 t pro Anlieferung; künstliche Mineralfasern max. 0,5 t; Asbest/KMF nur staubdicht in zugelassenen Big-Bags.',
    accepts: A({
      ...SMALL,
      'grof-restafval': 'mit Berechtigungsschein bis 3 m³ einmal jährlich kostenlos; sonst ' + SP,
      hout: 'Altholz A I–A III (ohne Holz aus dem Außenbereich); ' + SP,
      restafval: 'brennbarer Haus- und Gewerbemüll: 268,59 € je Tonne über 100 kg, unter 100 kg pauschal 27,00 €',
      gft: '233,45 € je Tonne über 100 kg, unter 100 kg pauschal 23,40 €',
      puin: 'mineralischer Bauschutt, max. 1,5 t pro Anlieferung; 110,32 € je Tonne über 100 kg, unter 100 kg pauschal 11,00 €',
      gips: 'gipshaltiger Bauschutt, max. 1,5 t pro Anlieferung, gebührenpflichtig (eigener Satz nicht genannt)',
      asbest: 'max. 1,5 t pro Anlieferung, nur staubdicht in zugelassenen Big-Bags; 209,62 € je Tonne über 100 kg, unter 100 kg pauschal 21,00 €',
      mineralwolle: 'max. 0,5 t pro Anlieferung, nur staubdicht in zugelassenen Big-Bags; 606,78 € je Tonne über 100 kg, unter 100 kg pauschal 60,70 €',
      banden: 'Pkw-Altreifen mit Felge 5,00 €, ohne Felge 3,00 € je Stück',
      grond: 'unbelasteter Erdaushub: 15,50 € je Tonne über 100 kg, unter 100 kg pauschal 10,00 €',
      elektrisch: 'Klein- und Großgeräte, Bildschirme',
      'koel-vries': '',
      lampen: '',
      zonnepanelen: 'mehrere Module nur auf Einweg-Palette, fest verzurrt; Radlader vorher unter 07231 39 1572 klären',
    }),
    not_accepted: ['c-hout'],
    notes: ['Für größere Mengen: kostenpflichtig Sperrmüll, Altholz, brennbarer Haus-/Gewerbemüll, Biomüll, Bauschutt, Asbest, Mineralfasern, Altreifen und Erdaushub; dazu Wertstoffe, Elektrogeräte, Nachtspeicherheizgeräte und Photovoltaikmodule.', 'Nur Altholz A I bis A III, kein A IV.', ...COMMON],
  }),
  base({
    district: 'Huchenfeld', site: 'huchenfeld', name: 'Wertstoffhof Huchenfeld',
    address: 'Grohwiesenweg (Eingang Bürgermeister-Langer-Straße), Pforzheim',
    hours: H('di,do 14:00-16:45; mi 10:00-13:00; fr 10:00-13:00,14:00-16:45; sa 09:00-15:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    accepts: A({ ...SMALL, elektrisch: 'Klein- und Großgeräte, Bildschirme', 'koel-vries': '', lampen: '' }),
    not_accepted: ['restafval', 'puin', 'asbest', 'mineralwolle', 'banden', 'c-hout'],
    notes: ['Sperrmüll, Altholz, Metall, Elektrogeräte (auch Kühlgeräte und Bildschirme), Lampen, Flachglas, Papier, Gelbe Säcke.', 'Grünschnitt bei der Grüngutannahmestelle Huchenfeld (Grohwiesenweg 3-5).', ...COMMON],
  }),
  base({
    district: 'Büchenbronn', site: 'buechenbronn', name: 'Wertstoffhof Büchenbronn',
    address: 'Im Hummelacker 11, Pforzheim',
    hours: H('mi 11:30-17:00; sa 08:30-14:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    accepts: A(SMALL),
    not_accepted: ['koel-vries', 'lampen', 'restafval', 'puin', 'asbest', 'mineralwolle', 'banden', 'c-hout'],
    notes: ['Sperrmüll, Altholz, Metall, Elektrokleingeräte, Flachglas, Papier, Gelbe Säcke; keine Großgeräte, Kühlgeräte, Bildschirme oder Lampen.', 'Grünschnitt bei der Grüngutannahmestelle Büchenbronn (Hermannseeweg 5).', ...COMMON],
  }),
  base({
    district: 'Eutingen', site: 'eutingen', name: 'Wertstoffhof Eutingen',
    address: 'Julius-Heydegger-Straße 27, 75181 Pforzheim',
    hours: H('di,do 10:00-13:00; mi,fr 14:00-16:45; sa 09:00-15:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    accepts: A({ ...SMALL, elektrisch: 'Klein- und Großgeräte (ohne Bildschirme)', lampen: '', tuinafval: '' }),
    not_accepted: ['koel-vries', 'restafval', 'puin', 'asbest', 'mineralwolle', 'banden', 'c-hout'],
    notes: ['Sperrmüll, Altholz, Metall, Elektrogeräte (ohne Kühlgeräte und Bildschirme), Lampen, Flachglas, Papier, Gelbe Säcke, Grünschnitt.', ...COMMON],
  }),
];
