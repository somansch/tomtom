---
title: "การทำงานอัตโนมัติของคุณเอง"
description: "เหตุการณ์ การดำเนินการรีเฟรช และตัวอย่างสำหรับการทำงานอัตโนมัติของคุณเอง"
---

ทุกรายงานเป็นทั้งเหตุการณ์ธรรมดาและเอนทิตี `geo_location` ธรรมดา

## รายงานใหม่ที่ใดก็ได้ในรายการ

ทุกรายการจะส่งเหตุการณ์ **`tomtom_new_report`** ทันทีที่ตรวจพบรายงานที่ใหม่จริง ไม่ว่าจากการดึงข้อมูลตามรอบหรือจาก `tomtom.refresh` ที่เรียกเอง จะไม่ส่งสำหรับรายงานที่รู้อยู่แล้วจากการดึงข้อมูลครั้งก่อน และไม่ส่งทันทีหลัง Home Assistant เริ่มทำงาน

```yaml
automation:
  - alias: "รถติดหรืออุบัติเหตุบนเส้นทางไปทำงาน"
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

ข้อมูลของเหตุการณ์ประกอบด้วย `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` และ `distance_unit` ควรเก็บบล็อก `conditions` ไว้: หากไม่มี พื้นที่ขนาดใหญ่จะแจ้งเตือนคุณทุกงานก่อสร้างถนนที่พบ

## เส้นทางเปลี่ยน

เส้นทางสดจะส่ง **`tomtom_route_changed`** เมื่อทางที่เร็วที่สุดเปลี่ยนเป็นอีกทางหนึ่ง พร้อม `config_entry_id`, `area`, `distance`, `duration` และ `delay` เส้นทางแรกหลังเริ่มทำงานไม่นับ: นั่นเป็นเพียงจุดเริ่มต้นของการรับรู้

## รีเฟรชตามต้องการสำหรับเส้นทางไปทำงาน

การตั้งช่วงอัปเดตเป็น **0** จะปิดการดึงข้อมูลอัตโนมัติ จากนั้นรายการจะรีเฟรชผ่านการดำเนินการ **`tomtom.refresh`** เท่านั้น ซึ่งในหน้าจอชื่อ **รีเฟรช** การดำเนินการนี้ดึงเส้นทางและรายงานในครั้งเดียว และคืนค่ารายงานไว้ใน `reports` แต่ละรายงานมี `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` และ `longitude`

```yaml
automation:
  - alias: "ส่งข้อมูลเส้นทางไปทำงานเมื่อออกจากบ้าน"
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

หากต้องการหา `YOUR_ROUTE_CONFIG_ENTRY_ID` ให้สร้างการดำเนินการนี้หนึ่งครั้งใน **Developer Tools → Actions** (ใน Home Assistant เวอร์ชันใหม่กว่าคือ **การตั้งค่า → Tools → Actions**): เลือกเส้นทางจากเมนูดรอปดาวน์ สลับเป็นโหมด YAML แล้วคัดลอก `config_entry_id` ที่ได้

## ข้อความตอนเช้าเมื่อเส้นทางไปทำงานช้า

เซ็นเซอร์ **เวลาเดินทาง** ของเส้นทางสดเปลี่ยนคำถามประจำวันให้เป็นการทำงานอัตโนมัติ: หนึ่งครั้งในเช้าวันทำงาน เมื่อทางไปทำงานช้ากว่าที่ควร ให้ส่งเวลาและสิ่งที่กีดขวางบนถนน

```yaml
automation:
  - alias: "เส้นทางไปทำงานช้าเช้านี้"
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
