---
title: "Bereich und Gerätetracker"
description: "Die Felder eines Bereichs und eines Gerätetrackers: Mittelpunkt, Radius, Meldungsarten, Grenzen und das Aktualisierungsintervall."
---

Ein Bereich ist ein Mittelpunkt plus ein Radius; ein Tracker ist derselbe Kreis um den Ort, an dem ein Gerät gerade ist. Beide werden auf dieselbe Weise eingerichtet.

## Bereich (Radius)

| Feld | Beschreibung |
|---|---|
| **Anzeigename** | Frei gewählter Name für diesen Eintrag. Er benennt das Gerät des Eintrags und darüber jede Entitäts-ID (`sensor.home_reports`). Er ist auch das Attribut `area` an jeder Entität. Späteres Umbenennen ist unbedenklich: Entitäten werden über den Eintrag erkannt, nicht über seinen Namen. |
| **Bereich** | Zieh die Landkarte auf den gewünschten Mittelpunkt und stell dann den Kreis ein. Alles darin wird gemeldet, soweit die Schalter unter **Meldungen** es zulassen. Bis zu **50 km** – die größte Box, die TomTom in einer Anfrage beantwortet, hat 10.000 km², also ein Quadrat mit 100 km Seitenlänge. |
| **Meldungen** | Eine Liste von dreizehn, eine je Art – siehe [Meldungsarten](../kinds/). Standardmäßig sind alle angehakt. |
| **Nur Meldungen, bei denen TomTom sicher ist** | TomTom bewertet jede Meldung mit `certain`, `probable`, `risk_of` oder `improbable`: Ein aus fahrenden Autos gemessener Stau ist certain, eine Baustelle einer Straßenbehörde probable, die Einzelmeldung eines Fahrers ein Risiko. An – der Standard – bleiben die ersten beiden. Aus kommen die unsicheren dazu. |
| **Stau ab dieser Verzögerung** | Ein Stau wird gemeldet, sobald die Verzögerung, die TomTom für ihn misst, so viele Minuten erreicht. Standard **0**: jeder Stau, auch einer von wenigen Sekunden; 5 behält die, für die sich ein Umweg lohnt. Ein Stau, zu dem TomTom keine Verzögerung schickt, zählt als keine. |
| **Anzahl Meldungen** | Obergrenze, wie viele Meldungen gleichzeitig als Entitäten geführt werden, die nächsten zuerst. Standard 20. Eine Innenstadt hat Hunderte kleiner Sperrungen; die Grenze hält die Entitätenliste lesbar. |
| **Aktualisierungsintervall** | Minuten zwischen den Abfragen. Standard **60**, und die Zahl, auf die es ankommt: Jede Abfrage ist eine Anfrage an TomToms Incident Details, und davon sind 2.500 im Monat frei – siehe [was eine Abfrage kostet](../quota/#was-eine-abfrage-kostet). **0** schaltet die automatische Abfrage aus; der Eintrag aktualisiert sich dann nur über die Aktion `tomtom.refresh`. Egal, was dort steht: Ein neuer Eintrag fragt sofort einmal ab, und nach einem Neustart tut das jeder Eintrag. |
| **Gilt als neu für** | Wie viele Minuten eine Meldung als neu gilt, für das Attribut `new` am Zähl-Sensor und das Abzeichen NEU auf der Karte. Standard 60. **0** schaltet die Markierung aus. Auch auf der Geräteseite des Eintrags, als Number-Entität. |
| **Nur diese Straßen** | Straßennummern, mit Komma getrennt, `A8, A99, B2`. Nur Meldungen, die TomTom unter einer davon führt, bleiben – etwa die Autobahnen eines Arbeitswegs, ohne jede Seitenstraße daran. Groß- und Kleinschreibung und Leerzeichen sind egal. Leer behält jede Straße. |
| **Blacklist** | Meldungs-IDs, mit Komma getrennt, die ausgelassen werden. TomToms eigene Apps zeigen nie eine ID; sie ist das Attribut `id` der Entität einer Meldung – oder `short_id`, ihr Ende nach dem letzten Bindestrich – in den Details der Entität. |

## Gerätetracker (Radius)

Derselbe Kreis wie bei einem Bereich, um den Ort, an dem ein Gerätetracker im Moment der jeweiligen Abfrage ist. Angeboten werden nur Tracker, die gerade Koordinaten melden: Einer, der nur zu Hause und abwesend kennt, hat keine Position, um die sich ein Kreis legen ließe.

| Feld | Beschreibung |
|---|---|
| **Gerätetracker** | Der Tracker, dem gefolgt wird. |
| **Radius (Meter)** | Wie groß der Kreis ist, der um ihn abgesucht wird, 50 bis 50.000 m. Standard 1000. |

Alles Weitere entspricht Feld für Feld dem Formular des Bereichs. Ein Tracker ohne Position lässt die Abfrage scheitern – die Entitäten sind dann nicht verfügbar, statt einen Kreis um nirgendwo zu melden –, und drei gescheiterte Abfragen in Folge lösen eine Reparatur aus, die den Grund nennt.
