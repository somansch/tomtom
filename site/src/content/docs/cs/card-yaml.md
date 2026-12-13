---
title: "YAML"
description: "Karta v YAML: dva funkční příklady a volby, které rozhodují o tom, čím karta je."
---

Celá funkční karta:

```yaml
type: custom:tomtom-card
```

Karta připnutá k jednomu záznamu, minimální, s plynulostí provozu zapnutou ve vyskakovacím okně:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Volby

Volby, které rozhodují o tom, čím karta *je*, nikoli jak se kreslí:

| Volba | Výchozí | Co dělá |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` nebo `minimal`. |
| `areas` | *(všechny)* | ID zařízení záznamů, které se mají zobrazit. Prázdné znamená každý nastavený. |
| `title` | *(přeložený výchozí)* | Vlastní název karty. |
| `sort` | `distance` | `distance`, `newest` nebo `oldest`. |
| `reference_mode` / `reference` | `area` / - | Odkud se měří vzdálenosti: `area`, `map` nebo `entity`, a entita. Na trase je každá vzdálenost cesta po trase od jejího startu, ať je tu nastaveno cokoli. `map` je střed vlastní mapy karty; minimální formát žádnou nemá a měří od záznamu. |
| `only_new` | `false` | Nezobrazit nic než to, co je ještě nové. |
| `show_max` / `max` | `false` / `5` | Omezit, kolik hlášení se vypíše. |
| `collapse_list` / `collapse_after` | `false` / `3` | Sbalit seznam po tolika položkách. Jen na výšku. |
| `show_map` / `show_list` | `true` / `true` | Dvě poloviny karty a v minimálním formátu vyskakovacího okna. |
| `map_theme` | `auto` | Světlý nebo tmavý motiv jen pro mapu: `auto` sleduje motiv Home Assistantu, `light` a `dark` ho pevně určí – pro tmavý dashboard se světlou mapou. Platí i pro mapu vyskakovacího okna. |
| `map_aspect_ratio` | `16:9` | Tvar mapy. |
| `map_always` | `true` | Ponechat mapu, i když není nic hlášeno, vměstnanou na kruh nebo trasu. |
| `map_scale` | `true` | Měřítko v levém dolním rohu mapy. |
| `map_google` | `false` | Tlačítko vpravo nahoře na mapě, které otevře záznam v Google Maps: trasu s jejím startem, zastávkami a cílem v plánovači tras, oblast nebo sledovač v jejich středu. |
| `map_route` | `true` | Kreslit na mapě trasu záznamu trasy. Vzhled určují `route_color` a `route_width`. U živé trasy je barva okrajem čáry; uvnitř se kreslí plynulost provozu – zeleně tam, kde se jede volně, žlutě, oranžově nebo červeně tam, kde TomTom hodnotí zdržení, šedě tam, kde je uzavřeno. |
| `map_lines` | `true` | Kreslit úsek silnice každého hlášení na mapě jako pás. |
| `map_traffic` | `true` | Položit přes mapu plynulost provozu od TomTomu – viz [Plynulost provozu](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Obarvení plynulosti – `relative0`, `relative`, `absolute` nebo `relative-delay` – a jak krycí se kreslí, v procentech. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Shromáždit při oddálení blízká hlášení do skupin a jak se skupina kreslí od Home Assistantu 2026.10. |
| `center_on_click` | `true` | Kliknutí na položku na ni vystředí mapu. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Lišta mezi mapou a seznamem – pod mapou, ve formátu na šířku vedle ní – s jedním symbolem za každý druh hlášení na mapě a s jejich počtem. Kliknutí ten druh skryje na mapě i v seznamu, druhé ho vrátí. Co je skryté, si tento prohlížeč pro tuto kartu pamatuje, a dokud je lišta vypnutá, nic se nefiltruje. |
| `kind_<kind>_icon`, `kind_<kind>_color` | prázdné | Vlastní symbol a barva karty pro jeden druh – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – na značce na mapě, v pásu podél silnice, v seznamu a v liště. V editoru pod **Rozložení → Obecné → Druhy hlášení**, pro každý druh, který může hlásit TomTom a zapnuté zdroje. Prázdné ponechá symbol integrace a barvu karty. |
| `map_open_link` | `false` | Kliknutí na symbol hlášení otevře jeho `url` na nové kartě prohlížeče – mapu blitzer.de u hlášení z blitzer.de, plánovač tras TomTomu na daném místě u hlášení od TomTomu. Hlášení Lufopu žádnou nemají, takže kliknutí na ně dělá to, co dosud. Je-li volba zapnutá a Lufop není zapnutý, má stránku každé hlášení: editor pak ukazuje **Kliknutí na mapě zvýrazní položku** vypnuté a zašedlé a ponechá, co pro ně bylo uloženo. |
| `show_area_picker` | `true` | Rozbalovací nabídka záznamů. Ne v minimálním formátu, který nemá hlavičku. |
| `show_planner` | `true` | **+ Nová trasa** na konci rozbalovací nabídky a plánovač, který otevírá. Ne v minimálním formátu. |
| `follow_map` | `true` | Seznam sleduje mapu: vypisuje hlášení ve viditelné části mapy a mapa dál ukazuje všechna. Ne v minimálním formátu, kde mapa patří vyskakovacímu oknu. |
| `show_traffic_switch` | `true` | Tlačítko **Provoz** vedle tlačítka obnovení – v minimálním formátu nad mapou vyskakovacího okna – které plynulost dočasně zobrazí nebo skryje. |
| `show_row_provider` | `false` | Logo toho, kdo to nahlásil, pod symbolem položky – TomTom, blitzer.de nebo Lufop. |
| `show_travel_time` | `true` | Doba jízdy živé trasy, velká pod názvem – v minimálním formátu ve vyskakovacím okně. |
| `mini_show_travel` | `true` | Minimální formát: čtvrtá část řádku, doba jízdy živé trasy. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Od kolika minut zdržení doba jízdy zežloutne a zčervená. `delay_ok_color`, `delay_warn_color` a `delay_alert_color` nahradí tyto tři barvy. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Části hlavičky: název, dva odznaky, informační řádek. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Části informačního řádku: podíl provozu (živá trasa), název záznamu, způsob hledání nebo délka trasy. Okamžik posledního načtení je tam vždy – v tlačítku obnovení, nebo bez něj jako poslední část řádku. V minimálním formátu stojí řádek pod dobou jízdy ve vyskakovacím okně a přepínač má z něj jen podíl provozu. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Části položky seznamu: symbol druhu, vzdálenost a druh, místo, znění od TomTomu. |
| `show_row_reported` / `show_row_until` | `true` | Štítky: kdy to bylo nahlášeno a do kdy to trvá. |
| `show_row_stars` | `true` | Hvězdičky potvrzení z blitzer.de vedle štítků – jak často komunita potvrdila mobilní radar nebo kontrolu, nejvýš tři. Každý ze tří přepínačů štítků skryje jen svou část; tento editor nabízí, jen dokud je blitzer.de jedním ze zdrojů. |
| `show_refresh` | `true` | Tlačítko obnovení s tím, jak dávno se záznam naposledy načetl – vedle doby jízdy živé trasy, jinak na konci informačního řádku – nebo samostatně pod názvem, dokud je řádek vypnutý. V minimálním formátu vedle doby jízdy ve vyskakovacím okně. |
| `mini_tap_action` | *(otevře vyskakovací okno)* | Minimální formát: co udělá klepnutí na kteroukoli část řádku. |

Ostatní klíče říkají, jak se daný prvek kreslí. Ty zapisuje panel **Rozložení** a totéž pokrývají [proměnné CSS](../card-editor/#proměnné-css).
