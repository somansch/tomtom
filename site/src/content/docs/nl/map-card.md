---
title: "De landkaart van Home Assistant"
description: "De meldingen van een item tonen op de eigen landkaart van Home Assistant, de kaart met de naam Kaart."
---

Alles wat een item meldt, is een `geo_location`-entiteit en verschijnt dus vanzelf op de [kaart "Kaart"](https://www.home-assistant.io/dashboards/map/). Elk item krijgt een eigen bron, `tomtom_<entry>`, waarbij `<entry>` de weergavenaam is in kleine letters en als slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

De eigen landkaart van Home Assistant tekent elke markering met de initialen van de naam; de [TomTom-kaart](../card/) vervangt ze door het symbool van de soort. Met `label_mode: attribute` schrijft de kaart "Kaart" in plaats daarvan een attribuut in de markering - bijvoorbeeld `delay_minutes`.
