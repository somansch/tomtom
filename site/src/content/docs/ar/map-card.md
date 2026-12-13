---
title: "بطاقة الخريطة في Home Assistant"
description: "عرض بلاغات إدخال على بطاقة الخريطة الخاصة بـ Home Assistant."
---

كل ما يبلّغ عنه الإدخال هو كيان `geo_location`، فيظهر أصلًا على [بطاقة الخريطة](https://www.home-assistant.io/dashboards/map/). لكل إدخال مصدر خاص به، `tomtom_<entry>`، حيث `<entry>` هو اسم العرض بأحرف صغيرة وبصيغة slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

ترسم خريطة Home Assistant نفسها كل علامة بالأحرف الأولى من الاسم؛ وتضع [بطاقة TomTom](../card/) رمز النوع مكانها. ويكتب `label_mode: attribute` في بطاقة الخريطة سمةً داخل العلامة بدلًا من ذلك - `delay_minutes` مثلًا.
