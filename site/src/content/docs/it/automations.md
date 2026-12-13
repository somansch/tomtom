---
title: "Le tue automazioni"
description: "Gli eventi, l'azione di aggiornamento ed esempi per le tue automazioni."
---

Ogni segnalazione è sia un semplice evento sia una semplice entità `geo_location`.

## Nuove segnalazioni ovunque nella voce

Ogni voce genera un evento **`tomtom_new_report`** nel momento in cui viene rilevata una segnalazione davvero nuova - a un'interrogazione, o a un `tomtom.refresh` su richiesta. Mai per una già nota da un'interrogazione precedente, e mai subito dopo l'avvio di Home Assistant.

```yaml
automation:
  - alias: "Coda o incidente sul tragitto"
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

I dati dell'evento contengono `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` e `distance_unit`. Mantieni il blocco `conditions`: senza di esso un'area grande ti avvisa di ogni cantiere che scopre.

## Il percorso è cambiato

Un percorso live genera **`tomtom_route_changed`** quando la strada più veloce diventa un'altra - con `config_entry_id`, `area`, `distance`, `duration` e `delay`. Il primo percorso dopo un avvio non conta: è solo il punto da cui si comincia a sapere.

## Aggiornamento su richiesta per un tragitto

Impostare l'intervallo di aggiornamento su **0** disattiva l'interrogazione automatica. La voce si aggiorna allora solo tramite l'azione **`tomtom.refresh`** - **Aggiorna** nell'interfaccia - che recupera il percorso e le segnalazioni in un solo passaggio e restituisce le segnalazioni in `reports`, ognuna con `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` e `longitude`.

```yaml
automation:
  - alias: "Invia il tragitto quando si esce di casa"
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

Per trovare `YOUR_ROUTE_CONFIG_ENTRY_ID`, componi una volta l'azione in **Strumenti per sviluppatori → Azioni** (nelle versioni più recenti di Home Assistant **Impostazioni → Strumenti → Azioni**): scegli il percorso dal menu a tendina, passa alla modalità YAML e copia il `config_entry_id` risolto.

## Un messaggio al mattino quando il tragitto è lento

Il sensore **Tempo di percorrenza** di un percorso live trasforma la solita domanda in un'automazione: una volta per mattina nei giorni feriali, quando andare al lavoro richiede più tempo del dovuto, invia il tempo e ciò che c'è sulla strada.

```yaml
automation:
  - alias: "Tragitto lento stamattina"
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
