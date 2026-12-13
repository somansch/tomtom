---
title: "La scheda mappa di Home Assistant"
description: "Mostrare le segnalazioni di una voce sulla scheda mappa propria di Home Assistant."
---

Tutto ciò che una voce segnala è un'entità `geo_location`, quindi compare in modo nativo sulla [scheda mappa](https://www.home-assistant.io/dashboards/map/). Ogni voce riceve una fonte propria, `tomtom_<entry>`, dove `<entry>` è il nome visualizzato in minuscolo e convertito in slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

La mappa di Home Assistant disegna ogni marcatore con le iniziali del nome; la [scheda TomTom](../card/) le sostituisce con il simbolo del tipo. `label_mode: attribute` della scheda mappa scrive invece un attributo nel marcatore - ad esempio `delay_minutes`.
