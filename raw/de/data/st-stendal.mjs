import { H, L } from '../lib.mjs';
// Landkreis Stendal: ALS Dienstleistungsgesellschaft mbH (Abfallentsorgung Landkreis Stendal).
// Abfallannahme- und Umladestation (AUS) Stendal + 6 Recyclinghöfe. Each site page: als-stendal.de/standort/<slug>/.
const fees_source_url = 'https://als-stendal.de/gebuehren/recyclinghoefe/gebuehren-recyclinghoefe-2026-bis-2027/';
const fees = [
  { item: 'Metall/Schrott, Elektroaltgeräte', price: 'ohne Gebühr' },
  { item: 'Gartenabfälle mit Selbstanlieferungskarte (bis 1 m³)', price: 'ohne Gebühr' },
  { item: 'Gartenabfälle ohne Karte', price: '0,50 € je 100 l; 4,00 € je m³; 12,50 € je Anlieferung bis 3 m³' },
  { item: 'Holzartiger Sperrabfall mit Selbstanlieferungskarte (bis 1 m³)', price: 'ohne Gebühr' },
  { item: 'Holzartiger Sperrabfall ohne Karte', price: '2,00 € je 100 l; 7,00 € je m³; 17,50 € je Anlieferung bis 3 m³' },
  { item: 'Vermischter Sperrabfall mit Selbstanlieferungskarte (bis 1 m³)', price: 'ohne Gebühr' },
  { item: 'Vermischter Sperrabfall ohne Karte', price: '6,00 € je 100 l; 15,00 € je m³; 29,00 € je Anlieferung bis 3 m³' },
  { item: 'Sonstiger Beseitigungsabfall (Renovierungsabfälle, Tapeten u. ä.)', price: '6,00 € je 100 l; 15,00 € je m³; 29,00 € je Anlieferung bis 3 m³' },
  { item: 'Rein mineralischer Bau- und Abbruchabfall', price: '6,50 € bis 100 l; 19,00 € bis 500 kg' },
  { item: 'Altholz (unbehandelt)', price: '2,00 € je 100 l; 7,00 € je m³; 17,50 € je Anlieferung bis 3 m³' },
  { item: 'Haushaltsübliche Kunststoffgegenstände', price: '1,50 € je 100 l; 5,50 € je m³; 16,50 € je Anlieferung bis 3 m³' },
];
const common = {
  kreis: '15090', operator: 'ALS Dienstleistungsgesellschaft mbH (Abfallentsorgung Landkreis Stendal)', appointment: 'none',
  fees, fees_source_url,
  notes: ['Sperrabfall mit der Selbstanlieferungskarte aus dem Abfallkalender gebührenfrei, sonst nach Gebührensatzung.'],
  checked_at: '2026-12-08',
};
const rh = ({ slug, ...o }) => L({
  ...common,
  limits: 'Gemischte mineralische Bau- und Abbruchabfälle (Beton, Ziegel, Fliesen, Keramik) max. 3 m³ pro Anlieferung.',
  ...o,
  source_url: `https://als-stendal.de/standort/${slug}/`,
});
export default [
  L({ ...common, city: 'Stendal', site: 'aus', name: 'Abfallannahme und Umladestation (AUS) Stendal', address: 'Osterburger Straße 64a, 39576 Hansestadt Stendal', phone: '03931 212056',
    hours: H('mo-fr 07:30-17:00; sa 07:30-12:00'),
    hours_note: 'Gefährliche Abfälle (Schadstoffe) nur Mo-Fr 08:00-15:00 und Sa 08:00-11:00.',
    hazardous: true,
    limits: 'Schadstoffe max. 20 kg pro Anlieferung; mineralische Bau- und Abbruchabfälle max. 500 kg pro Art und Anlieferung; gefährliche Bauabfälle (Asbest, Teerpappe, Mineralwolle) max. 500 kg pro Jahr.',
    notes: [...common.notes, 'Nimmt auch Hausmüll, behandeltes Altholz, gefährliche Bauabfälle und gemischte Bau- und Abbruchabfälle an (letztere nicht auf den Recyclinghöfen).'],
    source_url: 'https://als-stendal.de/standort/aus-stendal/' }),
  rh({ slug: 'rh-bismark', city: 'Bismark (Altmark)', site: 'am-kolk', name: 'Recyclinghof Bismark', address: 'Am Kolk 17/Alte Molkerei, 39629 Bismark (Altmark)', phone: '0157 87038804',
    hours: H('di,mi,fr 10:00-16:00; do 10:00-18:00; sa 09:00-12:00') }),
  rh({ slug: 'recyclinghof-havelberg', city: 'Havelberg', site: 'genthiner-strasse', name: 'Recyclinghof Havelberg', address: 'Genthiner Straße 20, 39539 Hansestadt Havelberg', phone: '0175 2947877',
    hours: H('di,mi,fr 10:00-16:00; do 10:00-18:00; sa 09:00-12:00') }),
  rh({ slug: 'rh-osterburg', city: 'Osterburg (Altmark)', site: 'am-bueltgraben', name: 'Recyclinghof Osterburg', address: 'Am Bültgraben 12A, 39606 Hansestadt Osterburg', phone: '0172 1668770',
    hours: H('do,fr 09:00-18:00; sa 08:00-12:00'),
    notes: [...common.notes, 'Auf dem Betriebsgelände der Firma R. Nonnemann (Glas- und Gebäudereinigung); Telefon nur zu den Öffnungszeiten.'] }),
  rh({ slug: 'rh-seehausen', city: 'Seehausen (Altmark)', site: 'der-talergalgen', name: 'Recyclinghof Seehausen', address: 'Der Talergalgen 1, 39615 Seehausen (Altmark)', phone: '039386 9750',
    hours: H('mo-fr 07:00-17:00; sa 09:00-12:00'),
    notes: [...common.notes, 'Auf dem Betriebsgelände der Firma ALBA.'] }),
  rh({ slug: 'rh-tangerhuette', city: 'Tangerhütte', site: 'giessereistrasse', name: 'Recyclinghof Tangerhütte', address: 'Gießereistraße 9, 39517 Tangerhütte', phone: '0152 33616605',
    hours: H('di,mi,fr 10:00-16:00; do 10:00-18:00; sa 09:00-12:00') }),
  rh({ slug: 'rh-tangermuende', city: 'Tangermünde', site: 'arneburger-strasse', name: 'Recyclinghof Tangermünde', address: 'Arneburger Straße 37i, 39590 Tangermünde', phone: '0175 2947876',
    hours: H('di,mi,fr 08:00-16:00; do 08:00-18:00; sa 09:00-12:00') }),
];
