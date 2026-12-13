---
title: "La tarjeta de mapa de Home Assistant"
description: "Mostrar las incidencias de una entrada en la tarjeta de mapa propia de Home Assistant."
---

Todo lo que notifica una entrada es una entidad `geo_location`, así que aparece de forma nativa en la [tarjeta de mapa](https://www.home-assistant.io/dashboards/map/). Cada entrada recibe una fuente propia, `tomtom_<entry>`, donde `<entry>` es el nombre para mostrar en minúsculas y convertido en slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

El mapa propio de Home Assistant dibuja cada marcador con las iniciales del nombre; la [tarjeta TomTom](../card/) las sustituye por el símbolo del tipo. El `label_mode: attribute` de la tarjeta de mapa escribe en su lugar un atributo en el marcador, `delay_minutes`, por ejemplo.
