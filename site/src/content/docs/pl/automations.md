---
title: "Własne automatyzacje"
description: "Zdarzenia, akcja odświeżania i przykłady własnych automatyzacji."
---

Każde zgłoszenie jest zarówno zwykłym zdarzeniem, jak i zwykłą encją `geo_location`.

## Nowe zgłoszenia gdziekolwiek we wpisie

Każdy wpis wywołuje zdarzenie **`tomtom_new_report`** w chwili wykrycia naprawdę nowego zgłoszenia – przy pobraniu lub przy `tomtom.refresh` na żądanie. Nigdy dla zgłoszenia znanego już z wcześniejszego pobrania i nigdy zaraz po starcie Home Assistant.

```yaml
automation:
  - alias: "Korek lub wypadek na dojeździe"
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

Dane zdarzenia zawierają `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` i `distance_unit`. Zachowaj blok `conditions`: bez niego duży obszar powiadamia cię o każdych robotach drogowych, które odkryje.

## Trasa się zmieniła

Trasa na żywo wywołuje **`tomtom_route_changed`**, gdy najszybszą drogą staje się inna – z `config_entry_id`, `area`, `distance`, `duration` i `delay`. Pierwsza trasa po uruchomieniu się nie liczy: to dopiero punkt wyjścia do porównań.

## Odświeżanie dojazdu na żądanie

Ustawienie interwału aktualizacji na **0** wyłącza automatyczne pobieranie. Wpis odświeża się wtedy tylko przez akcję **`tomtom.refresh`** – w interfejsie **Odśwież** – która pobiera trasę i zgłoszenia za jednym razem i zwraca zgłoszenia w `reports`, każde z `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` i `longitude`.

```yaml
automation:
  - alias: "Wyślij stan dojazdu przy wyjściu z domu"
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

Aby znaleźć `YOUR_ROUTE_CONFIG_ENTRY_ID`, zbuduj akcję raz w **Narzędzia deweloperskie → Akcje** (w nowszych wersjach Home Assistant **Ustawienia → Narzędzia → Akcje**): wybierz trasę z listy rozwijanej, przełącz na tryb YAML i skopiuj wstawiony `config_entry_id`.

## Poranna wiadomość, gdy dojazd trwa długo

Sensor **Czas przejazdu** trasy na żywo zamienia typowe pytanie w automatyzację: raz w poranek dnia roboczego, gdy droga do pracy trwa dłużej, niż powinna, wyślij czas i to, co stoi na drodze.

```yaml
automation:
  - alias: "Wolny dojazd dziś rano"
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
