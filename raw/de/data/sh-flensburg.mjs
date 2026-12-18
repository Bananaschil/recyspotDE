import { H, L } from '../lib.mjs';
// TBZ Technisches Betriebszentrum Flensburg: 3 Recyclinghöfe, read 2026-12-08.
const src = 'https://tbz-flensburg.de/de/andere-abfaelle/recyclinghoefe';
const common = {
  kreis: '01001', city: 'Flensburg', operator: 'TBZ Technisches Betriebszentrum Flensburg', appointment: 'none',
  access: 'Für Kundinnen und Kunden aus der Stadt Flensburg und dem Kreis Schleswig-Flensburg.',
  serves: ['01059'],
  fees: [
    { item: 'Sperrmüll, Elektro-/Metallschrott, Papier/Pappe, Hohlglas, Alttextilien, Verpackungen (durchsichtige Säcke), Batterien, Leuchtstoffröhren', price: 'kostenlos' },
    { item: 'Bauschutt, Altholz, Grün- und Gartenabfälle, Altreifen, Restabfall in Säcken', price: 'kostenpflichtig (siehe Preisliste)' },
  ],
  fees_source_url: src,
  notes: ['Keine Dachpappe, Dämmstoffe, Asbest/Eternit, Flachglas, Kunststofffenster oder Lichtwellplatten.', 'Grünabfälle ohne Baumstubben und Stücke über 10 cm Durchmesser.'],
  phone: '0461 85-8000',
  source_url: src,
};
export default [
  L({ ...common, site: 'schleswiger-strasse', name: 'Recyclinghof Schleswiger Straße', address: 'Schleswiger Str. 95A, 24941 Flensburg',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), hazardous: true,
    notes: [...common.notes, 'Mit Schadstoffannahmestelle: aus Privathaushalten max. 30 kg pro Haushalt und Jahr kostenlos.'] }),
  L({ ...common, site: 'kauslundhof', district: 'Engelsby', name: 'Recyclinghof Kauslundhof', address: 'Kauslundhof, 24943 Flensburg-Engelsby',
    hours: H('mo 08:00-17:00; mi-fr 08:00-17:00; sa 08:00-13:00') }),
  L({ ...common, site: 'lornsendamm', name: 'Recyclinghof Lornsendamm', address: 'Lornsendamm, 24939 Flensburg',
    hours: H('mo,di 08:00-17:00; do,fr 08:00-17:00; sa 08:00-13:00') }),
];
