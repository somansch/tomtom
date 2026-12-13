---
title: "Les teves automatitzacions"
description: "Els esdeveniments, l'acció d'actualitzar i exemples per a automatitzacions pròpies."
---

Cada incidència és alhora un esdeveniment normal i una entitat `geo_location` normal.

## Incidències noves en qualsevol lloc de l'entrada

Cada entrada dispara un esdeveniment **`tomtom_new_report`** en el moment que es detecta una incidència realment nova - en una consulta, o amb un `tomtom.refresh` a petició. Mai per a una que ja es coneixia d'una consulta anterior, ni just després que arrenqui Home Assistant.

```yaml
automation:
  - alias: "Embús o accident en el trajecte"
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

Les dades de l'esdeveniment contenen `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` i `distance_unit`. Conserva el bloc `conditions`: sense ell, una àrea gran t'avisa de totes les obres que descobreix.

## La ruta ha canviat

Una ruta en directe dispara **`tomtom_route_changed`** quan el camí més ràpid passa a ser un altre - amb `config_entry_id`, `area`, `distance`, `duration` i `delay`. La primera ruta després d'arrencar no compta: només és el punt de partida.

## Actualitzar a petició un trajecte diari

Posar l'interval d'actualització a **0** desactiva la consulta automàtica. L'entrada s'actualitza aleshores només amb l'acció **`tomtom.refresh`** - **Actualitza** a la interfície - que obté la ruta i les incidències d'una sola passada i retorna les incidències a `reports`, cadascuna amb `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` i `longitude`.

```yaml
automation:
  - alias: "Envia el trajecte en sortir de casa"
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

Per trobar `YOUR_ROUTE_CONFIG_ENTRY_ID`, construeix l'acció una vegada a **Eines per a desenvolupadors → Accions** (en versions més noves de Home Assistant **Configuració → Eines → Accions**): tria la ruta al desplegable, canvia al mode YAML i copia el `config_entry_id` resultant.

## Un missatge al matí quan el trajecte va lent

El sensor **Temps de viatge** d'una ruta en directe converteix la pregunta de cada dia en una automatització: una vegada cada matí feiner, quan el camí a la feina és més lent del que hauria de ser, envia el temps i què hi ha a la carretera.

```yaml
automation:
  - alias: "Trajecte lent aquest matí"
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
