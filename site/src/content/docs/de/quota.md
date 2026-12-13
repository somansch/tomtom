---
title: "Kontingent"
description: "Was jede Abfrage kostet, wie die Integration zählt, wann sie warnt und was passiert, wenn ein Kontingent aufgebraucht ist."
---

TomToms kostenloser Tarif ist eine Anzahl Anfragen je API und Monat. Die Integration zählt jede Anfrage, die sie sendet, warnt, bevor die Anfragen eines Monats ausgehen, kann begrenzen, was ein Tag verbraucht, und hält jeden Eintrag am Laufen, wenn eine API keine mehr übrig hat.

## Was eine Abfrage kostet

| API | Wofür | Frei im Monat |
|---|---|---|
| Traffic Incident Details | die Meldungen eines Bereichs oder Trackers: eine Anfrage je Abfrage, eine mehr je 10.000 km² Suchfläche. Auf einer Route eine je fünf neue Meldungen, einmal gefragt | **2.500** |
| Routing | eine Live-Route und die Meldungen auf ihr: eine Anfrage je Abfrage innerhalb ihrer Stunden; im Planer der Karte eine für die Vorschau und eine beim Speichern (zwei mit dem Rückweg) | 20.000 |
| Search (Geocoding) | die Adressen, mit denen eine Route eingerichtet wird; die eine Suche, die den Schlüssel prüft | 20.000 |
| Search API | die Vorschläge, während im Planer der Karte eine Adresse getippt wird: eine Anfrage je Pause (ab drei Buchstaben) | **2.500** |
| Traffic Flow raster tiles | der Verkehrsfluss auf der Landkarte der Karte: ein paar je Ausschnitt, bei jeder Abfrage des Eintrags neu geholt, solange jemand hinsieht | 200.000 |

