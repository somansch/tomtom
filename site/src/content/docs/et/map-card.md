---
title: "Home Assistanti maakaardi kaart"
description: "Kirje teadete näitamine Home Assistanti enda maakaardi kaardil."
---

Kõik, millest kirje teatab, on `geo_location` olem, nii et see ilmub otse [maakaardi kaardile](https://www.home-assistant.io/dashboards/map/). Iga kirje saab oma allika, `tomtom_<entry>`, kus `<entry>` on kuvatav nimi väiketähtedega ja slugiks muudetuna.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistanti enda maakaart joonistab iga märgi nime algustähtedega; [TomTomi kaart](../card/) asendab need liigi sümboliga. Maakaardi kaardi `label_mode: attribute` kirjutab selle asemel märgile atribuudi – näiteks `delay_minutes`.
