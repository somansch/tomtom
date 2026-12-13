---
title: "YAML"
description: "La targeta en YAML: dos exemples que funcionen i les opcions que decideixen què és la targeta."
---

Una targeta completa que funciona:

```yaml
type: custom:tomtom-card
```

Una de fixada a una entrada, en format mínim, amb el flux de trànsit activat a la finestra emergent:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Les opcions

Les opcions que decideixen què *és* la targeta, i no com es dibuixa:

| Opció | Per defecte | Què fa |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` o `minimal`. |
| `areas` | *(totes)* | Ids de dispositiu de les entrades que es mostren. Buit vol dir totes les configurades. |
| `title` | *(el valor per defecte traduït)* | El títol de la targeta. |
| `sort` | `distance` | `distance`, `newest` o `oldest`. |
| `reference_mode` / `reference` | `area` / - | Des d'on es mesuren les distàncies: `area`, `map` o `entity`, i l'entitat. En una ruta cada distància és el camí al llarg de la ruta des del seu inici, digui el que digui això. `map` és el centre del mapa de la mateixa targeta; el format mínim no en té i mesura des de l'entrada. |
| `only_new` | `false` | Mostra només el que encara és nou. |
| `show_max` / `max` | `false` / `5` | Limita quantes incidències s'enumeren. |
| `collapse_list` / `collapse_after` | `false` / `3` | Plega la llista després d'aquest nombre d'entrades. Només en vertical. |
| `show_map` / `show_list` | `true` / `true` | Les dues meitats de la targeta, i de la finestra emergent en el format mínim. |
| `map_theme` | `auto` | El clar o fosc propi del mapa: `auto` segueix el tema de Home Assistant, `light` i `dark` el fixen - per a un panell fosc amb un mapa clar. També per al mapa de la finestra emergent. |
| `map_aspect_ratio` | `16:9` | La forma del mapa. |
| `map_always` | `true` | Manté el mapa mentre no hi ha res informat, ajustat al cercle o a la ruta. |
| `map_scale` | `true` | Una barra d'escala a la cantonada inferior esquerra del mapa. |
| `map_google` | `false` | Un botó a dalt a la dreta del mapa que obre l'entrada a Google Maps: una ruta amb el seu origen, parades i destinació al planificador de rutes, una àrea o un rastrejador al seu centre. |
| `map_route` | `true` | Dibuixa al mapa la ruta d'una entrada de ruta. `route_color` i `route_width` en defineixen l'aspecte. En una ruta en directe el color és la vora de la línia; a dins es dibuixa el flux de trànsit - verd on el trànsit circula lliurement, groc, taronja o vermell on TomTom valora un retard, gris on està tallada. |
| `map_lines` | `true` | Dibuixa el tram de carretera de cada incidència com una franja al mapa. |
| `map_traffic` | `true` | Posa el flux de trànsit de TomTom sobre el mapa - vegeu [Flux de trànsit](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | La coloració del flux - `relative0`, `relative`, `absolute` o `relative-delay` - i com d'opac es dibuixa, en percentatge. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Reuneix les incidències properes en grups en allunyar el zoom, i com es dibuixa un grup des de Home Assistant 2026.10. |
| `center_on_click` | `true` | Un clic en una entrada hi centra el mapa. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Una barra entre el mapa i la llista - sota el mapa, o al costat en el format horitzontal - amb un símbol per cada tipus d'incidència que hi ha al mapa, i quantes. Un clic amaga aquest tipus al mapa i a la llista, un segon el torna. El que s'amaga es recorda en aquest navegador per a aquesta targeta, i no es filtra res mentre la barra està desactivada. |
| `kind_<kind>_icon`, `kind_<kind>_color` | buit | Un símbol i un color propis de la targeta per a un tipus - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - al marcador del mapa, la franja al llarg de la carretera, la llista i la barra. A l'editor, a **Disposició → General → Tipus d'avís**, per a tots els tipus que TomTom i les fonts activades poden informar. Buit conserva el símbol de la integració i el color de la targeta. |
| `map_open_link` | `false` | Un clic al símbol d'una incidència obre la seva `url` en una pestanya nova - el mapa de blitzer.de per a una de blitzer.de, el planificador de rutes de TomTom al seu lloc per a una de TomTom. Les de Lufop no en tenen, de manera que un clic en una fa el que feia. Amb això activat i Lufop sense activar, totes les incidències tenen una pàgina: l'editor mostra aleshores **El clic al mapa ressalta l'entrada** desactivat i en gris, i conserva el que hi havia desat. |
| `show_area_picker` | `true` | El desplegable d'entrades. No hi és en el format mínim, que no té capçalera. |
| `show_planner` | `true` | **+ Ruta nova** al final del desplegable, i el planificador que obre. No hi és en el format mínim. |
| `follow_map` | `true` | La llista segueix el mapa: enumera les incidències de la part del mapa que es veu, i el mapa les continua mostrant totes. No en el format mínim, on el mapa és el de la finestra emergent. |
| `show_traffic_switch` | `true` | El botó **Trànsit** al costat del botó d'actualitzar - en el format mínim, sobre el mapa de la finestra emergent - que mostra o amaga el flux de moment. |
| `show_row_provider` | `false` | El logotip de qui l'ha informada sota el símbol d'una entrada - TomTom, blitzer.de o Lufop. |
| `show_travel_time` | `true` | El temps de viatge d'una ruta en directe, en gran sota el títol - en el format mínim, a la finestra emergent. |
| `mini_show_travel` | `true` | Format mínim: la quarta part de la línia, el temps de viatge de la ruta en directe. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | A partir de quants minuts de retard el temps de viatge es torna groc, i vermell. `delay_ok_color`, `delay_warn_color` i `delay_alert_color` substitueixen els tres colors. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Les parts de la capçalera: el títol, les dues insígnies, la línia d'informació. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Les parts de la línia d'informació: la part del trànsit (en una ruta en directe), el nom de l'entrada, com cerca o la longitud de la ruta. El moment de l'última consulta hi és sempre - al botó d'actualitzar, o com a última part de la línia si no n'hi ha. En el format mínim la línia és sota el temps de viatge de la finestra emergent, i la part del trànsit és l'única que té interruptor. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Les parts d'una entrada de la llista: el símbol del tipus, la distància i el tipus, el lloc, el text de TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Els xips: quan es va informar, i fins quan dura. |
| `show_row_stars` | `true` | Les estrelles de confirmació de blitzer.de al costat dels xips - quantes vegades la comunitat ha confirmat un radar mòbil o un control, fins a tres. Cadascun dels tres interruptors dels xips amaga només la seva part; aquest només s'ofereix a l'editor mentre blitzer.de és una de les fonts. |
| `show_refresh` | `true` | El botó d'actualitzar, amb quant fa de l'última consulta de l'entrada - al costat del temps de viatge d'una ruta en directe, si no al final de la línia d'informació - o sol sota el títol mentre la línia està desactivada. En el format mínim, al costat del temps de viatge a la finestra emergent. |
| `mini_tap_action` | *(obre la finestra emergent)* | Format mínim: què fa un toc en qualsevol part de la línia. |

La resta de claus diuen com es dibuixa un element determinat. Són les que escriu el tauler **Disposició**, i les [variables CSS](../card-editor/#variables-css) cobreixen el mateix terreny.
