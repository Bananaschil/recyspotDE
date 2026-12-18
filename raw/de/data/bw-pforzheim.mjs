import { H, X, L, A } from '../lib.mjs';
// Stadtkreis Pforzheim: Entsorgungszentrum Hohberg + 3 Wertstoffhöfe der Abfallwirtschaft Pforzheim.
const SRC = 'https://www.abfallwirtschaft-pforzheim.de/abfallannahmestellen';
const SPERR = 'https://www.abfallwirtschaft-pforzheim.de/sperrmuell-1';
const HOME = 'https://www.abfallwirtschaft-pforzheim.de/';
const FEE_PAGE = 'https://www.abfallwirtschaft-pforzheim.de/abfallwirtschaft/deponiegebuehren-1';
// Fees: only the Sperrmüll prices are published as text. The § 23 fee table page is empty and the Abfallwirtschaftssatzung_2025.pdf is a scan.
const FEES = [
  { item: 'Sperrmüll mit Berechtigungsschein (bis 3 m³, einmal pro Jahr)', price: 'kostenlos' },
  { item: 'Sperrmüll ohne Berechtigungsschein, 0,5 m³', price: '7,00 €' },
  { item: 'Sperrmüll ohne Berechtigungsschein, 1,0 m³', price: '14,00 €' },
  { item: 'Sperrmüll, jeder weitere Kubikmeter', price: '14,00 €' },
];
const VERIFY = `[blocked] Gebühren für Altholz, Bauschutt, Asbest, KMF, Reifen u. a. (§ 23 Selbstanlieferung) nicht lesbar: Gebührenseite leer (${FEE_PAGE}), Satzung nur als Scan (https://www.abfallwirtschaft-pforzheim.de/fileadmin/user_upload/user_upload/Abfallwirtschaftssatzung_2025.pdf).`;
// Columns of the acceptance table on SRC: Büchenbronn | Eutingen | Huchenfeld | Hohberg Müllumschlagstation | Hohberg Wertstoffhof.
const SMALL = {
  'grof-restafval': 'max. 3 m³; mit Berechtigungsschein bis 3 m³ einmal jährlich kostenlos, sonst 7,00 € je 0,5 m³ bzw. 14,00 € je m³',
  matrassen: 'als Sperrmüll',
  tapijt: 'als Sperrmüll',
  hout: 'Altholz A I–A III (ohne Holz aus dem Außenbereich), gebührenpflichtig, max. 3 m³',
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
  fees: FEES, fees_source_url: SPERR,
  accepts_source_url: SRC,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: HOME,
  hazardous: false,
  none: ['payment', 'holidays'],
  verify: VERIFY,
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
      'grof-restafval': 'gebührenpflichtig; mit Berechtigungsschein bis 3 m³ einmal jährlich kostenlos',
      hout: 'Altholz A I–A III (ohne Holz aus dem Außenbereich), gebührenpflichtig',
      restafval: 'brennbarer Haus- und Gewerbemüll, gebührenpflichtig',
      gft: 'gebührenpflichtig',
      puin: 'mineralischer Bauschutt, gebührenpflichtig, max. 1,5 t pro Anlieferung',
      gips: 'gipshaltiger Bauschutt, gebührenpflichtig, max. 1,5 t pro Anlieferung',
      asbest: 'gebührenpflichtig, max. 1,5 t pro Anlieferung, nur staubdicht in zugelassenen Big-Bags',
      mineralwolle: 'gebührenpflichtig, max. 0,5 t pro Anlieferung, nur staubdicht in zugelassenen Big-Bags',
      banden: 'Pkw-Altreifen mit und ohne Felge, gebührenpflichtig',
      grond: 'unbelasteter Erdaushub, gebührenpflichtig',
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
