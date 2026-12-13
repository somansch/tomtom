---
title: "Home Assistant 的地圖面板"
description: "在 Home Assistant 自己的地圖面板上顯示項目的通報。"
---

項目通報的一切都是 `geo_location` 實體，因此會直接顯示在[地圖面板](https://www.home-assistant.io/dashboards/map/)上。每個項目都有自己的來源 `tomtom_<entry>`，其中 `<entry>` 是轉為小寫並 slug 化的顯示名稱。

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant 自己的地圖以名稱的首字母繪製每個標記；[TomTom 卡片](../card/)則以類型的符號取代。地圖面板的 `label_mode: attribute` 可改為將屬性寫入標記——例如 `delay_minutes`。
