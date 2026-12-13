---
title: "Home Assistantin karttakortti"
description: "Merkinnän ilmoitusten näyttäminen Home Assistantin omalla karttakortilla."
---

Kaikki, mitä merkintä ilmoittaa, on `geo_location`-entiteettejä, joten se näkyy suoraan [karttakortilla](https://www.home-assistant.io/dashboards/map/). Jokainen merkintä saa oman lähteensä, `tomtom_<entry>`, jossa `<entry>` on näyttönimi pienillä kirjaimilla ja tunnukseksi muunnettuna.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistantin oma kartta piirtää jokaisen merkin nimen alkukirjaimilla; [TomTom-kortti](../card/) korvaa ne tyypin symbolilla. Karttakortin `label_mode: attribute` kirjoittaa merkkiin sen sijaan attribuutin - vaikkapa `delay_minutes`.
