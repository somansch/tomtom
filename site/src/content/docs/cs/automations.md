---
title: "Vlastní automatizace"
description: "Události, akce obnovení a příklady pro vaše vlastní automatizace."
---

Každé hlášení je zároveň obyčejná událost i obyčejná entita `geo_location`.

## Nová hlášení kdekoli v záznamu

Každý záznam vyvolá událost **`tomtom_new_report`** v okamžiku, kdy se zjistí skutečně nové hlášení – při dotazu nebo při vyžádaném `tomtom.refresh`. Nikdy pro hlášení známé už z dřívějšího dotazu a nikdy hned po spuštění Home Assistantu.

```yaml
automation:
  - alias: "Zácpa nebo nehoda na cestě do práce"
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

Data události obsahují `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` a `distance_unit`. Blok `conditions` ponechte: bez něj vás velká oblast upozorní na každé práce na silnici, které objeví.

## Trasa se změnila

Živá trasa vyvolá **`tomtom_route_changed`**, když se nejrychlejší cestou stane jiná – s `config_entry_id`, `area`, `distance`, `duration` a `delay`. První trasa po spuštění se nepočítá: tou se teprve začíná něco vědět.

## Obnovení na vyžádání pro cestu do práce

Nastavení intervalu aktualizace na **0** automatické dotazy vypne. Záznam se pak obnovuje jen akcí **`tomtom.refresh`** – v rozhraní **Obnovit** – která najednou načte trasu i hlášení a vrátí hlášení pod `reports`, každé s `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` a `longitude`.

```yaml
automation:
  - alias: "Poslat cestu do práce při odchodu z domova"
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

Chcete-li zjistit `YOUR_ROUTE_CONFIG_ENTRY_ID`, sestavte akci jednou v **Nástroje pro vývojáře → Akce** (v novějších verzích Home Assistantu **Nastavení → Nástroje → Akce**): vyberte trasu z rozbalovací nabídky, přepněte do režimu YAML a zkopírujte doplněné `config_entry_id`.

## Ranní zpráva, když cesta do práce vázne

Senzor **Doba jízdy** živé trasy udělá z obvyklé otázky automatizaci: jednou za všední ráno, když je cesta do práce pomalejší, než by měla být, pošle čas a to, co na silnici stojí v cestě.

```yaml
automation:
  - alias: "Cesta do práce dnes ráno vázne"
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
