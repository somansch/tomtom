---
title: "Area and device tracker"
description: "The fields of an area and of a device tracker: centre, radius, kinds of report, limits and the update interval."
---

An area is a centre point plus a radius; a tracker is the same circle around wherever a device is. Both are set up the same way.

## Area (radius)

| Field | Description |
|---|---|
| **Display name** | Freely chosen name for this entry. It names the entry's device, and through it every entity id (`sensor.home_reports`). It is also the `area` attribute on every entity. Renaming later is safe: entities are identified by the entry, not by its name. |
| **Area** | Drag the map to the centre point you want, then adjust the radius circle. Everything inside is reported, subject to the switches under **Reports**. Up to **50 km** - the largest box TomTom answers in one request is 10,000 km², which is a square 100 km on a side. |
| **Reports** | A list of thirteen, one per kind - see [Kinds of report](../kinds/). All ticked by default. |
| **Only reports TomTom is sure of** | TomTom rates each report `certain`, `probable`, `risk_of` or `improbable`: a jam measured from moving cars is certain, a roadwork from a road authority probable, a driver's single report a risk. On - the default - the first two are kept. Off, the uncertain ones come along too. |
| **Jam from this delay** | A jam is reported once the delay TomTom measures for it reaches this many minutes. Default **0**: every jam, a few seconds' as well; 5 keeps the ones worth a detour. A jam TomTom sends no delay for counts as none. |
| **Number of reports** | Upper limit on how many reports are tracked as entities at once, nearest first. Default 20. A city centre has hundreds of small closures; the limit keeps the entity list readable. |
| **Update interval** | Minutes between polls. Default **60**, and the number to watch: every poll is one request to TomTom's Incident Details, which has 2,500 free a month - see [what a poll costs](../quota/#what-a-poll-costs). **0** switches automatic polling off; the entry then refreshes only through the `tomtom.refresh` action. Whatever it says, a new entry fetches once right away, and so does every entry after a restart. |
| **Counts as new for** | How many minutes a report counts as new, for the `new` attribute on the count sensor and the NEW badge on the card. Default 60. **0** switches the marking off. Also on the entry's device page, as a number entity. |
| **Only these roads** | Comma-separated road numbers, `A8, A99, B2`. Only reports TomTom files under one of them are kept - the motorways of a commute, say, without every side street along it. Compared without case or spaces. Empty keeps every road. |
| **Blacklist** | Comma-separated incident ids to leave out. TomTom's own apps never show an id; it is the `id` attribute of a report's entity - or `short_id`, its tail after the last dash - in the entity's details. |

## Device tracker (radius)

The same circle as an area's, around wherever a device tracker is at the moment of each poll. Only trackers currently reporting coordinates are offered: one that knows nothing but home and away has no position to put a circle around.

| Field | Description |
|---|---|
| **Device tracker** | The tracker to follow. |
| **Radius (meters)** | How wide a circle to search around it, 50 to 50,000 m. Default 1000. |

Everything else is the area form, field for field. A tracker without a position fails the poll - the entities read unavailable rather than reporting a circle around nowhere - and three failed polls in a row raise a repair naming the reason.
