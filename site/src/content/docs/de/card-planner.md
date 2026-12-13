---
title: "Eine Route planen"
description: "Der Planer auf der Karte: die Orte wählen, die Route mit ihrem Verkehr berechnen und sie als Eintrag speichern."
---

Die Karte berechnet eine Route an Ort und Stelle: Wähle die Orte, sieh dir den Weg mit seinem Verkehr und seinen Meldungen an und behalte ihn als Eintrag, wenn es sich lohnt.

## Die Orte

**+ Neue Route** am Ende der Bereichsauswahl öffnet darunter einen Planer: Start, beliebig viele Zwischenziele und das Ziel. Jeder Ort ist die Position einer Entität, eine Zone, die Kartenmitte oder eine Adresse mit Vorschlägen beim Tippen – von überall, nicht nur aus deinem eigenen Land, und nie nach der Position deines Zuhauses gewichtet. Tausche Start und Ziel, füge Zwischenziele hinzu oder entferne sie.

![Die Ortsauswahl des Planers: die Position einer Entität, eine Zone, die Kartenmitte oder eine Adresse](../../../assets/docs/tomtom-card-new-route.png)

## Berechnen

**Berechnen** zeichnet TomToms Route dieses Moments mit ihrem Verkehrsfluss – grün, wo der Verkehr frei fließt, gelb, orange oder rot, wo TomTom eine Verzögerung einstuft, grau, wo gesperrt ist – in einem orangen Rand, mit ihrer Fahrzeit und ihrer Verzögerung. Die Meldungen auf ihr treten an die Stelle der eigenen des Eintrags: auf der Landkarte, als Symbole entlang der Route und in der Liste, mit ihrer Entfernung vom Start entlang der Route. Sind blitzer.de oder Lufop eingeschaltet, sind deren Blitzer und Kontrollen entlang der Route darunter, abgefragt mit den Arten, die der Standard für neue Routen für jede Quelle einschaltet.

**Verwerfen** oder das Schließen des Planers bringt die eigene Route oder den Kreis des Eintrags und seine Meldungen zurück.

![Eine geplante Route von Sweetwater zum Hafen von Miami, Florida, mit ihrem Verkehrsfluss in einem orangen Rand gezeichnet, mit Fahrzeit, Verzögerung, Länge und zwei Meldungen, einem Stau und einer Baustelle, bereit zum Speichern als Routen-Eintrag](../../../assets/docs/tomtom-card-new-route-FL.png)

## Als Route speichern

**Als Route speichern** macht daraus einen Routen-Eintrag, mit den Standardwerten unter [TomTom Einstellungen](../setup/#tomtom-einstellungen), und die Karte wechselt zu ihm, sobald seine erste Abfrage da ist. Den Knopf gibt es für Administratoren, denn nur sie lässt Home Assistant einen Eintrag anlegen; alle anderen bekommen die Route und ihre Zahlen ohne ihn.

Im Querformat steht der Planer neben der Landkarte, über der Liste. Das Minimalformat hat keinen. Was eine Vorschau und eine gespeicherte Route kosten, steht unter [was eine Abfrage kostet](../quota/#was-eine-abfrage-kostet).
