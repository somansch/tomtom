---
title: "YAML"
description: "La carte en YAML : deux exemples fonctionnels, et les options qui décident de ce qu'est la carte."
---

Une carte fonctionnelle complète :

```yaml
type: custom:tomtom-card
```

Une carte fixée sur une entrée, minimale, avec le flux de trafic activé dans son pop-up :

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Les options

Les options qui décident de ce qu'*est* la carte, plutôt que de la façon dont elle est dessinée :

| Option | Par défaut | Ce qu'elle fait |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` ou `minimal`. |
| `areas` | *(toutes)* | Identifiants d'appareil des entrées à afficher. Vide signifie toutes les entrées configurées. |
| `title` | *(le titre par défaut traduit)* | Le titre propre à la carte. |
| `sort` | `distance` | `distance`, `newest` ou `oldest`. |
| `reference_mode` / `reference` | `area` / - | D'où les distances sont mesurées : `area`, `map` ou `entity`, et l'entité. Sur un itinéraire, chaque distance est le chemin le long de l'itinéraire depuis son départ, quoi qu'indique cette option. `map` est le centre de la carte géographique de la carte ; le format minimal n'en a pas et mesure depuis l'entrée. |
| `only_new` | `false` | N'afficher que ce qui est encore nouveau. |
| `show_max` / `max` | `false` / `5` | Limiter le nombre de signalements listés. |
| `collapse_list` / `collapse_after` | `false` / `3` | Replier la liste après ce nombre d'entrées. Portrait seulement. |
| `show_map` / `show_list` | `true` / `true` | Les deux moitiés de la carte, et du pop-up dans le format minimal. |
| `map_theme` | `auto` | Le clair ou sombre propre à la carte géographique : `auto` suit le thème de Home Assistant, `light` et `dark` le fixent - pour un tableau de bord sombre avec une carte géographique claire. Celle du pop-up aussi. |
| `map_aspect_ratio` | `16:9` | Les proportions de la carte géographique. |
| `map_always` | `true` | Garder la carte géographique quand rien n'est signalé, cadrée sur le cercle ou l'itinéraire. |
| `map_scale` | `true` | Une échelle dans le coin inférieur gauche de la carte géographique. |
| `map_google` | `false` | Un bouton en haut à droite de la carte géographique qui ouvre l'entrée dans Google Maps : un itinéraire avec son départ, ses étapes et sa destination dans le planificateur d'itinéraire, un secteur ou un traqueur à son centre. |
| `map_route` | `true` | Dessiner l'itinéraire d'une entrée d'itinéraire sur la carte géographique. `route_color` et `route_width` l'habillent. Sur un itinéraire en direct, la couleur est la bordure de la ligne ; à l'intérieur est dessiné le flux de trafic - vert là où le trafic est fluide, jaune, orange ou rouge là où TomTom évalue un retard, gris là où c'est fermé. |
| `map_lines` | `true` | Dessiner le tronçon de route de chaque signalement comme une bande sur la carte géographique. |
| `map_traffic` | `true` | Superposer le flux de trafic de TomTom à la carte géographique - voir [Flux de trafic](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | La coloration du flux - `relative0`, `relative`, `absolute` ou `relative-delay` - et son opacité, en pour cent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Rassembler les signalements proches en groupes quand la vue est éloignée, et la façon dont un groupe est dessiné à partir de Home Assistant 2026.10. |
| `center_on_click` | `true` | Un clic sur une entrée centre la carte géographique dessus. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Une barre entre la carte géographique et la liste - sous la carte géographique, ou à côté dans le format paysage - avec un symbole par type de signalement qu'elle contient, et leur nombre. Un clic masque ce type sur la carte géographique et dans la liste, un second le ramène. Ce qui est masqué est mémorisé dans ce navigateur pour cette carte, et rien n'est filtré tant que la barre est désactivée. |
| `kind_<kind>_icon`, `kind_<kind>_color` | vide | Un symbole et une couleur propres à la carte pour un type - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - sur le marqueur de la carte géographique, la bande le long de la route, la liste et la barre. Dans l'éditeur sous **Mise en page → Général → Types de signalement**, pour chaque type que TomTom et les sources activées peuvent signaler. Vide garde le symbole de l'intégration et la couleur de la carte. |
| `map_open_link` | `false` | Un clic sur le symbole d'un signalement ouvre son `url` dans un nouvel onglet - la carte de blitzer.de pour un signalement de blitzer.de, le planificateur d'itinéraire de TomTom à l'endroit voulu pour un signalement de TomTom. Les signalements de Lufop n'en ont pas, un clic sur l'un d'eux fait donc ce qu'il faisait. Avec cette option et sans Lufop, chaque signalement a une page : l'éditeur affiche alors **Le clic sur la carte géographique surligne l'entrée** désactivé et grisé, et conserve ce qui était enregistré pour lui. |
| `show_area_picker` | `true` | La liste déroulante des entrées. Pas dans le format minimal, qui n'a pas d'en-tête. |
| `show_planner` | `true` | **+ Nouvel itinéraire** à la fin de la liste déroulante, et le planificateur qu'il ouvre. Pas dans le format minimal. |
| `follow_map` | `true` | La liste suit la carte géographique : elle liste les signalements de la partie visible, et la carte géographique continue de les afficher tous. Pas dans le format minimal, où la carte géographique est celle du pop-up. |
| `show_traffic_switch` | `true` | Le bouton **Trafic** à côté du bouton d'actualisation - dans le format minimal, au-dessus de la carte géographique du pop-up - qui affiche ou masque le flux pour le moment. |
| `show_row_provider` | `false` | Le logo de celui qui l'a signalé sous le symbole d'une entrée - TomTom, blitzer.de ou Lufop. |
| `show_travel_time` | `true` | Le temps de trajet d'un itinéraire en direct, en grand sous le titre - dans le format minimal, dans le pop-up. |
| `mini_show_travel` | `true` | Format minimal : la quatrième partie de la ligne, le temps de trajet de l'itinéraire en direct. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | À partir de combien de minutes de retard le temps de trajet passe au jaune, puis au rouge. `delay_ok_color`, `delay_warn_color` et `delay_alert_color` remplacent les trois couleurs. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Les parties de l'en-tête : le titre, les deux badges, la ligne d'infos. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Les parties de la ligne d'infos : la part du trafic (un itinéraire en direct), le nom de l'entrée, son mode de recherche ou la longueur de l'itinéraire. Le moment de la dernière récupération est toujours là - dans le bouton d'actualisation, ou sans lui comme dernière partie de la ligne. Dans le format minimal, la ligne se trouve sous le temps de trajet du pop-up, et la part du trafic est la seule partie qui ait un interrupteur. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Les parties d'une entrée de la liste : le symbole du type, la distance et le type, le lieu, la formulation de TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Les puces : quand cela a été signalé, et jusqu'à quand cela dure. |
| `show_row_stars` | `true` | Les étoiles de confirmation de blitzer.de à côté des puces - combien de fois la communauté a confirmé un radar ou un contrôle mobile, jusqu'à trois. Chacun des trois interrupteurs de puces ne masque que sa propre partie ; celui-ci n'est proposé dans l'éditeur que si blitzer.de est l'une des sources. |
| `show_refresh` | `true` | Le bouton d'actualisation, avec le temps écoulé depuis la dernière récupération de l'entrée - à côté du temps de trajet d'un itinéraire en direct, sinon à la fin de la ligne d'infos - ou seul sous le titre quand la ligne est désactivée. Dans le format minimal, à côté du temps de trajet dans le pop-up. |
| `mini_tap_action` | *(ouvre le pop-up)* | Format minimal : ce que fait un toucher sur n'importe quelle partie de la ligne. |

Les autres clés disent comment un élément donné est dessiné. Ce sont celles qu'écrit le panneau **Mise en page**, et les [variables CSS](../card-editor/#variables-css) couvrent le même terrain.
