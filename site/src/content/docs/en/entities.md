---
title: "Created entities"
description: "Every sensor the integration makes, the device TomTom General, and every attribute of a report."
---

Each entry produces these entities. The sensors are named in your Home Assistant's language:

| Entity | Example ID | Description |
|---|---|---|
| Count sensor: **Reports** | `sensor.<entry>_reports` | How many reports the entry delivers - the nearest, capped at **Number of reports**; `in_range` says how many there are in all. Its attributes break the count down per kind, carry `last_update` and `new` - counted over the same delivered reports, so they agree with the card's badge - and are the one place the entry's settings and a live route's figures can be read: `search_mode`, `new_minutes`, `distance_unit`, and on a live route `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` and `route_changed`. `incident_details_ok` is false while the entry goes without Incident Details - none left at TomTom, or the day's limit reached - see [when a quota is used up](../quota/#when-a-quota-is-used-up). |
| One `geo_location` entity per report | `geo_location.<entry>_road_closed_a8` | Created and removed as reports appear and disappear. There is no fixed pool of entities. Named after the kind and the road, or the place the stretch starts. |
| Number: **New for** | `number.<entry>_new_for` | How many minutes a report counts as new. The same setting as in the options form, put where the sensor it governs is listed. Changing it is the one change that does **not** rebuild the entry. |
| Button: **Refresh** | `button.<entry>_refresh` | Fetches the entry right now, whatever its interval says. The same as the `tomtom.refresh` action. |
| Diagnostic sensor: **Last updated** | `sensor.<entry>_last_updated` | When the entry last fetched its reports. |
| Count sensors: **All speed cameras**, **New speed cameras** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | How many of the delivered reports come from blitzer.de or Lufop, and how many of those were reported inside the entry's "new" window - the same reports **Reports** counts and the card shows, so the new count is the card's badge. The new count ages on its own, once a minute, between polls. The count per source (`blitzer`, `lufop`) and per kind as attributes, `in_range` for the number beyond the cap, and `sources_ok`: false while blitzer.de or Lufop does not answer, and after three such polls their reports are gone from the count until it does. A camera both sources report counts once, under both. |
| Live route only: **Travel time**, **Traffic delay**, **Route length** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | How long the route takes right now, how much of that is delay, and how long it is - see [Route (start/destination)](../route/). |
| Diagnostic sensor: **TomTom requests this month** | `sensor.<entry>_tomtom_requests_this_month` | Every request this entry sent to TomTom this calendar month, with the count per API and last month's total as attributes. Starts at nought with the month. One more sensor per API beside it, **blitzer.de this month** among them once that source is on. |
| Diagnostic sensors: **Incident Details this month**, **Routing this month**, **Geocoding this month**, **Flow tiles this month** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | The same, one per API this entry is charged with, each against its own free tier - the flow tiles being the ones a card fetched while it showed this entry. |

## TomTom General

The entry **⚙ TomTom Settings** ([Setting up](../setup/#tomtom-settings)) carries the device **TomTom General** with the installation's totals: every entry together, plus what belongs to none, the key check and the flow tiles.

| Entity | Example ID | Description |
|---|---|---|
| **All requests this month** | `sensor.tomtom_general_all_requests_this_month` | Every request of the month, with the count per API as attributes. |
| Binary sensor **Quota at risk** | `binary_sensor.tomtom_general_quota_at_risk` | On while an API's free tier is expected to run out this month, while TomTom says one is used up, and while the day's limit on Incident Details is reached - see [Quota](../quota/). Which APIs are at risk, and every API's expected count by the month's end, as attributes; `used_up` lists the ones TomTom refuses, and `incident_details_day_limit` and `incident_details_day_limit_reached` carry the day's limit and whether today has reached it. |
| **Incident Details this month**, **Routing this month**, **Geocoding this month**, **Reverse Geocoding this month**, **Search this month**, **Flow tiles this month**, and with a source on **blitzer.de this month** and **Lufop today** | `sensor.tomtom_general_incident_details_this_month`, ... | One per API - the six TomTom's own dashboard lists - each carrying its free tier as `free_per_month`, with `remaining` and `used_percent` beside it. |

## The entry's device

Every entry gets a **device** of its own, named after the entry. The device's **model** field says how it searches: `Radius`, `Tracker` or `Route`. All of an entry's entities, markers included, group under that one device card.

Every `last_update` is the moment the entry last *fetched*, not the moment its data last changed.

## Attributes of a report

Each report's `geo_location` entity carries:

| Attribute | Description |
|---|---|
| `state` | Distance in km (or miles). From the area's centre point, from the tracker, or - on a route - the way along the route from its start to where the report starts, so the markers read like the trip: this one at km 3, that one at km 23. |
| `source` | `tomtom_<entry>`, the display name lowercased and slugified. Lets a map card select one entry. |
| `area` | The display name you gave this entry. |
| `type` | The kind, as a key - see [Kinds of report](../kinds/). |
| `type_name` | The same in words, in the **server** language under **Settings → System → General**: "Roadworks" on an English one. |
| `summary` | The whole report in one readable line, so a card prints one field instead of six: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. The kind, the length of the stretch, the minutes it costs, where it is, then TomTom's own wording after the dash. Only figures TomTom sent appear. |
| `description` | TomTom's own wording of what is going on, in the server language where it has one: "Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks". |
| `events` | The same as a list, each with TomTom's event `code`, its `description` and its `category`. |
| `id`, `short_id` | TomTom's id of the incident, and its tail after the last dash - the form a live route's sections name, and what the entity is filed under: the part before it names the source TomTom took the incident from and differs between regions. A report from blitzer.de is filed under blitzer.de's id after its leading figure - `94657`, or `98878-T1` for a second camera at one spot - and one from Lufop under Lufop's id. Either goes into the blacklist. |
| `road`, `roads` | The road numbers, "A8 / E52", and as a list. Empty on a street. |
| `from`, `to`, `place` | Where the stretch starts and ends, as TomTom names them, and both in one piece with the road. |
| `length` | The stretch in metres. |
| `delay`, `delay_minutes` | What it costs: seconds as TomTom sends them, and rounded up to whole minutes. Absent where TomTom gives none - on a road closure, say. On a route, the delay measured on the route right now. |
| `speed`, `speed_unit` | On a route's report, how fast traffic moves through the stretch, in the system's speed unit: km/h, or mph on an imperial system. |
| `magnitude`, `magnitude_name` | How bad: `minor`, `moderate`, `major`, `indefinite` (a closure) or `unknown`, and the word for it. |
| `probability` | `certain`, `probable`, `risk_of` or `improbable`. |
| `created`, `created_at` | When TomTom first reported it - or, for a route's report whose lookup has not come round, when this entry first saw it: `2026-10-16 21:25:30` in local time, and the same as ISO 8601. |
| `ends_at` | When TomTom expects it to end, ISO 8601, where it says. |
| `polyline` | The stretch of road, as a Google-encoded polyline. The [TomTom card](../card/) draws it as a band along the road. |
| `end_latitude`, `end_longitude` | The far end of that stretch; `latitude` and `longitude` are its start. |
| `reports`, `last_report_at` | How many drivers reported it and when the last did, on a community report. |
| `provider`, `providers` | Who reported it - `tomtom`, `blitzer` or `lufop` - and every source that lists it. |
| `speed_limit`, `confirmed_at`, `confirmations` | On a camera from blitzer.de: its limit in km/h, when the community last confirmed it and how often. |
| `url` | A link to the report. From blitzer.de: blitzer.de's map with the report opened - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. From TomTom: TomTom's route planner centred on the stretch and zoomed to fit it - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; the planner has no page for a single report, so this is its spot, and the report shows there when the planner's traffic info is on. No language in it: the planner picks the reader's. None on a report from Lufop. |
| `blitzer_key` | On a report from blitzer.de: blitzer.de's own id for it, the one its map links name. |

The entity's `icon` is the kind's own - `mdi:car-multiple` for a jam, `mdi:excavator` for roadworks - and is what the card draws in the marker and at the start of a list entry.
