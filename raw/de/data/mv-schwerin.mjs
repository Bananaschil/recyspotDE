import { H, L } from '../lib.mjs';
// Landeshauptstadt Schwerin; SDS (Eigenbetrieb) lists the two Recyclinghöfe, run by third parties on behalf of the city.
const src = 'https://www.sds-schwerin.de/abfall-strassenreinigung/recyclinghoefe/';
const common = {
  checked_at: '2026-12-16', kreis: '13004', city: 'Schwerin', appointment: 'none',
  hours: H('mo-fr 09:00-19:00; sa 08:00-13:00'),
  access: 'Für private Haushalte aus Schwerin grundsätzlich kostenfrei. Gewerbetreibende der Stadt und Privathaushalte aus den umliegenden Landkreisen gegen Entgelt.',
  fees: [
    { item: 'Elektrogeräte, Altbatterien, Sondermüll, Schrott', price: 'kostenlos' },
    { item: 'Grünschnitt in Laubsäcken', price: 'kostenlos' },
    { item: 'Weitere Entsorgungsleistungen', price: 'Handlingsentgelt, Auskunft beim Recyclinghof' },
  ],
  fees_source_url: src,
  hazardous: true,
  notes: ['Hausmüll nur in SAS-Säcken. Auch Asbestzement und Bauschutt werden angenommen.', 'Ausgabe gelber Säcke, Verkauf von Laubsäcken.'],
  source_url: src,
};
export default [
  L({ ...common, site: 'nord', name: 'Recyclinghof Nord', operator: 'ALBA Nord GmbH (im Auftrag der Landeshauptstadt Schwerin)', address: 'Ziegeleiweg 12, 19057 Schwerin', phone: '0385 4807-8047',
    notes: [...common.notes, 'Photovoltaikmodule aus Privathaushalten nur hier.'] }),
  L({ ...common, site: 'sued', name: 'Recyclinghof Süd', operator: 'Schweriner Abfallentsorgungs- und Straßenreinigungsgesellschaft mbH (SAS)', address: 'Ludwigsluster Chaussee 72, 19061 Schwerin', phone: '0385 5770-250' }),
];
