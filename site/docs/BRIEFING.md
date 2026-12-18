# Briefing: Recyspot (formerly working name Afvalpuntwijzer)

Written 5 October 2026. Owner: Herbert. Audience: Claude Code and anyone else building this.

This document covers everything behind the project: why it exists, where the data comes from, how it makes money, how it gets found, and who it competes with. Numbers marked *(assumption)* are estimates, not measurements.

---

## 1. The idea in one paragraph

People search for their local milieustraat (NL) or recyclagepark/containerpark (Flanders) hundreds of thousands of times a month. They want three answers: *is it open now, do I need an appointment, what will it cost*. The official answers are spread over about 360 Dutch and 300 Flemish municipality and operator websites, in inconsistent formats. The directories that rank today are thin and often wrong. We build one clean, accurate, source-linked directory for both countries in one language (Dutch). We earn money by sending the people who have more waste than one car trip can take to partners for house clearance, container hire and moving.

This follows the Frey Chu directory playbook: aggregate messy public data, target low-difficulty long-tail keywords, build pillar pages, and monetise with leads.

## 2. Constraints from the owner

- **Low risk, no liability.** The worst case of a wrong value must be trivial: someone drives to a closed milieustraat. No health, legal-deadline, tax or financial advice content.
- Honest, accurate data over volume. A page we cannot verify stays `noindex`.
- Built cheaply: static site, no paid data.

## 3. Market and keywords

Source: Semrush (free tier), checked 5 Oct 2026. Volumes are monthly Google searches.

### 3.1 Traffic keywords (informational/navigational)

| Market | Seed keyword | Keywords | Total volume | Avg KD |
|---|---|---|---|---|
| BE (Flanders) | containerpark | 13,838 | 512,750 | 17% |
| BE (Flanders) | recyclagepark | 2,226 | 95,400 | 16% |
| NL | milieustraat | 6,900 | ~369,800 | 40% (head term only) |

Biggest single terms:
- NL: milieustraat 6,600 (KD 40), milieustraat tilburg 6,600, milieustraat breda / eindhoven / helmond 3,600 each.
- BE: containerpark 14,800, recyclagepark 12,100, containerpark antwerpen 5,400, containerpark brugge 5,400, containerpark aalst / deinze / gent 2,900 each, containerpark halle / hasselt / heist-op-den-berg / kapellen 2,400 each, recyclagepark antwerpen 1,600, recyclagepark berchem 1,300, recyclagepark wilrijk 1,000, recyclagepark wilsele ecowerf 1,000.
- Popular modifiers (BE): openingsuren, openingstijden, open, afspraak, tarieven, prijzen, gratis, gemeente. Flanders uses "openingsuren", but "openingstijden" also gets searched.

The keyword totals include overlapping variations, so real reachable traffic is much lower. The point is relative size: **Flanders is bigger and easier than NL.**

### 3.2 Money keywords (commercial)

| Keyword (NL) | Volume | KD | CPC |
|---|---|---|---|
| woningontruiming (796 kw cluster) | 29,620 total | 10% avg | $4–7 |
| woningontruiming | 1,600 | 41 | $4.11 |
| woningontruiming leiden / den haag / rotterdam / amsterdam / utrecht | 590–880 each | 7–26 | $5.34–7.31 |
| woningontruiming na overlijden | 590 | 9 | $3.90 |
| afvalcontainer huren (996 kw cluster) | 30,800 total | 54 (head) | $1.66 |

A high CPC means advertisers pay for these visitors, which confirms the lead value. Low KD on city + woningontruiming terms means we can rank our own commercial pages, not just send traffic from milieustraat pages.

## 4. Data: where it comes from

### 4.1 Is there an API? Short answer: no.

There is **no national API or open dataset** of milieustraten or recyclageparken with opening hours and fees, in either country. That is the moat: whoever does the collection work owns the best dataset.

What exists, and how useful it is:

