import { H, L } from '../lib.mjs';
// Landkreis Günzburg: Wertstoffhöfe des Kreisabfallwirtschaftsbetriebs (KAW).
// Hours, addresses and coordinates from the KAW AWIDO portal (Sammelstellen, Kategorie Wertstoffhof / AWZ Burgau), linked from kaw.landkreis-guenzburg.de.
const src = 'https://portal.awido.de/Customer/kaw-guenzburg/v3/Recycling.aspx';
const fees = 'https://kaw.landkreis-guenzburg.de/files/kaw_guenzburg/files/informationen/Gebuehrenuebersicht.pdf';
const W = { from: '12-01', to: '02-28' };
const w = (city, site, address, summer, winter, lat, lng, extra = {}) => L({
  kreis: '09774', city, site, name: `Wertstoffhof ${city}`, operator: 'Kreisabfallwirtschaftsbetrieb Landkreis Günzburg',
  address, hours: H(summer),
  ...(winter ? { hours_note: 'März bis November.', alt_hours: [{ label: 'Dezember bis Februar', hours: H(winter), period: W }] } : {}),
  fees_source_url: fees, lat, lng, source_url: src, ...extra,
});
export default [
  w('Aichen', 'memmenhausen', 'bei der Kläranlage, Memmenhausen, Aichen', 'sa 10:00-12:00', 'sa 10:00-11:00', 48.252246, 10.52193, { district: 'Memmenhausen' }),
  w('Aletshausen', 'bauschuttdeponie', 'ehemalige Bauschuttdeponie, Aletshausen', 'sa 10:00-11:00', null, 48.20629, 10.392783),
  w('Burgau', 'awz', 'Remsharter Straße 51, 89331 Burgau', 'mo,di,do,fr 08:00-17:00; mi 08:00-17:30; sa 09:00-15:00', 'mo,di,do,fr 08:00-17:00; mi 08:00-17:30; sa 09:00-13:00', 48.446273, 10.388102,
    { name: 'Wertstoffhof beim Abfall- und Wertstoffzentrum (AWZ) Burgau' }),
  w('Burtenbach', 'feuerhausgasse', 'Feuerhausgasse, Burtenbach', 'fr 14:00-17:00; sa 09:00-12:00', null, 48.335761, 10.440589),
  w('Dürrlauingen', 'konzenberger-strasse', 'Konzenberger Straße, Dürrlauingen', 'sa 10:00-12:00', null, 48.465166, 10.431159),
  L({ kreis: '09774', city: 'Gundremmingen', site: 'bauschuttdeponie', name: 'Wertstoffhof Gundremmingen', operator: 'Kreisabfallwirtschaftsbetrieb Landkreis Günzburg',
    address: 'ehem. Bauschuttdeponie (Sternwarte), Römerstraße, 89355 Gundremmingen', hours: H('mi 18:00-19:00; sa 13:30-15:30'),
    hours_note: 'Samstags ganzjährig 13:30–15:30 Uhr; mittwochs April bis September 18:00–19:00 Uhr, im Oktober 17:00–18:00 Uhr.',
    alt_hours: [
      { label: 'Oktober', hours: H('mi 17:00-18:00; sa 13:30-15:30'), period: { from: '10-01', to: '10-31' } },
      { label: 'November bis März', hours: H('sa 13:30-15:30'), period: { from: '11-01', to: '03-31' } },
    ],
    checked_at: '2026-12-18',
    fees_source_url: fees, lat: 48.493086, lng: 10.417668, source_url: 'https://gundremmingen.de/rathaus-2/' }),
  w('Günzburg', 'deffingen', 'Deffingen, Gelände der Firma Günzkompost (gegenüber LEGOLAND), Günzburg', 'di 09:00-13:00; mi,fr 09:00-17:00; sa 09:00-15:00', 'di 09:00-13:00; mi,fr 09:00-17:00; sa 09:00-13:00', 48.424027, 10.292533, { district: 'Deffingen' }),
  w('Ichenhausen', 'poststrasse', 'Poststraße 7 b, Ichenhausen', 'do 13:00-17:00; fr 09:00-17:00; sa 09:00-15:00', 'do 13:00-17:00; fr 09:00-17:00; sa 09:00-13:00', 48.36774, 10.302103),
  w('Jettingen-Scheppach', 'scheppach', 'Messerschmittstr. 31, Scheppach, Jettingen-Scheppach', 'mi 10:00-18:00; fr 09:00-17:00; sa 09:00-15:00', 'mi 10:00-18:00; fr 09:00-17:00; sa 09:00-13:00', 48.402679, 10.439306, { district: 'Scheppach' }),
  w('Kammeltal', 'ettenbeuren', 'beim Sportgelände, Ettenbeuren, Kammeltal', 'fr 14:00-16:00', 'fr 14:00-15:00', 48.375822, 10.361736, { district: 'Ettenbeuren' }),
  w('Krumbach', 'bahnhofstrasse', 'Bahnhofstraße 124, Krumbach', 'di,mi,fr 09:00-17:00; sa 09:00-16:30', 'di,mi,fr 09:00-17:00; sa 09:00-15:00', 48.25657, 10.355019),
  w('Leipheim', 'schleifstrasse', 'Schleifstraße 5, Leipheim', 'di 13:00-18:00; mi 09:00-12:00,13:00-17:00; do 13:00-18:00; fr 09:00-17:00; sa 09:00-15:00', 'di 13:00-18:00; mi 09:00-12:00,13:00-17:00; do 13:00-18:00; fr 09:00-17:00; sa 09:00-13:00', 48.437862, 10.221423,
    { name: 'Wertstoffzentrum Leipheim' }),
  w('Münsterhausen', 'viehweidweg', 'Viehweidweg, Münsterhausen', 'sa 09:00-11:00', null, 48.316486, 10.447032),
  w('Neuburg an der Kammel', 'wiesenstrasse', 'Wiesenstraße, Neuburg a.d. Kammel', 'fr 09:00-17:00; sa 09:00-15:00', 'fr 14:00-16:00; sa 09:00-12:00', 48.300013, 10.363572),
  w('Offingen', 'rappenwoerthstrasse', 'Rappenwörthstraße 14, Offingen', 'mi 17:00-19:00; fr 14:00-17:00; sa 09:00-11:00', 'fr 14:00-17:00; sa 09:00-11:00', 48.488791, 10.381556),
  w('Thannhausen', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 9, Thannhausen', 'fr 13:00-17:00; sa 09:00-14:00', 'fr 13:00-17:00; sa 09:00-13:00', 48.288676, 10.457732),
  w('Ursberg', 'bayersried', 'neben der Bauschuttdeponie, Bayersried, Ursberg', 'sa 09:30-11:00', null, 48.257154, 10.449441, { district: 'Bayersried' }),
  w('Wiesenbach', 'oberwiesenbach', 'ehemalige Bauschuttdeponie, Oberwiesenbach, Wiesenbach', 'sa 10:00-12:00', 'sa 10:00-11:00', 48.286234, 10.300823, { district: 'Oberwiesenbach' }),
  w('Ziemetshausen', 'klaeranlage', 'bei der Kläranlage, Ziemetshausen', 'fr 15:00-17:00; sa 09:00-12:00', null, 48.297864, 10.541235),
];
