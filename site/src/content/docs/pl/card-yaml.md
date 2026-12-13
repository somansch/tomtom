---
title: "YAML"
description: "Karta w YAML: dwa działające przykłady i opcje, które decydują o tym, czym jest karta."
---

Cała działająca karta:

```yaml
type: custom:tomtom-card
```

Karta przypięta do wpisu, minimalna, z natężeniem ruchu włączonym w okienku:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Opcje

Opcje, które decydują o tym, czym karta *jest*, a nie o tym, jak jest rysowana:

| Opcja | Domyślnie | Co robi |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` lub `minimal`. |
| `areas` | *(wszystkie)* | Identyfikatory urządzeń wpisów do pokazania. Puste oznacza każdy skonfigurowany. |
| `title` | *(przetłumaczony domyślny)* | Własny tytuł karty. |
| `sort` | `distance` | `distance`, `newest` lub `oldest`. |
| `reference_mode` / `reference` | `area` / - | Skąd mierzone są odległości: `area`, `map` lub `entity`, oraz encja. Na trasie każda odległość to droga wzdłuż trasy od jej startu, niezależnie od tej opcji. `map` to środek własnej mapy karty; format minimalny jej nie ma i mierzy od wpisu. |
| `only_new` | `false` | Pokazuj tylko to, co jest jeszcze nowe. |
| `show_max` / `max` | `false` / `5` | Ogranicz liczbę zgłoszeń na liście. |
| `collapse_list` / `collapse_after` | `false` / `3` | Zwiń listę po tylu wpisach. Tylko w formacie pionowym. |
| `show_map` / `show_list` | `true` / `true` | Dwie połowy karty, a w formacie minimalnym – okienka. |
| `map_theme` | `auto` | Własny jasny lub ciemny wygląd mapy: `auto` podąża za motywem Home Assistant, `light` i `dark` go ustalają – dla ciemnego dashboardu z jasną mapą. Także mapa w okienku. |
| `map_aspect_ratio` | `16:9` | Kształt mapy. |
| `map_always` | `true` | Zachowaj mapę, gdy nic nie zgłoszono, dopasowaną do okręgu lub trasy. |
| `map_scale` | `true` | Podziałka w lewym dolnym rogu mapy. |
| `map_google` | `false` | Przycisk w prawym górnym rogu mapy, który otwiera wpis w Google Maps: trasę ze startem, punktami pośrednimi i celem w planerze tras, obszar lub lokalizator w jego środku. |
| `map_route` | `true` | Rysuj na mapie trasę wpisu trasy. Wygląd nadają jej `route_color` i `route_width`. Na trasie na żywo kolor jest krawędzią linii; wewnątrz rysowane jest natężenie ruchu – zielono tam, gdzie ruch płynie swobodnie, żółto, pomarańczowo lub czerwono tam, gdzie TomTom stwierdza opóźnienie, szaro tam, gdzie jest zamknięte. |
| `map_lines` | `true` | Rysuj odcinek drogi każdego zgłoszenia jako pasmo na mapie. |
| `map_traffic` | `true` | Nałóż na mapę natężenie ruchu TomTom – zobacz [Natężenie ruchu](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Kolorowanie natężenia – `relative0`, `relative`, `absolute` lub `relative-delay` – i jak kryjąco jest rysowane, w procentach. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Łącz pobliskie zgłoszenia w grupy przy oddaleniu i jak rysowana jest grupa od Home Assistant 2026.10. |
| `center_on_click` | `true` | Kliknięcie wpisu centruje na nim mapę. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Pasek między mapą a listą – pod mapą lub, w formacie poziomym, obok niej – z jednym symbolem na każdy rodzaj zgłoszenia na mapie i ich liczbą. Kliknięcie ukrywa ten rodzaj na mapie i na liście, drugie go przywraca. Co jest ukryte, pamiętane jest w tej przeglądarce dla tej karty, a gdy pasek jest wyłączony, nic nie jest filtrowane. |
| `kind_<kind>_icon`, `kind_<kind>_color` | puste | Własny symbol i kolor karty dla jednego rodzaju – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – na znaczniku mapy, paśmie wzdłuż drogi, liście i pasku. W edytorze w **Układ → Ogólne → Rodzaje zgłoszeń**, dla każdego rodzaju, który może zgłosić TomTom i włączone źródła. Puste zachowuje symbol integracji i kolor karty. |
| `map_open_link` | `false` | Kliknięcie symbolu zgłoszenia otwiera jego `url` w nowej karcie przeglądarki – mapę blitzer.de dla zgłoszenia z blitzer.de, planer tras TomTom w tym miejscu dla zgłoszenia z TomTom. Zgłoszenia Lufop go nie mają, więc kliknięcie robi to, co wcześniej. Gdy ta opcja jest włączona, a Lufop nie, każde zgłoszenie ma stronę: edytor pokazuje wtedy **Kliknięcie na mapie wyróżnia wpis** jako wyłączone i wyszarzone i zachowuje to, co było dla niego zapisane. |
| `show_area_picker` | `true` | Lista rozwijana wpisów. Nie w formacie minimalnym, który nie ma nagłówka. |
| `show_planner` | `true` | **+ Nowa trasa** na końcu listy rozwijanej i planer, który otwiera. Nie w formacie minimalnym. |
| `follow_map` | `true` | Lista podąża za mapą: wymienia zgłoszenia w widocznej części mapy, a mapa nadal pokazuje wszystkie. Nie w formacie minimalnym, gdzie mapa należy do okienka. |
| `show_traffic_switch` | `true` | Przycisk **Ruch** obok przycisku odświeżania – w formacie minimalnym nad mapą okienka – który pokazuje lub ukrywa natężenie na daną chwilę. |
| `show_row_provider` | `false` | Logo tego, kto zgłosił, pod symbolem wpisu – TomTom, blitzer.de lub Lufop. |
| `show_travel_time` | `true` | Czas przejazdu trasy na żywo, duży pod tytułem – w formacie minimalnym w okienku. |
| `mini_show_travel` | `true` | Format minimalny: czwarta część wiersza, czas przejazdu trasy na żywo. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Od ilu minut opóźnienia czas przejazdu robi się żółty, a od ilu czerwony. `delay_ok_color`, `delay_warn_color` i `delay_alert_color` zastępują te trzy kolory. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Części nagłówka: tytuł, dwie odznaki, wiersz informacyjny. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Części wiersza informacyjnego: udział ruchu (trasa na żywo), nazwa wpisu, sposób wyszukiwania lub długość trasy. Chwila ostatniego pobrania jest tam zawsze – w przycisku odświeżania albo, gdy go nie ma, jako ostatnia część wiersza. W formacie minimalnym wiersz stoi pod czasem przejazdu w okienku, a udział ruchu jest jego jedyną częścią z przełącznikiem. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Części wpisu na liście: symbol rodzaju, odległość i rodzaj, miejsce, opis TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Chipy: kiedy zgłoszono i do kiedy trwa. |
| `show_row_stars` | `true` | Gwiazdki potwierdzeń blitzer.de obok chipów – jak często społeczność potwierdziła mobilny fotoradar lub kontrolę, do trzech. Każdy z trzech przełączników chipów ukrywa tylko własną część; ten jest dostępny w edytorze tylko wtedy, gdy blitzer.de jest jednym ze źródeł. |
| `show_refresh` | `true` | Przycisk odświeżania z informacją, jak dawno wpis był ostatnio pobrany – obok czasu przejazdu trasy na żywo, inaczej na końcu wiersza informacyjnego – lub osobno pod tytułem, gdy ten wiersz jest wyłączony. W formacie minimalnym obok czasu przejazdu w okienku. |
| `mini_tap_action` | *(otwiera okienko)* | Format minimalny: co robi dotknięcie dowolnej części wiersza. |

Pozostałe klucze mówią, jak rysowany jest dany element. To te, które zapisuje panel **Układ**, a ten sam zakres obejmują [zmienne CSS](../card-editor/#zmienne-css).
