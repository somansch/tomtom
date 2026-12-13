---
title: "Eigene Automationen"
description: "Die Ereignisse, die Aktion zum Aktualisieren und Beispiele für eigene Automationen."
---

Jede Meldung ist zugleich ein einfaches Ereignis und eine einfache `geo_location`-Entität.

## Neue Meldungen irgendwo im Eintrag

Jeder Eintrag löst ein Ereignis **`tomtom_new_report`** aus, sobald eine wirklich neue Meldung erkannt wird – bei einer Abfrage oder bei einem `tomtom.refresh` auf Abruf. Nie für eine, die schon aus einer früheren Abfrage bekannt ist, und nie direkt nach dem Start von Home Assistant.

```yaml
automation:
  - alias: "Stau oder Unfall auf dem Arbeitsweg"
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

Die Ereignisdaten enthalten `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` und `distance_unit`. Behalte den Block `conditions`: Ohne ihn benachrichtigt dich ein großer Bereich über jede Baustelle, die er entdeckt.

## Die Route hat sich geändert

Eine Live-Route löst **`tomtom_route_changed`** aus, wenn der schnellste Weg ein anderer wird – mit `config_entry_id`, `area`, `distance`, `duration` und `delay`. Die erste Route eines Laufs zählt nicht: Sie ist nur der Ausgangspunkt.

## Aktualisieren auf Abruf für einen Arbeitsweg

Das Aktualisierungsintervall auf **0** zu stellen, schaltet die automatische Abfrage aus. Der Eintrag aktualisiert sich dann nur über die Aktion **`tomtom.refresh`** – **Aktualisieren** in der Oberfläche –, die die Route und die Meldungen in einem Durchgang holt und die Meldungen unter `reports` zurückgibt, jede mit `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` und `longitude`.

```yaml
automation:
  - alias: "Den Arbeitsweg beim Verlassen des Hauses senden"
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

Um `YOUR_ROUTE_CONFIG_ENTRY_ID` zu finden, baue die Aktion einmal unter **Entwicklerwerkzeuge → Aktionen** (in neueren Versionen von Home Assistant **Einstellungen → Werkzeuge → Aktionen**): Wähle die Route im Auswahlfeld, wechsle in den YAML-Modus und kopiere die eingesetzte `config_entry_id`.

## Eine Nachricht am Morgen, wenn der Arbeitsweg langsam ist

Der Sensor **Fahrzeit** einer Live-Route macht aus der üblichen Frage eine Automation: einmal an einem Werktagmorgen, wenn der Weg zur Arbeit langsamer ist, als er sein sollte, die Zeit schicken und was im Weg steht.

```yaml
automation:
  - alias: "Arbeitsweg heute Morgen langsam"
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
