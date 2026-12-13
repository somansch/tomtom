---
title: "Карточка «Карта» Home Assistant"
description: "Как показать сообщения записи на собственной карточке карты Home Assistant."
---

Всё, о чём сообщает запись, — это объект `geo_location`, поэтому оно само появляется на [карточке «Карта»](https://www.home-assistant.io/dashboards/map/). Каждая запись получает собственный источник `tomtom_<entry>`, где `<entry>` — отображаемое имя строчными буквами в виде слага.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Собственная карта Home Assistant рисует каждый маркер с инициалами имени; [карточка TomTom](../card/) заменяет их символом вида. `label_mode: attribute` у карточки «Карта» вместо этого пишет в маркер атрибут — скажем, `delay_minutes`.
