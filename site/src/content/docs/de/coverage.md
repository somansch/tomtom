---
title: "Rund um die Welt"
description: "Wo TomTom, blitzer.de und Lufop melden und was dich erwartet, wo sie es nicht tun."
---

Die Integration und ihre Karte sprechen überall 30 Sprachen. Was die Liste füllt, hängt davon ab, wo der Bereich oder die Route liegt, denn jede Quelle meldet in ihren eigenen Ländern:

| Quelle | Wo sie meldet |
|---|---|
| **TomTom** | Staus, Sperrungen, Baustellen und Unfälle in mehr als 70 Ländern – der größte Teil Europas, die USA und Kanada, weite Teile Asiens und des Nahen Ostens, Australien und Neuseeland, Teile Afrikas und Lateinamerikas; siehe TomToms [Marktabdeckung](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Routen und Fahrzeiten funktionieren überall, wo TomTom Landkarten hat. Nicht abgedeckt von der Traffic API, die diese Integration nutzt: Japan und China. Südkorea wird nur über einen eigenen koreanischen Endpunkt bedient, den die Integration nicht nutzt. |
| **blitzer.de** | Blitzer und Kontrollen, am stärksten in Deutschland und im übrigen Europa, mit Blitzern auch weiter entfernt – in Dubai zum Beispiel. Keine in Japan. |
| **Lufop** | Die 24 Länder seiner Länderliste: der größte Teil Europas, das Vereinigte Königreich, Kanada, Australien, Neuseeland, Marokko und die Vereinigten Arabischen Emirate. Der kostenlose Tarif ist für Frankreich, Belgien und die Schweiz gedacht; ein bezahlter Tarif öffnet den Rest. |

Eine Route in Japan zeigt deshalb ihre Fahrzeit und Länge und eine leere Liste. Arabisch und Hebräisch werden von rechts nach links gelesen, auch auf der Karte.

![Die Karte auf Arabisch, von rechts nach links gelesen: eine Route in Dubai mit ihrer Fahrzeit, einem Stau von TomTom und Ampelblitzern und Geschwindigkeitsblitzern von blitzer.de und Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Die Karte auf Japanisch: eine Route von Yokohama zum Bahnhof Tokio mit ihrer Fahrzeit und Länge und ohne Meldungen, weil TomToms Traffic API Japan nicht abdeckt](../../../assets/docs/tomtom-card-japan.png)

Du kennst eine Quelle mit einer öffentlichen API für ein Land, das diese drei leer lassen? Vorschläge sind als [Feature Request](https://github.com/somansch/tomtom/issues) willkommen.
