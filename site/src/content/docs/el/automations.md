---
title: "Δικοί σας αυτοματισμοί"
description: "Τα συμβάντα, η ενέργεια ανανέωσης και παραδείγματα για δικούς σας αυτοματισμούς."
---

Κάθε αναφορά είναι και ένα απλό συμβάν και μια απλή οντότητα `geo_location`.

## Νέες αναφορές οπουδήποτε στην καταχώριση

Κάθε καταχώριση ενεργοποιεί ένα συμβάν **`tomtom_new_report`** τη στιγμή που εντοπίζεται μια πραγματικά νέα αναφορά - σε μια ανάκτηση, ή σε ένα `tomtom.refresh` κατ' απαίτηση. Ποτέ για μία που είναι ήδη γνωστή από προηγούμενη ανάκτηση, και ποτέ αμέσως μετά την εκκίνηση του Home Assistant.

```yaml
automation:
  - alias: "Μποτιλιάρισμα ή ατύχημα στην καθημερινή διαδρομή"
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

Τα δεδομένα του συμβάντος περιέχουν `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` και `distance_unit`. Κρατήστε το μπλοκ `conditions`: χωρίς αυτό, μια μεγάλη περιοχή σας ειδοποιεί για κάθε οδικό έργο που ανακαλύπτει.

## Η διαδρομή άλλαξε

Μια ζωντανή διαδρομή ενεργοποιεί το **`tomtom_route_changed`** όταν ο ταχύτερος δρόμος γίνει άλλος - με `config_entry_id`, `area`, `distance`, `duration` και `delay`. Η πρώτη διαδρομή μετά από κάθε εκκίνηση δεν μετρά: είναι μόνο το σημείο από όπου αρχίζει η γνώση.

## Ανανέωση κατ' απαίτηση για μια καθημερινή διαδρομή

Αν ορίσετε το διάστημα ενημέρωσης σε **0**, η αυτόματη ανάκτηση απενεργοποιείται. Η καταχώριση ανανεώνεται τότε μόνο μέσω της ενέργειας **`tomtom.refresh`** - **Ανανέωση** στο περιβάλλον χρήστη - που ανακτά τη διαδρομή και τις αναφορές με μία κίνηση και επιστρέφει τις αναφορές στο `reports`, την καθεμία με `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` και `longitude`.

```yaml
automation:
  - alias: "Αποστολή της καθημερινής διαδρομής κατά την αναχώρηση από το σπίτι"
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

Για να βρείτε το `YOUR_ROUTE_CONFIG_ENTRY_ID`, φτιάξτε την ενέργεια μία φορά στο **Εργαλεία προγραμματιστή → Ενέργειες** (σε νεότερες εκδόσεις του Home Assistant **Ρυθμίσεις → Εργαλεία → Ενέργειες**): επιλέξτε τη διαδρομή από τον επιλογέα, περάστε σε λειτουργία YAML και αντιγράψτε το `config_entry_id` που προκύπτει.

## Ένα πρωινό μήνυμα όταν η διαδρομή είναι αργή

Ο αισθητήρας **Χρόνος διαδρομής** μιας ζωντανής διαδρομής κάνει τη συνηθισμένη ερώτηση αυτοματισμό: μία φορά το πρωί κάθε εργάσιμης, όταν ο δρόμος προς τη δουλειά είναι πιο αργός από όσο θα έπρεπε, στέλνει τον χρόνο και τι εμποδίζει τον δρόμο.

```yaml
automation:
  - alias: "Αργή η καθημερινή διαδρομή σήμερα το πρωί"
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
