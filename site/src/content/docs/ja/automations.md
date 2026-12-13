---
title: "独自のオートメーション"
description: "イベント、更新アクション、そして独自のオートメーションの例。"
---

すべての報告は、普通のイベントであると同時に、普通の `geo_location` エンティティでもあります。

## エントリ内のどこかに新しい報告があったとき

すべてのエントリは、本当に新しい報告が見つかった瞬間に **`tomtom_new_report`** イベントを発火します。定期取得のときも、必要に応じて実行する `tomtom.refresh` のときも同じです。以前の取得ですでに知られている報告では発火せず、Home Assistantの起動直後にも発火しません。

```yaml
automation:
  - alias: "通勤ルートの渋滞または事故"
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

イベントデータには `config_entry_id`、`area`、`id`、`type`、`type_name`、`summary`、`description`、`road`、`roads`、`from`、`to`、`length`、`delay`、`delay_minutes`、`magnitude`、`latitude`、`longitude`、`distance`、`distance_unit` が含まれます。`conditions` ブロックは残してください。これがないと、広いエリアでは見つかった道路工事のたびに通知が届きます。

## ルートが変わったとき

ライブルートは、最速の道が別の道に変わると **`tomtom_route_changed`** を発火します。`config_entry_id`、`area`、`distance`、`duration`、`delay` が付きます。起動後の最初のルートは数えません。それは最初に知っただけのことだからです。

## 通勤ルートを必要なときに更新する

更新間隔を **0** にすると自動取得がオフになります。エントリは **`tomtom.refresh`** アクション（UIでは **更新**）でのみ更新されます。このアクションはルートと報告を一度に取得し、報告を `reports` で返します。各報告には `id`、`type`、`summary`、`description`、`road`、`from`、`to`、`delay_minutes`、`latitude`、`longitude` が含まれます。

```yaml
automation:
  - alias: "家を出るときに通勤状況を送る"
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

`YOUR_ROUTE_CONFIG_ENTRY_ID` を調べるには、 **開発者ツール → アクション** （新しいバージョンのHome Assistantでは **設定 → ツール → アクション** ）でアクションを一度作成します。ドロップダウンからルートを選び、YAMLモードに切り替えて、入力された `config_entry_id` をコピーしてください。

## 通勤が遅い朝のメッセージ

ライブルートの **所要時間** センサーを使えば、いつもの疑問をオートメーションにできます。平日の朝に一度、職場までの道がいつもより遅いときに、所要時間と途中にある障害を送ります。

```yaml
automation:
  - alias: "今朝は通勤に時間がかかる"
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
