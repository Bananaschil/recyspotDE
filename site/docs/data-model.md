# Milieustraten NL: data model v0.1

Checked 5 Oct 2026. Working document for the build.

## Core rule: official sources only

Every value comes from the gemeente or the waste operator that runs the site, with the source URL and the date it was checked. Third-party directories are not used, not even as a starting point. Several are visibly stale:

- recyclingplatform.nl lists Milieustraat Helmond as "tijdelijk gesloten", while helmond.nl lists normal opening hours and an appointment system.
- Several sites still show old Eindhoven hours (10:00 to 17:00) or the Lodewijkstraat location, which Cure closed for a rebuild on 30 Nov 2025.
- Breda's Sunday location (Slingerweg) appears with 09:00 to 16:00 on a container firm's page; breda.nl says 10:00 to 14:00.

Being right when others are wrong is the reason to use this site, so accuracy is the product.

## Entities and fields

### Location (one per milieustraat)
| Field | Example | Notes |
| --- | --- | --- |
| id | `breda-spinveld` | city + site name |
| name | Milieustation Spinveld | official name |
| operator | Gemeente Breda | gemeente or company (Cure, Blink, Dar...) |
| address, postcode, city | Spinveld 9, Breda | |
| lat, lng | | geocode once, store |
| hours_regular | per weekday, open/close | |
| hours_exceptions | holidays, heat schedule, rebuild closures | with valid_from / valid_to |
| alt_hours[] | seasonal schedule: `{label, hours, period}` | `period` is required: `{from:'MM-DD', to:'MM-DD'}` (inclusive, may wrap past new year) or `{wintertime:true, offset_days:n}` (from n days after the October clock change to n days after the March one). The city page uses it to mark the schedule that applies today ("geldt nu") and to set the open/closed badge; `npm run check-data` fails without it. |
| appointment_required | true / false | huge user question |
| appointment_url | | |
| access_proof | milieupas / ID + proof of address / none | |
| visits_free_per_year | 12 | null if unlimited |
| max_volume_per_visit_m3 | 2 | |
| payment | pin only / cash / free | |
| phone | | |
| source_url, checked_at | | per field group, not just per record |

### Access rule (which residents may use which location)
gemeente to location mapping, including shared sites (one operator serving several gemeenten) and residents-only rules.

### Fee (per location or per gemeente)
| Field | Example |
| --- | --- |
| waste_type | bouw- en sloopafval (ongesorteerd) |
| pricing_model | per_kg / per_m3 / per_visit / per_item / free |
| price_eur | 0.25 |
| unit | kg |
| free_allowance | "first 12 visits", "100 kg/year" |
| valid_from | 2026-01-01 |

### Waste type acceptance
Accepted / not accepted / only by appointment, per location: asbest, autobanden, grond, matrassen, KCA (chemisch), elektrische apparaten, gips, dakleer, puin, snoeiafval. These drive the "mag ik X naar de milieustraat brengen" pages.

## Refresh cadence
- Opening hours and exceptions: monthly crawl of each source page; alert on any change.
- Fees: yearly check in January (most tariffs change on 1 Jan), plus mid-year (some, like Avri, change on 1 July).
- Event checks: summer heat schedules (July and August), holiday hours (December), rebuild or closure notices.

## Coverage plan
1. Pilot (done, see `pilot.json`): the four highest-volume cities in Semrush. Tilburg (6,600 searches/month), Breda, Eindhoven and Helmond (3,600 each).
2. Next: the next 30 cities by search volume.
3. Then all 342 gemeenten, mapped through their waste operators. Operators seen so far: Cure, Blink, Dar, Avalex, Meerlanden, Omrin, Cyclus, ZRD, Avri, RAD, Circulus. Each operator page usually covers several gemeenten, so about 30 to 40 sources should cover most of the country.

## Page types this data feeds
- City page: "Milieustraat Tilburg: openingstijden, kosten, afspraak"
- Question pages: "Milieustraat zondag open", "Mag ik asbest naar de milieustraat", "Wat kost de milieustraat"
- Comparison hubs: fees per province, which milieustraten need an appointment
- Commercial block on every page: "Te veel voor één rit?" (container hire or pickup)
