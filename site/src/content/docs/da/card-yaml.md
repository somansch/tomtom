---
title: "YAML"
description: "Kortet i YAML: to eksempler, der virker, og de indstillinger, der afgør, hvad kortet er."
---

Et helt, fungerende kort:

```yaml
type: custom:tomtom-card
```

Et, der er låst til én post, minimalt, med trafikflowet slået til i sit pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Indstillingerne

De indstillinger, der afgør, hvad kortet *er*, snarere end hvordan det tegnes:

| Indstilling | Standard | Hvad den gør |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` eller `minimal`. |
| `areas` | *(alle)* | Enheds-id'er for de poster, der skal vises. Tomt betyder hver opsat post. |
| `title` | *(den oversatte standard)* | Kortets egen titel. |
| `sort` | `distance` | `distance`, `newest` eller `oldest`. |
| `reference_mode` / `reference` | `area` / - | Hvorfra afstande måles: `area`, `map` eller `entity`, og entiteten. På en rute er hver afstand vejen langs ruten fra dens start, uanset hvad der står her. `map` er midtpunktet på kortets eget landkort; minimalformatet har intet og måler fra posten. |
| `only_new` | `false` | Vis kun det, der stadig er nyt. |
| `show_max` / `max` | `false` / `5` | Begræns, hvor mange meldinger der står på listen. |
| `collapse_list` / `collapse_after` | `false` / `3` | Fold listen sammen efter så mange poster. Kun stående. |
| `show_map` / `show_list` | `true` / `true` | Kortets to halvdele, og pop-uppets i minimalformatet. |
| `map_theme` | `auto` | Lyst eller mørkt, kun for landkortet: `auto` følger Home Assistants tema, `light` og `dark` låser det - til et mørkt betjeningspanel med et lyst landkort. Også pop-uppets landkort. |
| `map_aspect_ratio` | `16:9` | Landkortets form. |
| `map_always` | `true` | Behold landkortet, mens intet er meldt, tilpasset cirklen eller ruten. |
| `map_scale` | `true` | En målestok i landkortets nederste venstre hjørne. |
| `map_google` | `false` | En knap øverst til højre på landkortet, der åbner posten i Google Maps: en rute med dens start, stop og destination i ruteplanlæggeren, et område eller en tracker i dets midtpunkt. |
| `map_route` | `true` | Tegn en ruteposts rute på landkortet. `route_color` og `route_width` bestemmer dens udseende. På en live rute er farven linjens kant; inden i den tegnes trafikflowet - grønt, hvor trafikken kører frit, gult, orange eller rødt, hvor TomTom vurderer en forsinkelse, gråt, hvor der er spærret. |
| `map_lines` | `true` | Tegn hver meldings vejstrækning som et bånd på landkortet. |
| `map_traffic` | `true` | Læg TomToms trafikflow over landkortet - se [Trafikflow](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Flowets farvelægning - `relative0`, `relative`, `absolute` eller `relative-delay` - og hvor dækkende det tegnes, i procent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Saml meldinger tæt på hinanden i grupper, når der er zoomet ud, og hvordan en gruppe tegnes fra og med Home Assistant 2026.10. |
| `center_on_click` | `true` | Et klik på en post centrerer landkortet på den. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | En bjælke mellem landkort og liste - under landkortet, eller ved siden af det i det liggende format - med ét symbol pr. type melding, landkortet rummer, og hvor mange. Et klik skjuler den type på landkortet og i listen, et andet bringer den tilbage. Det skjulte huskes i denne browser for dette kort, og intet filtreres, mens bjælken er slået fra. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tomt | Et symbol og en farve, som kortet selv har for én type - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - på landkortets markør, båndet langs vejen, listen og bjælken. I editoren under **Layout → Generelt → Typer af melding**, for hver type, TomTom og de tilsluttede kilder kan melde. Tomt beholder integrationens symbol og kortets farve. |
| `map_open_link` | `false` | Et klik på en meldings symbol åbner dens `url` i en ny fane - blitzer.de's kort for en melding fra blitzer.de, TomToms ruteplanlægger på stedet for en fra TomTom. Lufops meldinger har ingen, så et klik på en af dem gør det, det gjorde før. Med denne slået til og Lufop ikke slået til har hver melding en side: editoren viser så **Klik på landkortet fremhæver posten** slået fra og nedtonet og beholder det, der var gemt for den. |
| `show_area_picker` | `true` | Rullemenuen med poster. Ikke i minimalformatet, som intet hoved har. |
| `show_planner` | `true` | **+ Ny rute** sidst i rullemenuen og den planlægger, den åbner. Ikke i minimalformatet. |
| `follow_map` | `true` | Listen følger landkortet: den viser meldingerne inden for den synlige del af landkortet, og landkortet bliver ved med at vise dem alle. Ikke i minimalformatet, hvor landkortet er pop-uppets. |
| `show_traffic_switch` | `true` | Knappen **Trafik** ved siden af opdateringsknappen - i minimalformatet over pop-uppets landkort - som viser eller skjuler flowet for øjeblikket. |
| `show_row_provider` | `false` | Logoet for den, der meldte det, under en posts symbol - TomTom, blitzer.de eller Lufop. |
| `show_travel_time` | `true` | En live rutes rejsetid, stort under titlen - i minimalformatet i pop-uppet. |
| `mini_show_travel` | `true` | Minimalformat: linjens fjerde del, den live rutes rejsetid. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Fra hvor mange minutters forsinkelse rejsetiden bliver gul, og rød. `delay_ok_color`, `delay_warn_color` og `delay_alert_color` erstatter de tre farver. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Hovedets dele: titlen, de to mærker, infolinjen. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Infolinjens dele: trafikkens andel (en live rute), postens navn, hvordan den søger, eller rutens længde. Tidspunktet for den seneste hentning er der altid - i opdateringsknappen, eller som linjens sidste del uden en. I minimalformatet står linjen under pop-uppets rejsetid, og trafikkens andel er den eneste del af den med en kontakt. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Delene af en post på listen: typens symbol, afstand og art, stedet, TomToms ordlyd. |
| `show_row_reported` / `show_row_until` | `true` | Chippene: hvornår det blev meldt, og hvor længe det varer. |
| `show_row_stars` | `true` | blitzer.de's bekræftelsesstjerner ved siden af chippene - hvor ofte fællesskabet har bekræftet et mobilt kamera eller en kontrol, op til tre. Hver af de tre kontakter for chips skjuler kun sin egen del; denne tilbydes kun i editoren, mens blitzer.de er en af kilderne. |
| `show_refresh` | `true` | Opdateringsknappen, med hvor længe siden posten sidst blev hentet - ved siden af en live rutes rejsetid, ellers i slutningen af infolinjen - eller alene under titlen, mens linjen er slået fra. I minimalformatet ved siden af rejsetiden i pop-uppet. |
| `mini_tap_action` | *(åbner pop-uppet)* | Minimalformat: hvad et tryk på en vilkårlig del af linjen gør. |

Resten af nøglerne siger, hvordan et givet element tegnes. Det er dem, panelet **Layout** skriver, og det samme dækkes af [CSS-variablerne](../card-editor/#css-variabler).
