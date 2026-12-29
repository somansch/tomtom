---
title: "Datenquellen"
description: "blitzer.de und Lufop als weitere Quellen neben TomTom: was sie ergänzen, wie oft sie gefragt werden und wo ihre Grenzen liegen."
---

TomTom ist die eine Quelle, die jeder Eintrag hat. Weitere werden für alle Einträge zugleich unter **⚙ TomTom Einstellungen → Konfigurieren → Datenquellen** eingeschaltet, und jeder Eintrag wählt trotzdem seine Arten. Eine Quelle ergänzt nur, was TomTom nicht hat, unter eigenen Arten: Es wird nichts von ihr übernommen, was auch TomTom meldet, so steht keine Meldung doppelt in der Liste.

## blitzer.de

Blitzer und Verkehrskontrollen, fest und mobil, in Deutschland und den Nachbarländern. Ohne Schlüssel, ohne Konto. Sie kommen unter sieben Arten, je nachdem, was gemessen wird – ein fester Blitzer, ein mobiler, ein Anhängerblitzer, ein Ampelblitzer, eine Abschnittskontrolle, eine Abstandskontrolle, eine Polizeikontrolle –, jede mit eigenem Symbol, alle in Rot gezeichnet.

Eine achte Art bringt die Verkehrsmeldungen der Polizei, die blitzer.de weitergibt: eine ausformulierte Durchsage auf Deutsch an einem Punkt – „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn“ – in `description`, mit der Straße und dem Ort als Ortsangabe, unter einem Megafon im selben Rot.

Eine Meldung wird danach benannt, was sie genau ist (ein Ampel- und Geschwindigkeitsblitzer, ein Blitzer im Tunnel, eine Alkoholkontrolle), mit ihrem Tempolimit dahinter – `speed_limit` als Attribut –, dann Straße und Ort, dann die eigene Notiz von blitzer.de dazu in `description`, wo es eine gibt. Ein mobiler Blitzer oder eine mobile Kontrolle trägt die Bestätigung der Community: wann die letzte war, `confirmed_at`, und wie viele, `confirmations` – die Karte zeigt beides, die Anzahl als bis zu drei Sterne. Gewichts- und Höhenkontrollen werden nicht abgefragt.

Jede Meldung sagt in `provider`, wer sie gemeldet hat – `tomtom`, `blitzer` oder `lufop` –, und die Karte kann das Logo der Quelle unter ihrem Symbol zeigen: **Anbieter-Logo** unter **Einstellungen → Liste**.

### Wie oft sie gefragt wird

In einem Bereich wird die Quelle einmal je Abfrage gefragt – und wo die Antwort gruppiert zurückkommt, was bei einer Stadt ab ein paar hundert Markern passiert, wird jede Gruppe noch einmal in einer kleineren Box abgefragt: Ein Kreis von 10 km über München kam auf etwa 30 Anfragen je Abfrage. Entlang einer Live-Route wird Box für Box gefragt, im Abstand von 6 km, höchstens 40 Boxen je Abfrage, und behalten wird nur, was höchstens 60 m von der Linie der Route entfernt steht – die Straße und ihre Ränder, dieselbe Toleranz, die die Integration Blitzer für eine von TomTom berechnete Route einhält.

blitzer.de hat schon Adressen ausgesperrt, die zu oft abfragen, deshalb ist eine Stunde zwischen den Abfragen das vernünftige Tempo für einen Eintrag, bei dem diese Quelle an ist. Jede Anfrage wird am Sensor **blitzer.de diesen Monat** des Eintrags und in der Summe der Installation gezählt; ein Kontingent, an dem sie sich messen ließen, gibt es nicht. Eine gescheiterte Abfrage von blitzer.de kostet die von TomTom nichts: Die zuletzt gebrachten Meldungen bleiben, bis es wieder antwortet, und das Protokoll sagt es einmal.

Ein Wort dazu, woher das kommt: blitzer.de hat keine API veröffentlicht. Die Integration liest, was die eigene Landkarte der Seite liest, wie es die Integration Blitzer seit Jahren tut – das kann sich nach dem Ermessen von blitzer.de ändern oder schließen, und deshalb ist die Quelle aus, bis du sie einschaltest.

## Lufop

Blitzer, fest, mobil (darunter die an Baustellen) und an Ampeln, sowie Abschnittskontrollen, aus der Radar-Datenbank von [lufop.net](https://lufop.net): eine dokumentierte API mit einem kostenlosen persönlichen Schlüssel von [api.lufop.net](https://api.lufop.net/), eingetragen unter **Datenquellen** zusammen mit dem einen Land, für das jeder Eintrag fragt – eine Anfrage gilt einem Land, und der kostenlose Tarif beantwortet Frankreich, Belgien und die Schweiz, 200 Anfragen am Tag, 10 pro Minute und 200 Radare je Anfrage. Ist ein Schlüssel gespeichert, bietet das Länderfeld die Länder an, die sein Tarif erlaubt.

Die Integration lässt zwischen allen Anfragen der Installation mindestens 6,5 s und fragt eine Route in Kreisen von 5 km alle 8 km ab, höchstens 12 je Abfrage; eine lange Route und ein kurzes Intervall sind also das, worauf du bei den 200 des Tages achten musst.

Die Radare kommen unter den vier Arten, die Lufop unterscheiden kann; `provider` sagt `lufop`. Ein Blitzer, den sowohl blitzer.de als auch Lufop führen – dieselbe Art innerhalb von 40 m –, ist eine Meldung, die von blitzer.de mit ihrer Notiz und ihren Bestätigungen, und `providers` nennt beide.

### Lufops Tag

Lufops Tarif zählt tageweise, von Mitternacht bis Mitternacht UTC, deshalb werden seine Anfragen nach demselben Tag gezählt: **Lufop heute** je Eintrag und für die Installation, mit den 200 des Tarifs und dem Rest als Attributen, und die Kontingent-Warnung sagt es – als Reparatur und am Sensor **Kontingent gefährdet** –, sobald die Zahl von heute den Anteil erreicht, der im Abschnitt **Lufop** der Kontingent-Warnung eingestellt ist – 80 %, wenn nichts geändert wurde, mit eigenem Schalter.

Dort zählen Lufops eigene Zahlen: Jede Viertelstunde fragt die Integration Lufops Auskunft zum Schlüssel (ein Aufruf, der kein Kontingent kostet), wie viele Anfragen der Schlüssel heute verbraucht hat und wie viele sein Tarif erlaubt – Lufop zählt auch mit, was den Schlüssel sonst noch nutzt, und die Grenze eines bezahlten Tarifs ersetzt die kostenlosen 200. Der Sensor trägt den Rest als `lufop_remaining_today` und den Tarif als `lufop_plan`.

Ist der Tag aufgebraucht, sagt die Reparatur das mit eigenen Worten: Lufop weist jede Anfrage bis Mitternacht UTC ab, und die Reparatur nennt diese Zeit in Ortszeit.

![Die Karte auf Deutsch mit einer Route nach Berlin: die Route mit ihrem Verkehrsfluss, die Leiste der Meldungsarten neben der Landkarte, ein gesperrter Fahrstreifen von TomTom mit seiner Beschreibung und ein mobiler Blitzer von blitzer.de, von der Community mit drei Sternen bestätigt](../../../assets/docs/tomtom-card-berlin.png)
