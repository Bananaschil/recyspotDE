import { H, L } from '../lib.mjs';
// Stadtkreis Baden-Baden: Abfallannahmezentrum Deponie Tiefloch (Stadtwerke Baden-Baden). Grünschnittanlage out of scope.
export default [
  L({
    kreis: '08211', city: 'Baden-Baden', site: 'tiefloch',
    name: 'Deponie Tiefloch – Abfallannahmezentrum',
    operator: 'Stadtwerke Baden-Baden (Entsorgung)',
    address: 'Zufahrt über Schwarzwaldstraße, 76532 Baden-Baden',
    phone: '07221 277 78 28',
    hours: H('mo-do 08:00-12:00,13:00-16:15; fr 08:00-12:00,13:00-14:45; sa 08:15-12:00'),
    appointment: 'none',
    notes: [
      'Zentrale Annahmestelle für den Stadtkreis: z. B. Elektroschrott (auch Bildschirme und Kühlgeräte), Sperrmüll, Altpapier, Kunststoffe, Metallschrott, Leuchtstoffröhren, Speiseöl.',
      'Gebühren nach der Abfallwirtschaftssatzung der Stadt Baden-Baden.',
      'Sondermüll nur bei der monatlichen Sammlung in der Flugstraße 29.',
    ],
    source_url: 'https://www.stadtwerke-baden-baden.de/de/entsorgung/deponie-abfallannahmezentrum.php',
  }),
];
