---
title: "Der API-Schlüssel"
description: "Wie du einen kostenlosen TomTom-API-Schlüssel bekommst, wo er gespeichert wird und was TomTom zu sehen bekommt."
---

Alles hier kommt von TomTom, und das braucht einen API-Schlüssel. Er ist kostenlos, und ein Zahlungsmittel wird nicht verlangt:

1. Registriere dich auf [developer.tomtom.com](https://developer.tomtom.com/).
2. Direkt danach steht unter **API & SDK Keys** im Dashboard schon ein Schlüssel, *My First API key*, mit allen APIs freigeschaltet. Kopiere ihn.
3. Füge ihn bei der Einrichtung des ersten Eintrags ein. Er liegt in Home Assistants eigenem privatem Speicher, nie in einem Eintrag, und gilt für jeden Eintrag dieser Installation. **Konfigurieren** am Eintrag **TomTom Einstellungen** ersetzt ihn für alle.

## Was TomTom zu sehen bekommt

Das, worum es in einem Eintrag geht, und sonst nichts: die Box, die ein Bereich oder ein Tracker absucht, Start, Ziel und Zwischenpunkte einer Route und eine Adresse so, wie du sie getippt hast. Die Heimatposition deines Home Assistant wird nie gesendet – die Prüfung des Schlüssels fragt nach einem festen Punkt in Amsterdam, und eine Adresse wird gesucht, ohne Orte in deiner Nähe zu bevorzugen; bei einer Straße, die es in zwei Orten gibt, gehört der Ort also dazu.
