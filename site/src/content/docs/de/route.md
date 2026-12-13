---
title: "Route"
description: "Eine Route, die TomTom bei jeder Abfrage neu berechnet, mit dem Verkehr des Moments: ihre Felder, ihre Sensoren und was sie kostet."
---

Eine Route, die TomTom aus einem Start, einem Ziel und optionalen Zwischenpunkten berechnet – und bei jeder Abfrage neu berechnet, mit dem Verkehr des Moments: der Weg, der gerade am schnellsten ist, wie lange er dauert, wie viel davon Verzögerung ist und die Meldungen auf genau diesem Weg. Start und Ziel sind jeweils eine Zone, ein Punkt auf der Landkarte oder eine Adresse; eine Adresse wird über TomToms Geocoder gesucht und dir gezeigt, bevor sie übernommen wird.

## Die Felder

| Feld | Beschreibung |
|---|---|
| **Auch den Rückweg anlegen** | Ein zweiter Eintrag, vom Ziel zum Start, in dieser Richtung berechnet – auf der Autobahn ist der Rückweg die andere Fahrbahn, und ein Stau auf der einen ist keiner auf der anderen. **Name des Rückwegs** benennt ihn; „Zuhause“ und „Arbeit“ zum Beispiel. Wird nur angeboten, während eine Route eingerichtet wird. |
| **Tage, an denen die Route aktuell gehalten wird**, **Von**, **Bis** | Wann die Route überhaupt abfragt. Außerhalb dieser Stunden wird nichts geholt – weder die Route noch die Meldungen –, bis die Aktion `tomtom.refresh` danach fragt. Jeder Tag und dieselbe Uhrzeit an beiden Enden heißt immer; eine Spanne über Mitternacht läuft in den nächsten Tag. Der Rückweg hat im selben Formular eigene Stunden, weil er zu einer anderen Tageszeit gefahren wird. |
| **Details der Meldungen nachladen** | Ob Incident Details nach dem Rest einer neuen Meldung gefragt wird: der ganze Abschnitt, wo er beginnt und endet, die Straßennummern, TomToms Wortlaut und die Zeiten – eine Anfrage je fünf neue Meldungen. Standardmäßig an. Aus kostet die Route keine einzige Incident-Details-Anfrage, und ihre Meldungen zeigen, was die Route selbst nennt: Art, Ort und Verzögerung. |
| **Minuten zwischen den Detail-Abfragen** | Wie oft nach den Details gefragt wird, unabhängig davon, wie oft die Route abgefragt wird. Leer – der Standard – heißt bei jeder Abfrage. Mit 30 erscheint eine neue Meldung sofort so, wie die Route sie nennt, und ihre Details folgen innerhalb einer halben Stunde: mehrere Meldungen in einer Anfrage, und keine für einen Stau, der inzwischen wieder weg ist. |

Die Route selbst wird auf ein paar hundert Punkte ausgedünnt und mit dem Eintrag gespeichert, und bei jeder Abfrage durch die Route des Moments ersetzt. Wird der schnellste Weg ein anderer, löst der Eintrag ein Ereignis `tomtom_route_changed` aus.

## Was eine Route dazubringt

Eine Live-Route bringt mehr als ihre Meldungen:

- Drei weitere Sensoren: **Fahrzeit**, **Verzögerung** und **Routenlänge**, in Minuten und Kilometern, mit der Zeit ohne Verkehr, der für die Stunde üblichen Zeit und dem Zeitpunkt der Berechnung als Attributen.
- Die **Verzögerung** ist die Fahrzeit abzüglich der Zeit auf freier Straße – was auch immer im Weg steht. TomToms eigenes `trafficDelayInSeconds` zählt nur Staus, und eine Baustelle im Schritttempo kostet Minuten, die es nicht zählt.
- Auf der [Karte](../card/): die Fahrzeit groß unter dem Titel, die Zeile darunter, die in Grün, Gelb oder Rot sagt, wie viel davon Verkehr ist, und die Abschnitte der Route, die der Verkehr bremst, entlang der Linie eingefärbt.
- Die Meldungen selbst kommen mit jeder Route, ohne zusätzliche Anfrage: Die Routing API nennt, wodurch die Route führt – einen Stau, eine Baustelle, eine Sperrung, einen Unfall –, als Abschnitte der Route, jeder mit TomToms ID. Für die neuen wird Incident Details nach dem Rest gefragt – TomToms Wortlaut, die Straße, wo der Abschnitt beginnt und endet, seit wann und bis wann –, fünf Meldungen je Anfrage, und die Antwort wird behalten, sodass ein Stau, der eine Stunde steht, einmal nachgeschlagen wird und nicht bei jeder Abfrage. Bis eine Meldung an der Reihe war, zeigt sie, was der Abschnitt sagt. Nachgeschlagen werden nur Meldungen, die der Eintrag zeigt – eine ausgeschaltete Art, ein Stau unter **Stau ab dieser Verzögerung** oder eine Meldung auf der Blacklist kostet nichts –, und **Details der Meldungen nachladen** schaltet das Nachschlagen aus oder streckt es.

## Empfehlung für einen Arbeitsweg

Eine Route hin und der Rückweg, jede mit eigenen Stunden – 06:00 bis 09:00 an Werktagen für den Weg zur Arbeit, 15:00 bis 19:00 für den Heimweg –, alle 15 Minuten abgefragt. Innerhalb dieser Stunden ist jede Abfrage eine Routing-Anfrage, plus eine Incident-Details-Anfrage je fünf neue Meldungen; außerhalb gar keine.
