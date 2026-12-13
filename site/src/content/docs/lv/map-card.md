---
title: "Home Assistant kartes kartīte"
description: "Ieraksta ziņojumu rādīšana Home Assistant paša kartes kartītē."
---

Viss, par ko ieraksts ziņo, ir `geo_location` entītija, tāpēc tas bez papildu darbībām parādās [kartes kartītē](https://www.home-assistant.io/dashboards/map/). Katram ierakstam ir savs avots, `tomtom_<entry>`, kur `<entry>` ir attēlojamais nosaukums ar mazajiem burtiem identifikatora formā.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant paša karte katru marķieri zīmē ar nosaukuma iniciāļiem; [TomTom kartīte](../card/) tos aizstāj ar veida simbolu. Kartes kartītes `label_mode: attribute` marķierī tā vietā ieraksta atribūtu – piemēram, `delay_minutes`.
