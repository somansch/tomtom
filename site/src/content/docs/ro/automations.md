---
title: "Propriile tale automatizări"
description: "Evenimentele, acțiunea de reîmprospătare și exemple pentru propriile automatizări."
---

Fiecare raport este atât un eveniment obișnuit, cât și o entitate `geo_location` obișnuită.

## Rapoarte noi oriunde în intrare

Fiecare intrare declanșează un eveniment **`tomtom_new_report`** în clipa în care este detectat un raport cu adevărat nou - la o interogare sau la un `tomtom.refresh` la cerere. Niciodată pentru unul deja cunoscut dintr-o interogare anterioară și niciodată imediat după pornirea Home Assistant.

```yaml
automation:
  - alias: "Ambuteiaj sau accident pe navetă"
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

Datele evenimentului conțin `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` și `distance_unit`. Păstrează blocul `conditions`: fără el, o zonă mare te notifică despre toate lucrările pe care le descoperă.

## Ruta s-a schimbat

O rută live declanșează **`tomtom_route_changed`** când drumul cel mai rapid devine altul - cu `config_entry_id`, `area`, `distance`, `duration` și `delay`. Prima rută de după o pornire nu contează: abia de acolo există ceva de comparat.

## Reîmprospătare la cerere pentru o navetă

Intervalul de actualizare setat la **0** oprește interogarea automată. Intrarea se actualizează atunci doar prin acțiunea **`tomtom.refresh`** - **Reîmprospătare** în interfață - care preia ruta și rapoartele dintr-o singură trecere și returnează rapoartele sub `reports`, fiecare cu `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` și `longitude`.

```yaml
automation:
  - alias: "Trimite naveta la plecarea de acasă"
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

Pentru a găsi `YOUR_ROUTE_CONFIG_ENTRY_ID`, construiește acțiunea o dată în **Instrumente pentru dezvoltatori → Actions** (în versiunile mai noi de Home Assistant **Configurare → Instrumente → Actions**): alege ruta din lista derulantă, treci în modul YAML și copiază valoarea `config_entry_id` completată acolo.

## Un mesaj de dimineață când naveta e lentă

Senzorul **Timp de călătorie** al unei rute live transformă întrebarea obișnuită într-o automatizare: o dată în dimineața unei zile lucrătoare, când drumul spre serviciu este mai lent decât ar trebui, trimite timpul și ce stă în cale.

```yaml
automation:
  - alias: "Navetă lentă în această dimineață"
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
