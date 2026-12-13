---
title: "Vos propres automatisations"
description: "Les événements, l'action d'actualisation et des exemples pour vos propres automatisations."
---

Chaque signalement est à la fois un simple événement et une simple entité `geo_location`.

## Nouveaux signalements n'importe où dans l'entrée

Chaque entrée déclenche un événement **`tomtom_new_report`** dès qu'un signalement réellement nouveau est détecté - lors d'une interrogation, ou d'un `tomtom.refresh` à la demande. Jamais pour un signalement déjà connu d'une interrogation précédente, et jamais juste après le démarrage de Home Assistant.

```yaml
automation:
  - alias: "Bouchon ou accident sur le trajet"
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

Les données de l'événement contiennent `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` et `distance_unit`. Gardez le bloc `conditions` : sans lui, un grand secteur vous notifie de tous les travaux qu'il découvre.

## L'itinéraire a changé

Un itinéraire en direct déclenche **`tomtom_route_changed`** quand le chemin le plus rapide devient un autre - avec `config_entry_id`, `area`, `distance`, `duration` et `delay`. Le premier itinéraire après un démarrage ne compte pas : c'est seulement le premier connu.

## Actualisation à la demande pour un trajet

Régler l'intervalle d'actualisation sur **0** désactive l'interrogation automatique. L'entrée ne s'actualise alors que par l'action **`tomtom.refresh`** - **Actualiser** dans l'interface - qui récupère l'itinéraire et les signalements en un seul passage et renvoie les signalements sous `reports`, chacun avec `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` et `longitude`.

```yaml
automation:
  - alias: "Envoyer le trajet en quittant la maison"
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

Pour trouver `YOUR_ROUTE_CONFIG_ENTRY_ID`, construisez l'action une fois dans **Outils de développement → Actions** (dans les versions récentes de Home Assistant **Paramètres → Outils → Actions**) : choisissez l'itinéraire dans la liste déroulante, passez en mode YAML et copiez le `config_entry_id` obtenu.

## Un message le matin quand le trajet est lent

Le capteur **Temps de trajet** d'un itinéraire en direct fait de la question habituelle une automatisation : une fois par matin de semaine, quand le chemin du travail est plus lent qu'il ne devrait, envoyer le temps et ce qu'il y a sur la route.

```yaml
automation:
  - alias: "Trajet lent ce matin"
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
