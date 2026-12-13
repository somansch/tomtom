---
title: "YAML"
description: "The card in YAML: two working examples, and the options that decide what the card is."
---

The whole of a working card:

```yaml
type: custom:tomtom-card
```

One pinned to an entry, minimal, with the traffic flow on in its pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## The options

The options that decide what the card *is*, rather than how it is drawn:

| Option | Default | What it does |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` or `minimal`. |
| `areas` | *(all)* | Device ids of the entries to show. Empty means every configured one. |
| `title` | *(the translated default)* | The card's own title. |
| `sort` | `distance` | `distance`, `newest` or `oldest`. |
| `reference_mode` / `reference` | `area` / - | Where distances are measured from: `area`, `map` or `entity`, and the entity. On a route every distance is the way along the route from its start, whatever this says. `map` is the centre of the card's own map; the minimal format has none and measures from the entry. |
| `only_new` | `false` | Show nothing but what is still new. |
| `show_max` / `max` | `false` / `5` | Cap how many reports are listed. |
| `collapse_list` / `collapse_after` | `false` / `3` | Fold the list after this many entries. Portrait only. |
| `show_map` / `show_list` | `true` / `true` | The two halves of the card, and of the pop-up in the minimal format. |
| `map_theme` | `auto` | The map's own light or dark: `auto` follows Home Assistant's theme, `light` and `dark` fix it - for a dark dashboard with a light map. The pop-up's map too. |
| `map_aspect_ratio` | `16:9` | The map's shape. |
| `map_always` | `true` | Keep the map while nothing is reported, fitted to the circle or the route. |
| `map_scale` | `true` | A scale bar in the map's bottom left corner. |
| `map_google` | `false` | A button top right on the map that opens the entry in Google Maps: a route with its start, stops and destination in the route planner, an area or a tracker at its centre. |
| `map_route` | `true` | Draw a route entry's route on the map. `route_color` and `route_width` dress it. On a live route the colour is the line's edge; inside it the traffic flow is drawn - green where traffic moves freely, yellow, orange or red where TomTom rates a delay, grey where closed. |
| `map_lines` | `true` | Draw every report's stretch of road as a band on the map. |
| `map_traffic` | `true` | Lay TomTom's traffic flow over the map - see [Traffic flow](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | The flow's colouring - `relative0`, `relative`, `absolute` or `relative-delay` - and how solid it is drawn, in percent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Gather nearby reports into groups when zoomed out, and how a group is drawn from Home Assistant 2026.10 on. |
| `center_on_click` | `true` | A click on an entry centres the map on it. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | A bar between map and list - under the map, or beside it in the landscape format - with one symbol per kind of report the map holds, and how many. A click hides that kind on the map and in the list, a second brings it back. What is hidden is remembered in this browser for this card, and nothing is filtered while the bar is off. |
| `kind_<kind>_icon`, `kind_<kind>_color` | empty | A symbol and a colour of the card's own for one kind - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - on the map's marker, the band along the road, the list and the bar. In the editor under **Layout → General → Kinds of report**, for every kind TomTom and the sources switched on can report. Empty keeps the integration's symbol and the card's colour. |
| `map_open_link` | `false` | A click on a report's symbol opens its `url` in a new tab - blitzer.de's map for a report from blitzer.de, TomTom's route planner at the spot for one from TomTom. Lufop's reports have none, so a click on one does what it did. With this on and Lufop not switched on, every report has a page: the editor then shows **Map click highlights the entry** off and greyed out, and keeps what was saved for it. |
| `show_area_picker` | `true` | The entry dropdown. Not in the minimal format, which has no head. |
| `show_planner` | `true` | **+ New route** at the end of the dropdown, and the planner it opens. Not in the minimal format. |
| `follow_map` | `true` | The list follows the map: it lists the reports inside the part of the map in view, and the map keeps showing them all. Not in the minimal format, where the map is the pop-up's. |
| `show_traffic_switch` | `true` | The **Traffic** button beside the refresh button - in the minimal format, above the pop-up's map - which shows or hides the flow for the moment. |
| `show_row_provider` | `false` | The logo of who reported it under an entry's symbol - TomTom, blitzer.de or Lufop. |
| `show_travel_time` | `true` | A live route's travel time, large under the title - in the minimal format, in the pop-up. |
| `mini_show_travel` | `true` | Minimal format: the line's fourth part, the live route's travel time. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | From how many minutes of delay the travel time turns yellow, and red. `delay_ok_color`, `delay_warn_color` and `delay_alert_color` replace the three colours. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | The parts of the head: the title, the two badges, the info line. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | The info line's parts: the traffic's share (a live route), the entry's name, how it searches or the route's length. The moment of the last fetch is always there - in the refresh button, or as the line's last part without one. In the minimal format the line stands under the pop-up's travel time, and the traffic's share is the one part of it with a switch. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | The parts of a list entry: the kind's symbol, distance and kind, the place, TomTom's wording. |
| `show_row_reported` / `show_row_until` | `true` | The chips: when it was reported, and until when it lasts. |
| `show_row_stars` | `true` | blitzer.de's confirmation stars beside the chips - how often the community confirmed a mobile camera or check, up to three. Each of the three chip switches hides its own part only; this one is offered in the editor only while blitzer.de is one of the sources. |
| `show_refresh` | `true` | The refresh button, with how long ago the entry was last fetched - beside a live route's travel time, otherwise at the end of the info line - or on its own under the title while the line is off. In the minimal format, beside the travel time in the pop-up. |
| `mini_tap_action` | *(opens the pop-up)* | Minimal format: what a tap on any part of the line does. |

The rest of the keys say how a given element is drawn. Those are what the **Layout** panel writes, and the same ground is covered by the [CSS variables](../card-editor/#css-variables).
