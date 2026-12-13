---
title: "O cartão de mapa do Home Assistant"
description: "Mostrar as ocorrências de uma entrada no cartão de mapa do próprio Home Assistant."
---

Tudo o que uma entrada comunica é uma entidade `geo_location`, pelo que aparece nativamente no [cartão de mapa](https://www.home-assistant.io/dashboards/map/). Cada entrada tem uma fonte própria, `tomtom_<entry>`, em que `<entry>` é o nome a apresentar em minúsculas e convertido em slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

O mapa do próprio Home Assistant desenha cada marcador com as iniciais do nome; o [cartão TomTom](../card/) substitui-as pelo símbolo do tipo. O `label_mode: attribute` do cartão de mapa escreve em vez disso um atributo no marcador - `delay_minutes`, por exemplo.
