---
title: "Home Assistants kartkort"
description: "Visa en posts rapporter på Home Assistants eget kartkort."
---

Allt en post rapporterar är en `geo_location`-entitet, så det visas direkt på [kartkortet](https://www.home-assistant.io/dashboards/map/). Varje post får en egen källa, `tomtom_<entry>`, där `<entry>` är visningsnamnet med små bokstäver och omgjort till en slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistants egen karta ritar varje markör med namnets initialer; [TomTom-kortet](../card/) ersätter dem med typens symbol. Kartkortets `label_mode: attribute` skriver i stället ett attribut i markören - till exempel `delay_minutes`.
