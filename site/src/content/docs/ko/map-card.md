---
title: "Home Assistant의 지도 카드"
description: "항목의 정보를 Home Assistant 자체 지도 카드에 표시하기."
---

항목이 보고하는 모든 것은 `geo_location` 엔티티이므로 [지도 카드](https://www.home-assistant.io/dashboards/map/)에 바로 나타납니다. 항목마다 자체 소스인 `tomtom_<entry>`가 있으며, `<entry>`는 표시 이름을 소문자로 바꾸고 슬러그로 만든 것입니다.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Home Assistant 자체 지도는 각 마커에 이름의 머리글자를 그립니다. [TomTom 카드](../card/)는 이를 종류의 기호로 바꿉니다. 지도 카드의 `label_mode: attribute`를 쓰면 대신 `delay_minutes` 같은 속성을 마커에 적을 수 있습니다.
