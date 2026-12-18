# Analytics events (Vercel Web Analytics)

Cookieless, no personal data, no cookie banner. Page views are counted automatically; the events below are
counted on top. The Pro plan allows **2 properties per event**, so every event has at most two.
Cost: $0.03 per 1,000 events (page views and custom events together, shared across all projects in the team).

How it works: any element with `data-track="Event name"` is counted when clicked, and its `data-track-*`
attributes become the properties (`data-track-park="gent-proeftuinstraat"` → `park`). The listener lives in
`src/layouts/Base.astro`. Search events are sent from the search scripts directly.

| Event | Properties | Where | What it tells you |
|---|---|---|---|
| `Partner click` | `partner` (ontruiming, container, verhuizen…), `page` (path, includes language) | Sponsored block | Which partner and which town/language page sends clicks. Compare with the partner dashboards for conversion. |
| `Appointment click` | `park` (location id), `lang` | "Afspraak maken" button | Demand per park; proves the site sends real visitors to operators. |
| `Route click` | `park`, `lang` | "Route plannen" button | Strong "I'm going there now" signal per park. |
| `Phone click` | `park`, `lang` | Phone number on a park card | Calls to the park (mostly mobile). |
| `Source click` | `park`, `kind` (official, hours, fees) | Source links in the card footer | How often people double-check; high numbers on one park can mean our data looks doubtful there. |
| `Error report click` | `park`, `lang` | "fout gezien? / une erreur ?" | Parks people think are wrong: check these first. |
| `Search select` | `from` (header, home), `position` (1–8, or `list`) | Header and home search | Whether search is used and whether the first suggestion is the right one. |
| `Search no result` | `from` (header, home) | Header and home search | Searches that found no town (once per page view). The typed text is **never** sent, as promised on the privacy page. |

Where to read them: Vercel → project **recyspot** → Analytics → Events panel → click an event name.

Adding an event: put `data-track="Name"` plus at most two `data-track-*` attributes on the link or button.
Keep names in English, short and stable (renaming an event starts a new series in the dashboard).
