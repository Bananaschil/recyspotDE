# Brief: collect every Wertstoffhof / Recyclinghof in one German Land (recyspot.de)

You collect data for **every Kreis and kreisfreie Stadt in your Land** (list: `raw/de/kreise.json`, filter on `land`; Destatis codes and names). Work from the biggest Kreis down. Goal: for each Kreis, records for all its Wertstoffhöfe / Recyclinghöfe / Wertstoffzentren, or a status line saying why not.

Repo root: `D:\Afvalpuntwijzer repo` (run every command from there). Use the Bash tool (Git Bash).

In Germany the Kreis or kreisfreie Stadt is the waste authority (öffentlich-rechtlicher Entsorgungsträger). It often runs the Höfe itself or through a company (AWB, AWG, AWM, KWB, ZAW, EAD, etc.). One Kreis page usually lists all its Höfe. In Bavaria and some other areas the Gemeinden run small Wertstoffhöfe themselves; the Landkreis website usually still has a list of them.

## Hard rules (the site's whole value is accuracy)

1. **Official sources only**: the Kreis/Stadt website, the public waste company or Zweckverband that runs the Höfe, or the Gemeinde website for a Hof the Gemeinde runs. Also the official Abfall-App web version if it is run by the Kreis/operator.
2. **Never use aggregators**, not even to find addresses: recyclinghof-info, wertstoffhof-info, sperrmuell.de, abfallbehaelter.de, gelbe seiten, das örtliche, meinestadt.de, wo-sind-recyclinghoefe sites, Google Maps listings, container-hire sites. Web-search result *summaries* are not a source either; always read the official page yourself.
3. Every value must be on the page you cite. If you can't confirm a value, leave the field out. If two official pages disagree, or the page is ambiguous, add `verify: '<one-line reason>'`. Never guess.
4. Write all free text (access, notes, limits, fees) **in German**, in your own words, short. Don't copy whole paragraphs.
5. Do **not** use the Chrome browser tools. If a site blocks automated reading (403, captcha, empty JS shell), note it in your status file as `blocked: <url>` and move on; the lead agent reads it in a browser.
6. Be polite: `sleep 2` between requests to the same host. Don't crawl whole sites.
7. Only touch your own files: `raw/de/data/<prefix>-*.mjs` and `raw/de/status/<prefix>.json`. Do not edit anything else.

## Tools

- Find pages: WebSearch, e.g. `"<Kreis> Wertstoffhof Öffnungszeiten"` (also "Recyclinghof", "Wertstoffzentrum", "Entsorgungszentrum", "Wertstoffsammelstelle", "Grüngutplatz" is NOT in scope unless it also takes Sperrmüll/Wertstoffe). Use `allowed_domains` with the official domain when you know it.
- Read pages: `node raw/de/fetch.mjs <url> [regex] [context]` prints the page as text (tables as `a | b |` rows, links as `[url]`). Without a regex you get the first 12k chars; with a regex only matching lines ± context. For PDFs: `curl -s -o <scratch>/x.pdf <url>` then `pdftotext -layout <scratch>/x.pdf -`.
- Many Kreise have dozens of Höfe (esp. Bayern, Baden-Württemberg). Then one data file per Kreis, with a small helper function, like `raw/de/data/by-muenchen.mjs`.

## Data file format

One file per Kreis (or per operator covering several Kreise): `raw/de/data/<prefix>-<name>.mjs`. See `raw/de/data/hh-srh.mjs`, `raw/de/data/by-muenchen.mjs` and `raw/de/data/he-frankfurt.mjs`. Read `raw/de/lib.mjs` for the helpers.

