---
title: "Your own automations"
description: "The events, the refresh action and examples for automations of your own."
---

Every report is both a plain event and a plain `geo_location` entity.

## New reports anywhere in the entry

Every entry fires a **`tomtom_new_report`** event the moment a genuinely new report is detected - on a poll, or on an on-demand `tomtom.refresh`. Never for one already known from an earlier poll, and never right after Home Assistant starts.

```yaml
automation:
  - alias: "Jam or accident on the commute"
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

The event data holds `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` and `distance_unit`. Keep the `conditions` block: without it a large area notifies you about every roadwork it discovers.

## The route changed

A live route fires **`tomtom_route_changed`** when the fastest way becomes a different one - with `config_entry_id`, `area`, `distance`, `duration` and `delay`. The first route of a run does not count: that is only the start of knowing.

## On-demand refresh for a commute

Setting the update interval to **0** switches automatic polling off. The entry then refreshes only through the **`tomtom.refresh`** action - **Refresh** in the UI - which fetches the route and the reports in one pass and returns the reports under `reports`, each with `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` and `longitude`.

```yaml
automation:
  - alias: "Send the commute when leaving home"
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

To find `YOUR_ROUTE_CONFIG_ENTRY_ID`, build the action once in **Developer Tools → Actions** (in newer versions of Home Assistant **Settings → Tools → Actions**): pick the route from the dropdown, switch to YAML mode and copy the resolved `config_entry_id`.

## A morning message when the commute is slow

A live route's **Travel time** sensor makes the usual question an automation: once a weekday morning, when the way to work is slower than it should be, send the time and what stands in the road.

```yaml
automation:
  - alias: "Commute slow this morning"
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
