---
title: "Je eigen automatiseringen"
description: "De gebeurtenissen, de actie Vernieuwen en voorbeelden voor eigen automatiseringen."
---

Elke melding is zowel een gewone gebeurtenis als een gewone `geo_location`-entiteit.

## Nieuwe meldingen ergens in het item

Elk item stuurt een gebeurtenis **`tomtom_new_report`** zodra een werkelijk nieuwe melding wordt ontdekt - bij een opvraging, of bij een `tomtom.refresh` op verzoek. Nooit voor een die al van een eerdere opvraging bekend is, en nooit direct nadat Home Assistant is gestart.

```yaml
automation:
  - alias: "File of ongeval op de woon-werkrit"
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

De gegevens van de gebeurtenis bevatten `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` en `distance_unit`. Behoud het blok `conditions`: zonder dat stuurt een groot gebied je bericht over alle wegwerkzaamheden die het ontdekt.

## De route is veranderd

Een live route stuurt **`tomtom_route_changed`** als de snelste weg een andere wordt - met `config_entry_id`, `area`, `distance`, `duration` en `delay`. De eerste route na een start telt niet: dan begint het weten pas.

## Op verzoek vernieuwen voor een woon-werkrit

Zet je het update-interval op **0**, dan is automatisch opvragen uitgeschakeld. Het item wordt dan alleen nog vernieuwd via de actie **`tomtom.refresh`** - **Vernieuwen** in de interface - die de route en de meldingen in één keer ophaalt en de meldingen teruggeeft onder `reports`, elk met `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` en `longitude`.

```yaml
automation:
  - alias: "De woon-werkrit sturen bij vertrek van huis"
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

Om `YOUR_ROUTE_CONFIG_ENTRY_ID` te vinden, stel je de actie één keer samen onder **Ontwikkelhulpmiddelen → Acties** (in nieuwere versies van Home Assistant **Instellingen → Hulpmiddelen → Acties**): kies de route in de keuzelijst, schakel over naar de YAML-modus en kopieer de ingevulde `config_entry_id`.

## Een ochtendbericht als de woon-werkrit traag is

De sensor **Reistijd** van een live route maakt van de gebruikelijke vraag een automatisering: één keer per werkdagochtend, als de weg naar het werk trager is dan hij zou moeten zijn, de tijd sturen en wat er in de weg staat.

```yaml
automation:
  - alias: "Woon-werkrit traag vanochtend"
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
