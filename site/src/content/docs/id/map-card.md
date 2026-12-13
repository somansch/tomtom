---
title: "Kartu peta Home Assistant"
description: "Menampilkan laporan sebuah entri di kartu peta milik Home Assistant sendiri."
---

Semua yang dilaporkan entri adalah entitas `geo_location`, jadi langsung tampil di [kartu peta](https://www.home-assistant.io/dashboards/map/). Setiap entri mendapat sumbernya sendiri, `tomtom_<entry>`, dengan `<entry>` berupa nama tampilan dalam huruf kecil dan bentuk slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Peta milik Home Assistant sendiri menggambar setiap penanda dengan inisial namanya; [kartu TomTom](../card/) menggantinya dengan simbol jenisnya. `label_mode: attribute` pada kartu peta menulis sebuah atribut ke dalam penanda - `delay_minutes`, misalnya.
