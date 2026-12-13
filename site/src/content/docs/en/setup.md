---
title: "Setting up"
description: "Adding the integration, its first entry, the three search modes and the TomTom Settings entry."
---

Go to **Settings → Devices & Services**. Use **Add Integration** at the bottom right and search for "TomTom". The first time, that is the setup itself: the [API key](../api-key/), then the [defaults for new routes](#tomtom-settings) - the days and hours, the way back, the kinds of report and the optional settings every route starts with, all changeable later under **TomTom Settings → Configure** - and then the choice: **Finish setup**, or **Add the first area, tracker or route now**.

The integration is added only once. To watch places - say both "Home" and "Commute" - open the "TomTom" tile and use its own **Add entry**. One entry per area or route, each with its own entities.

## The search modes

After naming the entry, pick a search mode:

- **Area (radius)** - the classic mode: one centre point plus a radius circle - see [Area and device tracker](../area/).
- **Device tracker (radius)** - the same circle, around a tracker instead of a fixed point - see [Device tracker](../area/#device-tracker-radius).
- **Route (start/destination, live with the traffic)** - the route TomTom works out from a start, a destination and optional via points, again on every poll - see [Route](../route/).

The key was given during the setup, so no entry asks for it; **Configure** on the **TomTom Settings** entry replaces it.

## Changing an entry

Every field can be changed later. Open **Settings → Devices & Services**, find the entry and click **Configure**. The key is changed in one place for every entry: **Configure** on the **TomTom Settings** entry the integration makes for itself.

## TomTom Settings

**⚙ TomTom Settings** is an entry the setup makes by itself, before any area or route. Its **Configure** has five things:

- **The API key**, for every entry - see [The API key](../api-key/).
- **Defaults for new routes** - the days and hours a route is kept up to date in, whether the way back is made along with it, the kinds of report and the optional settings every new route starts with, and the entity a route planned on the card starts from.
- **Quota warning** - see [Quota](../quota/).
- **Data sources** - see [Data sources](../data-sources/).
- **Distance unit** - kilometres or miles for every entry at once, whatever the rest of Home Assistant measures in: the distances of the reports, their `summary`, the events, and everything on the card. **Home Assistant's unit** is the default. The **Route length** sensor has a unit of its own, changed in the entity's settings.

![Configure on the TomTom Settings entry: change the API key, the defaults for new routes, the quota warning and the data sources](../../../assets/docs/tomtom-config.png)
