---
title: "YAML"
description: "Kortet i YAML: två fungerande exempel och alternativen som avgör vad kortet är."
---

Ett fungerande kort i sin helhet:

```yaml
type: custom:tomtom-card
```

Ett som är låst till en post, minimalt, med trafikflödet på i sin popup:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Alternativen

Alternativen som avgör vad kortet *är*, snarare än hur det ritas:

| Alternativ | Standard | Vad det gör |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` eller `minimal`. |
| `areas` | *(alla)* | Enhets-id:n för posterna som ska visas. Tomt betyder varje konfigurerad. |
| `title` | *(den översatta standardtiteln)* | Kortets egen titel. |
| `sort` | `distance` | `distance`, `newest` eller `oldest`. |
| `reference_mode` / `reference` | `area` / - | Varifrån avstånden mäts: `area`, `map` eller `entity`, och entiteten. På en rutt är varje avstånd vägen längs rutten från dess start, vad som än står här. `map` är mittpunkten på kortets egen karta; minimalformatet har ingen och mäter från posten. |
| `only_new` | `false` | Visa inget annat än det som fortfarande är nytt. |
| `show_max` / `max` | `false` / `5` | Begränsa hur många rapporter som listas. |
| `collapse_list` / `collapse_after` | `false` / `3` | Fäll ihop listan efter så många poster. Bara stående. |
| `show_map` / `show_list` | `true` / `true` | Kortets två halvor, och popupens i minimalformatet. |
| `map_theme` | `auto` | Kartans eget ljusa eller mörka tema: `auto` följer Home Assistants tema, `light` och `dark` låser det - för en mörk dashboard med en ljus karta. Gäller även popupens karta. |
| `map_aspect_ratio` | `16:9` | Kartans form. |
| `map_always` | `true` | Behåll kartan medan inget rapporteras, anpassad till cirkeln eller rutten. |
| `map_scale` | `true` | En skalstock i kartans nedre vänstra hörn. |
| `map_google` | `false` | En knapp uppe till höger på kartan som öppnar posten i Google Maps: en rutt med sin start, sina stopp och sitt mål i ruttplaneraren, ett område eller en spårare vid sin mittpunkt. |
| `map_route` | `true` | Rita en ruttposts rutt på kartan. `route_color` och `route_width` klär den. På en live-rutt är färgen linjens kant; innanför den ritas trafikflödet - grönt där trafiken rör sig fritt, gult, orange eller rött där TomTom anger en fördröjning, grått där det är avstängt. |
| `map_lines` | `true` | Rita varje rapports vägsträcka som ett band på kartan. |
| `map_traffic` | `true` | Lägg TomToms trafikflöde över kartan - se [Trafikflöde](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Flödets färgsättning - `relative0`, `relative`, `absolute` eller `relative-delay` - och hur täckande det ritas, i procent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Samla närliggande rapporter i grupper när kartan är utzoomad, och hur en grupp ritas från Home Assistant 2026.10 och framåt. |
| `center_on_click` | `true` | Ett klick på en post centrerar kartan på den. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | En rad mellan karta och lista - under kartan, eller bredvid den i det liggande formatet - med en symbol per typ av rapport på kartan, och hur många. Ett klick döljer den typen på kartan och i listan, ett andra tar tillbaka den. Det som är dolt kommer den här webbläsaren ihåg för det här kortet, och inget filtreras medan raden är av. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tomt | En symbol och en färg som är kortets egna för en typ - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - på kartans markör, bandet längs vägen, listan och raden. I redigeraren under **Layout → Allmänt → Typer av rapport**, för varje typ som TomTom och de påslagna källorna kan rapportera. Tomt behåller integrationens symbol och kortets färg. |
| `map_open_link` | `false` | Ett klick på en rapports symbol öppnar dess `url` i en ny flik - blitzer.de:s karta för en rapport från blitzer.de, TomToms ruttplanerare på platsen för en från TomTom. Lufops rapporter har ingen, så ett klick på en gör det som det gjorde. Med det här på och Lufop inte påslaget har varje rapport en sida: redigeraren visar då **Kartklick markerar posten** som av och nedtonad, och behåller det som var sparat för den. |
| `show_area_picker` | `true` | Områdesmenyn. Inte i minimalformatet, som inte har något huvud. |
| `show_planner` | `true` | **+ Ny rutt** sist i menyn, och planeraren den öppnar. Inte i minimalformatet. |
| `follow_map` | `true` | Listan följer kartan: den listar rapporterna i den synliga delen av kartan, och kartan fortsätter att visa alla. Inte i minimalformatet, där kartan är popupens. |
| `show_traffic_switch` | `true` | Knappen **Trafik** bredvid uppdateringsknappen - i minimalformatet ovanför popupens karta - som visar eller döljer flödet för stunden. |
| `show_row_provider` | `false` | Logotypen för den som rapporterade, under en posts symbol - TomTom, blitzer.de eller Lufop. |
| `show_travel_time` | `true` | En live-rutts restid, stort under titeln - i minimalformatet i popupen. |
| `mini_show_travel` | `true` | Minimalformat: radens fjärde del, live-ruttens restid. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Från hur många minuters fördröjning restiden blir gul, och röd. `delay_ok_color`, `delay_warn_color` och `delay_alert_color` ersätter de tre färgerna. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Huvudets delar: titeln, de två märkena, inforaden. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Inforadens delar: trafikens andel (en live-rutt), postens namn, hur den söker eller ruttens längd. Ögonblicket för den senaste hämtningen finns alltid där - i uppdateringsknappen, eller som radens sista del om den saknas. I minimalformatet står raden under popupens restid, och trafikens andel är den enda delen av den som har en omkopplare. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Delarna av en post i listan: typens symbol, avstånd och typ, platsen, TomToms formulering. |
| `show_row_reported` / `show_row_until` | `true` | Chipsen: när den rapporterades, och till när den varar. |
| `show_row_stars` | `true` | blitzer.de:s bekräftelsestjärnor bredvid chipsen - hur ofta communityn har bekräftat en mobil kamera eller kontroll, upp till tre. Var och en av de tre omkopplarna för chips döljer bara sin egen del; den här erbjuds i redigeraren bara medan blitzer.de är en av källorna. |
| `show_refresh` | `true` | Uppdateringsknappen, med hur länge sedan posten senast hämtades - bredvid en live-rutts restid, annars i slutet av inforaden - eller ensam under titeln medan raden är av. I minimalformatet bredvid restiden i popupen. |
| `mini_tap_action` | *(öppnar popupen)* | Minimalformat: vad ett tryck på någon del av raden gör. |

Resten av nycklarna säger hur ett visst element ritas. Det är dem som panelen **Layout** skriver, och samma område täcks av [CSS-variablerna](../card-editor/#css-variabler).