| Source | What it has | Use it? |
|---|---|---|
| Municipality / operator websites | Hours, appointment rules, access, fees | **Yes, primary source.** Scrape or read per operator. |
| data.overheid.nl "Afvalcontainers" (Gemeentelijke High Value Datalijst) | Street-level underground/overground containers | No. Not milieustraten. |
| Recycle! app API (Fost Plus, api.fostplus.be/recycle-public/app/v1) | Collection calendars per street in Belgium; unofficial, token taken from the web app | Maybe later, for a "wanneer wordt mijn afval opgehaald" feature. Whether it has recyclagepark hours is **unverified**; inspect the app's network calls before relying on it. Treat as unofficial and fragile. |
| mijnafvalwijzer.nl (unofficial JSON used by Home Assistant integrations) | NL collection calendars | Same as above. Not needed for v1. |
| antwerpen.mijnrecyclagepark.be | Antwerp appointment booking | Link to it as the appointment URL. Do not scrape bookings. |
| opendata.brussels.be Recypark dataset | Brussels container parks | Brussels is mostly French-speaking. Out of scope for now. |
| Third-party directories (grofvuil1, recyclingplatform, openingsuren.vlaanderen, openingsurengids, containerparkinfo, webhero, hours.be) | Copies of hours, often stale | **Never use as a source.** Stale (e.g. recyclingplatform.nl says Helmond is closed; it isn't), and copying them can infringe the EU sui generis database right. |

### 4.2 Why scraping official pages is fine

- Opening hours and fees are facts published by government bodies for public use. Dutch (Wet hergebruik van overheidsinformatie / Wet open overheid) and Flemish open-government rules favour reuse.
- We take facts, not text or images. Write our own Dutch copy.
- Respect robots.txt, rate-limit (1 request per few seconds per host), and identify the crawler with a contact address in the User-Agent.

### 4.3 Coverage strategy: go by operator, not by city

One operator page often covers many municipalities, so collect by operator:

- **NL operators seen so far:** Cure (Eindhoven region), Blink, Dar, Avalex, Meerlanden, Omrin, Cyclus, ZRD, Avri, RAD, Circulus. Probably also HVC, ROVA, Saver, Area, Twente Milieu, Irado and Spaarnelanden (not yet checked: confirm which gemeenten each one serves). Plus gemeenten that run their own (Tilburg, Breda, Helmond, Rotterdam, Amsterdam, Utrecht, Den Haag). NL has about 360 milieustraten (afvalgids.nl).
- **Flemish intercommunales:** IVAGO (Gent), IVBO (Brugge), EcoWerf (Leuven region), Limburg.net (32 parks), IVAREM, IOK, IGEAN, ILvA, IVIO, IVM, IMOG, MIROM, Verko, Incovo, Interza, Haviland, IVVO, Intradura and others, plus cities that run their own (Antwerpen, Hasselt). Many Flemish parks charge per kg (DIFTAR weighing) or per m³, with free quotas. This is the most-asked and worst-covered data, so make it our strength.
- Per operator, write one scraper or one manual extraction routine, and record the source URL per field group.

### 4.4 Refresh pipeline (to build)

1. `scripts/sources.json`: one entry per source URL, with operator, location ids and an extraction method (static HTML selector, Playwright for JS pages like hasselt.be, or PDF for brochures like IVBO's tariff PDF).
2. Monthly job (GitHub Action, cron): fetch each source, extract, compare with `locations.json`.
3. On change, open a pull request with the diff and set `verify` on changed records, so a human confirms before indexing.
4. Extra checks: **December** (holiday hours), **June–August** (heat schedules, e.g. Helmond's 2026 summer schedule, Gent's 30 °C rule), **January and July** (tariff changes; most change on 1 Jan, some on 1 July or other dates, e.g. IVBO on 16 March 2026).
5. Update `checked_at` only when a human or the pipeline has actually re-read the source.

### 4.5 Data model

See `docs/data-model.md` (fields, fee model, waste-type acceptance) and `src/data/locations.json` (current records). Fields used now: `id, country, city, name, operator, address, hours{mon..sun:["HH:MM-HH:MM"]}, seasonal, hours_note, exceptions[], appointment (required|required_except|none|unknown), appointment_note, appointment_url, access, payment, fees[{item, price}], limits, phone, notes[], verify, source_url, fees_source_url, checked_at`.

Planned additions: `lat/lng` (geocode once via PDOK Locatieserver for NL and Geopunt/Basisregisters Vlaanderen for BE, both free), `accepts[]` per waste type (asbest, autobanden, matrassen, KCA, grond, gips, dakleer, puin, snoeiafval), `municipalities_served[]`.

## 5. Money: how we earn

### 5.1 Streams, in priority order

1. **Lead affiliates (main stream).** Someone hauling a whole house or attic of waste, renovating or moving is a lead worth money.
   - **De Klantenwerving: woningontruiming CONFIRMED.** It has a dedicated woningontruiming affiliate page: you embed their quote form and get a fixed fee per completed form or phone call, paid monthly. The rate is not public; ask them via the contact form. https://www.deklantenwerving.nl/affiliateprogramma/woningontruiming/
   - **OfferteAdviseur: NOT for waste.** No ontruiming or container category; only useful for verhuizen (moving). Up to 50% revenue share. https://www.offerteadviseur.nl/affiliate-worden/
   - **Solvari: unconfirmed for waste.** 50+ job types in NL and BE (Belgium lists "afbraakwerk"), but woningontruiming and container were not found. Ask before relying on it. https://www.solvari.nl/affiliate
   - **Price benchmark:** OntruimVergelijker.nl (run by SWISKY) charges ontruim companies €49/month + €10 per accepted lead. A publisher payout will sit below what companies pay, so plan with **€3–8 per ontruiming lead** until De Klantenwerving quotes a real rate. OntruimVergelijker and OntruimersVergelijken.nl (VGL B.V.) have no public publisher programme, but both are worth asking.
   - **Container hire: no programme found anywhere.** That needs a direct deal (stream 2).
   - The owner's existing moving partner from NLCompass (verhuizen).
2. **Direct container deals.** No container-hire affiliate programme found on Daisycon, TradeTracker or Awin (public lists). Online container shops sell all-in containers for about €150–300: afvalcontainerbestellen.nl, afvalpartner.nl, containerbestel.nl, Van Werven, GP Groot, Putman. Pitch: per-order fee or a fixed monthly fee per city. Containercentrale.nl (De Centrale Groep) sells leads to renters but has no publisher programme.
3. **Featured local partners** (later): ontruimers and container firms pay a monthly fee to be listed first on a city page.
4. **Display ads** (later, once traffic justifies it): low RPM on Dutch-language traffic, so only after leads are working.

### 5.2 Where the money block sits

- Every city page: "Te veel voor één rit?" block with ontruiming, container and verhuizen (component `LeadBlock.astro`, links in `src/config.mjs`).
- Dedicated commercial pages to build: `/woningontruiming/[city]/` and `/afvalcontainer-huren/[city]/` with real local context (which park, what it costs to bring it yourself vs. a container). These target the $4–7 CPC keywords directly.
- Contextual mentions: on fee tables ("bouwafval kost €0,25/kg; voor een verbouwing is een container vaak goedkoper").

### 5.3 Tracking

- Wrap partner links in `/go/[partner]/?from=[page]`: a redirect that logs the click, or use privacy-friendly analytics events (Plausible or Umami, no cookie banner needed).
- Weekly report: clicks per page, per partner, and leads/revenue from the partner dashboards.

### 5.3b Leads and GDPR (AVG)

**Phase 1 (launch until ~100 leads/month): we never touch personal data.**
- Prefer a plain outbound link or a click-to-call to the partner's own page. The visitor fills in the partner's form on the partner's domain, so the partner is the data controller under its own privacy policy. We store nothing.
- If a partner form is embedded as an iframe: it is still the partner's form, but it may set cookies on our page. Load it only after a click ("Offerte aanvragen" button opens it), and mention it in our privacy policy. If it sets tracking or affiliate cookies, it needs consent under the ePrivacy rules (NL Telecommunicatiewet art. 11.7a; BE equivalent), so then add a consent step.
- Click tracking: a cookieless `/go/` redirect or Plausible/Umami. No personal data, no cookie banner needed.
- Pages needed: privacy policy (no forms of our own, which third parties we link to, analytics without cookies) and a disclaimer.

**Phase 2 (only for direct deals, our own lead form): we become the controller.** Build this only when a buyer pays enough to justify it.
- Ask only what the partner needs: name, phone or email, postcode, type of job, rough size and timing.
- Clear notice at the form: who receives the request (named company or "max. 3 ontruimers in jouw regio"), why, and how long we keep it. The lawful basis is the visitor's own request (pre-contractual steps); add a separate, unticked opt-in for anything else, such as a newsletter.
- Written agreement with every lead buyer: they may only use the lead for that quote, and they must delete it if no deal follows.
- EU hosting, encrypted storage, access restricted, auto-delete after 90 days, register of processing activities, and a way to handle access/deletion requests.
- Never sell or pass on leads to parties that aren't named at collection.

Not legal advice: have a privacy-policy generator or a lawyer check the texts before phase 2.

### 5.4 Rough scenarios *(assumptions)*

| | Visits/month | Click-to-lead | € per lead | Revenue/month |
|---|---|---|---|---|
| Low | 5,000 | 0.5% | €5 | ~€125 |
| Middle | 15,000 | 1% | €7 | ~€1,050 |
| Good | 20,000 | 1.5% | €8 | ~€2,400 |

Revised 5 Oct 2026 after checking the programmes: the per-lead value is lower than first assumed (see the benchmark in 5.1). Container deals and featured listings are upside on top of these numbers.

Expect 6+ months before meaningful traffic. The first goal is to confirm real per-lead rates by signing up for the programmes.

## 6. Competition

### 6.1 Netherlands
- **grofvuil1.nl**: the main directory. Semrush Authority Score 11, ~4.8K organic visits/month, 7.4K ranking keywords, 165 referring domains, 243 backlinks. Traffic jumped in early October 2026. Weak but real.
- **afzetbak.nl**: the most dangerous competitor, because it runs our model. It's a container-hire company with a "milieustraat [gemeente]" page for gemeenten across the country (Tilburg, Rotterdam, Breda, Oss, Maastricht, Amstelveen, Bloemendaal…), and each page sells its own containers. Signs of staleness: it still has a page for Binnenmaas, a gemeente that merged into Hoeksche Waard in 2019. It blocks automated fetching (403); check it by hand. Also a possible container partner.
- **recyclingplatform.nl**: national and BE coverage, visibly stale (lists Helmond as closed).
- Other thin hour-listing sites: openingstijdenstart.nl, allesoverhuisentuin.nl, goudengids.be (BE).
- **afvalgids.nl**: content/news site.
- Municipality and operator sites: they rank for their own city but are fragmented, and fee info is often buried.
- Google Maps local pack: shows hours from Google Business Profiles, which are often wrong for these sites.
- Lead competitors on the money side: ontruimvergelijker.nl, containercentrale.nl, the container webshops themselves.

### 6.2 Flanders
- Generic opening-hours sites: openingsuren.vlaanderen, openingsurengids.be, openingsurencontainerpark.be, containerparkinfo.be, webhero.be, hours.be. Thin pages, no fees, no appointment rules, no DIFTAR prices.
- Intercommunale and city sites: accurate but one region each.
- Avg KD 16–17% confirms weak competition.

### 6.3 How we win
1. Accuracy, with source link and "gecontroleerd op" date on every location.
2. The answers people actually want, in one place: open now, appointment yes/no, what to bring, cost per kg/m³, free quota.
3. Both countries in one site and one language: more pages, more links, one brand.
4. Freshness: monthly refresh, holiday and heat schedules before competitors.

## 7. Site structure and page types

Built:
- `/`: hub listing cities per country.
- `/milieustraat/[city]/` and `/recyclagepark/[city]/`: city page with every location card, an open/closed badge, schema.org `RecyclingCenter` with `OpeningHoursSpecification`, and the lead block.

To build:
1. **Question pages** (high volume, easy to rank): "milieustraat zondag open", "containerpark open op zondag", "milieustraat zonder afspraak", "wat kost de milieustraat", "mag asbest naar de milieustraat", "autobanden milieustraat", "matras weggooien", "tarieven recyclagepark per kg". Each one is a table generated from the data, plus a short intro.
2. **Province hubs** (NL provinces, Flemish provinces) and **operator hubs** (IVAGO, Limburg.net, Cure…).
3. **Location pages** (`/locatie/[id]/`) once cities have several parks with their own search volume (e.g. "recyclagepark berchem" 1,300, "ivago gaardeniersweg" 880).
4. **Commercial pages**: `/woningontruiming/[city]/`, `/afvalcontainer-huren/[city]/`.
5. **Waste-type pages**: `/afval/[type]/`, e.g. asbest, with per-park acceptance and price.
6. Static pages: about (how we check data), corrections, disclaimer, privacy.

Internal linking: city → nearby cities, city → question pages, question pages → cities, every page → hub.

## 8. Rollout plan

1. **Now**: resolve the open `verify` items (Eindhoven opening time, Helmond fees, Hasselt regular hours, Leuven access and fees plus the Wilsele house number).
2. **Next cities, by volume.**
   - BE first (lower KD): Aalst, Deinze, Halle, Heist-op-den-Berg, Kapellen, Kortrijk, Mechelen, Oostende, Sint-Niklaas, Genk, Roeselare, Turnhout, Lier, Dendermonde, Beveren.
   - NL next: the rest of Brabant (Den Bosch, Oss, Roosendaal, Bergen op Zoom, Waalwijk), then Rotterdam, Den Haag, Utrecht, Amsterdam, Dordrecht, Leiden, Haarlem, Zwolle, Arnhem, Nijmegen, Apeldoorn, Groningen, Enschede, Amersfoort, Almere.
   - Use Semrush/Ahrefs to re-rank this list by city volume before each batch.
3. **Then full operator coverage** (section 4.3).
4. Owner tasks: buy a neutral Dutch domain that works in both countries (no "milieustraat" in the name, since Flemish people say "containerpark"), connect Vercel + Google Search Console + Bing Webmaster Tools, and sign up for the affiliate programmes.

### KPIs
- Locations verified and indexed (target: 100 within the first month of building).
- Indexed pages and impressions in Search Console.
- Partner clicks per 1,000 visits.
- Leads and revenue per month.

## 9. SEO and GEO

Full checklist: `.claude/skills/seo-geo/SKILL.md`. Main points:
- Title pattern: "Milieustraat [City]: openingstijden, kosten en afspraak" / "Recyclagepark [City]: openingsuren, tarieven en afspraak".
- Answer first: the opening paragraph states the key facts in one or two sentences (already generated from data).
- schema.org `RecyclingCenter` + `OpeningHoursSpecification` (built), `BreadcrumbList` and `FAQPage` on question pages (to build).
- Visible "gecontroleerd op" dates and source links, for trust with both Google and AI assistants.
- GEO (getting cited by ChatGPT, Perplexity, Google AI Overviews, Copilot): plain factual sentences, consistent data, `llms.txt`, Bing indexing (ChatGPT search uses Bing) with IndexNow, and allowing AI crawlers in robots.txt.
- Links: outreach to local news sites, neighbourhood sites and Facebook groups ("handige tip: actuele openingsuren en tarieven van alle containerparken"), plus HARO-style tips in Dutch-language media around the holidays and spring cleaning.

## 10. Risks

| Risk | Mitigation |
|---|---|
| Wrong hours send someone to a closed park | Official sources, `checked_at`, monthly refresh, correction link; disclaimer. Impact is trivial. |
| Affiliate rates too low | Test 3 programmes, add direct container deals, featured listings. |
| Google sends traffic to official sites instead | Win on what official sites lack: comparison, both countries, prices, "open now". |
| A source blocks scraping | Fall back to manual monthly checks for that operator; ask the operator for a data feed. |
| Competitor copies our data | Keep sources and checked dates visible; our freshness is hard to copy. |

## 11. Sources used in this briefing
- Semrush Keyword Magic Tool, BE and NL databases, 5 Oct 2026.
- Affiliate programmes: deklantenwerving.nl/affiliateprogramma, offerteadviseur.nl/affiliate-worden, solvari.nl/affiliate.
- Official location pages: listed per record in `src/data/locations.json`.
- Recycle! app API wrapper: github.com/meyskens/go-recycle-belgium.
- NL count of milieustraten: afvalgids.nl ("Nederland telt 360 milieustraten").
