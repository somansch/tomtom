---
title: "Cardul hartă din Home Assistant"
description: "Afișarea rapoartelor unei intrări pe cardul hartă propriu al Home Assistant."
---

Tot ce raportează o intrare este o entitate `geo_location`, deci apare nativ pe [cardul hartă](https://www.home-assistant.io/dashboards/map/). Fiecare intrare primește o sursă proprie, `tomtom_<entry>`, unde `<entry>` este numele afișat cu litere mici și transformat în slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Harta proprie a Home Assistant desenează fiecare marcaj cu inițialele numelui; [cardul TomTom](../card/) le înlocuiește cu simbolul tipului. Opțiunea `label_mode: attribute` a cardului hartă scrie în schimb un atribut în marcaj - de exemplu `delay_minutes`.
