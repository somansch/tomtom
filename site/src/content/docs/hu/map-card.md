---
title: "A Home Assistant térképkártyája"
description: "Egy bejegyzés jelentéseinek megjelenítése a Home Assistant saját térképkártyáján."
---

Minden, amit egy bejegyzés jelent, `geo_location` entitás, így közvetlenül megjelenik a [térképkártyán](https://www.home-assistant.io/dashboards/map/). Minden bejegyzés saját forrást kap, ez a `tomtom_<entry>`, ahol az `<entry>` a megjelenített név kisbetűsítve és azonosítóvá alakítva.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

A Home Assistant saját térképe minden jelölőt a név kezdőbetűivel rajzol ki; a [TomTom kártya](../card/) ezeket a fajta szimbólumára cseréli. A térképkártya `label_mode: attribute` beállítása ehelyett egy attribútumot ír a jelölőbe - például a `delay_minutes` értékét.
