---
title: "YAML"
description: "De kaart in YAML: twee werkende voorbeelden, en de opties die bepalen wat de kaart is."
---

Een werkende kaart in haar geheel:

```yaml
type: custom:tomtom-card
```

Een die op één item is vastgepind, minimaal, met de verkeersstroom aan in haar pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## De opties

De opties die bepalen wat de kaart *is*, en niet hoe ze wordt getekend:

| Optie | Standaard | Wat ze doet |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` of `minimal`. |
| `areas` | *(alle)* | Apparaat-ID's van de items die getoond worden. Leeg betekent elk ingesteld item. |
| `title` | *(de vertaalde standaard)* | De eigen titel van de kaart. |
| `sort` | `distance` | `distance`, `newest` of `oldest`. |
| `reference_mode` / `reference` | `area` / - | Waarvandaan afstanden worden gemeten: `area`, `map` of `entity`, en de entiteit. Op een route is elke afstand de weg langs de route vanaf de start, wat hier ook staat. `map` is het middelpunt van de eigen landkaart van de kaart; het minimale formaat heeft er geen en meet vanaf het item. |
| `only_new` | `false` | Alleen tonen wat nog nieuw is. |
| `show_max` / `max` | `false` / `5` | Begrenzen hoeveel meldingen in de lijst staan. |
| `collapse_list` / `collapse_after` | `false` / `3` | De lijst na zoveel items invouwen. Alleen staand. |
| `show_map` / `show_list` | `true` / `true` | De twee helften van de kaart, en van de pop-up in het minimale formaat. |
| `map_theme` | `auto` | Licht of donker, alleen voor de landkaart: `auto` volgt het thema van Home Assistant, `light` en `dark` leggen het vast - voor een donker dashboard met een lichte landkaart. Ook de landkaart van de pop-up. |
| `map_aspect_ratio` | `16:9` | De vorm van de landkaart. |
| `map_always` | `true` | De landkaart houden zolang er niets gemeld is, gepast op de cirkel of de route. |
| `map_scale` | `true` | Een schaalbalk linksonder op de landkaart. |
| `map_google` | `false` | Een knop rechtsboven op de landkaart die het item in Google Maps opent: een route met haar start, tussenpunten en bestemming in de routeplanner, een gebied of een tracker op zijn middelpunt. |
| `map_route` | `true` | De route van een route-item op de landkaart tekenen. `route_color` en `route_width` kleden haar aan. Bij een live route is de kleur de rand van de lijn; daarbinnen wordt de verkeersstroom getekend - groen waar het verkeer vrij doorrijdt, geel, oranje of rood waar TomTom een vertraging vaststelt, grijs waar afgesloten. |
| `map_lines` | `true` | Het wegvak van elke melding als band op de landkaart tekenen. |
| `map_traffic` | `true` | De verkeersstroom van TomTom over de landkaart leggen - zie [Verkeersstroom](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | De kleuring van de stroom - `relative0`, `relative`, `absolute` of `relative-delay` - en hoe dekkend ze wordt getekend, in procent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Nabije meldingen uitgezoomd in groepen samenvoegen, en hoe een groep vanaf Home Assistant 2026.10 wordt getekend. |
| `center_on_click` | `true` | Een klik op een item centreert de landkaart erop. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Een balk tussen landkaart en lijst - onder de landkaart, of ernaast in het liggende formaat - met één symbool per soort melding op de landkaart, en hoeveel. Een klik verbergt die soort op de landkaart en in de lijst, een tweede haalt haar terug. Wat verborgen is, wordt in deze browser voor deze kaart onthouden, en er wordt niets gefilterd zolang de balk uit is. |
| `kind_<kind>_icon`, `kind_<kind>_color` | leeg | Een eigen symbool en een eigen kleur van de kaart voor één soort - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - op de markering op de landkaart, de band langs de weg, de lijst en de balk. In de editor onder **Lay-out → Algemeen → Soorten melding**, voor elke soort die TomTom en de ingeschakelde bronnen kunnen melden. Leeg houdt het symbool van de integratie en de kleur van de kaart. |
| `map_open_link` | `false` | Een klik op het symbool van een melding opent haar `url` in een nieuw tabblad - de kaart van blitzer.de voor een melding van blitzer.de, TomToms routeplanner op die plek voor een van TomTom. Meldingen van Lufop hebben er geen, dus een klik daarop doet wat hij deed. Met dit aan en Lufop niet ingeschakeld heeft elke melding een pagina: de editor toont **Klik op de landkaart markeert het item** dan uit en grijs, en bewaart wat ervoor was opgeslagen. |
| `show_area_picker` | `true` | De gebiedskeuzelijst. Niet in het minimale formaat, dat geen kop heeft. |
| `show_planner` | `true` | **+ Nieuwe route** aan het eind van de keuzelijst, en de planner die het opent. Niet in het minimale formaat. |
| `follow_map` | `true` | De lijst volgt de landkaart: ze toont de meldingen in het zichtbare deel van de landkaart, en de landkaart blijft ze allemaal tonen. Niet in het minimale formaat, waar de landkaart die van de pop-up is. |
| `show_traffic_switch` | `true` | De knop **Verkeer** naast de vernieuwknop - in het minimale formaat boven de landkaart van de pop-up - die de stroom voor het moment toont of verbergt. |
| `show_row_provider` | `false` | Het logo van wie het meldde onder het symbool van een item - TomTom, blitzer.de of Lufop. |
| `show_travel_time` | `true` | De reistijd van een live route, groot onder de titel - in het minimale formaat in de pop-up. |
| `mini_show_travel` | `true` | Minimaal formaat: het vierde deel van de regel, de reistijd van de live route. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Vanaf hoeveel minuten vertraging de reistijd geel wordt, en rood. `delay_ok_color`, `delay_warn_color` en `delay_alert_color` vervangen de drie kleuren. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | De delen van de kop: de titel, de twee badges, de inforegel. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | De delen van de inforegel: het verkeersaandeel (een live route), de naam van het item, hoe het zoekt of de lengte van de route. Het moment van de laatste ophaalactie staat er altijd - in de vernieuwknop, of zonder die knop als laatste deel van de regel. In het minimale formaat staat de regel onder de reistijd van de pop-up, en is het verkeersaandeel het enige deel met een schakelaar. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | De delen van een item in de lijst: het symbool van de soort, afstand en soort, de plaats, TomToms bewoording. |
| `show_row_reported` / `show_row_until` | `true` | De chips: wanneer het gemeld is, en tot wanneer het duurt. |
| `show_row_stars` | `true` | De bevestigingssterren van blitzer.de naast de chips - hoe vaak de community een mobiele flitser of controle heeft bevestigd, maximaal drie. Elk van de drie chipschakelaars verbergt alleen zijn eigen deel; deze wordt in de editor alleen aangeboden zolang blitzer.de een van de bronnen is. |
| `show_refresh` | `true` | De vernieuwknop, met hoe lang geleden het item voor het laatst is opgehaald - naast de reistijd van een live route, anders aan het eind van de inforegel - of op zichzelf onder de titel zolang de regel uit is. In het minimale formaat naast de reistijd in de pop-up. |
| `mini_tap_action` | *(opent de pop-up)* | Minimaal formaat: wat een tik op een deel van de regel doet. |

De overige sleutels zeggen hoe een bepaald element wordt getekend. Dat is wat het paneel **Lay-out** schrijft, en hetzelfde terrein wordt bestreken door de [CSS-variabelen](../card-editor/#css-variabelen).