Nach den 2.500 von Incident Details richtest du deine Planung: Das sind etwa drei Abfragen pro Stunde über alle Einträge der Installation. Bei der Standardstunde verbraucht ein Bereich etwa 720 im Monat; eine Live-Route nur, was ihre neuen Meldungen kosten, denn die Meldungen selbst kommen mit der Routing-Anfrage. Jedes Formular sagt, was sein Eintrag kostet. Was TomTom über den kostenlosen Tarif hinaus berechnet, steht auf der [Preisseite](https://developer.tomtom.com/pricing).

Was die Zahl niedrig hält:

- **Ein längeres Aktualisierungsintervall** bei einem Bereich oder Tracker: Jede Abfrage ist eine Incident-Details-Anfrage. Mit **0** wird der Eintrag nur abgefragt, wenn die Aktion `tomtom.refresh` es verlangt.
- **Tage und Stunden bei einer Route**: Außerhalb davon wird nichts geholt.
- **Details der Meldungen nachladen** bei einer Route aus, oder **Minuten zwischen den Detail-Abfragen** darunter – siehe [Route (Start/Ziel)](../route/).
- **Der Verkehrsfluss auf weniger Karten**: Seine Kacheln haben ein eigenes Kontingent.

## Mitzählen

Jeder Eintrag trägt einen Sensor **TomTom-Anfragen diesen Monat**, mit der Anzahl je API als Attributen, und daneben einen Sensor je API. Das Gerät **TomTom Allgemein** hat dasselbe für alle Einträge zusammen, sodass der Verbrauch des Monats auf der Geräteseite und im Verlauf steht – siehe [Erstellte Entitäten](../entities/). Gezählt wird, was diese Integration anfragt: Ein Schlüssel, der auch anderswo genutzt wird, steht bei TomTom höher.

![Die Diagnose-Sensoren von TomTom Allgemein: alle Anfragen diesen Monat, ein Zähler je API mit blitzer.de und den Fluss-Kacheln, Lufop heute und Kontingent gefährdet mit dem Stand OK](../../../assets/docs/tomtom-quota-check.png)

## Die Warnung, bevor ein Monat ausgeht

Ab dem achten Tag des Monats wird die Zahl jeder API im bisherigen Tempo auf das Monatsende hochgerechnet, mit der eigenen Länge des Monats. Die Warnung kommt in zwei Stufen, jede als Reparatur unter **Einstellungen → System → Reparaturen**, die die API und die Zahlen nennt – „14200 von 20000 freien Routing-Anfragen nach 18 Tagen; in diesem Tempo etwa 24500 bis Monatsende“:

| Stufe | Wann | Reparatur |
|---|---|---|
| Erste | Die Hochrechnung erreicht einen Anteil des kostenlosen Kontingents – 80 %, wenn nichts anderes eingestellt ist. | **Die Routing-Anfragen des Monats werden knapp** |
| Zweite | Die Hochrechnung erreicht das ganze Kontingent. | **Das Routing-Kontingent reicht den Monat nicht** |

Beide verschwinden von selbst, sobald das Tempo sinkt, und mit dem neuen Monat. Der Sensor **Kontingent gefährdet** an TomTom Allgemein ist während beider an, für eine Automation, die es weitergibt, und die Hochrechnung steht an jedem Sensor je API als `projected_month`.

## Die Tagesgrenze für Incident Details

Eine Warnung hält nichts auf; die Tagesgrenze schon. **Incident-Details-Anfragen am Tag, höchstens** zählt alle Einträge zusammen von Mitternacht bis Mitternacht UTC. Ist sie erreicht, wird bis zum nächsten Tag keine Incident-Details-Anfrage mehr gesendet – mit derselben Wirkung wie [ein aufgebrauchtes Kontingent](#wenn-ein-kontingent-aufgebraucht-ist) –, und die Reparatur **Die Incident-Details-Anfragen des Tages sind verbraucht** nennt die Zahl, die Grenze und die Uhrzeit, zu der sie endet, in deiner Zeitzone. **Kontingent gefährdet** ist währenddessen an.

**80**, wenn nichts anderes eingestellt ist, damit reichen die 2.500 für den Monat; **0** ist keine Grenze. Ein einzelner Bereich, der alle 15 Minuten abgefragt wird, braucht 96 am Tag: Verlängere sein Intervall oder erhöhe die Zahl.

## Wenn ein Kontingent aufgebraucht ist

TomTom zählt je API und antwortet bei der, die keine Anfragen mehr übrig hat, mit *insufficient funds*, während die anderen weiter antworten. Das ist kein abgelehnter Schlüssel: Die Integration löst die Reparatur **TomTom hat keine Incident Details-Anfragen mehr frei** aus, mit der API und der Zahl des Monats, und jeder Eintrag läuft mit dem weiter, was er noch bekommt.

| Eintrag | Ohne Incident Details |
|---|---|
| Bereich, Tracker | Keine TomTom-Meldungen. Die Blitzer der weiteren Quellen und der Verkehrsfluss bleiben. |
| Route | Die Route, ihre Fahrzeit und ihre Meldungen bleiben. Neue Meldungen kommen so, wie die Route selbst sie nennt – Art, Ort und Verzögerung –, ohne den ganzen Abschnitt, die Straßennummern, TomToms Wortlaut und die Zeiten. |

- Der Sensor **Meldungen** des Eintrags trägt so lange `incident_details_ok: false`, und die [Karte](../card/) sagt es über ihrer Liste.
- Die API wird mit der nächsten Anfrage, die es für sie gibt, wieder gefragt, frühestens eine Stunde nach der Ablehnung. Die Reparatur verschwindet mit der ersten Antwort, und Meldungen, die mit ihr zurückkommen, werden nicht als neu gemeldet.
- Ohne Routing lässt sich eine Route nicht berechnen: Ihre Abfrage scheitert – siehe [wenn eine Anfrage scheitert](#wenn-eine-anfrage-scheitert).

![Die Karte mit einer Route von Marietta nach Downtown Atlanta mit ihrer Fahrzeit, ihrer Landkarte und einer Baustellen-Meldung, und über der Liste die Zeile: Neue Meldungen kommen ohne Details: Die Incident-Details-Anfragen sind vorerst aufgebraucht](../../../assets/docs/tomtom-card-quota-reached.png)

## Einstellungen zum Kontingent

**TomTom Einstellungen → Konfigurieren → Kontingent-Warnung** hat zwei Abschnitte, beide eingeklappt, bis du sie öffnest:

| Abschnitt | Feld | Standard | Was es tut |
|---|---|---|---|
| **TomTom** | **Warnen, wenn die Anfragen des Monats knapp werden oder nicht reichen** | an | Beide Stufen [der Warnung zum Monat](#die-warnung-bevor-ein-monat-ausgeht). |
| **TomTom** | **Warnen ab diesem Anteil der Anfragen des Monats** | 80 % | Wo die erste Stufe beginnt; bei 100 % sind die beiden Stufen eine. Eine Installation von vor 1.1.0 behält die 100 %, die sie hatte. |
| **TomTom** | **Incident-Details-Anfragen am Tag, höchstens** | 80 | [Die Tagesgrenze](#die-tagesgrenze-für-incident-details); 0 ist keine Grenze. |
| **Lufop** | **Warnen, wenn die Anfragen des Tages knapp werden oder aufgebraucht sind** | an | Dasselbe für Lufops Tag – siehe [Datenquellen](../data-sources/). |
| **Lufop** | **Warnen ab diesem Anteil der Anfragen des Tages** | 80 % | Wo Lufops erste Stufe beginnt; die zweite kommt, wenn die Anfragen des Tages alle verbraucht sind. |

Die Schalter gelten für die Warnungen. Ein Kontingent, das TomTom für aufgebraucht erklärt, und eine erreichte Tagesgrenze werden gemeldet, egal, was dort steht.

## Wenn eine Anfrage scheitert

Eine Anfrage, die TomTom ablehnt, lässt die Abfrage dort scheitern, wo der Eintrag nicht ohne sie auskommt – ein Schlüssel, der nicht mehr funktioniert, oder eine Route ohne übrige Routing-Anfragen. Drei gescheiterte Abfragen in Folge lösen unter **Einstellungen → System → Reparaturen** eine Reparatur aus, die den Grund nennt.

TomTom begrenzt einen kostenlosen Schlüssel außerdem auf fünf Anfragen pro Sekunde, über alle APIs. Die Integration lässt alle Anfragen der Installation durch ein Tor, vier pro Sekunde und höchstens vier gleichzeitig unterwegs, sodass ein Neustart, der alle Einträge zugleich startet, darunter bleibt.
