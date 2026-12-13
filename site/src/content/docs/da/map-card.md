---
title: "Home Assistants kort med landkort"
description: "Vis en posts meldinger på Home Assistants eget kort med landkort."
---

Alt, hvad en post melder, er en `geo_location`-entitet, så det vises uden videre på [kortet Kort](https://www.home-assistant.io/dashboards/map/), Home Assistants eget landkort. Hver post får sin egen kilde, `tomtom_<entry>`, hvor `<entry>` er visningsnavnet med små bogstaver og omsat til en slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistants eget landkort tegner hver markør med navnets forbogstaver; [TomTom-kortet](../card/) erstatter dem med typens symbol. Med `label_mode: attribute` på kortet Kort skrives der i stedet en attribut i markøren - f.eks. `delay_minutes`.
