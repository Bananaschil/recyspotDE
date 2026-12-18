import { H, L, X, A } from '../lib.mjs';
const preise = 'https://www.stadtwerke-schwabach.de/Ueber-uns/Stadtdienste-Recycling/Preise-Annahmekriterienschild-EZS-04-03-22.pdf';
const weg = 'https://www.schwabach.de/images/referate/referat_2/Umweltschutzamt/Abfallwirtschaft/Downloads/Entsorgungswegweiser.pdf';
// Stadt Schwabach: Recyclinghof im Entsorgungs-Zentrum Schwabach (EZS), schwabach.de.
const src = 'https://www.schwabach.de/de/?view=article&id=10239%3Aezs-recyclinghof-kompostieranlage&catid=642';
export default [
  L({
    kreis: '09565', city: 'Schwabach', site: 'ezs', name: 'Recyclinghof im Entsorgungs-Zentrum Schwabach (EZS)',
    operator: 'Stadt Schwabach', address: 'Hirschenholzstraße, 91126 Schwabach', phone: '09122 73008',
    hours: H('di-fr 10:00-17:00; sa 09:00-15:00'), appointment: 'none',
    hours_note: 'An Feiertagen geschlossen, auch an Ostersamstag, Heiligabend und Silvester.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
    exceptions_source_url: src,
    access: 'Nur Abfälle von Schwabacher Grundstücken, die an die Restmüllabfuhr angeschlossen sind.',
    fees: [
      { item: 'Restmüll', price: '€ 6,00 pro Sack (Pauschale); lose € 0,20 pro kg' },
      { item: 'Sperrmüll aus Haushalten (bis 4 m³ pro Tag)', price: 'kostenlos' },
      { item: 'Altholz A I–A IV aus Haushalten (bis 3 m³ pro Tag)', price: 'kostenlos' },
      { item: 'Bauschutt und Gipskarton aus Haushalten (je bis 100 Liter pro Tag)', price: 'kostenlos' },
      { item: 'Flachglas, Verpackungen, Nichtverpackungskunststoffe (in den Tageshöchstmengen)', price: 'kostenlos' },
    ],
    fees_source_url: preise,
    limits: 'Je Tag: Sperrmüll bis 4 m³, Altholz bis 3 m³, Nichtverpackungen bis 3 m³, Bauschutt und Gipskarton je bis 100 Liter, Flachglas bis 100 Liter.',
    accepts: A({
      restafval: '€ 6,00 pro Sack', 'grof-restafval': 'bis 4 m³ pro Tag', hout: 'A I–A III bis 3 m³ pro Tag', 'c-hout': 'A IV bis 3 m³ pro Tag', puin: 'bis 100 Liter pro Tag', gips: 'Rigips bis 100 Liter pro Tag',
      pmd: 'bis 3 m³ oder 4 Gelbe Säcke', 'harde-kunststof': 'verwertbare Kunststoffe ohne Verpackungen', vlakglas: 'bis 100 Liter', metaal: 'Eisen, Aluminium, Kupfer, Messing, Blei, Kabel',
      textiel: 'Textilien, Schuhe, Federbetten', frituurvet: 'max. 20 Liter', cd: '', kurk: '', elektrisch: 'max. 5 Stück', lampen: 'max. 50 Stück', batterijen: 'max. 60 Liter; Autobatterien max. 5 Stück',
      cartridges: 'Druckerpatronen', tuinafval: 'Kompostieranlage im EZS, bis 4 m³ kostenlos',
    }),
    accepts_source_url: weg, holidays: 'closed', none: ['payment'],
    notes: ['Gebühren für größere Mengen laut Annahmekriterien EZS der Stadtwerke Schwabach.'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
