---
title: "Home Assistant's map card"
description: "Showing an entry's reports on Home Assistant's own map card."
---

Everything an entry reports is a `geo_location` entity, so it shows up natively on the [map card](https://www.home-assistant.io/dashboards/map/). Each entry gets a source of its own, `tomtom_<entry>`, with `<entry>` the display name lowercased and slugified.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant's own map draws each marker with the name's initials; the [TomTom card](../card/) replaces them with the kind's symbol. The map card's `label_mode: attribute` writes an attribute into the marker instead - `delay_minutes`, say.
