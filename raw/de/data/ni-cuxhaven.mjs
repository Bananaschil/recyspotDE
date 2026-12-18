import { H, L } from '../lib.mjs';
// Landkreis Cuxhaven: the Kreis's own Abfallverwertungsstation Hemmoor-Heeßel. Other Kreis drop-off points are only on a JS map ("Standorte");
// per Abfallbewirtschaftungssatzung these are only Elektro-Annahmestellen at private firms (Harrje Geestland, Nehlsen Loxstedt) and Freimuth Bülkau (feste gefährliche Abfälle).
// Stadt Cuxhaven runs its own waste service (Technische Dienste): Recyclingzentrum Gudendorf and the Bauhof Meyerstraße.
const hinweise = 'https://www.landkreis-cuxhaven.de/media/custom/3189_3386_1.PDF?1737643470';
const cuxStadt = 'https://www.cuxhaven.de/unser-service-fuer-sie/abfallwirtschaft-and-strassenreinigung/';
export default [
  L({
    kreis: '03352', city: 'Hemmoor', district: 'Heeßel', site: 'abfallverwertungsstation-heessel', name: 'Abfallverwertungsstation Hemmoor-Heeßel',
    operator: 'Landkreis Cuxhaven, Umwelt, Küstenschutz & Abfall', address: 'Scheepsweg (an der B 495), 21745 Hemmoor',
    hours: H('di,mi,fr 08:00-12:00,12:30-17:00; do 08:00-13:00; sa 07:30-12:30'), appointment: 'none', phone: '04771 5484',
    hours_note: 'Letzte Anlieferung 15 Minuten vor Schließung.',
    access: 'Nur Abfälle aus dem Gebiet des Landkreises Cuxhaven. Anlieferungen mit Firmen- oder Spezialfahrzeugen gelten als gewerblich.',
    limits: 'Abfälle selbst abladen; gefährliche Abfälle max. 2 t pro Jahr, Flüssigkeiten nur in Behältern bis 10 l; max. 5 Altreifen (Pkw/Krad) je Anlieferung.',
    hazardous: true, fees_source_url: 'https://www.landkreis-cuxhaven.de/media/custom/3189_3385_1.PDF?1767091485',
    fees: [{ item: 'Hausmüllähnliche Abfälle (sonstige Herkunftsbereiche)', price: '€ 215,00 pro Mg' }],
    notes: ['Ehemalige Hausmülldeponie Heeßel.', 'Schadstoffe werden nur vom Personal einsortiert; Asbest und Mineralwolle nur in zugelassenen Verpackungen.'],
    source_url: hinweise,
    verify: '[2027] Zeiten aus Anlieferhinweisen (Stand 01.01.2025) und Pressemitteilung vom 18.12.2025; Abfallwirtschaftsseite des Kreises (auch im Browser) ohne Zeiten für Heeßel; im Januar auf neue Anlieferhinweise 2027 prüfen.',
  }),
  L({
    kreis: '03352', city: 'Cuxhaven', district: 'Gudendorf', site: 'recyclingzentrum-gudendorf', name: 'Recyclingzentrum Gudendorf',
    operator: 'Stadt Cuxhaven, Abfallwirtschaft und Straßenreinigung', address: 'Op de Höcht 2, 27478 Cuxhaven',
    hours: H('mo-fr 07:00-12:00,13:00-16:00; sa 09:00-12:00'), appointment: 'none', phone: '04723 2620',
    hours_note: 'Letzte Einwiegung 15 Minuten vor Schließung. Samstags keine Annahme von Gewerbeabfällen.',
    location_hint: 'Von Cuxhaven durch Altenwalde Richtung Nordholz; Zufahrt gegenüber dem Mischwerk.',
    fees_source_url: 'https://www.cuxhaven.de/_Resources/Persistent/e/4/e/3/e4e35c93dc98386d31bab9053a9397038608b65b/Aushang%20Geb%C3%BChrens%C3%A4tze%20f%C3%BCr%20Abfallanlieferungen%202026.pdf',
    fees: [
      { item: 'Papier/Pappe, Altglas, Metallschrott, Elektroaltgeräte', price: 'kostenlos' },
      { item: 'Sperrmüll (privat) nach Überschreiten der Freimenge von 5 m³ bzw. 0,6 t pro Jahr', price: '€ 220,00 pro t bzw. € 24,00 pro m³' },
      { item: 'Hausmüll', price: '€ 220,00 pro t' },
      { item: 'Altholz, Bauschutt/Baustellenabfälle, Restmüll', price: 'gebührenpflichtig' },
    ],
    payment: 'Möglichst bargeldlos zahlen.',
    notes: ['Grün- und Gartenabfälle kostenlos bis 340 kg pro Jahr, danach gebührenpflichtig.', 'Auch Druckerpatronen, CDs, DVDs und Blu-ray Discs (ohne Umverpackung).', 'Keine Schadstoffe; diese zur Sammelstelle Meyerstraße 40.', 'Nur begrenzte Zahl von Fahrzeugen auf dem Gelände; Wartezeiten möglich.'],
    source_url: cuxStadt + 'weitere-muellarten.html',
  }),
  L({
    kreis: '03352', city: 'Cuxhaven', site: 'bauhof-meyerstrasse', name: 'Sammelstelle Bauhof Meyerstraße (Elektroaltgeräte und Schadstoffe)',
    operator: 'Stadt Cuxhaven, Abfallwirtschaft und Straßenreinigung', address: 'Meyerstraße 40, 27472 Cuxhaven',
    hours: H('mo,mi 07:30-12:00,13:00-16:00; di,do 07:30-12:00,13:00-17:00; fr 07:30-12:30'), appointment: 'none', phone: '04721 700706-35',
    hours_note: 'Zeiten der Elektroaltgeräte-Annahme; letzte Anlieferung von Großgeräten 15 Minuten vor Schließung. Schadstoffe nur mi 09:00-12:30 und 13:00-15:45, fr 07:30-12:00; an Tagen der mobilen Schadstoffsammlung keine Schadstoffannahme.',
    access: 'Elektroaltgeräte nur aus der Stadt Cuxhaven.',
    hazardous: true,
    fees: [{ item: 'Elektroaltgeräte, Schadstoffe aus Privathaushalten', price: 'kostenlos' }],
    notes: ['Auch größere Mengen Altpapier/Kartons sowie Druckerpatronen und CDs.', 'Batterien und Akkus vorher aus den Geräten entfernen.'],
    source_url: cuxStadt + 'elektronikschrott.html',
  }),
];
