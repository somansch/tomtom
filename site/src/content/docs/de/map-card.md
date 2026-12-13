---
title: "Die Karte „Landkarte“"
description: "Die Meldungen eines Eintrags auf Home Assistants eigener Karte „Landkarte“ zeigen."
---

Alles, was ein Eintrag meldet, ist eine `geo_location`-Entität und erscheint damit von Haus aus auf der [Karte „Landkarte“](https://www.home-assistant.io/dashboards/map/). Jeder Eintrag bekommt eine eigene Quelle, `tomtom_<entry>`, wobei `<entry>` der Anzeigename in Kleinbuchstaben und als Slug ist.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistants eigene Landkarte zeichnet jeden Marker mit den Anfangsbuchstaben des Namens; die [TomTom-Karte](../card/) ersetzt sie durch das Symbol der Art. `label_mode: attribute` der Karte „Landkarte“ schreibt stattdessen ein Attribut in den Marker – `delay_minutes` zum Beispiel.
