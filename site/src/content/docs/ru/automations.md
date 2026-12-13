---
title: "Собственные автоматизации"
description: "События, действие обновления и примеры для ваших собственных автоматизаций."
---

Каждое сообщение — это и обычное событие, и обычный объект `geo_location`.

## Новые сообщения в любом месте записи

Каждая запись создаёт событие **`tomtom_new_report`** в тот момент, когда обнаружено действительно новое сообщение — при опросе или при обновлении по требованию через `tomtom.refresh`. Никогда для сообщения, уже известного по прежнему опросу, и никогда сразу после запуска Home Assistant.

```yaml
automation:
  - alias: "Пробка или ДТП на пути на работу"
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

Данные события содержат `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` и `distance_unit`. Оставьте блок `conditions`: без него большая область будет уведомлять вас о каждых обнаруженных дорожных работах.

## Маршрут изменился

Живой маршрут создаёт событие **`tomtom_route_changed`**, когда самым быстрым становится другой путь, — с `config_entry_id`, `area`, `distance`, `duration` и `delay`. Первый маршрут после запуска не считается: это лишь начало наблюдения.

## Обновление по требованию для пути на работу

Интервал обновления **0** отключает автоматический опрос. Тогда запись обновляется только действием **`tomtom.refresh`** — **Обновить** в интерфейсе, — которое за один проход запрашивает маршрут и сообщения и возвращает сообщения в `reports`, каждое с `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` и `longitude`.

```yaml
automation:
  - alias: "Отправить путь на работу при выходе из дома"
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

Чтобы узнать `YOUR_ROUTE_CONFIG_ENTRY_ID`, один раз соберите действие в разделе **Панель разработчика → Действия** (в новых версиях Home Assistant — **Настройки → Инструментарий → Действия**): выберите маршрут в списке, переключитесь в режим YAML и скопируйте подставленный `config_entry_id`.

## Утреннее сообщение, когда путь на работу медленный

Сенсор **Время в пути** живого маршрута превращает привычный вопрос в автоматизацию: один раз утром буднего дня, когда путь на работу медленнее, чем должен быть, отправить время и то, что мешает на дороге.

```yaml
automation:
  - alias: "Сегодня утром путь на работу медленный"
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
