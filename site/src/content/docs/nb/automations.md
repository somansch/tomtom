---
title: "Dine egne automasjoner"
description: "Hendelsene, oppdateringshandlingen og eksempler på egne automasjoner."
---

Hver melding er både en vanlig hendelse og en vanlig `geo_location`-entitet.

## Nye meldinger hvor som helst i oppføringen

Hver oppføring utløser en **`tomtom_new_report`**-hendelse i det øyeblikket en virkelig ny melding oppdages – ved en henting eller ved en `tomtom.refresh` på forespørsel. Aldri for en som allerede er kjent fra en tidligere henting, og aldri rett etter at Home Assistant har startet.

```yaml
automation:
  - alias: "Kø eller ulykke på arbeidsveien"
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

Hendelsesdataene inneholder `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` og `distance_unit`. Behold `conditions`-blokken: uten den varsler et stort område deg om hvert veiarbeid det oppdager.

## Ruten er endret

En liverute utløser **`tomtom_route_changed`** når den raskeste veien blir en annen – med `config_entry_id`, `area`, `distance`, `duration` og `delay`. Den første ruten etter en oppstart teller ikke: da er den bare for første gang kjent.

## Oppdatering på forespørsel for en arbeidsvei

Settes oppdateringsintervallet til **0**, slås automatisk henting av. Oppføringen oppdateres da bare gjennom handlingen **`tomtom.refresh`** – **Oppdater** i brukergrensesnittet – som henter ruten og meldingene i én omgang og returnerer meldingene under `reports`, hver med `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` og `longitude`.

```yaml
automation:
  - alias: "Send arbeidsveien når du drar hjemmefra"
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

For å finne `YOUR_ROUTE_CONFIG_ENTRY_ID` bygger du handlingen én gang i **Utviklerverktøy → Handlinger** (i nyere versjoner av Home Assistant **Innstillinger → Verktøy → Handlinger**): velg ruten i nedtrekksmenyen, bytt til YAML-modus og kopier den `config_entry_id` som står der.

## En morgenmelding når arbeidsveien er treg

Sensoren **Reisetid** på en liverute gjør det vanlige spørsmålet til en automasjon: én gang på en hverdagsmorgen, når veien til jobb går tregere enn den burde, sendes tiden og det som står i veien.

```yaml
automation:
  - alias: "Arbeidsveien er treg i dag"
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
