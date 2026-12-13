---
title: "YAML"
description: "Die Karte in YAML: zwei funktionierende Beispiele und die Optionen, die entscheiden, was die Karte ist."
---

Eine funktionierende Karte, vollständig:

```yaml
type: custom:tomtom-card
```

Eine auf einen Eintrag festgelegte, im Minimalformat, mit dem Verkehrsfluss in ihrem Pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # die Geräte-ID des Eintrags
show_area_picker: false
map_traffic: true
```

## Die Optionen

Die Optionen, die entscheiden, was die Karte *ist*, und nicht, wie sie gezeichnet wird:

| Option | Standard | Was sie tut |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` oder `minimal`. |
| `areas` | *(alle)* | Geräte-IDs der Einträge, die gezeigt werden. Leer heißt alle eingerichteten. |
| `title` | *(der übersetzte Standard)* | Der eigene Titel der Karte. |
| `sort` | `distance` | `distance`, `newest` oder `oldest`. |
| `reference_mode` / `reference` | `area` / - | Von wo aus Entfernungen gemessen werden: `area`, `map` oder `entity`, und die Entität. Auf einer Route ist jede Entfernung der Weg entlang der Route ab ihrem Start, egal, was hier steht. `map` ist die Mitte der eigenen Landkarte der Karte; das Minimalformat hat keine und misst vom Eintrag aus. |
| `only_new` | `false` | Nichts zeigen außer dem, was noch neu ist. |
| `show_max` / `max` | `false` / `5` | Begrenzt, wie viele Meldungen aufgelistet werden. |
| `collapse_list` / `collapse_after` | `false` / `3` | Klappt die Liste nach so vielen Einträgen ein. Nur im Hochformat. |
| `show_map` / `show_list` | `true` / `true` | Die beiden Hälften der Karte, und des Pop-ups im Minimalformat. |
| `map_theme` | `auto` | Hell oder dunkel für die Landkarte allein: `auto` folgt dem Thema von Home Assistant, `light` und `dark` legen es fest – für ein dunkles Dashboard mit heller Landkarte. Gilt auch für die Landkarte im Pop-up. |
| `map_aspect_ratio` | `16:9` | Das Seitenverhältnis der Landkarte. |
| `map_always` | `true` | Behält die Landkarte, während nichts gemeldet ist, eingepasst auf den Kreis oder die Route. |
| `map_scale` | `true` | Ein Maßstab in der linken unteren Ecke der Landkarte. |
| `map_google` | `false` | Ein Knopf oben rechts auf der Landkarte, der den Eintrag in Google Maps öffnet: eine Route mit Start, Zwischenzielen und Ziel im Routenplaner, einen Bereich oder einen Tracker an seinem Mittelpunkt. |
| `map_route` | `true` | Zeichnet die Route eines Routen-Eintrags auf die Landkarte. `route_color` und `route_width` gestalten sie. Bei einer Live-Route ist die Farbe der Rand der Linie; darin wird der Verkehrsfluss gezeichnet – grün, wo der Verkehr frei fließt, gelb, orange oder rot, wo TomTom eine Verzögerung einstuft, grau, wo gesperrt ist. |
| `map_lines` | `true` | Zeichnet den Straßenabschnitt jeder Meldung als Band auf die Landkarte. |
| `map_traffic` | `true` | Legt TomToms Verkehrsfluss über die Landkarte – siehe [Verkehrsfluss](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Die Färbung des Flusses – `relative0`, `relative`, `absolute` oder `relative-delay` – und wie deckend er gezeichnet wird, in Prozent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Fasst nahe Meldungen beim Herauszoomen zu Gruppen zusammen, und wie eine Gruppe ab Home Assistant 2026.10 gezeichnet wird. |
| `center_on_click` | `true` | Ein Klick auf einen Eintrag zentriert die Landkarte darauf. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Eine Leiste zwischen Landkarte und Liste – unter der Landkarte, oder im Querformat daneben – mit einem Symbol je Meldungsart, die die Landkarte enthält, und wie viele es sind. Ein Klick blendet diese Art auf der Landkarte und in der Liste aus, ein zweiter bringt sie zurück. Was ausgeblendet ist, wird in diesem Browser für diese Karte gemerkt, und solange die Leiste aus ist, wird nichts gefiltert. |
| `kind_<kind>_icon`, `kind_<kind>_color` | leer | Ein eigenes Symbol und eine eigene Farbe der Karte für eine Art – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – am Marker auf der Landkarte, am Band entlang der Straße, in der Liste und in der Leiste. Im Editor unter **Layout → Allgemein → Meldungsarten**, für jede Art, die TomTom und die eingeschalteten Quellen melden können. Leer bleiben das Symbol der Integration und die Farbe der Karte. |
| `map_open_link` | `false` | Ein Klick auf das Symbol einer Meldung öffnet ihre `url` in einem neuen Tab – die Landkarte von blitzer.de für eine Meldung von blitzer.de, TomToms Routenplaner an der Stelle für eine von TomTom. Meldungen von Lufop haben keine, deshalb tut ein Klick auf eine davon, was er vorher tat. Ist das an und Lufop nicht eingeschaltet, hat jede Meldung eine Seite: Der Editor zeigt **Klick auf der Karte hebt hervor** dann aus und ausgegraut und behält, was dafür gespeichert war. |
| `show_area_picker` | `true` | Die Bereichsauswahl. Nicht im Minimalformat, das keinen Kopf hat. |
| `show_planner` | `true` | **+ Neue Route** am Ende der Bereichsauswahl und der Planer, den es öffnet. Nicht im Minimalformat. |
| `follow_map` | `true` | Die Liste folgt der Landkarte: Sie führt die Meldungen im sichtbaren Teil der Landkarte auf, und die Landkarte zeigt weiter alle. Nicht im Minimalformat, wo die Landkarte die des Pop-ups ist. |
| `show_traffic_switch` | `true` | Der Knopf **Verkehr** neben dem Aktualisieren-Knopf – im Minimalformat über der Landkarte des Pop-ups –, der den Fluss für den Moment ein- oder ausblendet. |
| `show_row_provider` | `false` | Das Logo dessen, der es gemeldet hat, unter dem Symbol eines Eintrags – TomTom, blitzer.de oder Lufop. |
| `show_travel_time` | `true` | Die Fahrzeit einer Live-Route, groß unter dem Titel – im Minimalformat im Pop-up. |
| `mini_show_travel` | `true` | Minimalformat: der vierte Teil der Zeile, die Fahrzeit der Live-Route. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Ab wie vielen Minuten Verzögerung die Fahrzeit gelb wird, und rot. `delay_ok_color`, `delay_warn_color` und `delay_alert_color` ersetzen die drei Farben. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Die Teile des Kopfs: der Titel, die beiden Abzeichen, die Infozeile. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Die Teile der Infozeile: der Verkehrsanteil (bei einer Live-Route), der Name des Eintrags, die Art der Suche oder die Routenlänge. Der Zeitpunkt des letzten Abrufs ist immer da – im Aktualisieren-Knopf, oder ohne einen als letzter Teil der Zeile. Im Minimalformat steht die Zeile unter der Fahrzeit des Pop-ups, und der Verkehrsanteil ist der eine Teil davon mit einem Schalter. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Die Teile eines Listeneintrags: das Symbol der Art, Entfernung und Art, der Ort, TomToms Wortlaut. |
| `show_row_reported` / `show_row_until` | `true` | Die Chips: wann es gemeldet wurde und bis wann es dauert. |
| `show_row_stars` | `true` | Die Bestätigungssterne von blitzer.de neben den Chips – wie oft die Community einen mobilen Blitzer oder eine mobile Kontrolle bestätigt hat, bis zu drei. Jeder der drei Schalter für die Chips blendet nur seinen eigenen Teil aus; dieser wird im Editor nur angeboten, solange blitzer.de eine der Quellen ist. |
| `show_refresh` | `true` | Der Aktualisieren-Knopf, mit der Angabe, wie lange der letzte Abruf des Eintrags her ist – neben der Fahrzeit einer Live-Route, sonst am Ende der Infozeile – oder für sich unter dem Titel, solange die Zeile aus ist. Im Minimalformat neben der Fahrzeit im Pop-up. |
| `mini_tap_action` | *(öffnet das Pop-up)* | Minimalformat: was ein Tipp auf einen beliebigen Teil der Zeile tut. |

Die übrigen Schlüssel sagen, wie ein bestimmtes Element gezeichnet wird. Das sind die, die der Bereich **Layout** schreibt, und dasselbe decken die [CSS-Variablen](../card-editor/#css-variablen) ab.
