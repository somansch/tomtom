---
title: "Saját automatizmusok"
description: "Az események, a frissítési művelet és példák a saját automatizmusaidhoz."
---

Minden jelentés egyszerre sima esemény és sima `geo_location` entitás.

## Új jelentések bárhol a bejegyzésben

Minden bejegyzés **`tomtom_new_report`** eseményt küld abban a pillanatban, amikor egy valóban új jelentést észlel - lekérdezéskor vagy egy kézzel indított `tomtom.refresh` alkalmával. Soha nem olyanról, amely egy korábbi lekérdezésből már ismert, és soha nem közvetlenül a Home Assistant indulása után.

```yaml
automation:
  - alias: "Dugó vagy baleset az ingázás útvonalán"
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

Az esemény adatai: `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` és `distance_unit`. Hagyd meg a `conditions` blokkot: nélküle egy nagy terület minden felfedezett útmunkáról értesít.

## Megváltozott az útvonal

Egy élő útvonal **`tomtom_route_changed`** eseményt küld, amikor egy másik út lesz a leggyorsabb - a következőkkel: `config_entry_id`, `area`, `distance`, `duration` és `delay`. Egy futás első útvonala nem számít: az csak az ismeret kezdete.

## Ingázás frissítése kézzel

Ha a frissítési időköz **0**, az automatikus lekérdezés ki van kapcsolva. A bejegyzés ekkor csak a **`tomtom.refresh`** művelettel frissül - a felületen **Frissítés** -, amely egy menetben lekéri az útvonalat és a jelentéseket, majd a jelentéseket a `reports` alatt adja vissza, mindegyiket ezekkel: `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` és `longitude`.

```yaml
automation:
  - alias: "Az ingázás elküldése induláskor"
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

A `YOUR_ROUTE_CONFIG_ENTRY_ID` megkereséséhez állítsd össze egyszer a műveletet a **Fejlesztői eszközök → Műveletek** alatt (a Home Assistant újabb verzióiban **Beállítások → Eszközök → Műveletek**): válaszd ki az útvonalat a legördülő listából, válts YAML módra, és másold ki a behelyettesített `config_entry_id` értéket.

## Reggeli üzenet, ha lassú az ingázás

Egy élő útvonal **Menetidő** érzékelője automatizmussá teszi a szokásos kérdést: hétköznap reggelente egyszer, amikor a munkába vezető út lassabb a kelleténél, küldd el az időt és azt, ami az úton áll.

```yaml
automation:
  - alias: "Lassú az ingázás ma reggel"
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
