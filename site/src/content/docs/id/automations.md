---
title: "Otomasi Anda sendiri"
description: "Event, aksi penyegaran, dan contoh untuk otomasi buatan Anda sendiri."
---

Setiap laporan adalah event biasa sekaligus entitas `geo_location` biasa.

## Laporan baru di mana pun dalam entri

Setiap entri memicu event **`tomtom_new_report`** begitu laporan yang benar-benar baru terdeteksi - pada pengambilan data, atau pada `tomtom.refresh` sesuai permintaan. Tidak pernah untuk laporan yang sudah dikenal dari pengambilan data sebelumnya, dan tidak pernah tepat setelah Home Assistant dimulai.

```yaml
automation:
  - alias: "Kemacetan atau kecelakaan di perjalanan ke kantor"
    triggers:
      - trigger: event
        event_type: tomtom_new_report
        event_data:
          area: Commute
    conditions:
      - condition: template
        value_template: "{{ trigger.event.data.type in ['jam', 'road_closed', 'accident'] }}"
    actions:
      - action: notify.mobile_app_your_phone
        data:
          message: "{{ trigger.event.data.summary }}"
```

Data event berisi `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance`, dan `distance_unit`. Pertahankan blok `conditions`: tanpanya, area yang luas memberi tahu Anda tentang setiap pekerjaan jalan yang ditemukannya.

## Rute berubah

Rute langsung memicu **`tomtom_route_changed`** saat jalan tercepat menjadi jalan yang lain - dengan `config_entry_id`, `area`, `distance`, `duration`, dan `delay`. Rute pertama setelah dimulai tidak dihitung: saat itu integrasi baru mulai mengetahuinya.

## Penyegaran sesuai permintaan untuk perjalanan harian

Mengatur interval pembaruan ke **0** mematikan pengambilan data otomatis. Entri lalu hanya disegarkan lewat aksi **`tomtom.refresh`** - **Segarkan** di antarmuka - yang mengambil rute dan laporan sekaligus dan mengembalikan laporan di bawah `reports`, masing-masing dengan `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude`, dan `longitude`.

```yaml
automation:
  - alias: "Kirim info perjalanan saat meninggalkan rumah"
    triggers:
      - trigger: zone
        entity_id: person.your_name
        zone: zone.home
        event: leave
    actions:
      - action: tomtom.refresh
        data:
          config_entry_id: YOUR_ROUTE_CONFIG_ENTRY_ID
        response_variable: commute
      - action: notify.mobile_app_your_phone
        data:
          message: >-
            🚗 {{ states('sensor.commute_travel_time') }} min right now
            {% for r in commute.reports %}
            • {{ r.summary }}
            {% endfor %}
```

Untuk menemukan `YOUR_ROUTE_CONFIG_ENTRY_ID`, buat aksi itu sekali di **Alat Pengembang → Aksi** (di versi Home Assistant yang lebih baru **Pengaturan → Alat → Aksi**): pilih rute dari dropdown, beralih ke mode YAML, dan salin `config_entry_id` yang dihasilkan.

## Pesan pagi saat perjalanan lambat

Sensor **Waktu tempuh** dari rute langsung menjadikan pertanyaan yang biasa itu sebuah otomasi: sekali setiap pagi hari kerja, saat jalan ke kantor lebih lambat dari seharusnya, kirim waktunya dan apa yang menghalangi di jalan.

```yaml
automation:
  - alias: "Perjalanan ke kantor lambat pagi ini"
    triggers:
      - trigger: state
        entity_id: sensor.commute_travel_time
    conditions:
      - condition: time
        after: "06:00:00"
        before: "09:00:00"
        weekday: [mon, tue, wed, thu, fri]
      - condition: numeric_state
        entity_id: sensor.commute_travel_time
        above: 40
      - condition: template
        value_template: >-
          {{ this.attributes.last_triggered is none
             or now() - this.attributes.last_triggered > timedelta(hours=20) }}
    actions:
      - action: notify.mobile_app_your_phone
        data:
          title: "Commute: {{ states('sensor.commute_travel_time') }} min right now"
          message: |
            {%- set reports = expand(integration_entities('tomtom') | select('search', '^geo_location\.') | list)
                 | selectattr('attributes.area', 'eq', 'Commute') | sort(attribute='state') -%}
            🚗 {{ states('sensor.commute_travel_time') }} min, {{ state_attr('sensor.commute_travel_time', 'travel_time_no_traffic_minutes') }} without traffic, {{ states('sensor.commute_route_length') }} km
            {% for r in reports %}
            • km {{ '%.1f' | format(r.state | float(0)) }}: {{ r.attributes.summary }}
            {% endfor %}
    mode: single
```
