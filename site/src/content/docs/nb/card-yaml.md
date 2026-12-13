---
title: "YAML"
description: "Kortet i YAML: to eksempler som virker, og valgene som avgjør hva kortet er."
---

Et helt, fungerende kort:

```yaml
type: custom:tomtom-card
```

Ett som er låst til en oppføring, minimalt, med trafikkflyten på i popupen:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Valgene

Valgene som avgjør hva kortet *er*, snarere enn hvordan det tegnes:

| Valg | Standard | Hva det gjør |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` eller `minimal`. |
| `areas` | *(alle)* | Enhets-ID-ene til oppføringene som skal vises. Tomt betyr alle som er satt opp. |
| `title` | *(den oversatte standarden)* | Kortets egen tittel. |
| `sort` | `distance` | `distance`, `newest` eller `oldest`. |
| `reference_mode` / `reference` | `area` / - | Hvor avstander måles fra: `area`, `map` eller `entity`, og entiteten. På en rute er hver avstand veien langs ruten fra starten, uansett hva som står her. `map` er midtpunktet i kortets eget kart; minimalformatet har ikke noe og måler fra oppføringen. |
| `only_new` | `false` | Vis bare det som fortsatt er nytt. |
| `show_max` / `max` | `false` / `5` | Begrens hvor mange meldinger som listes opp. |
| `collapse_list` / `collapse_after` | `false` / `3` | Fold sammen listen etter så mange oppføringer. Bare i stående format. |
| `show_map` / `show_list` | `true` / `true` | Kortets to halvdeler, og popupens i minimalformatet. |
| `map_theme` | `auto` | Kartets eget lyse eller mørke utseende: `auto` følger temaet i Home Assistant, `light` og `dark` låser det – for et mørkt dashbord med et lyst kart. Gjelder også popupens kart. |
| `map_aspect_ratio` | `16:9` | Kartets form. |
| `map_always` | `true` | Behold kartet når ingenting er meldt, tilpasset sirkelen eller ruten. |
| `map_scale` | `true` | En målestokk i kartets nedre venstre hjørne. |
| `map_google` | `false` | En knapp øverst til høyre på kartet som åpner oppføringen i Google Maps: en rute med start, stopp og destinasjon i ruteplanleggeren, et område eller en sporer ved midtpunktet. |
| `map_route` | `true` | Tegn ruten til en ruteoppføring på kartet. `route_color` og `route_width` former den. På en liverute er fargen linjens kant; inni den tegnes trafikkflyten – grønt der trafikken går fritt, gult, oransje eller rødt der TomTom angir en forsinkelse, grått der det er stengt. |
| `map_lines` | `true` | Tegn veistrekningen til hver melding som et bånd på kartet. |
| `map_traffic` | `true` | Legg TomToms trafikkflyt over kartet – se [Trafikkflyt](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Fargeleggingen av flyten – `relative0`, `relative`, `absolute` eller `relative-delay` – og hvor tett den tegnes, i prosent. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Samle nærliggende meldinger i grupper når kartet er zoomet ut, og hvordan en gruppe tegnes fra og med Home Assistant 2026.10. |
| `center_on_click` | `true` | Et klikk på en oppføring sentrerer kartet på den. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | En linje mellom kart og liste – under kartet, eller ved siden av det i liggende format – med ett symbol per type melding kartet inneholder, og hvor mange. Et klikk skjuler den typen på kartet og i listen, et klikk til henter den tilbake. Det som er skjult, huskes i denne nettleseren for dette kortet, og ingenting filtreres mens linjen er av. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tomt | Et eget symbol og en egen farge i kortet for én type – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – på kartets markør, båndet langs veien, listen og linjen. I editoren under **Layout → Generelt → Typer melding**, for hver type TomTom og kildene som er slått på, kan melde. Tomt beholder integrasjonens symbol og kortets farge. |
| `map_open_link` | `false` | Et klikk på symbolet til en melding åpner dens `url` i en ny fane – kartet til blitzer.de for en melding fra blitzer.de, TomToms ruteplanlegger på stedet for en fra TomTom. Meldingene fra Lufop har ingen, så et klikk på en av dem gjør det samme som før. Når dette er på og Lufop ikke er slått på, har hver melding en side: editoren viser da **Klikk på kartet uthever oppføringen** som av og nedtonet, og beholder det som var lagret for den. |
| `show_area_picker` | `true` | Oppføringsmenyen. Ikke i minimalformatet, som ikke har noen topp. |
| `show_planner` | `true` | **+ Ny rute** nederst i nedtrekksmenyen, og planleggeren den åpner. Ikke i minimalformatet. |
| `follow_map` | `true` | Listen følger kartet: den lister opp meldingene i den synlige delen av kartet, og kartet fortsetter å vise alle. Ikke i minimalformatet, der kartet er popupens. |
| `show_traffic_switch` | `true` | **Trafikk**-knappen ved siden av oppdateringsknappen – i minimalformatet over popupens kart – som viser eller skjuler flyten for øyeblikket. |
| `show_row_provider` | `false` | Logoen til den som meldte det, under symbolet til en oppføring – TomTom, blitzer.de eller Lufop. |
| `show_travel_time` | `true` | Reisetiden til en liverute, stor under tittelen – i minimalformatet i popupen. |
| `mini_show_travel` | `true` | Minimalformat: linjens fjerde del, reisetiden til liveruten. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Fra hvor mange minutters forsinkelse reisetiden blir gul, og rød. `delay_ok_color`, `delay_warn_color` og `delay_alert_color` erstatter de tre fargene. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Delene av toppen: tittelen, de to merkene, infolinjen. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Delene av infolinjen: trafikkandelen (en liverute), oppføringens navn, hvordan den søker eller rutens lengde. Tidspunktet for den siste hentingen er alltid med – i oppdateringsknappen, eller som linjens siste del uten en knapp. I minimalformatet står linjen under popupens reisetid, og trafikkandelen er den eneste delen av den med en bryter. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Delene av en listeoppføring: typens symbol, avstand og type, stedet, TomToms ordlyd. |
| `show_row_reported` / `show_row_until` | `true` | Brikkene: når det ble meldt, og hvor lenge det varer. |
| `show_row_stars` | `true` | Bekreftelsesstjernene fra blitzer.de ved siden av brikkene – hvor ofte fellesskapet har bekreftet et mobilt kamera eller en kontroll, opptil tre. Hver av de tre brikkebryterne skjuler bare sin egen del; denne tilbys i editoren bare når blitzer.de er en av kildene. |
| `show_refresh` | `true` | Oppdateringsknappen, med hvor lenge siden oppføringen sist ble hentet – ved siden av reisetiden til en liverute, ellers på slutten av infolinjen – eller alene under tittelen når linjen er av. I minimalformatet ved siden av reisetiden i popupen. |
| `mini_tap_action` | *(åpner popupen)* | Minimalformat: hva et trykk på en hvilken som helst del av linjen gjør. |

Resten av nøklene sier hvordan et bestemt element tegnes. Det er dem panelet **Layout** skriver, og det samme dekkes av [CSS-variablene](../card-editor/#css-variabler).
