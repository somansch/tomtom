---
title: "אוטומציות משלך"
description: "האירועים, פעולת הרענון ודוגמאות לאוטומציות משלך."
---

כל דיווח הוא גם אירוע רגיל וגם ישות `geo_location` רגילה.

## דיווחים חדשים בכל מקום ברשומה

כל רשומה יורה אירוע **`tomtom_new_report`** ברגע שמזוהה דיווח חדש באמת - בתשאול, או ברענון לפי דרישה עם `tomtom.refresh`. אף פעם לא עבור דיווח שכבר מוכר מתשאול קודם, ואף פעם לא מיד אחרי ש-Home Assistant עולה.

```yaml
automation:
  - alias: "פקק או תאונה בדרך לעבודה"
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

נתוני האירוע מכילים את `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` ו-`distance_unit`. השאר את הבלוק `conditions`: בלעדיו אזור גדול מודיע לך על כל עבודות בכביש שהוא מגלה.

## המסלול השתנה

מסלול חי יורה **`tomtom_route_changed`** כשהדרך המהירה ביותר הופכת לאחרת - עם `config_entry_id`, `area`, `distance`, `duration` ו-`delay`. המסלול הראשון של הרצה לא נחשב: הוא רק תחילת הידיעה.

## רענון לפי דרישה לנסיעה לעבודה

קביעת מרווח העדכון ל-**0** מכבה את התשאול האוטומטי. הרשומה מתרעננת אז רק דרך הפעולה **`tomtom.refresh`** - **רענון** בממשק - שמביאה את המסלול ואת הדיווחים במעבר אחד ומחזירה את הדיווחים תחת `reports`, כל אחד עם `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` ו-`longitude`.

```yaml
automation:
  - alias: "שליחת מצב הדרך ביציאה מהבית"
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

כדי למצוא את `YOUR_ROUTE_CONFIG_ENTRY_ID`, בנה את הפעולה פעם אחת תחת **כלי פיתוח ← פעולות** (בגרסאות חדשות יותר של Home Assistant **הגדרות ← כלים ← פעולות**): בחר את המסלול מהתפריט הנפתח, עבור למצב YAML והעתק את ה-`config_entry_id` שנקבע.

## הודעת בוקר כשהדרך לעבודה איטית

החיישן **זמן נסיעה** של מסלול חי הופך את השאלה הרגילה לאוטומציה: פעם אחת בבוקר של יום חול, כשהדרך לעבודה איטית מהרגיל, שלח את הזמן ואת מה שעומד בדרך.

```yaml
automation:
  - alias: "הדרך לעבודה איטית הבוקר"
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
