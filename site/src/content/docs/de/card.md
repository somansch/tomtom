---
title: "Die TomTom-Karte"
description: "Die Karte, die mit der Integration kommt: wie du sie hinzufügst, ihre drei Formate und was sie kann."
---

Die eigene Karte der Integration. Eine Liste, die „Was ist gerade auf meinem Weg los?“ beantwortet, je Eintrag: jede Meldung, die TomTom dafür hat, die nächsten zuerst, mit einer Landkarte darüber, die die Liste entweder spiegeln oder steuern kann – und bei einer Live-Route, wie lange die Fahrt gerade dauert.

Sie kommt mit der Integration. Es gibt nichts herunterzuladen, nichts nach `www` zu kopieren und nichts als Dashboard-Ressource einzutragen: Die Karte ist da, unter **TomTom** in der Kartenauswahl. Die Ressource, die unter **Einstellungen → Dashboards → Ressourcen** auftaucht, ist die der Integration selbst.

Alles, was sie zeichnet, liegt schon im Zustand des Frontends: Die Meldungen sind `geo_location`-Entitäten, die Namen der Einträge und ihr Suchmodus kommen aus der Geräteregistrierung, der Zeitpunkt der letzten Aktualisierung und die Fahrzeit vom Sensor **Meldungen** des Eintrags, und was noch als neu gilt, aus dem eigenen Zeitfenster des Eintrags. Entfernungen kommen in km oder Meilen, wie unter [TomTom Einstellungen](../setup/#tomtom-einstellungen) gewählt oder nach dem Einheitensystem deines Home Assistant, und Zahlen, Uhrzeiten und Daten werden so geschrieben, wie es dein Profil vorgibt – mit seinem Zahlen-, Zeit- und Datumsformat und seiner Zeitzone.

Du kannst die Karte mit ihrem Editor auf der [Startseite](../../#playground) dieser Website ausprobieren.

## Hinzufügen

- **Karte hinzufügen → TomTom.** Ist kein Eintrag gewählt, bietet die Karte alle eingerichteten in einem eigenen Auswahlfeld an.
- **Der Reiter „Nach Entität“ der Kartenauswahl.** Wähle eine beliebige Meldung, einen Zähler oder ein Zeitfenster, und die Karte wird dafür angeboten, schon festgelegt auf den Eintrag, zu dem die Entität gehört.

## Formate

`layout`, die erste Einstellung im Editor. Das Bild zeigt alle drei, auf einer Route in Atlanta:

![Die TomTom-Karte in ihren drei Formaten auf einer Route von Marietta nach Downtown Atlanta: Hochformat und Querformat mit der Fahrzeit, der Verzögerung, dem Verkehrsfluss auf der Landkarte und entlang der Route, dem Unfall und den Staus auf dem Weg, der Leiste der Meldungsarten und dem Google-Maps-Knopf, und das einzeilige Minimalformat](../../../assets/docs/tomtom-card-overview.png)

| Wert | Was es ist |
|---|---|
| `portrait` | Die Landkarte oben, die Liste darunter. Der Standard. |
| `landscape` | Landkarte und Liste nebeneinander. |
| `minimal` | Eine Zeile mit bis zu vier Teilen – alles, was der Eintrag meldet, was davon noch neu ist, was die Staus darunter kosten, und bei einer Live-Route, wie lange sie gerade dauert, gefärbt nach ihrer Verzögerung –, und jeder öffnet das Pop-up mit dem, was er gezählt hat. |

## Was sie kann

- **Den Eintrag auf der Karte wählen** oder sie auf einen festlegen.
- **Zeigen, wie lange eine Live-Route gerade dauert.** Die Fahrzeit steht groß unter dem Titel, und die Zeile darunter sagt, wie viel davon Verkehr ist, in Grün, Gelb oder Rot nach Schwellen, die du wählst.
- **Eine Landkarte, die der Liste antwortet.** Ein Klick auf einen Eintrag kann die Landkarte auf diese Meldung zentrieren.
- **Eine Route auf die Landkarte zeichnen**, unter den Meldungen, beim ersten Zeichnen der Karte in den Ausschnitt eingepasst; bei einem Routen-Eintrag ist jede Entfernung der Weg entlang der Route ab ihrem Start, sodass sich die Liste in Fahrtreihenfolge liest.
- **Den Straßenabschnitt zeichnen, den jede Meldung umfasst**, als Band unter ihrem Symbol in der Farbe ihrer Art: Dunkelrot für eine gesperrte Straße, mit weißen Streifen in der Mitte; Orange für eine Baustelle und einen gesperrten Fahrstreifen; Rot für einen Stau; Bernstein für alles andere. Das Symbol auf der Landkarte und das am Anfang der Zeile der Meldung tragen diese Farbe ebenfalls, sodass sich die Liste wie die Landkarte liest.
- **Eigenes Symbol und eigene Farbe je Meldungsart**, unter **Layout → Allgemein → Meldungsarten** – am Marker auf der Landkarte, am Band entlang der Straße, in der Liste und in der Leiste. Leer bleiben das Symbol der Integration und die Farben oben.
- **Eine Leiste der Arten auf der Landkarte**, zwischen Landkarte und Liste, ein Symbol je Art, die die Landkarte enthält, mit der Anzahl; ein Klick blendet diese Art auf der Landkarte und in der Liste aus, ein zweiter bringt sie zurück – in diesem Browser für diese Karte gemerkt.
- **Ein Klick auf eine Meldung öffnet ihre Seite.** **Klick auf der Karte öffnet die Meldung**, unter den Einstellungen der Landkarte, lässt einen Klick auf ein Symbol eine Meldung von blitzer.de auf der Landkarte von blitzer.de öffnen und eine Meldung von TomTom in TomToms Routenplaner, auf ihren Abschnitt gezoomt. Lufop hat keine Seite für ein Radar.
- **Die Landkarte behalten, wenn nichts gemeldet ist**, eingepasst auf den Kreis, den der Eintrag absucht, oder auf seine Route.
- **Ein eigenes Thema für die Landkarte.** **Thema der Karte** unter **Layout → Karte** zeichnet die Landkarte hell oder dunkel, egal, welches Thema das Dashboard hat – eine helle Landkarte auf einem dunklen Dashboard zum Beispiel; **Automatisch** folgt dem Thema von Home Assistant.
- **Den Eintrag in Google Maps öffnen.** **Google-Maps-Knopf anzeigen** unter **Einstellungen → Allgemein** setzt Googles Stecknadel oben rechts auf die Landkarte, und auf die Landkarte im Pop-up des Minimalformats. Ein Klick öffnet eine Route mit Start, Zwischenzielen und Ziel in Googles Routenplaner, und einen Bereich oder einen Tracker an seinem Mittelpunkt, in einem neuen Tab. Standardmäßig aus.
- **Den Verkehrsfluss zeigen.** TomToms eigene Färbung der Straßen, über die Landkarte gelegt, solange die Karte sichtbar ist. Siehe [Verkehrsfluss](../card-traffic/).
- **Die Liste folgt der Landkarte.** Die Landkarte zeigt jede Meldung des Eintrags; die Liste die im sichtbaren Teil – verschiebe oder zoome, und die Liste folgt. **Liste folgt der Karte** unter **Inhalt** schaltet das aus, und die Liste zeigt sie alle. Das Symbol jeder Meldung steht auf ihrem Punkt, und ebenso die Blase einer Gruppe – nicht auf einer Spitze darunter –, sodass sich auf der Landkarte ablesen lässt, wo eine Meldung ist.
- **Eine Route auf der Karte planen**, mit Start, Zwischenzielen und Ziel, und sie als Eintrag speichern. Siehe [Eine Route planen](../card-planner/).
- **Nach Entfernung sortieren, die Neuesten oder die Ältesten zuerst.** **Die Entfernung vom Mittelpunkt des Eintrags, von der Landkarte oder von einer Person oder Zone messen.**
- **Markieren, was neu ist**, nach dem eigenen Zeitfenster jedes Eintrags, mit einem Abzeichen, das die Karte auf die neuen Meldungen eingrenzt.
- **Sagen, was die Staus kosten**: Ein rotes Abzeichen neben dem NEU-Abzeichen zählt die Verzögerung aller Meldungen zusammen, die eine tragen, und grenzt die Karte beim Anklicken auf diese Meldungen ein.
- **Eine lange Liste einklappen**, **auf Abruf aktualisieren** mit einem Knopf, der auch sagt, wie lange der letzte Abruf des Eintrags her ist, und **eine Klick-Aktion im Minimalformat**.
- **Sagen, wenn etwas fehlt.** Eine Zeile über der Liste, und über der des Pop-ups, solange die letzte Aktualisierung des Eintrags fehlgeschlagen ist und das Gezeigte von davor stammt, solange ein Bereich oder ein Tracker ohne TomTom-Meldungen auskommen muss, weil keine Incident-Details-Anfragen mehr übrig sind, und solange die neuen Meldungen einer Route ohne ihre Details kommen.

![Der Google-Maps-Knopf oben rechts auf der Landkarte einer Route von Elizabeth vorbei an Newark und Clifton nach Paterson, New Jersey, sein Tooltip lautet In Google Maps öffnen](../../../assets/docs/tomtom-card-google-maps.png)