```js
import { H, X, L } from '../lib.mjs';
export default [
  L({
    kreis: '09184',                    // 5-digit Destatis code from kreise.json of the Kreis where the Hof physically is
    city: 'Garching b. München',       // Gemeinde/town where the Hof is (as people would search it)
    district: 'Hochbrück',             // optional: Ortsteil/Stadtteil
    site: 'hochbrueck',                // short slug for the id (id becomes <city>-<site>)
    name: 'Wertstoffhof Garching',     // official name
    operator: 'Landkreis München',     // who runs it
    address: 'Straße 12, 85748 Garching', // as the official page writes it
    hours: H('mo-fr 08:00-16:00; sa 09:00-12:00,13:00-15:00'), // days: mo di mi do fr sa so; ranges 'mo-fr', lists 'di,do'; lunch break = 2 spans; unlisted days = closed
    appointment: 'required',           // required | required_except | none | unknown
    appointment_note: '...', appointment_url: 'https://...',
    access: 'Nur für Einwohner des Landkreises; Ausweis mitbringen ...',
    serves: ['09162'],                 // optional: other Kreis codes whose residents may use it (only if the source says so)
    fees: [{ item: 'Sperrmüll', price: '€ 5,00 pro m³' }, { item: 'Wertstoffe', price: 'kostenlos' }], // as the source states, German number format
    fees_source_url: 'https://...',
    limits: 'Max. 2 m³ pro Tag; ...',
    payment: 'Nur Kartenzahlung',
    phone: '...',
    hazardous: true,                   // only if the source says the Hof takes Problemstoffe/Schadstoffe (beyond batteries/lamps)
    hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    alt_hours: [{ label: 'Sommerzeit (1. April bis 31. Oktober)', hours: H('...'), period: { from: '04-01', to: '10-31' } }], // seasonal schedule; `hours` = the other season. period may be {wintertime:true, offset_days:0} for clock-change based "Winterzeit"
    exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-31': '12:00', '2027-01-01': 0 }), // only dates the source states (or a stated rule such as "an Feiertagen geschlossen" → 25.12, 26.12, 1.1). 0 = closed; 'HH:MM' = closes early.
    exceptions_source_url: 'https://...',
    notes: ['Keine gewerblichen Abfälle.'],
    lat: 48.1, lng: 11.6,              // only if the official page gives them (e.g. a Google Maps link or map data)
    source_url: 'https://...',         // page the hours come from
    verify: '...',                     // only when something is uncertain (rule 3)
  }),
];
```

After writing a file, run `node raw/de/check-file.mjs raw/de/data/<file>.mjs` until it prints OK.

## Status file

`raw/de/status/<prefix>.json`: a JSON object, Kreis code → note, for every Kreis in your Land that is **not fully done**:
- `"partial: <what is missing, e.g. 12 of 40 Gemeinde-Höfe; list at <url>>"`
- `"blocked: <url>"`: official site blocks automated reading.
- `"todo: <reason>"`: anything else.
Kreise that are fully done need no status line.

## When you're done

Reply with a short report: number of records written, Kreise done / partial / blocked / todo and why, every `verify` you set, and any operator whose pages need a browser. Don't paste the data.

## Round 2 (from 2026-12-08)

You get an explicit list of Kreis codes. Some (marked `*`) already have a data file from round 1 that is incomplete: read that file and the round-1 status note for the Kreis (`grep -h '"<code>"' raw/de/status/*.json`), then complete the existing file (you may edit it) instead of starting over. Write your status lines to your own `raw/de/status/<name>-r2.json`; for a Kreis you finished that had a round-1 note, write `"done"` so the old note is cleared. Write data files with the Write tool or a quoted heredoc (`<<'EOF'`) so `${...}` and backticks survive.

## Round 3 (from 2026-12-16)

