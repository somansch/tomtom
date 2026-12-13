---
title: "Mapová karta Home Assistantu"
description: "Zobrazení hlášení záznamu na vlastní mapové kartě Home Assistantu."
---

Vše, co záznam hlásí, je entita `geo_location`, takže se to přímo zobrazí na [mapové kartě](https://www.home-assistant.io/dashboards/map/). Každý záznam dostane vlastní zdroj, `tomtom_<entry>`, kde `<entry>` je zobrazovaný název malými písmeny a převedený na slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Vlastní mapa Home Assistantu kreslí každou značku s iniciálami názvu; [karta TomTom](../card/) je nahrazuje symbolem druhu. `label_mode: attribute` mapové karty místo toho zapíše do značky atribut – například `delay_minutes`.
