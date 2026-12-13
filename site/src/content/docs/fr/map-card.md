---
title: "La carte géographique de Home Assistant"
description: "Afficher les signalements d'une entrée sur la carte géographique propre à Home Assistant."
---

Tout ce que signale une entrée est une entité `geo_location` et apparaît donc nativement sur la [carte « Carte »](https://www.home-assistant.io/dashboards/map/). Chaque entrée reçoit sa propre source, `tomtom_<entry>`, où `<entry>` est le nom affiché en minuscules et sous forme de slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

La carte géographique de Home Assistant dessine chaque marqueur avec les initiales du nom ; la [carte TomTom](../card/) les remplace par le symbole du type. Le `label_mode: attribute` de la carte géographique écrit à la place un attribut dans le marqueur - `delay_minutes`, par exemple.
