---
title: "Home Assistantの地図カード"
description: "エントリの報告をHome Assistant自身の地図カードに表示する方法。"
---

エントリが報告するものはすべて `geo_location` エンティティなので、[地図カード](https://www.home-assistant.io/dashboards/map/)にそのまま表示されます。エントリごとに独自のソース `tomtom_<entry>` があり、`<entry>` は表示名を小文字にしてスラッグ化したものです。

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant自身の地図は各マーカーを名前の頭文字で描画しますが、[TomTomカード](../card/)は種類のシンボルで描画します。地図カードの `label_mode: attribute` を使うと、代わりに属性（たとえば `delay_minutes`）をマーカーに表示できます。
