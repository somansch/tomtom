---
title: "Route"
description: "A route worked out by TomTom again on every poll, with the traffic of the moment: its fields, its sensors and what it costs."
---

A route TomTom works out from a start, a destination and optional via points - and works out again on every poll, with the traffic of the moment: the way that is fastest right now, how long it takes, how much of that is delay, and the reports on exactly that way. Each end is a zone, a point on the map or an address; an address is looked up through TomTom's geocoder and shown back before it is taken.

## The fields

| Field | Description |
|---|---|
| **Also create the way back** | A second entry, destination to start, worked out in that direction - on a motorway the way back is the other carriageway, and a jam on one is not one on the other. **Name of the way back** names it; "Home" and "Work", say. Only offered while a route is being set up. |
| **Days the route is kept up to date**, **From**, **Until** | When the route polls at all. Outside those hours nothing is fetched - neither the route nor the reports - until the `tomtom.refresh` action asks. Every day and the same time at both ends means always; a span past midnight wraps. The way back has hours of its own on the same form, since it is driven at another time of day. |
| **Look up the reports' details** | Whether Incident Details is asked for the rest of a new report: the whole stretch, where it starts and ends, the road numbers, TomTom's wording and its times - one request per five new reports. On by default. Off, the route costs no Incident Details request at all, and its reports show what the route itself names: kind, place and delay. |
| **Minutes between detail lookups** | How often the details are asked for, apart from how often the route is polled. Empty - the default - is with every poll. With 30, a new report shows at once as the route names it and its details follow within half an hour: several reports to a request, and none for a jam that has gone again meanwhile. |

The route itself is thinned out to a few hundred points and stored with the entry, and replaced by the route of the moment on every poll. When the fastest way becomes a different one, the entry fires a `tomtom_route_changed` event.

## What a route adds

A live route brings more than its reports:

- Three more sensors: **Travel time**, **Traffic delay** and **Route length**, in minutes and kilometres, with the time without traffic, the typical time for the hour and the moment they were computed as attributes.
- The **delay** is the travel time less the time on a free road - whatever stands in the road. TomTom's own `trafficDelayInSeconds` counts jams only, and roadworks at a crawl cost minutes it does not count.
- On the [card](../card/): the travel time large under the title, the line under it saying how much is traffic in green, yellow or red, and the stretches of the route that traffic is slowing, coloured along the line.
- The reports themselves come with every route, at no extra request: the Routing API names what the route runs through - a jam, roadworks, a closure, an accident - as sections of it, each with TomTom's id. For the new ones Incident Details is asked for the rest - TomTom's wording, the road, where the stretch starts and ends, since when and until when - five reports to a request, and the answer is kept, so a jam that stands for an hour is looked up once and not with every poll. Until its lookup has come round, a report shows what the section says. Only reports the entry shows are looked up - a kind switched off, a jam below **Jam from this delay** or a blacklisted report costs none - and **Look up the reports' details** switches the lookups off or spaces them out.

## Recommended for a commute

One route there and the way back, each with its own hours - 06:00 to 09:00 on weekdays for the way to work, 15:00 to 19:00 for the way home - polled every 15 minutes. Inside those hours every poll is one Routing request, plus one Incident Details request per five reports that are new; outside them none at all.
