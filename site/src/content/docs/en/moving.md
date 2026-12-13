---
title: "Moving from Blitzer.de or Lufop Radar"
description: "How to move from the Blitzer.de or the Lufop Radar integration to TomTom: what corresponds to what, and what is different."
---

**Blitzer.de** and **Lufop Radar** have a successor: TomTom brings the speed cameras of both into one integration and adds what else is on the road.

**[Try the card live in your browser](../../#playground)** before you install anything: the real card with its visual editor, on the roads of a made-up town. Switch blitzer.de and Lufop on and off, plan a route, close the motorway.

![The TomTom card in its three formats on a route from Marietta into Downtown Atlanta: portrait and landscape with the travel time, the traffic delay, the traffic flow on the map and along the route, the accident and the jams on the way, the bar of kinds and the Google Maps button, and the one-line minimal format](../../../assets/docs/tomtom-card-overview.png)

## What you gain

- **Speed cameras and traffic in one list.** blitzer.de's and Lufop's cameras beside TomTom's jams, closures, roadworks, accidents and the weather on the road, in more than 70 countries. A camera both sources report stands there once.
- **Your commute's travel time.** A live route says how long the way takes right now and how much of it is traffic - see [Route](../route/).
- **[Plan a route on the card](../card-planner/)**, see its cameras and its traffic, and save it as an entry.
- **A card in three formats**, every colour, font and symbol set in its [visual editor](../card-editor/). For Lufop Radar it is the first card of its own.
- **The free quota in sight.** The integration counts its requests and warns before a month's run out - see [Quota](../quota/).
- **30 languages**, in the integration, on the card and in this documentation.

## Why now

The two old integrations are no longer maintained, and their repositories will be closed in 2027. An installed version keeps running for as long as blitzer.de and Lufop answer it, but nothing in it will be fixed any more.

Nothing is taken over by itself: entries, dashboards and automations are set up anew. Both can run side by side while you do that.

## In six steps

1. [Install TomTom](../installation/) and get a [free API key](../api-key/). If your Blitzer.de entries use TomTom for live routes, that key works here too.
2. Switch the source on: **TomTom Settings → Configure → Data sources**, then **blitzer.de**, **Lufop** or both. Your Lufop key works there too. Without this step you get TomTom's own reports and no speed cameras.
3. Add your [areas, trackers and routes](../setup/) again.
4. Put the [TomTom card](../card/) on the dashboard in place of the old one.
5. Change your automations with the table below, or create one from the [Report Alerts blueprint](../blueprint/).
6. Delete the old integration's entries under **Settings → Devices & Services**, restart Home Assistant and remove the old integration in the Marketplace (HACS).

Do not leave both running for long: they ask blitzer.de separately, and blitzer.de has been known to shut out an address that asks too often.

## What corresponds to what

### Blitzer.de

| Blitzer.de | TomTom |
|---|---|
| Event `blitzer_new_control`, `blitzer_new_hazard` | Event `tomtom_new_report`; the `type` says what it is - see [Kinds of report](../kinds/) |
| Event `blitzer_route_changed` | Event `tomtom_route_changed` |
| Actions `blitzer.refresh`, `blitzer.refresh_controls`, `blitzer.refresh_hazards` | Action `tomtom.refresh` |
| Map sources `blitzer_<area>_controls`, `blitzer_<area>_hazards` | Map source `tomtom_<entry>` |
| Sensor **Control count** | Sensor **All speed cameras**, and **New speed cameras** beside it |
| Sensor **Total count** | Sensor **Reports**, with the count per kind as attributes |
| `type: custom:blitzer-card` | `type: custom:tomtom-card` |

### Lufop Radar

| Lufop Radar | TomTom |
|---|---|
| Event `lufop_radar_new_radar` | Event `tomtom_new_report` |
| Action `lufop_radar.refresh` | Action `tomtom.refresh` |
| Map source `lufop_radar_<area>` | Map source `tomtom_<entry>` |
| `type`: `fixed`, `mobile`, `redlight` | `type`: `camera_fixed`, `camera_mobile`, `camera_redlight`, and `camera_section` for section controls |
| Attribute `speed` | Attribute `speed_limit` |

## What is different

- **An API key is needed**, also for an area that only watches speed cameras. It is free, and no payment method is asked for.
- **Routes are worked out by TomTom**, from a start and a destination and with the traffic of the moment. A corridor along waypoints you draw yourself, and a route from openrouteservice that never changes, do not exist here. Up to 20 via points keep a route on the roads you want.
- **Jams, roadworks, accidents and closures come from TomTom**, not from blitzer.de. Of blitzer.de's traffic reports only the police's are taken over.
- **Weight and height checks are left out.** Tunnel cameras, lane, entrance and access checks, crosswalk cameras, overtaking bans and dummies have no switch of their own: they come with **Fixed speed camera**.
- **One interval per entry** instead of one for controls and one for hazards.
- **One Lufop country for all entries**, set under **Data sources**.
- **Lufop's flash direction and bearing** (`flash_direction`, `azimuth`) are not among the attributes.

Something missing that you need? Open an [issue](https://github.com/somansch/tomtom/issues).
