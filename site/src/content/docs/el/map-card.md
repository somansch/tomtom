---
title: "Η κάρτα χάρτη του Home Assistant"
description: "Εμφάνιση των αναφορών μιας καταχώρισης στην κάρτα χάρτη του ίδιου του Home Assistant."
---

Ό,τι αναφέρει μια καταχώριση είναι μια οντότητα `geo_location`, οπότε εμφανίζεται απευθείας στην [κάρτα χάρτη](https://www.home-assistant.io/dashboards/map/). Κάθε καταχώριση παίρνει δική της πηγή, `tomtom_<entry>`, όπου `<entry>` είναι το εμφανιζόμενο όνομα με πεζά και σε μορφή slug.

```yaml
type: map
geo_location_sources:
  - tomtom_commute
entities:
  - zone.home
```

Ο χάρτης του ίδιου του Home Assistant σχεδιάζει κάθε δείκτη με τα αρχικά του ονόματος· η [κάρτα TomTom](../card/) τα αντικαθιστά με το σύμβολο του είδους. Το `label_mode: attribute` της κάρτας χάρτη γράφει αντ' αυτού ένα χαρακτηριστικό στον δείκτη - για παράδειγμα το `delay_minutes`.
