---
title: "Sinu enda automatiseeringud"
description: "Sündmused, värskendamise toiming ja näited sinu enda automatiseeringute jaoks."
---

Iga teade on nii tavaline sündmus kui ka tavaline `geo_location` olem.

## Uued teated kõikjal kirje alal

Iga kirje käivitab sündmuse **`tomtom_new_report`** hetkel, kui avastatakse tõesti uus teade – uuendusel või nõudmisel käivitatud toiminguga `tomtom.refresh`. Mitte kunagi varasemast uuendusest juba tuntud teate puhul ja mitte kunagi kohe pärast Home Assistanti käivitumist.

```yaml
automation:
  - alias: "Ummik või liiklusõnnetus tööteel"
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

Sündmuse andmetes on `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` ja `distance_unit`. Jäta plokk `conditions` alles: ilma selleta teavitab suur ala sind igast teetööst, mille see leiab.

## Marsruut muutus

Reaalajas marsruut käivitab sündmuse **`tomtom_route_changed`**, kui kiireimaks teeks saab mõni teine – andmetega `config_entry_id`, `area`, `distance`, `duration` ja `delay`. Käivituse esimene marsruut ei loe: see on alles teadmise algus.

## Töötee värskendamine nõudmisel

Kui uuendusintervall on **0**, on automaatne uuendamine välja lülitatud. Kirjet värskendatakse siis ainult toiminguga **`tomtom.refresh`** – kasutajaliideses **Värskenda** –, mis toob marsruudi ja teated ühe korraga ning tagastab teated väljal `reports`, igaühel `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` ja `longitude`.

```yaml
automation:
  - alias: "Saada töötee kodust lahkudes"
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

Et leida `YOUR_ROUTE_CONFIG_ENTRY_ID`, koosta toiming üks kord jaotises **Arendaja tööriistad → Toimingud** (Home Assistanti uuemates versioonides **Seaded → Tööriistad → Toimingud**): vali rippmenüüst marsruut, lülitu YAML-režiimi ja kopeeri sealt `config_entry_id`.

## Hommikune sõnum, kui töötee on aeglane

Reaalajas marsruudi andur **Sõiduaeg** teeb tavalisest küsimusest automatiseeringu: üks kord tööpäeva hommikul, kui tee tööle on aeglasem, kui peaks, saada aeg ja see, mis teel ees seisab.

```yaml
automation:
  - alias: "Töötee on täna hommikul aeglane"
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
