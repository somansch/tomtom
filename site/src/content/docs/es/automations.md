---
title: "Tus propias automatizaciones"
description: "Los eventos, la acción de actualizar y ejemplos para tus propias automatizaciones."
---

Cada incidencia es a la vez un evento normal y una entidad `geo_location` normal.

## Incidencias nuevas en cualquier parte de la entrada

Cada entrada lanza un evento **`tomtom_new_report`** en el momento en que se detecta una incidencia realmente nueva, en una consulta o en un `tomtom.refresh` a petición. Nunca para una ya conocida de una consulta anterior, y nunca justo después de arrancar Home Assistant.

```yaml
automation:
  - alias: "Atasco o accidente en el trayecto"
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

Los datos del evento contienen `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` y `distance_unit`. Conserva el bloque `conditions`: sin él, un área grande te avisa de cada obra que descubre.

## La ruta ha cambiado

Una ruta en directo lanza **`tomtom_route_changed`** cuando el camino más rápido pasa a ser otro, con `config_entry_id`, `area`, `distance`, `duration` y `delay`. La primera ruta tras un arranque no cuenta: entonces es cuando se empieza a conocer.

## Actualizar a petición para un trayecto diario

Con el intervalo de actualización en **0** se desactiva la consulta automática. La entrada se actualiza entonces solo mediante la acción **`tomtom.refresh`** (**Actualizar** en la interfaz), que obtiene la ruta y las incidencias de una vez y devuelve las incidencias en `reports`, cada una con `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` y `longitude`.

```yaml
automation:
  - alias: "Enviar el trayecto al salir de casa"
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

Para encontrar `YOUR_ROUTE_CONFIG_ENTRY_ID`, crea la acción una vez en **Herramientas para desarrolladores → Acciones** (en versiones más recientes de Home Assistant, **Configuración → Herramientas → Acciones**): elige la ruta en el desplegable, cambia al modo YAML y copia el `config_entry_id` resultante.

## Un mensaje por la mañana cuando el trayecto va lento

El sensor **Tiempo de viaje** de una ruta en directo convierte la pregunta de siempre en una automatización: una vez por la mañana entre semana, cuando el camino al trabajo va más lento de lo que debería, envía el tiempo y lo que hay en la carretera.

```yaml
automation:
  - alias: "Trayecto lento esta mañana"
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
