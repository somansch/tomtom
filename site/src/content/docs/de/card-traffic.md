---
title: "Verkehrsfluss"
description: "TomToms Verkehrsfluss auf der Landkarte der Karte: woher die Kacheln kommen, was sie kosten und wie sie gezeichnet werden."
---

**Verkehrsfluss anzeigen** unter dem Schalter für die Landkarte – standardmäßig an – legt TomToms Fluss-Kacheln über die Landkarte: jede Straße danach gefärbt, wie der Verkehr auf ihr fließt, von Grün über Gelb und Rot bis Dunkelrot. Die Kacheln laufen über die Integration – der Schlüssel erreicht den Browser nie – und werden von der Landkarte für den gezeigten Ausschnitt geholt, erneut, sobald die Abfrage des Eintrags da ist, sodass der Fluss so alt ist wie die Meldungen daneben; gar nicht, solange niemand hinsieht. Die Integration behält eine Kachel zwei Minuten, sodass sich zwei Karten mit demselben Ausschnitt einen Abruf teilen. Jede Kachel zählt bei dem Eintrag, den die Karte gerade zeigte – an seinem Sensor **Fluss-Kacheln diesen Monat** –, und an TomTom Allgemein; ein kostenloser Schlüssel hat davon 200.000 im Monat, und ein Dashboard, das den ganzen Tag offen ist, verbraucht ein paar hundert.

## Färbung und Knopf

**Layout → Karte** wählt die Färbung – TomToms Standard zeigt Stockungen dort, wo sich der Verkehr überhaupt bewegt; die anderen ergänzen die freien Straßen in Grün, zeigen die absolute Geschwindigkeit oder die Verzögerung – und wie deckend die Kacheln gezeichnet werden. Ist die Option an, blendet ein Knopf **Verkehr** neben dem Aktualisieren-Knopf – und einer unter dem Titel des Pop-ups im Minimalformat – den Fluss für den Moment ein oder aus, gefüllt, solange der Fluss zu sehen ist; **Knopf Verkehr anzeigen** unter **Allgemein** nimmt ihn weg und lässt den Fluss gezeichnet, und **Layout → Knopf Verkehr** stellt sein Symbol, seine Farben, seinen Hintergrund und seine Schrift ein, wie beim Aktualisieren-Knopf. Funktioniert mit beiden Karten-Engines von Home Assistant.
