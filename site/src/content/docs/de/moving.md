---
title: "Umstieg von Blitzer.de oder Lufop Radar"
description: "So steigst du von der Integration Blitzer.de oder Lufop Radar auf TomTom um: was wem entspricht und was anders ist."
---

**Blitzer.de** und **Lufop Radar** haben einen Nachfolger: TomTom vereint die Blitzer beider Quellen in einer Integration und ergänzt, was sonst noch auf der Straße los ist.

**[Probier die Karte live im Browser aus](../../#playground)**, bevor du etwas installierst: die echte Karte mit ihrem visuellen Editor, auf den Straßen einer erfundenen Stadt. Schalte blitzer.de und Lufop ein und aus, plane eine Route, sperre die Autobahn.

![Die TomTom-Karte in ihren drei Formaten auf einer Route von Marietta nach Downtown Atlanta: Hochformat und Querformat mit der Fahrzeit, der Verzögerung, dem Verkehrsfluss auf der Landkarte und entlang der Route, dem Unfall und den Staus auf dem Weg, der Leiste der Meldungsarten und dem Google-Maps-Knopf, und das einzeilige Minimalformat](../../../assets/docs/tomtom-card-overview.png)

## Was du gewinnst

- **Blitzer und Verkehr in einer Liste.** Die Blitzer von blitzer.de und Lufop neben TomToms Staus, Sperrungen, Baustellen, Unfällen und dem Wetter auf der Straße, in mehr als 70 Ländern. Ein Blitzer, den beide Quellen melden, steht nur einmal da.
- **Die Fahrzeit deines Arbeitswegs.** Eine Live-Route sagt, wie lange der Weg gerade dauert und wie viel davon Verkehr ist – siehe [Route](../route/).
- **[Eine Route auf der Karte planen](../card-planner/)**, ihre Blitzer und ihren Verkehr ansehen und sie als Eintrag speichern.
- **Eine Karte in drei Formaten**, jede Farbe, Schrift und jedes Symbol stellst du im [visuellen Editor](../card-editor/) ein. Für Lufop Radar ist es die erste eigene Karte.
- **Das freie Kontingent im Blick.** Die Integration zählt ihre Anfragen und warnt, bevor die eines Monats ausgehen – siehe [Kontingent](../quota/).
- **30 Sprachen**, in der Integration, auf der Karte und in dieser Dokumentation.

## Warum jetzt

Die beiden alten Integrationen werden nicht mehr gepflegt, und ihre Repositories werden 2027 geschlossen. Eine installierte Version läuft weiter, solange blitzer.de und Lufop ihr antworten, behoben wird darin aber nichts mehr.

Von selbst wird nichts übernommen: Einträge, Dashboards und Automationen richtest du neu ein. Solange du das tust, können beide nebeneinander laufen.

## In sechs Schritten

1. [Installiere TomTom](../installation/) und hol dir einen [kostenlosen API-Schlüssel](../api-key/). Nutzen deine Blitzer.de-Einträge TomTom für Live-Routen, gilt dieser Schlüssel auch hier.
2. Schalte die Quelle ein: **TomTom Einstellungen → Konfigurieren → Datenquellen**, dann **blitzer.de**, **Lufop** oder beide. Dein Lufop-Schlüssel gilt auch dort. Ohne diesen Schritt bekommst du TomToms eigene Meldungen und keine Blitzer.
3. Leg deine [Bereiche, Tracker und Routen](../setup/) neu an.
4. Leg die [TomTom-Karte](../card/) anstelle der alten auf das Dashboard.
5. Stell deine Automationen mit der Tabelle unten um, oder erstelle eine aus dem [Blueprint Report Alerts](../blueprint/).
6. Lösche die Einträge der alten Integration unter **Einstellungen → Geräte & Dienste**, starte Home Assistant neu und entferne die alte Integration im Marketplace (HACS).

Lass nicht beide auf Dauer laufen: Sie fragen blitzer.de getrennt ab, und blitzer.de hat schon Adressen ausgesperrt, die zu oft fragen.

## Was wem entspricht

### Blitzer.de

| Blitzer.de | TomTom |
|---|---|
| Ereignis `blitzer_new_control`, `blitzer_new_hazard` | Ereignis `tomtom_new_report`; `type` sagt, was es ist – siehe [Meldungsarten](../kinds/) |
| Ereignis `blitzer_route_changed` | Ereignis `tomtom_route_changed` |
| Aktionen `blitzer.refresh`, `blitzer.refresh_controls`, `blitzer.refresh_hazards` | Aktion `tomtom.refresh` |
| Kartenquellen `blitzer_<area>_controls`, `blitzer_<area>_hazards` | Kartenquelle `tomtom_<entry>` |
| Sensor **Anzahl Kontrollen** | Sensor **Alle Blitzer**, daneben **Neue Blitzer** |
| Sensor **Anzahl Gesamt** | Sensor **Meldungen**, mit der Anzahl je Art als Attributen |
| `type: custom:blitzer-card` | `type: custom:tomtom-card` |

### Lufop Radar

| Lufop Radar | TomTom |
|---|---|
| Ereignis `lufop_radar_new_radar` | Ereignis `tomtom_new_report` |
| Aktion `lufop_radar.refresh` | Aktion `tomtom.refresh` |
| Kartenquelle `lufop_radar_<area>` | Kartenquelle `tomtom_<entry>` |
| `type`: `fixed`, `mobile`, `redlight` | `type`: `camera_fixed`, `camera_mobile`, `camera_redlight`, dazu `camera_section` für Abschnittskontrollen |
| Attribut `speed` | Attribut `speed_limit` |

## Was anders ist

- **Du brauchst einen API-Schlüssel**, auch für einen Bereich, der nur Blitzer beobachtet. Er ist kostenlos, und ein Zahlungsmittel wird nicht verlangt.
- **Routen berechnet TomTom**, aus Start und Ziel und mit dem Verkehr des Moments. Einen Korridor entlang selbst gezeichneter Wegpunkte und eine Route von openrouteservice, die sich nie ändert, gibt es hier nicht. Bis zu 20 Zwischenpunkte halten eine Route auf den Straßen, die du willst.
- **Staus, Baustellen, Unfälle und Sperrungen kommen von TomTom**, nicht von blitzer.de. Von den Verkehrsmeldungen auf blitzer.de werden nur die der Polizei übernommen.
- **Gewichts- und Höhenkontrollen fehlen.** Blitzer im Tunnel, Spur-, Einfahrts- und Auffahrtskontrollen, Blitzer am Fußgängerüberweg, Überholverbote und Attrappen haben keinen eigenen Schalter: Sie kommen mit **Fester Blitzer**.
- **Ein Intervall je Eintrag** statt eines für Kontrollen und eines für Gefahren.
- **Ein Lufop-Land für alle Einträge**, eingestellt unter **Datenquellen**.
- **Lufops Blitzrichtung und Himmelsrichtung** (`flash_direction`, `azimuth`) gibt es nicht als Attribute.

Dir fehlt etwas, das du brauchst? Eröffne ein [Issue](https://github.com/somansch/tomtom/issues).
