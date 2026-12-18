import { H, L } from '../lib.mjs';
// Stadtkreis Pforzheim: Entsorgungszentrum Hohberg + 3 Wertstoffhöfe der Abfallwirtschaft Pforzheim.
const SRC = 'https://www.abfallwirtschaft-pforzheim.de/abfallannahmestellen';
const base = (o) => L({
  kreis: '08231', city: 'Pforzheim',
  operator: 'Stadt Pforzheim, Eigenbetrieb Abfallwirtschaft',
  appointment: 'none',
  hours_note: 'Anlieferung muss spätestens 10 Minuten vor Ende der Öffnungszeit abgeschlossen sein.',
  source_url: SRC,
  ...o,
});
const COMMON = ['Abfälle vorsortiert anliefern; das Personal darf beim Abladen nicht helfen.', 'Problemstoffe nur bei den Problemstoffsammlungen.'];
export default [
  base({
    district: 'Hohberg', site: 'hohberg', name: 'Entsorgungszentrum Hohberg (Wertstoffhof und Müllumschlagstation)',
    address: 'Bauschlotter Straße 105a, 75177 Pforzheim', phone: '07231 39 1393',
    hours: H('mo 07:30-12:00,13:00-17:00; di-fr 07:30-12:00,13:00-16:00; sa 09:00-13:00'),
    limits: 'Bauschutt, gipshaltiger Bauschutt und Asbest max. 1,5 t pro Anlieferung; künstliche Mineralfasern max. 0,5 t; Asbest/KMF nur staubdicht in zugelassenen Big-Bags.',
    notes: ['Für größere Mengen: kostenpflichtig Sperrmüll, Altholz, brennbarer Haus-/Gewerbemüll, Biomüll, Bauschutt, Asbest, Mineralfasern, Altreifen und Erdaushub; dazu Wertstoffe, Elektrogeräte, Nachtspeicherheizgeräte und Photovoltaikmodule.', ...COMMON],
  }),
  base({
    district: 'Huchenfeld', site: 'huchenfeld', name: 'Wertstoffhof Huchenfeld',
    address: 'Grohwiesenweg (Eingang Bürgermeister-Langer-Straße), Pforzheim',
    hours: H('di,do 14:00-16:45; mi 10:00-13:00; fr 10:00-13:00,14:00-16:45; sa 09:00-15:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    notes: ['Sperrmüll, Altholz, Metall, Elektrogeräte (auch Kühlgeräte und Bildschirme), Lampen, Flachglas, Papier, Gelbe Säcke.', ...COMMON],
  }),
  base({
    district: 'Büchenbronn', site: 'buechenbronn', name: 'Wertstoffhof Büchenbronn',
    address: 'Im Hummelacker 11, Pforzheim',
    hours: H('mi 11:30-17:00; sa 08:30-14:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    notes: ['Sperrmüll, Altholz, Metall, Elektrokleingeräte, Flachglas, Papier, Gelbe Säcke; keine Großgeräte, Kühlgeräte, Bildschirme oder Lampen.', ...COMMON],
  }),
  base({
    district: 'Eutingen', site: 'eutingen', name: 'Wertstoffhof Eutingen',
    address: 'Julius-Heydegger-Straße 27, 75181 Pforzheim',
    hours: H('di,do 10:00-13:00; mi,fr 14:00-16:45; sa 09:00-15:00'),
    limits: 'Sperrmüll und Altholz max. 3 m³ (gebührenpflichtig).',
    notes: ['Sperrmüll, Altholz, Metall, Elektrogeräte (ohne Kühlgeräte und Bildschirme), Lampen, Flachglas, Papier, Gelbe Säcke.', ...COMMON],
  }),
];
