---
title: "Mapová karta Home Assistant"
description: "Zobrazenie hlásení záznamu na vlastnej mapovej karte Home Assistant."
---

Všetko, čo záznam hlási, je entita `geo_location`, takže sa natívne zobrazuje na [mapovej karte](https://www.home-assistant.io/dashboards/map/). Každý záznam má vlastný zdroj `tomtom_<entry>`, kde `<entry>` je zobrazovaný názov malými písmenami a v tvare slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Vlastná mapa Home Assistant kreslí každú značku s iniciálami názvu; [karta TomTom](../card/) ich nahrádza symbolom druhu. `label_mode: attribute` mapovej karty namiesto toho zapíše do značky atribút - napríklad `delay_minutes`.
