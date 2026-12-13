---
title: "YAML"
description: "A kártya YAML-ben: két működő példa, és a beállítások, amelyek eldöntik, mi a kártya."
---

Egy működő kártya teljes egészében:

```yaml
type: custom:tomtom-card
```

Egy bejegyzéshez rögzített, minimális kártya, a felugró ablakában bekapcsolt forgalomáramlással:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## A beállítások

Azok a beállítások, amelyek azt döntik el, mi *maga* a kártya, nem pedig azt, hogyan rajzolódik ki:

| Beállítás | Alapértelmezés | Mit csinál |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` vagy `minimal`. |
| `areas` | *(mind)* | A megjelenítendő bejegyzések eszközazonosítói. Üresen minden beállított bejegyzést jelent. |
| `title` | *(a lefordított alapértelmezés)* | A kártya saját címe. |
| `sort` | `distance` | `distance`, `newest` vagy `oldest`. |
| `reference_mode` / `reference` | `area` / - | Honnan mérje a távolságokat: `area`, `map` vagy `entity`, és maga az entitás. Útvonalon minden távolság az útvonal mentén, a kezdetétől mért út, bármi is áll itt. A `map` a kártya saját térképének középpontja; a minimális formátumnak nincs térképe, ezért az a bejegyzéstől mér. |
| `only_new` | `false` | Csak azt mutassa, ami még új. |
| `show_max` / `max` | `false` / `5` | Korlátozza a felsorolt jelentések számát. |
| `collapse_list` / `collapse_after` | `false` / `3` | Ennyi bejegyzés után összecsukja a listát. Csak álló formátumban. |
| `show_map` / `show_list` | `true` / `true` | A kártya két fele, és a minimális formátumban a felugró ablaké. |
| `map_theme` | `auto` | Világos vagy sötét, csak a térképnek: az `auto` a Home Assistant témáját követi, a `light` és a `dark` rögzíti - például egy sötét irányítópulthoz világos térképpel. A felugró ablak térképére is érvényes. |
| `map_aspect_ratio` | `16:9` | A térkép alakja. |
| `map_always` | `true` | A térkép megtartása, amíg nincs jelentés, a körhöz vagy az útvonalhoz igazítva. |
| `map_scale` | `true` | Léptékjelző a térkép bal alsó sarkában. |
| `map_google` | `false` | Gomb a térkép jobb felső sarkában, amely a bejegyzést a Google Mapsben nyitja meg: egy útvonalat az indulásával, a megállóival és a céljával az útvonaltervezőben, egy területet vagy nyomkövetőt a középpontjánál. |
| `map_route` | `true` | Egy útvonal-bejegyzés útvonalának kirajzolása a térképen. Megjelenését a `route_color` és a `route_width` adja. Élő útvonalnál a szín a vonal szegélye; azon belül a forgalomáramlás rajzolódik ki - zölddel, ahol a forgalom szabadon halad, sárgával, naranccsal vagy pirossal, ahol a TomTom késést jelez, szürkével, ahol le van zárva. |
| `map_lines` | `true` | Minden jelentés útszakaszának kirajzolása sávként a térképen. |
| `map_traffic` | `true` | A TomTom forgalomáramlását fekteti a térképre - lásd: [Forgalomáramlás](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Az áramlás színezése - `relative0`, `relative`, `absolute` vagy `relative-delay` -, és hogy mennyire fedően rajzolódjon, százalékban. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Kicsinyítéskor csoportokba gyűjti a közeli jelentéseket, és hogy a Home Assistant 2026.10-től hogyan rajzolódjon egy csoport. |
| `center_on_click` | `true` | Egy bejegyzésre kattintva a térkép rá áll. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Sáv a térkép és a lista között - a térkép alatt, fekvő formátumban mellette - a térképen lévő minden jelentésfajtához egy szimbólummal, és hogy hány van belőle. Egy kattintás elrejti azt a fajtát a térképen és a listában, a második visszahozza. Hogy mi van elrejtve, azt ez a böngésző ehhez a kártyához megjegyzi, és amíg a sáv ki van kapcsolva, semmi sincs szűrve. |
| `kind_<kind>_icon`, `kind_<kind>_color` | üres | A kártya saját szimbóluma és színe egy fajtához - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - a térkép jelölőjén, az út menti sávban, a listában és a fajtasávban. A szerkesztőben az **Elrendezés → Általános → Jelentésfajták** alatt, minden olyan fajtához, amelyet a TomTom és a bekapcsolt források jelenthetnek. Üresen az integráció szimbóluma és a kártya színe marad. |
| `map_open_link` | `false` | Egy jelentés szimbólumára kattintva új lapon nyílik meg az `url` címe - a blitzer.de jelentésénél a blitzer.de térképe, a TomTom jelentésénél a TomTom útvonaltervezője az adott helyen. A Lufop jelentéseinek nincs ilyenje, ezért ott a kattintás azt teszi, amit eddig. Ha ez be van kapcsolva és a Lufop nincs, minden jelentésnek van oldala: a szerkesztő ekkor a **Térképkattintás kiemeli a bejegyzést** kapcsolót kikapcsolva és kiszürkítve mutatja, és megőrzi, ami hozzá mentve volt. |
| `show_area_picker` | `true` | A bejegyzések legördülő listája. A minimális formátumban nincs, mert annak nincs fejléce. |
| `show_planner` | `true` | **+ Új útvonal** a legördülő lista végén, és az általa megnyitott tervező. A minimális formátumban nincs. |
| `follow_map` | `true` | A lista követi a térképet: a térkép látható részén belüli jelentéseket sorolja fel, a térkép pedig továbbra is mindet mutatja. A minimális formátumban nincs, ahol a térkép a felugró ablaké. |
| `show_traffic_switch` | `true` | A **Forgalom** gomb a frissítés gomb mellett - a minimális formátumban a felugró ablak térképe fölött -, amely ideiglenesen mutatja vagy elrejti az áramlást. |
| `show_row_provider` | `false` | A bejelentő logója egy bejegyzés szimbóluma alatt - TomTom, blitzer.de vagy Lufop. |
| `show_travel_time` | `true` | Egy élő útvonal menetideje, nagyban a cím alatt - a minimális formátumban a felugró ablakban. |
| `mini_show_travel` | `true` | Minimális formátum: a sor negyedik része, az élő útvonal menetideje. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Hány perc késéstől lesz a menetidő sárga, illetve piros. A `delay_ok_color`, a `delay_warn_color` és a `delay_alert_color` a három színt váltja fel. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | A fejléc részei: a cím, a két jelvény, az információs sor. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Az információs sor részei: a forgalom részaránya (élő útvonal), a bejegyzés neve, a keresés módja vagy az útvonal hossza. Az utolsó lekérés ideje mindig ott van - a frissítés gombban, vagy gomb nélkül a sor utolsó részeként. A minimális formátumban a sor a felugró ablak menetideje alatt áll, és a forgalom részaránya az egyetlen része, amelynek van kapcsolója. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Egy listabejegyzés részei: a fajta szimbóluma, a távolság és a fajta, a hely, a TomTom szövegezése. |
| `show_row_reported` / `show_row_until` | `true` | A chipek: mikor jelentették, és meddig tart. |
| `show_row_stars` | `true` | A blitzer.de megerősítési csillagai a chipek mellett - milyen gyakran erősítette meg a közösség a mobil traffipaxot vagy ellenőrzést, legfeljebb három. A három chipkapcsoló mindegyike csak a saját részét rejti el; ezt a szerkesztő csak akkor kínálja fel, ha a blitzer.de a források között van. |
| `show_refresh` | `true` | A frissítés gomb, azzal, hogy mennyi ideje kérte le utoljára a bejegyzést - élő útvonal menetideje mellett, különben az információs sor végén -, vagy egyedül a cím alatt, amíg a sor ki van kapcsolva. A minimális formátumban a felugró ablakban, a menetidő mellett. |
| `mini_tap_action` | *(megnyitja a felugró ablakot)* | Minimális formátum: mit tesz egy koppintás a sor bármely részén. |

A többi kulcs azt mondja meg, hogyan rajzolódjon ki egy adott elem. Ezeket írja az **Elrendezés** panel, és ugyanezt a területet fedik le a [CSS-változók](../card-editor/#css-változók).
