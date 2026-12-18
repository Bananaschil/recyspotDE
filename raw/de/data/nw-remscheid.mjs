import { H, L, A } from '../lib.mjs';
// Remscheid: Technische Betriebe Remscheid (TBR) run the Wertstoffhof Solinger Straße (appointment) and the small Wertstoffhof Süd.
const src = 'https://www.tbr-info.de/wertstoffhof.html';
const pdf27 = 'https://www.tbr-info.de/files/daten/pdf/TBR_Wertstoffhof_Preisliste_A4_2027.pdf';
const common = { kreis: '05120', city: 'Remscheid', operator: 'Technische Betriebe Remscheid (TBR)', phone: '02191 16-2840', source_url: src, accepts_source_url: src, checked_at: '2026-12-18', none: ['payment', 'exceptions', 'holidays'] };
export default [
  L({ ...common, site: 'solinger-strasse', name: 'Wertstoffhof Solinger Straße', address: 'Solinger Straße (Einfahrt bei Haus-Nr. 14), Remscheid',
    hours: H('mo 08:00-15:45; di 08:00-17:45; mi,do 08:00-15:45; fr,sa 08:00-13:45'),
    appointment: 'required_except', appointment_note: 'Termin nur über das Online-Terminvergabesystem (nicht telefonisch); nur Grünabfälle ohne Termin.',
    appointment_url: 'https://termine-reservieren.de/termine/remscheid/wertstoffhof/',
    hazardous: true,
    access: 'Gewerbliche Anlieferer nur mit ausgefülltem Übernahme-/Nachweisschein kostenlos.',
    limits: 'Bauschutt, Bodenaushub, Gips, Flachglas max. 3,5 t pro Anlieferung; Asbestzement max. 500 kg laut Webseite (Preisliste 2027: max. 50 kg); Dämmstoffe max. 4 m³; Schadstoffe 60 kg/60 l pro Anlieferung (Behälter max. 20 l). Lithium-Akkus laut Webseite nicht, laut Preisliste 2027 bis 500 g.',
    phone: '02191 16-3974', fees_source_url: pdf27, fees_year: 2027,
    fees: [
      { item: 'Haushaltsübliche Abfälle aus Remscheider Haushalten: Sperrmüll bis 2 t, Elektrogeräte, Gartenabfälle bis 1,5 t, Papier, Glas, Metalle, CDs, Druckerpatronen, Dispersionsfarben, Speiseöl, Haushaltsschadstoffe (60 kg/60 l)', price: 'kostenlos' },
      { item: 'Bau-/Haushaltsabfälle (brennbar), Sperrmüll über Freimenge: Müllsack / Pkw-Kofferraum / Kombi / Anhänger halb / voll', price: '€ 2,60 / € 10,40 / € 16,00 / € 26,00 / € 52,00; andere Fahrzeuge € 260,00 pro t' },
      { item: 'Gartenabfälle über Freimenge: Müllsack / Pkw-Kofferraum / Kombi / Anhänger halb / voll', price: '€ 0,60 / € 3,50 / € 6,00 / € 12,00 / € 24,00; andere Fahrzeuge € 120,00 pro t' },
      { item: 'Bauschutt, Bodenaushub, Straßenaufbruch, Gipsbaustoffe, Flachglas', price: '10-l-Eimer € 1,50; 20-l-Eimer € 3,00; 70-l-Kübel € 10,00; € 80,00 pro t' },
      { item: 'Asbestzementabfälle (staubdicht verpackt, max. 50 kg)', price: '€ 300,00 pro t' },
      { item: 'Dämmmaterialien (staubdicht verpackt)', price: '€ 14,50 je 120-l-Sack; Big Bag (ca. 800 l) € 15,00' },
      { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '€ 2,80 / € 4,30' },
      { item: 'Klein-Lkw-Reifen ohne / mit Felge', price: '€ 7,00 / € 12,00' },
      { item: 'Monitore, Fernseher (nicht haushaltsüblich)', price: '€ 10,00 pro Stück' },
      { item: 'Kühl- und Gefriergeräte (nicht haushaltsüblich) bis 160 l / ab 161 l', price: '€ 25,00 / € 45,00' },
      { item: 'Gewerbliche Schadstoffe (z. B. Altlacke € 1,00/kg, Altöl € 0,40/kg, Dispersionsfarben € 0,25/kg)', price: 'nach Gewicht' },
    ],
    accepts: A({ 'grof-restafval': 'bis 2 t kostenlos (Remscheider Haushalte)', 'bouw-sloopafval': 'brennbare Bau-/Haushaltsabfälle, ab € 2,60 je Sack', tapijt: 'Teppiche und Teppichboden', tuinafval: 'bis 1,5 t kostenlos, Stammholz bis 40 cm', boomstronken: 'Stammholz bis 40 cm Durchmesser', elektrisch: 'kostenlos (haushaltsüblich)', 'koel-vries': 'haushaltsüblich kostenlos', lampen: 'max. 20 Leuchtstoffröhren', metaal: 'kostenlos', banden: 'Pkw € 2,80 / € 4,30 mit Felge',
      puin: '€ 80,00 pro t, Eimer ab € 1,50', grond: 'schadstofffrei, € 80,00 pro t', gips: '€ 80,00 pro t', vlakglas: '€ 80,00 pro t', asbest: 'staubdicht verpackt, € 300,00 pro t', mineralwolle: '€ 14,50 je 120-l-Sack', dakleer: 'Teerpappe als brennbarer Bauabfall, kostenpflichtig', glas: 'Behälterglas', papier: 'kostenlos', batterijen: 'Klein- und Autobatterien', kurk: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', kca: 'bis 60 kg/60 l pro Anlieferung; samstags ab 2027 nur 1x im Monat', altolie: 'kostenlos aus Haushalten', frituurvet: 'kostenlos', pmd: 'Gelbe Säcke nur in Ausnahmefällen' }),
    not_accepted: ['c-hout'],
    notes: ['Ab 2027 Schadstoffannahme samstags nur einmal im Monat (09.01., 06.02., 06.03., 03.04., 08.05., 05.06., 03.07., 07.08., 04.09., 02.10., 06.11., 04.12.2027); Batterien, Elektroschrott, Dispersionsfarben, Altlacke und Leuchtstoffröhren weiterhin jeden Samstag.'] }),
  L({ ...common, district: 'Süd', site: 'sued', name: 'Wertstoffhof Süd', address: 'Lenneper Straße 57 (Parkplatz vor dem Grundstück), Remscheid',
    hours: H('mo-do 08:00-15:30; fr 08:00-12:30; sa 08:00-13:45'),
    appointment: 'none',
    access: 'Nur Remscheider Haushalte; keine gewerblichen Anlieferungen.',
    limits: 'Grünschnitt per Transporter oder Anhänger nur in Säcken; Speiseöl max. 1 l.', hazardous: false, none: ['payment', 'exceptions', 'holidays', 'fees'],
    accepts: A({ papier: 'kostenlos', glas: 'Verpackungsglas', elektrisch: 'Kleingeräte ohne Batterie/Akku', metaal: 'kleinteilig', tuinafval: 'mit Transporter/Anhänger nur in Säcken', textiel: 'kostenlos', frituurvet: 'in Plastikflaschen, max. 1 l' }),
    not_accepted: ['grof-restafval', 'kca'],
    notes: ['Nur Papier/Pappe, Verpackungsglas, Elektro-Kleingeräte, kleinteiliges Metall, Grünschnitt, Alttextilien und Speiseöl; kein Sperrmüll.'] }),
];
