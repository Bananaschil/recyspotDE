import { H, X, L } from '../lib.mjs';
// Landkreis Starnberg: Wertstoffhöfe of AWISTA Starnberg KU. Hours/addresses from the AWISTA Wertstoffhof list
// (iframe on https://www.awista-starnberg.de/wertstoffhoefe, served by xmlcall.awista-starnberg.de; detail per Hof via the form).
// Not included: Gauting-Königswiesen (closed until further notice), Kompostieranlage Hadorf and Grüngutsammelstelle Krailling (Grüngut only).
const SRC = 'https://www.awista-starnberg.de/wertstoffhoefe';
const LIST = 'https://xmlcall.awista-starnberg.de/WasteManagementStarnberg/WasteManagementServlet?SubmitAction=Entsein&ID=Wertstoffh%C3%B6fe&InFrameMode=TRUE';
const FLYER = 'https://www.awista-starnberg.de/fileadmin/PDF/Flyer/Anlieferung_Wertstoffhof.pdf';
const XMAS = 'https://www.awista-starnberg.de/das-unternehmen/aktuelles/details/geaenderte-abfuhrzeiten-an-weihnachten-und-zum-jahreswechsel-2026-2027-wertstoffhoefe-an-feiertagen-geschlossen';
const EXC = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
const W = (o) => L({
  kreis: '09188', operator: 'AWISTA Starnberg KU', appointment: 'none', checked_at: '2026-12-16',
  phone: '08151 2726-0', source_url: SRC,
  access: 'Für Einwohner des Landkreises Starnberg. Bei Fahrzeugen ohne STA-Kennzeichen Personalausweis als Wohnsitznachweis mitbringen.',
  limits: 'Mengen pro Öffnungstag und Anlieferer: Sperrabfall bis 2 m³, Grüngut und Holz bis 1 m³, Bauschutt und Gipskarton bis 100 l, Mineralwolle bis 0,5 m³. Feiertags geschlossen.',
  exceptions: X(EXC), exceptions_source_url: XMAS,
  ...o,
});
const acc = (s) => [`Angenommen laut AWISTA-Liste: ${s}.`];
export default [
  W({ city: 'Andechs', district: 'Rothenfeld', site: 'andechs', name: 'Wertstoffhof Andechs Rothenfeld', address: 'Abt-Gregor-Danner-Straße 14, Andechs',
    hours: H('di-fr 14:00-18:00; sa 08:30-13:00'), lat: 47.97238, lng: 11.21891,
    notes: [...acc('Akkus, Altglas, Asbest, Batterien, Elektrogeräte inkl. Kühlgeräte, Elektrospeicherheizgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, PV-Module, Sperrabfall, Textilien, Toner, Bauschutt'), 'Nachtspeicheröfen und PV-Module nur hier (mit Anliefergenehmigung bzw. Voranmeldung).'] }),
  W({ city: 'Berg', district: 'Farchach', site: 'berg', name: 'Wertstoffhof Berg Farchach', address: 'Kempfenhauser Straße 35, Berg',
    hours: H('di-fr 14:00-18:00; sa 08:30-13:00'),
    alt_hours: [{ label: 'November bis März', hours: H('di-fr 12:30-16:30; sa 08:30-13:00'), period: { from: '11-01', to: '03-31' } }],
    lat: 47.97038, lng: 11.37777,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Feldafing', site: 'feldafing', name: 'Wertstoffhof Feldafing', address: 'Eugen-Friedl-Straße 1, Feldafing',
    hours: H('mo 09:00-12:00; mi 14:00-18:00; fr 14:00-18:00; sa 09:00-13:00'), lat: 47.9461, lng: 11.28896,
    notes: [...acc('Akkus, Altglas, Batterien, Elektrokleingeräte, Energiesparlampen, Gelber Sack, Grüngut, Holz innen, Kartonagen, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt'), 'Laut AWISTA (Dezember 2026) vorerst weiter geöffnet; über die Zukunft des Standorts wird 2027 erneut beraten.'] }),
  W({ city: 'Gauting', district: 'Buchendorf', site: 'gauting-buchendorf', name: 'Wertstoffhof Gauting Buchendorf', address: 'Neurieder Straße 44, Gauting',
    hours: H('sa 08:30-13:00'), lat: 48.06218, lng: 11.40558,
    exceptions: X({ ...EXC, '2027-01-02': 0 }),
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Gauting', site: 'gauting-planegger-strasse', name: 'Wertstoffhof Gauting', address: 'Planegger Straße 68, Gauting',
    hours: H('di,mi 08:30-12:00; fr 14:00-18:00; sa 08:30-13:00'), lat: 48.07793, lng: 11.39637,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Gilching', site: 'gilching', name: 'Wertstoffzentrum Gilching', address: 'Nicolaus-Otto-Str. 5, Gilching',
    hours: H('mo 13:30-18:00; di-fr 09:00-18:00; sa 08:30-13:00'), lat: 48.0989, lng: 11.30802, hazardous: true,
    notes: acc('Akkus, Altglas, Asbest, Batterien inkl. Starterbatterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, Schadstoffe, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Herrsching', site: 'herrsching', name: 'Wertstoffhof Herrsching', address: 'Gewerbestraße 1, Herrsching',
    hours: H('di 10:00-12:00,13:00-17:30; mi 13:00-17:30; do 13:30-18:30; fr 10:00-12:00,13:00-17:30; sa 08:00-13:00'), lat: 48.00182, lng: 11.17225,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte, Energiesparlampen, Gelber Sack, Grüngut, Holz innen, Kartonagen, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Inning a. Ammersee', site: 'inning', name: 'Wertstoffhof Inning', address: 'Herrschinger Straße 41, Inning',
    hours: H('di-fr 08:30-12:00,14:00-18:00; sa 08:30-13:00'), lat: 48.06989, lng: 11.14595,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Krailling', site: 'krailling', name: 'Wertstoffhof Krailling', address: 'Fleckhamerstraße 3a, Krailling',
    hours: H('di,do 14:00-18:00; sa 08:00-13:00'), lat: 48.09271, lng: 11.41148,
    notes: acc('Akkus, Batterien, Brillen, Elektrogeräte, Energiesparlampen, Gelber Sack, Grüngut, Holz, Kartonagen, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Pentenried', site: 'pentenried', name: 'Wertstoffhof Pentenried', address: 'Kraillinger Straße 100, 82349 Pentenried', checked_at: '2026-12-18',
    hours: H('mi,fr 14:00-18:00; sa 09:00-13:00'), lat: 48.07149, lng: 11.35672,
    source_url: 'https://www.krailling.de/wertstoffhof-pentenried/',
    notes: [...acc('Akkus, Altglas, Batterien, Elektrogeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt'), 'Laut AWISTA (Dezember 2026) vorerst weiter geöffnet; über die Zukunft des Standorts wird 2027 erneut beraten.'] }),
  W({ city: 'Pöcking', site: 'poecking', name: 'Wertstoffhof Pöcking', address: 'Weilheimer Straße 35, Pöcking',
    hours: H('di-fr 14:00-18:00; sa 08:30-13:00'), lat: 47.96252, lng: 11.28976,
    notes: [...acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, Sperrabfall, Textilien, Toner, Bauschutt'),
      'Zusätzlich Self-Service-Wertstoffhof am selben Ort (Mo 17–20, Di–Do 18:30–20, Fr 10–12, Sa 14–18 Uhr) mit Termin über die MAEX-App, nur für Altglas, Altkleider, Gelber Sack, Grüngut, Kartonagen, Metall, Papier und Sperrabfall.'] }),
  W({ city: 'Seefeld', site: 'seefeld', name: 'Wertstoffhof Seefeld', address: 'Ulrich-Haid-Straße 4, Seefeld',
    hours: H('di,mi,fr 13:00-18:00; sa 08:00-13:00'), lat: 48.03958, lng: 11.20944,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Starnberg', site: 'starnberg', name: 'Wertstoffhof Starnberg', address: 'Petersbrunner Straße 3b, Starnberg',
    hours: H('di-fr 08:30-12:00,14:00-18:00; sa 08:30-13:00'), lat: 48.00363, lng: 11.35335,
    notes: acc('Akkus, Altglas, Asbest, Batterien, Elektrogeräte inkl. Kühlgeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Tutzing', site: 'tutzing', name: 'Wertstoffhof Tutzing', address: 'Kirchenstraße 15 / Ecke Traubinger Straße, Tutzing',
    hours: H('di,mi,fr 08:00-12:00,14:00-17:00; do 08:00-12:00,13:00-18:00; sa 08:30-13:00'), lat: 47.9114, lng: 11.27809,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte, Energiesparlampen, Gelber Sack, Grüngut, Holz innen, Kartonagen, Kunststoff, Metalle, Mineralwolle, Sperrabfall, Textilien, Toner, Bauschutt') }),
  W({ city: 'Weßling', district: 'Neuhochstadt', site: 'wessling', name: 'Wertstoffhof Weßling Neuhochstadt', address: 'Im Höllbichl, Weßling',
    hours: H('di,do 17:00-18:30; sa 09:00-12:00'), lat: 48.06087, lng: 11.26381,
    notes: [...acc('Akkus, Batterien, Elektrogeräte, Energiesparlampen, Gelber Sack, Grüngut, Holz innen, Kartonagen, Metalle, Mineralwolle, Sperrabfall, Toner, Bauschutt'), 'Laut AWISTA (Dezember 2026) vorerst weiter geöffnet; über die Zukunft des Standorts wird 2027 erneut beraten.'] }),
  W({ city: 'Wörthsee', site: 'woerthsee', name: 'Wertstoffhof Wörthsee', address: 'Inninger Straße 23, Wörthsee',
    hours: H('di 14:00-17:00; mi 14:00-18:00; fr 14:00-17:00; sa 09:00-13:00'), lat: 48.08503, lng: 11.19524,
    notes: acc('Akkus, Altglas, Batterien, Elektrogeräte, Energiesparlampen, Gelber Sack, Gipskarton, Grüngut, Holz, Kartonagen, Kunststoff, Metalle, Mineralwolle, Papier, Sperrabfall, Textilien, Toner, Bauschutt') }),
];
