---
title: "Home Assistant žemėlapio kortelė"
description: "Kaip rodyti įrašo pranešimus pačios Home Assistant žemėlapio kortelėje."
---

Viskas, ką praneša įrašas, yra `geo_location` subjektai, todėl tai iš karto rodoma [žemėlapio kortelėje](https://www.home-assistant.io/dashboards/map/). Kiekvienas įrašas turi savo šaltinį `tomtom_<entry>`, kur `<entry>` yra rodomas pavadinimas mažosiomis raidėmis, paverstas identifikatoriumi.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Pačios Home Assistant žemėlapis kiekvieną žymeklį piešia su pavadinimo inicialais; [TomTom kortelė](../card/) juos pakeičia rūšies simboliu. Žemėlapio kortelės `label_mode: attribute` vietoj to įrašo į žymeklį atributą – pavyzdžiui, `delay_minutes`.
