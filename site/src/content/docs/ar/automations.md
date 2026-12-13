---
title: "أتمتتك الخاصة"
description: "الأحداث وإجراء التحديث وأمثلة لأتمتة خاصة بك."
---

كل بلاغ هو حدث عادي وكيان `geo_location` عادي في آن واحد.

## بلاغات جديدة في أي مكان من الإدخال

يُطلق كل إدخال الحدث **`tomtom_new_report`** لحظة اكتشاف بلاغ جديد فعلًا - عند استعلام، أو عند `tomtom.refresh` بطلب منك. ولا يُطلقه أبدًا لبلاغ معروف من استعلام سابق، ولا بعد بدء Home Assistant مباشرة.

```yaml
automation:
  - alias: "ازدحام أو حادث على الرحلة اليومية"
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

تحمل بيانات الحدث `config_entry_id` و`area` و`id` و`type` و`type_name` و`summary` و`description` و`road` و`roads` و`from` و`to` و`length` و`delay` و`delay_minutes` و`magnitude` و`latitude` و`longitude` و`distance` و`distance_unit`. أبقِ على كتلة `conditions`: فبدونها ينبّهك نطاق كبير إلى كل أشغال طرق يكتشفها.

## تغيّر المسار

يُطلق المسار المباشر الحدث **`tomtom_route_changed`** حين يصبح أسرع طريق طريقًا آخر - ومعه `config_entry_id` و`area` و`distance` و`duration` و`delay`. المسار الأول بعد كل تشغيل لا يُحتسب: فهو مجرد بداية المعرفة.

## تحديث عند الطلب لرحلة يومية

ضبط فاصل التحديث على **0** يوقف الاستعلام التلقائي. فلا يُحدَّث الإدخال حينها إلا عبر الإجراء **`tomtom.refresh`** - **تحديث** في الواجهة - الذي يجلب المسار والبلاغات دفعة واحدة ويعيد البلاغات تحت `reports`، ولكل منها `id` و`type` و`summary` و`description` و`road` و`from` و`to` و`delay_minutes` و`latitude` و`longitude`.

```yaml
automation:
  - alias: "إرسال حالة الرحلة اليومية عند مغادرة المنزل"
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

لتجد `YOUR_ROUTE_CONFIG_ENTRY_ID`، أنشئ الإجراء مرة واحدة في **أدوات المطور ← Actions** (وفي الإصدارات الأحدث من Home Assistant **إعدادات ← Tools ← Actions**): اختر المسار من القائمة المنسدلة، وانتقل إلى وضع YAML، وانسخ قيمة `config_entry_id` الناتجة.

## رسالة صباحية حين تكون الرحلة بطيئة

مستشعر **زمن الرحلة** للمسار المباشر يحوّل السؤال المعتاد إلى أتمتة: مرة واحدة صباح كل يوم عمل، حين يكون الطريق إلى العمل أبطأ مما ينبغي، أرسل الزمن وما يعترض الطريق.

```yaml
automation:
  - alias: "الرحلة اليومية بطيئة هذا الصباح"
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
