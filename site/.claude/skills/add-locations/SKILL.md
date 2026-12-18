---
name: add-locations
description: Research and add milieustraten (NL) or recyclageparken (BE) to locations.json from official sources only. Use when adding cities, filling verify items or refreshing data.
---

# Adding or updating locations

## 1. Find the official source
- Search "[gemeente] milieustraat" (NL) or "[gemeente] recyclagepark" (BE) and open only:
  - the gemeente or stad website (e.g. tilburg.nl, hasselt.be), or
  - the waste operator that runs it (Cure, IVAGO, IVBO, EcoWerf, Limburg.net, Blink, HVC…).
- Do NOT open or copy aggregators: grofvuil1.nl, recyclingplatform.nl, openingsuren.vlaanderen, openingsurengids.be, openingsurencontainerpark.be, containerparkinfo.be, webhero.be, hours.be, wheree.com, GelbeSeiten-style lists. If one is the only result, keep searching for the official page.
- Some pages render with JavaScript (e.g. hasselt.be). Use Playwright, or a browser, and wait for the content.

## 2. Extract per location
- `address`: exactly as the official page writes it. If two official pages disagree (e.g. EcoWerf Wilsele 212 vs 210), set `verify`.
- `hours`: all seven days, each as an array of "HH:MM-HH:MM" spans; `[]` means closed. Split lunch breaks into two spans.
- Seasonal rules go in `seasonal`; one-off dates go in `exceptions[]`; rules like "last entry" or "closes early above 30 °C" go in `hours_note`.
- If the page shows only one week (a week view), set `verify` until you confirm it is the regular schedule.
- `appointment`: required | required_except (+ `appointment_note`) | none | unknown. Add `appointment_url` if there is a booking page.
- `access`: what to bring (milieupas, e-ID, proof of address) and who may use it.
- `fees`: one row per waste type or rule, with the price as the source writes it in Dutch format (€ 0,25 per kg). Include free quotas and the visit fee. Put the fee page in `fees_source_url` if it differs from `source_url`.
- `phone`, `limits`, `payment`, `notes` when the source gives them.
- `checked_at`: today's date (YYYY-MM-DD).

## 3. Ids and cities
- `id` = city slug + site slug, e.g. `gent-gaardeniersweg`. Never change an existing id.
- `city` = the city name people search for. That is the name the city page is built from, so sub-municipalities (Berchem, Wilrijk) go under "Antwerpen" and Berkel-Enschot under "Tilburg".

## 4. Check
- `npm run check-data` must show 0 errors.
- `npm run build`, then open the city page and compare every value with the source one more time.
- Leave `verify` on anything you could not confirm. That city stays `noindex` until a human clears it.

## 5. Report
At the end, list: locations added, values flagged with `verify` and why, and any source that blocked access or needs Playwright.
