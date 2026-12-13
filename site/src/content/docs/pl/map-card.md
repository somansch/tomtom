---
title: "Karta mapy Home Assistant"
description: "Pokazywanie zgłoszeń wpisu na własnej karcie mapy Home Assistant."
---

Wszystko, co zgłasza wpis, to encja `geo_location`, więc pojawia się natywnie na [karcie mapy](https://www.home-assistant.io/dashboards/map/). Każdy wpis ma własne źródło, `tomtom_<entry>`, gdzie `<entry>` to wyświetlana nazwa małymi literami, zamieniona na identyfikator.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Własna mapa Home Assistant rysuje każdy znacznik z inicjałami nazwy; [karta TomTom](../card/) zastępuje je symbolem rodzaju. `label_mode: attribute` karty mapy wpisuje zamiast tego w znacznik atrybut – na przykład `delay_minutes`.
