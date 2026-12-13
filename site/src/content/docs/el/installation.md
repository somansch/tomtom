---
title: "Εγκατάσταση"
description: "Εγκατάσταση της ενσωμάτωσης TomTom μέσω του Marketplace (HACS) ή χειροκίνητα."
---

Χρειάζεται Home Assistant **2024.12** ή νεότερο και ένα δωρεάν [κλειδί API της TomTom](../api-key/).

## Τι παίρνετε

Τρία πράγματα, σε μία λήψη:

- Την ίδια την **ενσωμάτωση**.
- Την **[κάρτα TomTom](../card/)**. Τη σερβίρει η ενσωμάτωση και τη δίνει σε κάθε ταμπλό, οπότε δεν υπάρχει αρχείο να αντιγράψετε στο `www` ούτε πόρος να καταχωρίσετε.
  Μετά την πρώτη εγκατάσταση, φορτώστε μία φορά τη σελίδα του ταμπλό - μια σελίδα που είναι ήδη ανοιχτή δεν έχει ακόμη τίποτα από την κάρτα. Από εκεί και πέρα μια ενημέρωση φτάνει μόνη της σε κάθε ανοιχτή σελίδα: μετά την επανεκκίνηση του Home Assistant, η κάρτα ελέγχει ποια έκδοση σερβίρεται και παίρνει επιτόπου τη νέα, χωρίς επαναφόρτωση και χωρίς κρυφή μνήμη για καθάρισμα.
- Το **[υπόδειγμα Report Alerts](../blueprint/)**, που τοποθετείται στο `config/blueprints/automation/tomtom/` κατά την εκκίνηση.

## Marketplace (HACS)

Ο προτεινόμενος τρόπος. Το TomTom βρίσκεται στην προεπιλεγμένη λίστα του Marketplace - του καταστήματος που περιλαμβάνει το Home Assistant 2026.11, ή του HACS σε παλαιότερες εκδόσεις - οπότε δεν χρειάζεται να προσθέσετε αποθετήριο:

[![Άνοιγμα του αποθετηρίου Marketplace στο My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Κάντε κλικ στο παραπάνω κουμπί, ή ανοίξτε το Marketplace (HACS) στο Home Assistant και αναζητήστε το «TomTom»
2. Κάντε κλικ στο **Λήψη**

## Χειροκίνητα

Κατεβάστε το `tomtom.zip` από την [τελευταία έκδοση](https://github.com/somansch/tomtom/releases/latest) και αποσυμπιέστε το στο `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
