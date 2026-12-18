import { H, X, L } from '../lib.mjs';
// Landkreis Ammerland: Zentraldeponie Mansie (Abfallwirtschaftsbetrieb Landkreis Ammerland) plus five Recyclinghöfe run by the Gemeinden
// Apen, Bad Zwischenahn, Edewecht, Rastede, Wiefelstede. Westerstede has no Recyclinghof of its own (near Mansie), per the Landkreis page.
const page = 'https://www.ammerland.de/deponie';
const pdf = 'https://www.ammerland.de/media/custom/2843_1730_1.PDF';
const kontakt = (n, id) => `https://www.ammerland.de/Service/Kontakte/Recyclinghof-der-Gemeinde-${n}.php?ModID=9&FID=2843.${id}.1`;
const rc = {
  kreis: '03451', hours: H('fr 14:00-18:00; sa 08:00-12:00'), appointment: 'unknown',
  fees: [
    { item: 'Ast- und Strauchschnitt aus Privathaushalten bis 5 m³', price: 'kostenlos' },
    { item: 'Laub, Hecken- und Rasenschnitt (max. 3 m³)', price: 'gebührenpflichtig' },
    { item: 'Altmetall, Altpapier/Kartonagen aus Privathaushalten', price: 'kostenlos' },
  ],
  fees_source_url: page,
  limits: 'Ast- und Strauchschnitt max. 5 m³, andere Grünabfälle max. 3 m³.',
  notes: ['Angenommen: Ast- und Strauchschnitt, Grünabfälle, Altmetall, Altpapier/Kartonagen, Altglas, CDs/DVDs.', 'Keine Elektro- und Elektronikgeräte.'],
};
export default [
  L({ kreis: '03451', city: 'Westerstede', district: 'Mansie', site: 'deponie-mansie', name: 'Zentraldeponie Mansie',
    operator: 'Abfallwirtschaftsbetrieb Landkreis Ammerland', address: 'Westersteder Straße 43, 26655 Westerstede', phone: '04488 39 12',
    hours: H('mo-fr 07:30-12:30,13:00-16:30; sa 07:30-12:00'), appointment: 'none',
    appointment_note: 'Anlieferung nach Ankunft beim Deponiepersonal anmelden; es wird ein Container zugewiesen.',
    hazardous: true, payment: 'Bar oder mit (EC-)Karte.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: pdf,
    notes: ['Restabfall-Kleinmengen bis 1 m³ in Stufen (0,25 / 0,5 / 1,0 m³); außerdem Hausmüll, Sperrmüll, Baustellenabfälle.', 'Schadstoffe aus Privathaushalten und gewerbliche Sonderabfall-Kleinmengen werden angenommen.', 'Ersatz für einen Recyclinghof in Westerstede.'],
    source_url: page }),
  L({ ...rc, city: 'Apen', district: 'Hengstforde', site: 'burgstrasse', name: 'Recyclinghof der Gemeinde Apen',
    operator: 'Gemeinde Apen', address: 'Burgstraße 12, 26689 Hengstforde', phone: '04489 7344', hours_note: 'Beim Bauhof.',
    source_url: 'https://www.ammerland.de/Service/Kontakte/Recyclinghof-der-Gemeine-Apen.php?ModID=9&FID=2843.1195.1' }),
  L({ ...rc, city: 'Bad Zwischenahn', site: 'an-den-wiesen', name: 'Recyclinghof der Gemeinde Bad Zwischenahn',
    operator: 'Gemeinde Bad Zwischenahn', address: 'An den Wiesen 31, 26160 Bad Zwischenahn', phone: '04403 604-680', hours_note: 'Beim Bauhof.',
    source_url: kontakt('Bad-Zwischenahn', 1196) }),
  L({ ...rc, city: 'Edewecht', site: 'bachmannsweg', name: 'Recyclinghof der Gemeinde Edewecht',
    operator: 'Gemeinde Edewecht', address: 'Bachmannsweg, 26188 Edewecht', phone: '04405 4715', hours_note: 'Bei der Kläranlage.',
    source_url: kontakt('Edewecht', 1197) }),
  L({ ...rc, city: 'Rastede', site: 'roggenmoorweg', name: 'Recyclinghof der Gemeinde Rastede',
    operator: 'Gemeinde Rastede', address: 'Roggenmoorweg 11, 26180 Rastede', phone: '04402 83590', hours_note: 'Beim Bauhof.',
    source_url: kontakt('Rastede', 1198) }),
  L({ ...rc, city: 'Wiefelstede', site: 'stahlstrasse', name: 'Recyclinghof der Gemeinde Wiefelstede',
    operator: 'Gemeinde Wiefelstede', address: 'Stahlstraße 28, 26215 Wiefelstede', hours_note: 'Vor dem Bauhof.',
    source_url: kontakt('Wiefelstede', 1199) }),
];
