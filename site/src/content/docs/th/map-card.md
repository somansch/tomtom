---
title: "การ์ดแผนที่ของ Home Assistant"
description: "การแสดงรายงานของรายการบนการ์ดแผนที่ของ Home Assistant เอง"
---

ทุกอย่างที่รายการรายงานคือเอนทิตี `geo_location` จึงแสดงบน [การ์ดแผนที่](https://www.home-assistant.io/dashboards/map/) ได้โดยตรง แต่ละรายการมีแหล่งของตัวเองคือ `tomtom_<entry>` โดย `<entry>` คือชื่อที่แสดงซึ่งแปลงเป็นตัวพิมพ์เล็กและเป็น slug

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

แผนที่ของ Home Assistant เองวาดหมุดแต่ละอันด้วยอักษรย่อของชื่อ ส่วน [การ์ด TomTom](../card/) ใช้สัญลักษณ์ของประเภทแทน ตัวเลือก `label_mode: attribute` ของการ์ดแผนที่เขียนแอตทริบิวต์ลงในหมุดแทน เช่น `delay_minutes`
