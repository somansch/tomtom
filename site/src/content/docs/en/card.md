---
title: "The TomTom card"
description: "The card that comes with the integration: adding it, its three formats, and what it can do."
---

The integration's own card. One list answering "what is on my way right now", per entry: every report TomTom has for it, nearest first, with a map above them that can either mirror the list or drive it - and, on a live route, how long the way takes right now.

It comes with the integration. There is nothing to download, nothing to copy into `www` and nothing to register as a dashboard resource: the card is there, under **TomTom** in the card picker. The resource that shows up under **Settings → Dashboards → Resources** is the integration's own.

Everything it draws is already in the frontend's own state: the reports are `geo_location` entities, the entry names and their search mode come from the device registry, the "last updated" moment and the travel time from the entry's **Reports** sensor, and what still counts as new from the entry's own window. Distances come in km or miles, as set under [TomTom Settings](../setup/#tomtom-settings) or by your Home Assistant's unit system, and numbers, times and dates are written the way your profile says - its number, time and date format, and its time zone.

You can try the card, with its editor, on this site's [start page](../../#playground).

## Adding it

- **Add card → TomTom.** With no entry picked, the card offers every configured one in a dropdown of its own.
- **The card picker's "By entity" tab.** Pick any report, count or window and the card is offered for it, already pinned to the entry that entity belongs to.

## Formats

`layout`, the first setting in the editor. The picture shows all three, on a route in Atlanta:

![The TomTom card in its three formats on a route from Marietta into Downtown Atlanta: portrait and landscape with the travel time, the traffic delay, the traffic flow on the map and along the route, the accident and the jams on the way, the bar of kinds and the Google Maps button, and the one-line minimal format](../../../assets/docs/tomtom-card-overview.png)

| Value | What it is |
|---|---|
| `portrait` | The map above, the list below. The default. |
| `landscape` | Map and list side by side. |
| `minimal` | One line carrying up to four parts - everything the entry reports, what of it is still new, what the jams among it cost, and on a live route how long it takes right now, coloured by its delay - each opening the pop-up on what it counted. |

## What it can do

- **Pick the entry on the card**, or pin it to one.
- **Show how long a live route takes right now.** The travel time stands large under the title, and the line under it says how much of it is traffic, in green, yellow or red by thresholds of your choosing.
- **A map that answers the list.** Clicking an entry can centre the map on that report.
- **Draw a route on the map**, under the reports, fitted into view when the card first draws it; on a route entry every distance is the way along the route from its start, so the list reads in driving order.
- **Draw the stretch of road each report covers**, as a band under its symbol in the colour of its kind: dark red for a closed road, striped white down the middle; orange for roadworks and a closed lane; red for a jam; amber for everything else. The symbol on the map and the one at the start of the report's row carry that colour too, so the list reads like the map.
- **Your own symbol and colour per kind of report**, under **Layout → General → Kinds of report** - on the map's marker, the band along the road, the list and the bar. Empty keeps the integration's symbol and the colours above.
- **A bar of the kinds on the map**, between map and list, one symbol per kind the map holds with how many there are; a click hides that kind on the map and in the list, a second brings it back - remembered in this browser for this card.
- **A click on a report opens its page.** **Map click opens the report**, under the map's settings, makes a click on a symbol open a blitzer.de report on blitzer.de's map and a TomTom report in TomTom's route planner, zoomed to its stretch. Lufop has no page for a radar.
- **Keep the map when nothing is reported**, fitted to the circle the entry searches or to its route.
- **A map theme of its own.** **Map theme** under **Layout → Map** draws the map light or dark whatever the dashboard's theme - a light map on a dark dashboard, say; **Automatic** follows Home Assistant's theme.
- **Open the entry in Google Maps.** **Show the Google Maps button** under **Settings → General** puts Google's pin top right on the map, and on the minimal format's pop-up map. A click opens a route with its start, stops and destination in Google's route planner, and an area or a tracker at its centre, in a new tab. Off by default.
- **Show the traffic flow.** TomTom's own colouring of the roads, laid over the map while the card is visible. See [Traffic flow](../card-traffic/).
- **The list follows the map.** The map shows every report of the entry; the list, the ones inside the part of it in view - pan or zoom, and the list follows. **List follows the map** under **Content** switches it off, and the list shows them all. Every report's symbol stands on its point, and so does a group's bubble - not on a tail under it - so where a report is can be read off the map.
- **Plan a route on the card**, with start, stops and destination, and save it as an entry. See [Planning a route](../card-planner/).
- **Sort by distance, newest or oldest.** **Measure distance from the entry's centre, from the map, or from a person or zone.**
- **Mark what is new**, by the entry's own windows, with a badge that narrows the card to the new reports.
- **Say what the jams cost**: a red badge beside the NEW one adds up the delay of every report that carries one, and narrows the card to those reports when clicked.
- **Fold a long list**, **refresh on demand** with a button that also says how long ago the entry was last fetched, and **a tap action in the minimal format**.
- **Say when something is missing.** A line above the list, and above the pop-up's, while the entry's last update failed and what is shown is from before, while an area or a tracker goes without TomTom reports because no Incident Details requests are left, and while a route's new reports come without their details.

![The Google Maps button top right on the map of a route from Elizabeth past Newark and Clifton to Paterson, New Jersey, its tooltip reading Open in Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
