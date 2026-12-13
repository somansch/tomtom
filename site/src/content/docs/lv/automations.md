---
title: "Savas automatizācijas"
description: "Notikumi, atsvaidzināšanas darbība un piemēri savām automatizācijām."
---

Katrs ziņojums ir gan parasts notikums, gan parasta `geo_location` entītija.

## Jauni ziņojumi jebkur ierakstā

Katrs ieraksts izraisa notikumu **`tomtom_new_report`** brīdī, kad tiek konstatēts patiešām jauns ziņojums – vaicājumā vai ar `tomtom.refresh` pēc pieprasījuma. Nekad par tādu, kas jau zināms no agrāka vaicājuma, un nekad uzreiz pēc Home Assistant startēšanas.

```yaml
automation:
  - alias: "Sastrēgums vai avārija ikdienas ceļā"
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

Notikuma dati satur `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` un `distance_unit`. Paturi bloku `conditions`: bez tā liels apgabals tev paziņos par visiem ceļa darbiem, ko atklāj.

## Maršruts ir mainījies

Dzīvais maršruts izraisa **`tomtom_route_changed`**, kad ātrākais ceļš kļūst cits – ar `config_entry_id`, `area`, `distance`, `duration` un `delay`. Pirmais maršruts pēc startēšanas neskaitās: tas ir tikai sākumpunkts.

## Ikdienas ceļa atsvaidzināšana pēc pieprasījuma

Ja atjaunināšanas intervālu iestata uz **0**, automātiskie vaicājumi ir izslēgti. Tad ieraksts atsvaidzinās tikai ar darbību **`tomtom.refresh`** – saskarnē **Atsvaidzināt** –, kas vienā piegājienā ielādē maršrutu un ziņojumus un atgriež ziņojumus laukā `reports`, katru ar `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` un `longitude`.

```yaml
automation:
  - alias: "Nosūtīt ikdienas ceļu, izejot no mājām"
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

Lai atrastu `YOUR_ROUTE_CONFIG_ENTRY_ID`, vienreiz izveido darbību sadaļā **Izstrādātāja rīki → Actions** (jaunākās Home Assistant versijās **Konfigurācija → Rīki → Actions**): izvēlnē izvēlies maršrutu, pārslēdzies uz YAML režīmu un nokopē tur ierakstīto `config_entry_id`.

## Rīta ziņa, kad ikdienas ceļš ir lēns

Dzīvā maršruta sensors **Brauciena laiks** ierasto jautājumu padara par automatizāciju: vienreiz darbdienas rītā, kad ceļš uz darbu ir lēnāks, nekā tam vajadzētu būt, nosūti laiku un to, kas traucē uz ceļa.

```yaml
automation:
  - alias: "Ikdienas ceļš šorīt ir lēns"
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
