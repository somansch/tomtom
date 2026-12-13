---
title: "Overview"
description: "What the TomTom integration does for Home Assistant, who it is for, and the quick start."
---

Knowing what is on the road ahead usually means opening a phone app. This integration brings TomTom's traffic reports into Home Assistant: jams, closed roads and lanes, roadworks, accidents, broken-down vehicles and the weather on the road - and, for a commute, how long the way takes right now. They can sit on your dashboard, feed the notifications you already use, and answer "what is out there right now" without you looking it up.

You configure an area or a route. An area is a centre point plus a radius. A route is worked out by TomTom from a start and a destination - again on every poll, with the traffic of the moment. What TomTom reports there arrives as `geo_location` entities. Those work natively on Home Assistant's [map card](https://www.home-assistant.io/dashboards/map/), each carrying its distance, its road, the stretch it covers and what it actually is.

Everything comes from TomTom's own APIs, with one free key: the Traffic Incident Details for an area's reports, the Routing API for a live route and the reports on it, the Search API for the addresses a route is set up with, and the Traffic Flow tiles the card lays over its map.

![The TomTom card in its three formats on a route from Marietta into Downtown Atlanta: portrait and landscape with the travel time, the traffic delay, the traffic flow on the map and along the route, the accident and the jams on the way, the bar of kinds and the Google Maps button, and the one-line minimal format](../../../assets/docs/tomtom-card-overview.png)

Typical reasons to use it:

- **Be told the moment something new turns up.** A push notification, a spoken announcement, or whatever you already use. The bundled [blueprint](blueprint/) sets that up without any YAML.
- **Ask what is out there before you set off.** One message listing everything currently reported - at a set time, when you leave home, or on demand.
- **Know how long the way takes right now.** A route from start to destination is worked out on every poll with the traffic of the moment: the way that is fastest right now, the minutes it takes and how many of them are delay, as sensors and on the card - and the reports on exactly that way. See [Route](route/).
- **Put it on a dashboard.** The [TomTom card](card/) comes with the integration: the entry's reports as a list, nearest first, with a map above them, the stretch of road each report covers drawn under its symbol, and the travel time large under the title. Nothing to download and no resource to register.
- **See how the traffic is flowing.** The card's map lays TomTom's traffic flow over the roads, fetched for the view on screen while you look - so a watched commute shows the jam building before it is reported. See [Traffic flow](card-traffic/).
- **See it on a map**, with a symbol per kind of report, on one map source per entry.
- **Watch a commute rather than a circle.** Let TomTom work the route out, and the search runs along it.
- **Print a report in one line.** Every entity carries a ready-made `summary`, so a card or a notification uses one field instead of six.

TomTom files every report under one of thirteen kinds: a jam, a lane closed, a road closed, roadworks, an accident, a broken-down vehicle, dangerous conditions, fog, rain, ice, wind, flooding - and whatever it cannot name. Each is a switch on the entry, so one entry can report nothing but closures and accidents while another takes everything; see [Kinds of report](kinds/).

One more thing lives on the card alone, not in an entity: the [traffic flow](card-traffic/), the roads coloured by how traffic is moving on them, fetched for the part of the map on screen only while someone is looking at it.

## Quick start

1. **Install** via [Marketplace (HACS)](installation/#marketplace-hacs) or [manually](installation/#manual).
2. Get a free TomTom API key - the first entry's setup tells you how, and it takes a minute: sign up at [developer.tomtom.com](https://developer.tomtom.com/), and the key is waiting in the dashboard. No payment method.
3. Go to **Settings → Devices & Services → Add Integration** and search for "TomTom". Paste the key, set the defaults every new route starts with - or leave them as they are - and either finish or go straight on to your first entry: name it and pick a search mode ([Adding an area, tracker or route](setup/)).
4. Choose what to report: the thirteen [kinds of report](kinds/). All on by default.
5. Put it on a dashboard. **Add card → TomTom** gives you the [card that comes with the integration](card/). Or drop the entry's `tomtom_<entry>` source into the [map card](map-card/).
6. Want to be told rather than to look it up? Create an automation from the [Report Alerts blueprint](blueprint/), which is installed along with the integration. No YAML required.

Add the integration itself only once. Every further entry is added from the "TomTom" tile's own **Add entry** - one per area or route, each with its own entities. The key is asked for once and serves them all.

That is the whole setup. The other pages cover the individual options in more depth.
