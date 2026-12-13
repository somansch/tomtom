---
title: "Omat automaatiosi"
description: "Tapahtumat, päivitystoiminto ja esimerkkejä omiin automaatioihisi."
---

Jokainen ilmoitus on sekä tavallinen tapahtuma että tavallinen `geo_location`-entiteetti.

## Uudet ilmoitukset missä tahansa merkinnässä

Jokainen merkintä laukaisee tapahtuman **`tomtom_new_report`** heti, kun aidosti uusi ilmoitus havaitaan - haussa tai pyynnöstä suoritetussa toiminnossa `tomtom.refresh`. Ei koskaan ilmoituksesta, joka tunnetaan jo aiemmasta hausta, eikä koskaan heti Home Assistantin käynnistymisen jälkeen.

```yaml
automation:
  - alias: "Ruuhka tai onnettomuus työmatkalla"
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

Tapahtuman tiedoissa ovat `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` ja `distance_unit`. Säilytä lohko `conditions`: ilman sitä suuri alue viestittää sinulle jokaisesta löytämästään tietyöstä.

## Reitti muuttui

Live-reitti laukaisee tapahtuman **`tomtom_route_changed`**, kun nopein tie vaihtuu toiseksi - tietoinaan `config_entry_id`, `area`, `distance`, `duration` ja `delay`. Käynnistyksen jälkeistä ensimmäistä reittiä ei lasketa: silloin reitti vasta tulee tietoon.

## Työmatkan päivitys pyynnöstä

Kun päivitysväli on **0**, automaattinen haku on pois päältä. Merkintä päivittyy silloin vain toiminnolla **`tomtom.refresh`** - käyttöliittymässä **Päivitä** - joka hakee reitin ja ilmoitukset samalla kertaa ja palauttaa ilmoitukset kohdassa `reports`, kunkin tietoinaan `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` ja `longitude`.

```yaml
automation:
  - alias: "Lähetä työmatkan tilanne kotoa lähdettäessä"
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

Löydät arvon `YOUR_ROUTE_CONFIG_ENTRY_ID` rakentamalla toiminnon kerran kohdassa **Kehittäjätyökalut → Toiminnot** (Home Assistantin uudemmissa versioissa **Asetukset → Työkalut → Toiminnot**): valitse reitti pudotusvalikosta, vaihda YAML-tilaan ja kopioi valmis `config_entry_id`.

## Aamuviesti, kun työmatka on hidas

Live-reitin anturi **Matka-aika** tekee tavallisesta kysymyksestä automaation: lähetä kerran arkiaamussa, kun matka töihin on hitaampi kuin pitäisi, matka-aika ja se, mitä tiellä on esteenä.

```yaml
automation:
  - alias: "Työmatka hidas tänä aamuna"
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
