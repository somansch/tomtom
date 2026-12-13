---
title: "Dine egne automatiseringer"
description: "Hændelserne, opdateringshandlingen og eksempler på dine egne automatiseringer."
---

Hver melding er både en almindelig hændelse og en almindelig `geo_location`-entitet.

## Nye meldinger hvor som helst i posten

Hver post udløser en **`tomtom_new_report`**-hændelse i det øjeblik, en virkelig ny melding opdages - ved en forespørgsel eller ved en `tomtom.refresh` efter behov. Aldrig for en, der allerede er kendt fra en tidligere forespørgsel, og aldrig lige efter at Home Assistant er startet.

```yaml
automation:
  - alias: "Kø eller uheld på pendlerturen"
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

Hændelsens data rummer `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` og `distance_unit`. Behold blokken `conditions`: uden den giver et stort område dig besked om hvert eneste vejarbejde, det finder.

## Ruten er ændret

En live rute udløser **`tomtom_route_changed`**, når den hurtigste vej bliver en anden - med `config_entry_id`, `area`, `distance`, `duration` og `delay`. Den første rute efter en start tæller ikke: den er kun begyndelsen på at vide noget.

## Opdatering efter behov til en pendlertur

Sættes opdateringsintervallet til **0**, slås automatiske forespørgsler fra. Posten opdateres så kun gennem handlingen **`tomtom.refresh`** - **Opdatér** i brugerfladen - som henter ruten og meldingerne i ét hug og returnerer meldingerne under `reports`, hver med `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` og `longitude`.

```yaml
automation:
  - alias: "Send pendlerturen, når jeg tager hjemmefra"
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

For at finde `YOUR_ROUTE_CONFIG_ENTRY_ID` bygger du handlingen én gang under **Udviklerværktøjer → Handlinger** (i nyere versioner af Home Assistant **Indstillinger → Værktøjer → Handlinger**): vælg ruten i rullemenuen, skift til YAML-tilstand, og kopiér det `config_entry_id`, der står der.

## En morgenbesked, når pendlerturen er langsom

Sensoren **Rejsetid** på en live rute gør det sædvanlige spørgsmål til en automatisering: én gang om morgenen på hverdage, når vejen til arbejde er langsommere, end den burde være, sendes tiden og det, der spærrer på vejen.

```yaml
automation:
  - alias: "Pendlerturen er langsom i dag"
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
