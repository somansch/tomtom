---
title: "YAML"
description: "Karta v YAML: dva funkčné príklady a možnosti, ktoré rozhodujú o tom, čím karta je."
---

Celá funkčná karta:

```yaml
type: custom:tomtom-card
```

Karta pripnutá k záznamu, minimálna, s plynulosťou premávky zapnutou vo vyskakovacom okne:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Možnosti

Možnosti, ktoré rozhodujú o tom, čím karta *je*, a nie ako sa kreslí:

| Možnosť | Predvolené | Čo robí |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` alebo `minimal`. |
| `areas` | *(všetky)* | ID zariadení záznamov, ktoré sa majú zobraziť. Prázdne znamená každý nastavený. |
| `title` | *(preložený predvolený)* | Vlastný názov karty. |
| `sort` | `distance` | `distance`, `newest` alebo `oldest`. |
| `reference_mode` / `reference` | `area` / - | Odkiaľ sa merajú vzdialenosti: `area`, `map` alebo `entity`, a príslušná entita. Na trase je každá vzdialenosť cesta pozdĺž trasy od jej štartu, nech je tu čokoľvek. `map` je stred vlastnej mapy karty; minimálny formát žiadnu nemá a meria od záznamu. |
| `only_new` | `false` | Zobraziť len to, čo je ešte nové. |
| `show_max` / `max` | `false` / `5` | Obmedziť, koľko hlásení je v zozname. |
| `collapse_list` / `collapse_after` | `false` / `3` | Zložiť zoznam po tomto počte položiek. Len na výšku. |
| `show_map` / `show_list` | `true` / `true` | Dve polovice karty a v minimálnom formáte vyskakovacieho okna. |
| `map_theme` | `auto` | Vlastný svetlý alebo tmavý motív mapy: `auto` sleduje motív Home Assistant, `light` a `dark` ho určia napevno - pre tmavý panel so svetlou mapou. Platí aj pre mapu vyskakovacieho okna. |
| `map_aspect_ratio` | `16:9` | Tvar mapy. |
| `map_always` | `true` | Ponechať mapu, kým nie je nič hlásené, vsadenú na kruh alebo trasu. |
| `map_scale` | `true` | Mierka v ľavom dolnom rohu mapy. |
| `map_google` | `false` | Tlačidlo vpravo hore na mape, ktoré otvorí záznam v Google Maps: trasu so štartom, zastávkami a cieľom v plánovači trás, oblasť alebo sledovač v ich strede. |
| `map_route` | `true` | Nakresliť na mape trasu záznamu trasy. Vzhľad určujú `route_color` a `route_width`. Pri živej trase je farba okrajom čiary; vnútri sa kreslí plynulosť premávky - zelená, kde sa premávka hýbe voľne, žltá, oranžová alebo červená, kde TomTom hodnotí zdržanie, sivá, kde je uzavreté. |
| `map_lines` | `true` | Nakresliť úsek cesty každého hlásenia ako pás na mape. |
| `map_traffic` | `true` | Položiť na mapu plynulosť premávky od TomTom - pozri [Plynulosť premávky](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Farebnosť plynulosti - `relative0`, `relative`, `absolute` alebo `relative-delay` - a ako krycia sa kreslí, v percentách. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Pri oddialení zhromaždiť blízke hlásenia do skupín a ako sa skupina kreslí od Home Assistant 2026.10. |
| `center_on_click` | `true` | Kliknutie na položku na ňu vycentruje mapu. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Lišta medzi mapou a zoznamom - pod mapou alebo vo formáte na šírku vedľa nej - s jedným symbolom za každý druh hlásenia, ktorý mapa obsahuje, a ich počtom. Kliknutie ten druh skryje na mape aj v zozname, druhé ho vráti. Čo je skryté, sa pamätá v tomto prehliadači pre túto kartu a nič sa nefiltruje, kým je lišta vypnutá. |
| `kind_<kind>_icon`, `kind_<kind>_color` | prázdne | Vlastný symbol a farba karty pre jeden druh - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - na značke mapy, páse pozdĺž cesty, v zozname a v lište. V editore v **Rozloženie → Všeobecné → Druhy hlásení**, pre každý druh, ktorý môžu hlásiť TomTom a zapnuté zdroje. Prázdne ponechá symbol integrácie a farbu karty. |
| `map_open_link` | `false` | Kliknutie na symbol hlásenia otvorí jeho `url` na novej karte prehliadača - mapu blitzer.de pri hlásení z blitzer.de, plánovač trás TomTom na danom mieste pri hlásení od TomTom. Hlásenia z Lufop žiadnu nemajú, takže kliknutie na ne robí to, čo predtým. Keď je to zapnuté a Lufop nie, má každé hlásenie stránku: editor potom ukazuje **Kliknutie na mape zvýrazní položku** vypnuté a zosivené a ponechá, čo preň bolo uložené. |
| `show_area_picker` | `true` | Rozbaľovací zoznam záznamov. Nie v minimálnom formáte, ktorý nemá hlavičku. |
| `show_planner` | `true` | **+ Nová trasa** na konci rozbaľovacieho zoznamu a plánovač, ktorý otvorí. Nie v minimálnom formáte. |
| `follow_map` | `true` | Zoznam sleduje mapu: uvádza hlásenia vo viditeľnej časti mapy a mapa ďalej ukazuje všetky. Nie v minimálnom formáte, kde mapa patrí vyskakovaciemu oknu. |
| `show_traffic_switch` | `true` | Tlačidlo **Premávka** vedľa tlačidla obnovenia - v minimálnom formáte nad mapou vyskakovacieho okna - ktoré plynulosť dočasne zobrazí alebo skryje. |
| `show_row_provider` | `false` | Logo toho, kto to nahlásil, pod symbolom položky - TomTom, blitzer.de alebo Lufop. |
| `show_travel_time` | `true` | Čas jazdy živej trasy, veľký pod názvom - v minimálnom formáte vo vyskakovacom okne. |
| `mini_show_travel` | `true` | Minimálny formát: štvrtá časť riadku, čas jazdy živej trasy. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Od koľkých minút zdržania čas jazdy zožltne a očervenie. `delay_ok_color`, `delay_warn_color` a `delay_alert_color` nahrádzajú tieto tri farby. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Časti hlavičky: názov, dva odznaky, informačný riadok. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Časti informačného riadku: podiel premávky (živá trasa), názov záznamu, spôsob hľadania alebo dĺžka trasy. Okamih posledného načítania je tam vždy - v tlačidle obnovenia alebo bez neho ako posledná časť riadku. V minimálnom formáte stojí riadok pod časom jazdy vyskakovacieho okna a podiel premávky je jeho jediná časť s prepínačom. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Časti položky zoznamu: symbol druhu, vzdialenosť a druh, miesto, znenie od TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Čipy: kedy to bolo nahlásené a dokedy to trvá. |
| `show_row_stars` | `true` | Hviezdičky potvrdenia z blitzer.de vedľa čipov - ako často komunita potvrdila mobilný radar alebo kontrolu, najviac tri. Každý z troch prepínačov čipov skryje len svoju časť; tento sa v editore ponúka len vtedy, keď je blitzer.de jedným zo zdrojov. |
| `show_refresh` | `true` | Tlačidlo obnovenia s údajom, ako dávno sa záznam naposledy načítal - vedľa času jazdy živej trasy, inak na konci informačného riadku - alebo samostatne pod názvom, kým je riadok vypnutý. V minimálnom formáte vedľa času jazdy vo vyskakovacom okne. |
| `mini_tap_action` | *(otvorí vyskakovacie okno)* | Minimálny formát: čo urobí ťuknutie na ktorúkoľvek časť riadku. |

Ostatné kľúče hovoria, ako sa daný prvok kreslí. Tie zapisuje panel **Rozloženie** a to isté pokrývajú [premenné CSS](../card-editor/#premenné-css).