Same as round 2, but write your status lines to `raw/de/status/<name>-r3.json` (later rounds override earlier ones). New status value: `"none: <reason + official url>"` for a Kreis that has no public Wertstoffhof/Recyclinghof at all (residents must use another Kreis's Hof, or there is only Abholung). It counts as done, so only use it when an official page confirms it. If a Kreis's Höfe are run by the Gemeinden and the Kreis has no list, collect them Gemeinde by Gemeinde from the Gemeinde sites; that is the main remaining work. Prioritise the biggest Kreise in your list first, and write data files as you go (one Kreis at a time) so nothing is lost if you are stopped.

## Round 5 (from 2026-12-16): irregular openings

The data format now supports Höfe without a fixed weekly rhythm. Record field `rules: [R(...)]` (import `R` from `../lib.mjs`):
- `R('sa 09:00-12:00', { weeks: 'even' })`: Saturday in even ISO calendar weeks ("gerade KW"); `'odd'` = ungerade. Only use this when the source says gerade/ungerade KW (or gives dates that prove it). "Alle 14 Tage" without a KW reference → use `dates`.
- `R('sa 10:00-12:00', { nth: [1, 3] })`: 1st and 3rd Saturday of the month; `nth: [-1]` = last.
- `R('09:00-12:00', { dates: ['2027-01-09', '2027-01-23'] })`: a published list of dates (Termine). Only dates the source lists; no extrapolation.
- Any rule may add `period: { from: 'MM-DD', to: 'MM-DD' }` (or `{ wintertime: true }`) for a season, and a `label`.
Rules add to `hours` (regular weekly hours stay in `hours`). Keep a short German `hours_note` that states the rule in words ("Geöffnet am 1. und 3. Samstag im Monat"). Exceptions (`X`) still override rules.

Appointment-only Höfe (no fixed hours at all, only "Termin nach Vereinbarung"): `hours: H('')`, `appointment: 'required'`, `appointment_url`, and `hours_note` saying how to book. `check-file` prints a WARN for records with no opening times that are neither.

## Round 6 (from 2026-12-18): finish the partial Kreise

Same as rounds 3 and 5 (read both), but write your status lines to `raw/de/status/<name>-r6.json`. Each of your Kreise already has a data file and a status note listing what is still missing and which Gemeinden were not checked yet: start from that note (`grep -h '"<code>"' raw/de/status/*.json`, the latest round wins) and work through the unchecked Gemeinden one by one. For each Gemeinde you check, the outcome is either a record, or a short "geprüft ohne Hof" mention in the status note. Small Bauhof points that only take Grünschnitt, only Elektrokleingeräte, or are open only on scattered calendar days without a published list are out of scope; name them in the note. When every Gemeinde of a Kreis is checked, write `"done"` (or `"done: <short summary>"`) so the Kreis is cleared. Sites that block you (403, TLS, JS shell): `blocked: <url>` in the note; don't spend long on them.

## Round 7 (from 2026-12-18): verify review

No new Höfe this round. You review every record with a `verify` field in your data files (`grep -n "verify" raw/de/data/<your files>`; a `verify` set in a shared helper or `common` object applies to several records, so review each record it covers). For each one:

1. Read the cited source(s) again, and look for a better current official source (Kreis/operator/Gemeinde page, 2027 Abfallkalender or fee list if already online). The hard rules above still apply: official sources only, never guess, no Chrome.
2. **Resolved:** the value is confirmed on a current official page, or you corrected it from one. Fix the record (value, `source_url`, `checked_at: '2026-12-18'`) and remove `verify`. Never remove a flag just to get rid of it.
3. **Not resolvable now:** keep `verify`, and rewrite the reason as one short German line that starts with exactly one tag:
   - `[2027]`: needs the 2027 Abfallkalender, fee list or hours that are not online yet (re-check in January).
   - `[saison]`: only winter (or only summer) hours were seen; the other season is unknown (re-check in spring).
   - `[neu]`: Hof is new, closing, moving or being rebuilt; wait until it opens.
   - `[quelle]`: official sources disagree or a value (e.g. house number) is on no official page; nothing better exists now. Name both sources if they disagree.
   - `[blocked]`: the source cannot be read automatically; add the URL. The lead agent will try it in a browser.
4. If a record's value is wrong and you can't confirm the right one, remove the wrong value (leave the field out) rather than keep a known-wrong value.

Run `node raw/de/check-file.mjs` on every file you change until OK. Don't write a status file. Report: flags reviewed, resolved, kept per tag, and every `[blocked]` URL.
