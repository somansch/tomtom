---
title: "Vlastné automatizácie"
description: "Udalosti, akcia obnovenia a príklady pre vaše vlastné automatizácie."
---

Každé hlásenie je obyčajná udalosť aj obyčajná entita `geo_location`.

## Nové hlásenia kdekoľvek v zázname

Každý záznam vyvolá udalosť **`tomtom_new_report`** vo chvíli, keď sa zistí naozaj nové hlásenie - pri dopyte alebo pri `tomtom.refresh` na požiadanie. Nikdy pre hlásenie známe už z predchádzajúceho dopytu a nikdy hneď po štarte Home Assistant.

```yaml
automation:
  - alias: "Zápcha alebo nehoda na ceste do práce"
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

Údaje udalosti obsahujú `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` a `distance_unit`. Blok `conditions` ponechajte: bez neho vás veľká oblasť upozorní na každú prácu na ceste, ktorú objaví.

## Trasa sa zmenila

Živá trasa vyvolá **`tomtom_route_changed`**, keď sa najrýchlejšou stane iná cesta - s `config_entry_id`, `area`, `distance`, `duration` a `delay`. Prvá trasa po spustení sa nepočíta: to je len začiatok poznania.

## Obnovenie na požiadanie pre cestu do práce

Nastavenie intervalu aktualizácie na **0** vypne automatické dopyty. Záznam sa potom obnovuje len cez akciu **`tomtom.refresh`** - v rozhraní **Obnoviť** - ktorá v jednom prechode načíta trasu aj hlásenia a vráti hlásenia v `reports`, každé s `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` a `longitude`.

```yaml
automation:
  - alias: "Poslať cestu do práce pri odchode z domu"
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

Ak chcete zistiť `YOUR_ROUTE_CONFIG_ENTRY_ID`, zostavte akciu raz v **Nástroje pre vývojárov → Akcie** (v novších verziách Home Assistant **Nastavenia → Nástroje → Akcie**): vyberte trasu z rozbaľovacieho zoznamu, prepnite do režimu YAML a skopírujte doplnené `config_entry_id`.

## Ranná správa, keď je cesta do práce pomalá

Senzor **Čas jazdy** živej trasy urobí z obvyklej otázky automatizáciu: raz za ráno pracovného dňa, keď je cesta do práce pomalšia, než by mala byť, pošle čas a to, čo na ceste prekáža.

```yaml
automation:
  - alias: "Cesta do práce je dnes ráno pomalá"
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
