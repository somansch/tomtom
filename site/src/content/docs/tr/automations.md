---
title: "Kendi otomasyonlarınız"
description: "Olaylar, yenileme eylemi ve kendi otomasyonlarınız için örnekler."
---

Her bildirim hem sıradan bir olay hem de sıradan bir `geo_location` varlığıdır.

## Girdinin herhangi bir yerinde yeni bildirimler

Her girdi, gerçekten yeni bir bildirim algılandığı anda - bir sorguda veya istek üzerine bir `tomtom.refresh` ile - bir **`tomtom_new_report`** olayı tetikler. Önceki bir sorgudan zaten bilinen biri için asla, Home Assistant başladıktan hemen sonra da asla.

```yaml
automation:
  - alias: "İşe gidiş yolunda sıkışıklık veya kaza"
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

Olay verisi `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` ve `distance_unit` içerir. `conditions` bloğunu koruyun: onsuz büyük bir alan, bulduğu her yol çalışmasını size haber verir.

## Rota değişti

Canlı bir rota, en hızlı yol başka bir yol olduğunda **`tomtom_route_changed`** tetikler - `config_entry_id`, `area`, `distance`, `duration` ve `delay` ile. Bir çalışmanın ilk rotası sayılmaz: o yalnızca bilmenin başlangıcıdır.

## İşe gidiş yolu için istek üzerine yenileme

Güncelleme aralığını **0** yapmak otomatik sorgulamayı kapatır. Girdi o zaman yalnızca **`tomtom.refresh`** eylemiyle - arayüzde **Yenile** - yenilenir; eylem rotayı ve bildirimleri tek seferde getirir ve bildirimleri `reports` altında, her birini `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` ve `longitude` ile döndürür.

```yaml
automation:
  - alias: "Evden çıkarken işe gidiş yolunu gönder"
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

`YOUR_ROUTE_CONFIG_ENTRY_ID` değerini bulmak için eylemi bir kez **Geliştirici Araçları → Eylemler** altında (Home Assistant'ın daha yeni sürümlerinde **Ayarlar → Araçlar → Eylemler**) oluşturun: açılır listeden rotayı seçin, YAML moduna geçin ve çözümlenen `config_entry_id` değerini kopyalayın.

## İşe gidiş yolu yavaşken sabah iletisi

Canlı bir rotanın **Yolculuk süresi** sensörü, alışılmış soruyu bir otomasyona dönüştürür: hafta içi sabahları bir kez, işe gidiş yolu olması gerekenden yavaşsa süreyi ve yolda neyin engel olduğunu gönderin.

```yaml
automation:
  - alias: "İşe gidiş yolu bu sabah yavaş"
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
