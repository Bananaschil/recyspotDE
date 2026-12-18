import { H, L, X, A } from '../lib.mjs';
// Werra-Meißner-Kreis (06636). One Abfallentsorgungsanlage / Wertstoffhof of the Kreis at the Deponie Am Breitenberg
// (Meißner-Weidenhausen), run for the Kreis by Fehr-Knettenbrech. The Zweckverband Abfallwirtschaft (ZVA WMK) page
// "Selbstanlieferung von Abfällen" names only this site.
const src = 'https://www.werra-meissner-kreis.de/news/schliesszeiten-des-wertstoffhofs-deponie-am-breitenberg-in-meissner-weidenhausen';
const zva = 'https://www.zva-wmk.de/was-wohin/selbstanlieferung-von-abf%C3%A4llen';
const pm = 'https://www.witzenhausen.eu/wp-content/uploads/2026/02/26.02.18-PM-Sonderabfallsammlung.pdf';
export default [
  L({
    kreis: '06636', city: 'Meißner', district: 'Weidenhausen', site: 'deponie-am-breitenberg', name: 'Wertstoffhof Deponie Am Breitenberg',
    operator: 'FEHR-KNETTENBRECH IndustrieService GmbH & Co. KG im Auftrag des Werra-Meißner-Kreises', address: 'Am Breitenberg 1, 37290 Meißner-Weidenhausen',
    address_source_url: zva, phone: '05657 919530',
    hours: H('mo-fr 07:00-16:00; sa 08:00-11:00'), appointment: 'none',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: src,
    hazardous: true,
    fees: [
      { item: 'Grünschnitt und Laub bis 90 kg (Mindestgebühr) / 91 bis 190 kg', price: '11,66 € / 23,29 €' },
      { item: 'Grünschnitt und Laub über 190 kg', price: '101,15 €/t' },
      { item: 'Baumschnitt bis 20 cm / 20-40 cm / über 40 cm Durchmesser', price: '85,80 €/t / 94,96 €/t / 108,17 €/t' },
    ],
    fees_source_url: 'https://www.zva-wmk.de/geb%C3%BChren/preisliste-gr%C3%BCnabf%C3%A4lle-selbstanlieferer',
    notes: [
      'Selbstanlieferung u. a. von Restmüll, Sperrmüll, Bauschutt, Altholz, Grünabfall, Elektro-Altgeräten und Sonderabfall. Kosten und Anlieferbedingungen nur beim Betreiber erfragen.',
      'Sonderabfälle aus Haushalten werden montags und samstags während der Öffnungszeiten persönlich angenommen (Pressemitteilung des Kreises, Febr. 2026).',
    ],
    accepts: A({ restafval: '', 'grof-restafval': '', puin: '', hout: '', tuinafval: 'Mindestgebühr 11,66 € bis 90 kg', elektrisch: '', kca: 'montags und samstags persönlich' }), none: ['payment', 'limits', 'access', 'holidays'],
    source_url: zva,
    checked_at: '2026-12-18',
  }),
];
