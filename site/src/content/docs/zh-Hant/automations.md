---
title: "你自己的自動化"
description: "事件、重新整理操作，以及供你建立自動化的範例。"
---

每則通報既是普通的事件，也是普通的 `geo_location` 實體。

## 項目中任何地方的新通報

每個項目在偵測到真正的新通報時，會立即觸發 **`tomtom_new_report`** 事件——不論是在輪詢時，或在隨需執行的 `tomtom.refresh` 時。先前輪詢已知的通報絕不會觸發，Home Assistant 剛啟動後也不會。

```yaml
automation:
  - alias: "通勤路線上的塞車或事故"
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

事件資料包含 `config_entry_id`、`area`、`id`、`type`、`type_name`、`summary`、`description`、`road`、`roads`、`from`、`to`、`length`、`delay`、`delay_minutes`、`magnitude`、`latitude`、`longitude`、`distance` 與 `distance_unit`。請保留 `conditions` 區塊：沒有它，大範圍的項目會為發現的每處道路施工通知你。

## 路線已變更

當最快的走法變成另一條時，即時路線會觸發 **`tomtom_route_changed`** ——帶有 `config_entry_id`、`area`、`distance`、`duration` 與 `delay`。每次啟動後的第一條路線不算：那只是開始掌握路線而已。

## 隨需重新整理通勤路線

將更新間隔設為 **0** 會關閉自動輪詢。此時項目只透過 **`tomtom.refresh`** 操作更新——在介面中為 **重新整理** ——它會一次取得路線與通報，並在 `reports` 下回傳通報，各自帶有 `id`、`type`、`summary`、`description`、`road`、`from`、`to`、`delay_minutes`、`latitude` 與 `longitude`。

```yaml
automation:
  - alias: "出門時傳送通勤路況"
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

要找到 `YOUR_ROUTE_CONFIG_ENTRY_ID`，請在 **開發工具 → 操作**（較新版本的 Home Assistant 為 **設定 → 工具 → 操作**）中建立一次該操作：從下拉選單選擇路線，切換到 YAML 模式，並複製解析出的 `config_entry_id`。

## 通勤較慢時的早晨訊息

即時路線的 **行車時間** 感測器可將常見的問題變成自動化：平日早晨一次，當上班的路比平常慢時，送出所需時間與路上的阻礙。

```yaml
automation:
  - alias: "今天早上通勤較慢"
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
