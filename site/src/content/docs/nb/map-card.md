---
title: "Home Assistants kartkort"
description: "Vise meldingene til en oppføring på Home Assistants eget kartkort."
---

Alt en oppføring melder, er en `geo_location`-entitet, så det vises uten videre på [kartkortet](https://www.home-assistant.io/dashboards/map/). Hver oppføring får sin egen kilde, `tomtom_<entry>`, der `<entry>` er visningsnavnet i små bokstaver og gjort om til en slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistants eget kart tegner hver markør med forbokstavene i navnet; [TomTom-kortet](../card/) erstatter dem med typens symbol. Kartkortets `label_mode: attribute` skriver i stedet et attributt i markøren – `delay_minutes`, for eksempel.
