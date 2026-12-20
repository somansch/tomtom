---
title: "Erstellte Entitäten"
description: "Jeder Sensor, den die Integration anlegt, das Gerät TomTom Allgemein und jedes Attribut einer Meldung."
---

Jeder Eintrag legt diese Entitäten an. Die Sensoren sind in der Sprache deines Home Assistant benannt:

| Entität | Beispiel-ID | Beschreibung |
|---|---|---|
| Zähl-Sensor: **Meldungen** | `sensor.<entry>_reports` | Wie viele Meldungen der Eintrag liefert – die nächsten, begrenzt durch **Anzahl Meldungen**; `in_range` sagt, wie viele es insgesamt gibt. Seine Attribute schlüsseln die Zahl nach Art auf, tragen `last_update` und `new` – gezählt über dieselben gelieferten Meldungen, sodass sie mit dem Abzeichen der Karte übereinstimmen – und sind der eine Ort, an dem sich die Einstellungen des Eintrags und die Zahlen einer Live-Route ablesen lassen: `search_mode`, `new_minutes`, `distance_unit`, und bei einer Live-Route `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` und `route_changed`. `incident_details_ok` ist false, solange der Eintrag ohne Incident Details auskommen muss – bei TomTom keine mehr übrig oder die Tagesgrenze erreicht –, siehe [wenn ein Kontingent aufgebraucht ist](../quota/#wenn-ein-kontingent-aufgebraucht-ist). |
| Eine `geo_location`-Entität je Meldung | `geo_location.<entry>_road_closed_a8` | Wird angelegt und entfernt, wie Meldungen auftauchen und verschwinden. Es gibt keinen festen Vorrat an Entitäten. Benannt nach der Art und der Straße, oder dem Ort, an dem der Abschnitt beginnt. |
| Number: **Neu für** | `number.<entry>_new_for` | Wie viele Minuten eine Meldung als neu gilt. Dieselbe Einstellung wie im Optionsformular, dort platziert, wo der Sensor steht, den sie steuert. Sie zu ändern ist die eine Änderung, die den Eintrag **nicht** neu aufbaut. |
| Taste: **Aktualisieren** | `button.<entry>_refresh` | Fragt den Eintrag sofort ab, unabhängig von seinem Intervall. Dasselbe wie die Aktion `tomtom.refresh`. |
| Diagnose-Sensor: **Letzte Aktualisierung** | `sensor.<entry>_last_updated` | Wann der Eintrag seine Meldungen zuletzt abgefragt hat. |
| Zähl-Sensoren: **Alle Blitzer**, **Neue Blitzer** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Wie viele der gelieferten Meldungen von blitzer.de oder Lufop kommen, und wie viele davon innerhalb des „Neu“-Zeitfensters des Eintrags gemeldet wurden – dieselben Meldungen, die **Meldungen** zählt und die Karte zeigt, sodass die Zahl der neuen das Abzeichen der Karte ist. Die Zahl der neuen altert von selbst, einmal pro Minute, zwischen den Abfragen. Die Anzahl je Quelle (`blitzer`, `lufop`) und je Art als Attribute, `in_range` für die Anzahl über die Grenze hinaus, und `sources_ok`: false, solange blitzer.de oder Lufop nicht antwortet, und nach drei solchen Abfragen sind deren Meldungen aus der Zahl verschwunden, bis es wieder antwortet. Ein Blitzer, den beide Quellen melden, zählt einmal, unter beiden. |
| Nur Live-Route: **Fahrzeit**, **Verzögerung**, **Routenlänge** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Wie lange die Route gerade dauert, wie viel davon Verzögerung ist und wie lang sie ist – siehe [Route (Start/Ziel)](../route/). |
| Diagnose-Sensor: **TomTom-Anfragen diesen Monat** | `sensor.<entry>_tomtom_requests_this_month` | Jede Anfrage, die dieser Eintrag in diesem Kalendermonat an TomTom gesendet hat, mit der Anzahl je API und der Summe des letzten Monats als Attributen. Beginnt mit dem Monat bei null. Daneben je API ein weiterer Sensor, darunter **blitzer.de diesen Monat**, sobald diese Quelle an ist. |
| Diagnose-Sensoren: **Incident Details diesen Monat**, **Routing diesen Monat**, **Geocoding diesen Monat**, **Fluss-Kacheln diesen Monat** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Dasselbe, einer je API, die diesem Eintrag angerechnet wird, jeder gegen sein eigenes kostenloses Kontingent – die Fluss-Kacheln sind die, die eine Karte geholt hat, während sie diesen Eintrag zeigte. |

## TomTom Allgemein

Der Eintrag **⚙ TomTom Einstellungen** ([Einrichten](../setup/#tomtom-einstellungen)) trägt das Gerät **TomTom Allgemein** mit den Summen der Installation: alle Einträge zusammen, plus was zu keinem gehört, die Prüfung des Schlüssels und die Fluss-Kacheln.

| Entität | Beispiel-ID | Beschreibung |
|---|---|---|
| **Alle Anfragen diesen Monat** | `sensor.tomtom_general_all_requests_this_month` | Jede Anfrage des Monats, mit der Anzahl je API als Attributen. |
| Binärsensor **Kontingent gefährdet** | `binary_sensor.tomtom_general_quota_at_risk` | An, solange das kostenlose Kontingent einer API voraussichtlich diesen Monat ausgeht, solange TomTom eines für aufgebraucht erklärt und solange die Tagesgrenze für Incident Details erreicht ist – siehe [Kontingent](../quota/). Welche APIs gefährdet sind und die erwartete Zahl jeder API bis zum Monatsende als Attribute; `used_up` führt die auf, die TomTom ablehnt, und `incident_details_day_limit` und `incident_details_day_limit_reached` tragen die Tagesgrenze und ob sie heute erreicht ist. |
| **Incident Details diesen Monat**, **Routing diesen Monat**, **Geocoding diesen Monat**, **Reverse Geocoding diesen Monat**, **Suche diesen Monat**, **Fluss-Kacheln diesen Monat**, und mit einer eingeschalteten Quelle **blitzer.de diesen Monat** und **Lufop heute** | `sensor.tomtom_general_incident_details_this_month`, ... | Einer je API – die sechs, die TomToms eigenes Dashboard aufführt –, jeder mit seinem kostenlosen Kontingent als `free_per_month`, daneben `remaining` und `used_percent`. |

## Das Gerät des Eintrags

Jeder Eintrag bekommt ein eigenes **Gerät**, benannt nach dem Eintrag. Das Feld **Modell** des Geräts sagt, wie er sucht: `Radius`, `Tracker` oder `Route`. Alle Entitäten eines Eintrags, auch die Marker, stehen unter dieser einen Gerätekarte zusammen.

Jedes `last_update` ist der Moment, in dem der Eintrag zuletzt *abgefragt* hat, nicht der Moment, in dem sich seine Daten zuletzt geändert haben.

## Attribute einer Meldung

Die `geo_location`-Entität jeder Meldung trägt:

| Attribut | Beschreibung |
|---|---|
| `state` | Entfernung in km (oder Meilen). Vom Mittelpunkt des Bereichs, vom Tracker oder – bei einer Route – der Weg entlang der Route von ihrem Start bis dorthin, wo die Meldung beginnt, sodass sich die Marker wie die Fahrt lesen: diese bei km 3, jene bei km 23. |
| `source` | `tomtom_<entry>`, der Anzeigename in Kleinbuchstaben und als Slug. Damit kann eine Karte „Landkarte“ einen Eintrag auswählen. |
| `area` | Der Anzeigename, den du diesem Eintrag gegeben hast. |
| `type` | Die Art, als Schlüssel – siehe [Meldungsarten](../kinds/). |
| `type_name` | Dasselbe in Worten, in der Sprache des **Servers** unter **Einstellungen → System → Allgemein**: „Baustelle“ auf einem deutschen. |
| `summary` | Die ganze Meldung in einer lesbaren Zeile, sodass eine Karte ein Feld ausgibt statt sechs: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Die Art, die Länge des Abschnitts, die Minuten, die es kostet, wo es ist, dann TomToms eigener Wortlaut nach dem Strich. Es erscheinen nur Zahlen, die TomTom gesendet hat. |
| `description` | TomToms eigener Wortlaut dazu, was los ist, in der Sprache des Servers, wo TomTom ihn darin hat: „Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks“. |
| `events` | Dasselbe als Liste, jedes mit TomToms Ereigniscode `code`, seiner `description` und seiner `category`. |
| `id`, `short_id` | TomToms ID des Ereignisses und ihr Ende nach dem letzten Bindestrich – die Form, die die Abschnitte einer Live-Route nennen, und das, worunter die Entität geführt wird: Der Teil davor nennt die Quelle, aus der TomTom das Ereignis hat, und unterscheidet sich zwischen Regionen. Eine Meldung von blitzer.de wird unter der ID von blitzer.de nach ihrer führenden Ziffer geführt – `94657`, oder `98878-T1` für einen zweiten Blitzer an einer Stelle – und eine von Lufop unter Lufops ID. Beides kann in die Blacklist. |
| `road`, `roads` | Die Straßennummern, „A8 / E52“, und als Liste. Leer bei einer gewöhnlichen Straße ohne Nummer. |
| `from`, `to`, `place` | Wo der Abschnitt beginnt und endet, wie TomTom es nennt, und beides in einem Stück mit der Straße. |
| `length` | Der Abschnitt in Metern. |
| `delay`, `delay_minutes` | Was es kostet: Sekunden, wie TomTom sie sendet, und auf ganze Minuten aufgerundet. Fehlt, wo TomTom keine angibt – bei einer Straßensperrung zum Beispiel. Bei einer Route die Verzögerung, die gerade auf der Route gemessen wird. |
| `speed`, `speed_unit` | Bei der Meldung einer Route, wie schnell sich der Verkehr durch den Abschnitt bewegt, in der Geschwindigkeitseinheit des Systems: km/h, oder mph auf einem imperialen System. |
| `magnitude`, `magnitude_name` | Wie schlimm: `minor`, `moderate`, `major`, `indefinite` (eine Sperrung) oder `unknown`, und das Wort dafür. |
| `probability` | `certain`, `probable`, `risk_of` oder `improbable`. |
| `created`, `created_at` | Wann TomTom es zuerst gemeldet hat – oder, bei der Meldung einer Route, deren Details noch nicht nachgeladen sind, wann dieser Eintrag sie zuerst gesehen hat: `2026-10-16 21:25:30` in Ortszeit, und dasselbe nach ISO 8601. |
| `ends_at` | Wann TomTom das Ende erwartet, nach ISO 8601, wo es das angibt. |
| `polyline` | Der Straßenabschnitt, als Google-kodierte Polylinie. Die [TomTom-Karte](../card/) zeichnet ihn als Band entlang der Straße. |
| `end_latitude`, `end_longitude` | Das andere Ende dieses Abschnitts; `latitude` und `longitude` sind sein Anfang. |
| `reports`, `last_report_at` | Wie viele Fahrer es gemeldet haben und wann der letzte, bei einer Community-Meldung. |
| `provider`, `providers` | Wer es gemeldet hat – `tomtom`, `blitzer` oder `lufop` – und jede Quelle, die es führt. |
| `speed_limit`, `confirmed_at`, `confirmations` | Bei einem Blitzer von blitzer.de: sein Tempolimit in km/h, wann die Community ihn zuletzt bestätigt hat und wie oft. |
| `url` | Ein Link zur Meldung. Von blitzer.de: die Landkarte von blitzer.de mit der geöffneten Meldung – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Von TomTom: TomToms Routenplaner, auf den Abschnitt zentriert und passend gezoomt – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; der Planer hat keine Seite für eine einzelne Meldung, das ist also ihre Stelle, und die Meldung erscheint dort, wenn die Verkehrsinformationen des Planers an sind. Ohne Sprache darin: Der Planer wählt die des Lesers. Keiner bei einer Meldung von Lufop. |
| `blitzer_key` | Bei einer Meldung von blitzer.de: die eigene ID von blitzer.de dafür, die, die seine Landkarten-Links nennen. |

Das `icon` der Entität ist das der Art – `mdi:car-multiple` für einen Stau, `mdi:excavator` für eine Baustelle – und das, was die Karte im Marker und am Anfang eines Listeneintrags zeichnet.
