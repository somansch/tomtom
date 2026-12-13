---
title: "כרטיס המפה של Home Assistant"
description: "הצגת הדיווחים של רשומה בכרטיס המפה של Home Assistant עצמו."
---

כל מה שרשומה מדווחת הוא ישות `geo_location`, ולכן הוא מוצג באופן מובנה ב[כרטיס המפה](https://www.home-assistant.io/dashboards/map/). כל רשומה מקבלת מקור משלה, `tomtom_<entry>`, כאשר `<entry>` הוא שם התצוגה באותיות קטנות ובצורת slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

המפה של Home Assistant עצמו מציירת כל סמן עם ראשי התיבות של השם; [הכרטיס TomTom](../card/) מחליף אותם בסמל של הסוג. `label_mode: attribute` של כרטיס המפה כותב במקום זאת מאפיין לתוך הסמן - למשל `delay_minutes`.
