---
title: "Home Assistant'ın harita kartı"
description: "Bir girdinin bildirimlerini Home Assistant'ın kendi harita kartında gösterme."
---

Bir girdinin bildirdiği her şey bir `geo_location` varlığıdır, bu yüzden [harita kartında](https://www.home-assistant.io/dashboards/map/) doğrudan görünür. Her girdinin kendi kaynağı vardır, `tomtom_<entry>`; `<entry>`, görünen adın küçük harfli ve slug biçimine getirilmiş halidir.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant'ın kendi haritası her işaretçiyi adın baş harfleriyle çizer; [TomTom kartı](../card/) bunların yerine türün simgesini koyar. Harita kartının `label_mode: attribute` ayarı ise işaretçiye bir öznitelik yazar - örneğin `delay_minutes`.
