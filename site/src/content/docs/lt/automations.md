---
title: "Jūsų pačių automatizavimai"
description: "Įvykiai, atnaujinimo veiksmas ir pavyzdžiai jūsų pačių automatizavimams."
---

Kiekvienas pranešimas yra ir paprastas įvykis, ir paprastas `geo_location` subjektas.

## Nauji pranešimai bet kurioje įrašo vietoje

Kiekvienas įrašas sukelia įvykį **`tomtom_new_report`** tą akimirką, kai aptinkamas tikrai naujas pranešimas – per atnaujinimą arba iškvietus `tomtom.refresh`. Niekada dėl pranešimo, jau žinomo iš ankstesnio atnaujinimo, ir niekada iškart po Home Assistant paleidimo.

```yaml
automation:
  - alias: "Spūstis arba avarija kasdieniame kelyje"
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

Įvykio duomenyse yra `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` ir `distance_unit`. Palikite bloką `conditions`: be jo didelė sritis praneš jums apie kiekvienus aptiktus kelio darbus.

## Maršrutas pasikeitė

Gyvas maršrutas sukelia **`tomtom_route_changed`**, kai greičiausiu tampa kitas kelias – su `config_entry_id`, `area`, `distance`, `duration` ir `delay`. Pirmas maršrutas po paleidimo neskaičiuojamas: tai tik žinojimo pradžia.

## Kasdienio kelio atnaujinimas pagal poreikį

Nustačius atnaujinimo intervalą **0**, automatinis atnaujinimas išjungiamas. Tada įrašas atnaujinamas tik veiksmu **`tomtom.refresh`** – sąsajoje **Atnaujinti** – kuris vienu kartu gauna maršrutą ir pranešimus ir grąžina pranešimus lauke `reports`, kiekvieną su `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` ir `longitude`.

```yaml
automation:
  - alias: "Išsiųsti kelią į darbą išvykstant iš namų"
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

Norėdami rasti `YOUR_ROUTE_CONFIG_ENTRY_ID`, vieną kartą sukurkite veiksmą skiltyje **Kūrėjo įrankiai → Veiksmai** (naujesnėse Home Assistant versijose **Nustatymai → Įrankiai → Veiksmai**): išskleidžiamajame sąraše pasirinkite maršrutą, perjunkite į YAML režimą ir nukopijuokite įrašytą `config_entry_id`.

## Rytinė žinutė, kai kelias į darbą lėtas

Gyvo maršruto jutiklis **Kelionės laikas** įprastą klausimą paverčia automatizavimu: kartą darbo dienos rytą, kai kelias į darbą lėtesnis, nei turėtų būti, išsiųsti laiką ir tai, kas trukdo kelyje.

```yaml
automation:
  - alias: "Šį rytą kelias į darbą lėtas"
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
