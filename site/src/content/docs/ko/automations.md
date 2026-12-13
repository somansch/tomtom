---
title: "직접 만드는 자동화"
description: "이벤트, 새로고침 액션, 그리고 직접 만드는 자동화의 예시."
---

모든 정보는 일반 이벤트이자 일반 `geo_location` 엔티티입니다.

## 항목 안 어디서든 생긴 새 정보

모든 항목은 정말 새로운 정보가 감지되는 순간 **`tomtom_new_report`** 이벤트를 발생시킵니다. 조회할 때도, 필요할 때 실행하는 `tomtom.refresh`에서도 그렇습니다. 이전 조회에서 이미 알려진 정보에는 발생하지 않으며, Home Assistant가 시작된 직후에도 발생하지 않습니다.

```yaml
automation:
  - alias: "출퇴근길의 정체 또는 사고"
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

이벤트 데이터에는 `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance`, `distance_unit`이 들어 있습니다. `conditions` 블록은 그대로 두세요. 이것이 없으면 넓은 지역에서는 발견되는 모든 도로 공사마다 알림이 옵니다.

## 경로가 바뀌었을 때

실시간 경로는 가장 빠른 길이 다른 길로 바뀌면 **`tomtom_route_changed`** 이벤트를 발생시킵니다. 이벤트에는 `config_entry_id`, `area`, `distance`, `duration`, `delay`가 들어 있습니다. 실행 후 첫 경로는 세지 않습니다. 그때 비로소 경로를 알게 된 것일 뿐이기 때문입니다.

## 출퇴근길을 필요할 때 새로고침

업데이트 간격을 **0**으로 하면 자동 조회가 꺼집니다. 그러면 항목은 **`tomtom.refresh`** 액션(화면에서는 **새로고침**)으로만 새로고침됩니다. 이 액션은 경로와 정보를 한 번에 가져오고, 정보를 `reports` 아래에 반환합니다. 각 정보에는 `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude`, `longitude`가 있습니다.

```yaml
automation:
  - alias: "집을 나설 때 출퇴근길 정보 보내기"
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

`YOUR_ROUTE_CONFIG_ENTRY_ID`를 찾으려면 **개발자 도구 → 액션**(최신 버전의 Home Assistant에서는 **설정 → 도구 → 액션**)에서 액션을 한 번 만들어 보세요. 선택 메뉴에서 경로를 고르고 YAML 모드로 전환한 뒤, 채워진 `config_entry_id`를 복사하면 됩니다.

## 출근길이 느릴 때 아침 메시지

실시간 경로의 **소요 시간** 센서가 있으면 흔한 질문을 자동화로 만들 수 있습니다. 평일 아침에 한 번, 출근길이 평소보다 느릴 때 소요 시간과 길을 막고 있는 것을 보냅니다.

```yaml
automation:
  - alias: "오늘 아침 출근길 지연"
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
