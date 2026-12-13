---
title: "Egna automationer"
description: "Händelserna, uppdateringsåtgärden och exempel för egna automationer."
---

Varje rapport är både en vanlig händelse och en vanlig `geo_location`-entitet.

## Nya rapporter var som helst i posten

Varje post utlöser en **`tomtom_new_report`**-händelse i samma ögonblick som en verkligt ny rapport upptäcks - vid en hämtning, eller vid en `tomtom.refresh` på begäran. Aldrig för en som redan är känd från en tidigare hämtning, och aldrig direkt efter att Home Assistant har startat.

```yaml
automation:
  - alias: "Kö eller olycka på pendlingen"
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

Händelsens data innehåller `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` och `distance_unit`. Behåll blocket `conditions`: utan det aviserar ett stort område dig om varje vägarbete det upptäcker.

## Rutten har ändrats

En live-rutt utlöser **`tomtom_route_changed`** när den snabbaste vägen blir en annan - med `config_entry_id`, `area`, `distance`, `duration` och `delay`. Den första rutten efter en start räknas inte: den är bara början på att veta.

## Uppdatering på begäran för en pendling

Uppdateringsintervallet **0** stänger av den automatiska hämtningen. Posten uppdateras då bara genom åtgärden **`tomtom.refresh`** - **Uppdatera** i gränssnittet - som hämtar rutten och rapporterna i ett svep och returnerar rapporterna under `reports`, var och en med `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` och `longitude`.

```yaml
automation:
  - alias: "Skicka pendlingen när jag åker hemifrån"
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

För att hitta `YOUR_ROUTE_CONFIG_ENTRY_ID` bygger du åtgärden en gång under **Utvecklarverktyg → Åtgärder** (i nyare versioner av Home Assistant **Inställningar → Verktyg → Åtgärder**): välj rutten i listan, växla till YAML-läge och kopiera det `config_entry_id` som står där.

## Ett morgonmeddelande när pendlingen är långsam

En live-rutts sensor **Restid** gör den vanliga frågan till en automation: en gång på vardagsmorgonen, när vägen till jobbet är långsammare än den borde vara, skickas tiden och vad som står i vägen.

```yaml
automation:
  - alias: "Långsam pendling i morse"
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
