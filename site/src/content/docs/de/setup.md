---
title: "Einrichten"
description: "Die Integration hinzufügen, ihr erster Eintrag, die drei Suchmodi und der Eintrag TomTom Einstellungen."
---

Geh zu **Einstellungen → Geräte & Dienste**. Nutze **Integration hinzufügen** unten rechts und suche nach „TomTom“. Beim ersten Mal ist das die Einrichtung selbst: der [API-Schlüssel](../api-key/), dann der [Standard für neue Routen](#tomtom-einstellungen) – die Tage und Stunden, der Rückweg, die Meldungsarten und die optionalen Einstellungen, mit denen jede Route beginnt, alles später änderbar unter **TomTom Einstellungen → Konfigurieren** – und dann die Wahl: **Einrichtung abschließen** oder **Jetzt den ersten Bereich, Tracker oder die erste Route anlegen**.

Die Integration wird nur einmal hinzugefügt. Um Orte zu beobachten – zum Beispiel „Zuhause“ und „Arbeitsweg“ –, öffne die Kachel „TomTom“ und nutze dort **Eintrag hinzufügen**. Ein Eintrag je Bereich oder Route, jeder mit eigenen Entitäten.

## Die Suchmodi

Nachdem du den Eintrag benannt hast, wähle einen Suchmodus:

- **Bereich (Radius)** – der klassische Modus: ein Mittelpunkt plus ein Kreis mit einem Radius – siehe [Bereich und Gerätetracker](../area/).
- **Gerätetracker (Radius)** – derselbe Kreis, um einen Tracker statt um einen festen Punkt – siehe [Gerätetracker](../area/#gerätetracker-radius).
- **Route (Start/Ziel, live mit dem Verkehr)** – die Route, die TomTom aus Start, Ziel und optionalen Zwischenpunkten berechnet, bei jeder Abfrage neu – siehe [Route](../route/).

Der Schlüssel wurde bei der Einrichtung angegeben, deshalb fragt kein Eintrag danach; **Konfigurieren** am Eintrag **TomTom Einstellungen** ersetzt ihn.

## Einen Eintrag ändern

Jedes Feld lässt sich später ändern. Öffne **Einstellungen → Geräte & Dienste**, such den Eintrag und klicke auf **Konfigurieren**. Der Schlüssel wird an einer Stelle für alle Einträge geändert: **Konfigurieren** am Eintrag **TomTom Einstellungen**, den die Integration für sich selbst anlegt.

## TomTom Einstellungen

**⚙ TomTom Einstellungen** ist ein Eintrag, den die Einrichtung von selbst anlegt, vor jedem Bereich und jeder Route. Unter **Konfigurieren** stehen dort fünf Dinge:

- **Der API-Key**, für jeden Eintrag – siehe [Der API-Schlüssel](../api-key/).
- **Standard für neue Routen** – die Tage und Stunden, in denen eine Route aktuell gehalten wird, ob der Rückweg gleich mit angelegt wird, die Meldungsarten und die optionalen Einstellungen, mit denen jede neue Route beginnt, und die Entität, an der eine auf der Karte geplante Route startet.
- **Kontingent-Warnung** – siehe [Kontingent](../quota/).
- **Datenquellen** – siehe [Datenquellen](../data-sources/).
- **Entfernungseinheit** – Kilometer oder Meilen für alle Einträge zugleich, egal worin Home Assistant sonst misst: die Entfernungen der Meldungen, ihre `summary`, die Ereignisse und alles auf der Karte. **Einheit von Home Assistant** ist der Standard. Der Sensor **Routenlänge** hat eine eigene Einheit, die du in den Einstellungen der Entität änderst.

![Konfigurieren am Eintrag TomTom Einstellungen: den API-Key ändern, der Standard für neue Routen, die Kontingent-Warnung und die Datenquellen](../../../assets/docs/tomtom-config.png)
