---
title: "La targeta de mapa de Home Assistant"
description: "Mostrar les incidències d'una entrada a la targeta de mapa pròpia de Home Assistant."
---

Tot el que informa una entrada és una entitat `geo_location`, de manera que apareix de manera nativa a la [targeta de mapa](https://www.home-assistant.io/dashboards/map/). Cada entrada té una font pròpia, `tomtom_<entry>`, on `<entry>` és el nom per mostrar en minúscules i convertit en identificador.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

El mapa de Home Assistant dibuixa cada marcador amb les inicials del nom; la [targeta de TomTom](../card/) les substitueix pel símbol del tipus. El `label_mode: attribute` de la targeta de mapa escriu en canvi un atribut al marcador - `delay_minutes`, per exemple.
