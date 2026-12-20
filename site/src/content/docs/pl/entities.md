---
title: "Tworzone encje"
description: "Każdy sensor, który tworzy integracja, urządzenie TomTom Ogólne i każdy atrybut zgłoszenia."
---

Każdy wpis tworzy te encje. Sensory są nazwane w języku twojego Home Assistant:

| Encja | Przykładowy identyfikator | Opis |
|---|---|---|
| Sensor liczby: **Zgłoszenia** | `sensor.<entry>_reports` | Ile zgłoszeń dostarcza wpis – najbliższe, do granicy **Liczba zgłoszeń**; `in_range` mówi, ile jest ich w ogóle. Jego atrybuty rozbijają liczbę na rodzaje, zawierają `last_update` i `new` – liczone z tych samych dostarczonych zgłoszeń, więc zgodne z odznaką karty – i są jedynym miejscem, w którym można odczytać ustawienia wpisu i dane trasy na żywo: `search_mode`, `new_minutes`, `distance_unit`, a na trasie na żywo `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` i `route_changed`. `incident_details_ok` ma wartość false, gdy wpis jest bez Incident Details – bo TomTom nie ma już wolnych zapytań albo osiągnięto dzienny limit – zobacz [gdy limit jest wyczerpany](../quota/#gdy-limit-jest-wyczerpany). |
| Jedna encja `geo_location` na zgłoszenie | `geo_location.<entry>_road_closed_a8` | Tworzona i usuwana, gdy zgłoszenia pojawiają się i znikają. Nie ma stałej puli encji. Nazwana według rodzaju i drogi albo miejsca, w którym zaczyna się odcinek. |
| Liczba: **Nowe przez** | `number.<entry>_new_for` | Przez ile minut zgłoszenie liczy się jako nowe. To samo ustawienie co w formularzu opcji, umieszczone tam, gdzie jest sensor, którym steruje. Jego zmiana to jedyna zmiana, która **nie** przebudowuje wpisu. |
| Przycisk: **Odśwież** | `button.<entry>_refresh` | Odpytuje wpis od razu, niezależnie od jego interwału. To samo co akcja `tomtom.refresh`. |
| Sensor diagnostyczny: **Ostatnia aktualizacja** | `sensor.<entry>_last_updated` | Kiedy wpis ostatnio pobrał swoje zgłoszenia. |
| Sensory liczby: **Wszystkie fotoradary**, **Nowe fotoradary** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Ile z dostarczonych zgłoszeń pochodzi z blitzer.de lub Lufop i ile z nich zgłoszono w oknie „nowe” wpisu – te same zgłoszenia, które liczy **Zgłoszenia** i pokazuje karta, więc liczba nowych to odznaka karty. Liczba nowych maleje sama z upływem czasu, raz na minutę, między pobraniami. Liczba według źródła (`blitzer`, `lufop`) i według rodzaju jako atrybuty, `in_range` dla liczby ponad granicą oraz `sources_ok`: false, gdy blitzer.de lub Lufop nie odpowiada, a po trzech takich pobraniach jego zgłoszenia znikają z liczby, aż znów odpowie. Fotoradar zgłoszony przez oba źródła liczy się raz, przy obu. |
| Tylko trasa na żywo: **Czas przejazdu**, **Opóźnienie przez ruch**, **Długość trasy** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Ile trasa teraz zajmuje, ile z tego to opóźnienie i jaką ma długość – zobacz [Trasa (start/cel)](../route/). |
| Sensor diagnostyczny: **Zapytania TomTom w tym miesiącu** | `sensor.<entry>_tomtom_requests_this_month` | Każde zapytanie, które ten wpis wysłał do TomTom w tym miesiącu kalendarzowym, z liczbą według API i sumą poprzedniego miesiąca jako atrybutami. Z nowym miesiącem zaczyna od zera. Obok po jednym sensorze na API, wśród nich **blitzer.de w tym miesiącu**, gdy to źródło jest włączone. |
| Sensory diagnostyczne: **Incident Details w tym miesiącu**, **Routing w tym miesiącu**, **Geocoding w tym miesiącu**, **Kafelki natężenia w tym miesiącu** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | To samo, po jednym na API, które obciąża ten wpis, każdy względem własnego darmowego limitu – kafelki natężenia to te, które karta pobrała, gdy pokazywała ten wpis. |

## TomTom Ogólne

Wpis **⚙ TomTom Ustawienia** ([Konfiguracja](../setup/#tomtom-ustawienia)) ma urządzenie **TomTom Ogólne** z sumami instalacji: wszystkie wpisy razem plus to, co nie należy do żadnego – sprawdzenie klucza i kafelki natężenia.

| Encja | Przykładowy identyfikator | Opis |
|---|---|---|
| **Wszystkie zapytania w tym miesiącu** | `sensor.tomtom_general_all_requests_this_month` | Każde zapytanie miesiąca, z liczbą według API jako atrybutami. |
| Sensor binarny **Limit zagrożony** | `binary_sensor.tomtom_general_quota_at_risk` | Włączony, gdy przewiduje się, że darmowy limit któregoś API skończy się w tym miesiącu, gdy TomTom mówi, że któryś jest wyczerpany, i gdy osiągnięto dzienny limit Incident Details – zobacz [Limit](../quota/). Które API są zagrożone i przewidywana liczba każdego API na koniec miesiąca jako atrybuty; `used_up` wymienia te, których TomTom odmawia, a `incident_details_day_limit` i `incident_details_day_limit_reached` podają dzienny limit i to, czy dziś go osiągnięto. |
| **Incident Details w tym miesiącu**, **Routing w tym miesiącu**, **Geocoding w tym miesiącu**, **Reverse Geocoding w tym miesiącu**, **Wyszukiwanie w tym miesiącu**, **Kafelki natężenia w tym miesiącu**, a przy włączonym źródle **blitzer.de w tym miesiącu** i **Lufop dzisiaj** | `sensor.tomtom_general_incident_details_this_month`, ... | Po jednym na API – sześć, które wymienia własny panel TomTom – każdy z darmowym limitem jako `free_per_month` oraz `remaining` i `used_percent` obok. |

## Urządzenie wpisu

Każdy wpis ma własne **urządzenie**, nazwane tak jak wpis. Pole **modelu** urządzenia mówi, jak wpis wyszukuje: `Radius`, `Tracker` lub `Route`. Wszystkie encje wpisu, razem ze znacznikami, są zebrane na tej jednej karcie urządzenia.

Każde `last_update` to chwila, w której wpis ostatnio *pobrał* dane, a nie chwila, w której dane ostatnio się zmieniły.

## Atrybuty zgłoszenia

Encja `geo_location` każdego zgłoszenia zawiera:

| Atrybut | Opis |
|---|---|
| `state` | Odległość w km (lub milach). Od punktu środkowego obszaru, od lokalizatora albo – na trasie – droga wzdłuż trasy od jej startu do miejsca, w którym zaczyna się zgłoszenie, więc znaczniki czyta się jak przejazd: to na 3. km, tamto na 23. km. |
| `source` | `tomtom_<entry>`, wyświetlana nazwa małymi literami, zamieniona na identyfikator. Pozwala karcie mapy wybrać jeden wpis. |
| `area` | Wyświetlana nazwa nadana temu wpisowi. |
| `type` | Rodzaj jako klucz – zobacz [Rodzaje zgłoszeń](../kinds/). |
| `type_name` | To samo słowami, w języku **serwera** z **Ustawienia → System → Ogólne**: „Roboty drogowe” na polskim. |
| `summary` | Całe zgłoszenie w jednym czytelnym wierszu, aby karta wypisywała jedno pole zamiast sześciu: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Rodzaj, długość odcinka, minuty, które kosztuje, miejsce, a po myślniku własny opis TomTom. Pojawiają się tylko dane przysłane przez TomTom. |
| `description` | Własny opis TomTom tego, co się dzieje, w języku serwera, jeśli TomTom go ma: „Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks”. |
| `events` | To samo jako lista, każde z kodem zdarzenia TomTom `code`, jego `description` i `category`. |
| `id`, `short_id` | Identyfikator zdarzenia w TomTom i jego końcówka po ostatnim myślniku – postać, którą podają odcinki trasy na żywo i pod którą zapisana jest encja: część przed nią nazywa źródło, z którego TomTom ma zdarzenie, i różni się między regionami. Zgłoszenie z blitzer.de jest zapisane pod identyfikatorem blitzer.de po jego początkowej cyfrze – `94657` lub `98878-T1` dla drugiego fotoradaru w jednym miejscu – a zgłoszenie z Lufop pod identyfikatorem Lufop. Każdy z nich można wpisać na czarną listę. |
| `road`, `roads` | Numery dróg, „A8 / E52”, oraz jako lista. Na ulicy puste. |
| `from`, `to`, `place` | Gdzie odcinek się zaczyna i kończy, tak jak nazywa to TomTom, oraz jedno i drugie razem z drogą w całości. |
| `length` | Odcinek w metrach. |
| `delay`, `delay_minutes` | Ile kosztuje: sekundy tak, jak przysyła je TomTom, oraz zaokrąglone w górę do pełnych minut. Brak tam, gdzie TomTom ich nie podaje – na przykład przy zamknięciu drogi. Na trasie: opóźnienie zmierzone na niej teraz. |
| `speed`, `speed_unit` | Przy zgłoszeniu trasy: jak szybko ruch przejeżdża przez odcinek, w jednostce prędkości systemu: km/h albo mph w systemie imperialnym. |
| `magnitude`, `magnitude_name` | Jak poważne: `minor`, `moderate`, `major`, `indefinite` (zamknięcie) lub `unknown`, oraz odpowiednie słowo. |
| `probability` | `certain`, `probable`, `risk_of` lub `improbable`. |
| `created`, `created_at` | Kiedy TomTom zgłosił je po raz pierwszy – lub, dla zgłoszenia trasy, którego szczegółów jeszcze nie pobrano, kiedy ten wpis zobaczył je po raz pierwszy: `2026-10-16 21:25:30` w czasie lokalnym i to samo w ISO 8601. |
| `ends_at` | Kiedy TomTom spodziewa się końca, w ISO 8601, jeśli to podaje. |
| `polyline` | Odcinek drogi jako linia łamana w kodowaniu Google. [Karta TomTom](../card/) rysuje go jako pasmo wzdłuż drogi. |
| `end_latitude`, `end_longitude` | Drugi koniec tego odcinka; `latitude` i `longitude` to jego początek. |
| `reports`, `last_report_at` | Ilu kierowców to zgłosiło i kiedy ostatni, przy zgłoszeniu społeczności. |
| `provider`, `providers` | Kto je zgłosił – `tomtom`, `blitzer` lub `lufop` – i każde źródło, które je ma. |
| `speed_limit`, `confirmed_at`, `confirmations` | Przy fotoradarze z blitzer.de: jego ograniczenie w km/h, kiedy społeczność ostatnio go potwierdziła i ile razy. |
| `url` | Link do zgłoszenia. Z blitzer.de: mapa blitzer.de z otwartym zgłoszeniem – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Z TomTom: planer tras TomTom wycentrowany na odcinku i do niego przybliżony – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planer nie ma strony dla pojedynczego zgłoszenia, więc to jest jego miejsce, a zgłoszenie widać tam, gdy w planerze włączone są informacje o ruchu. Link nie zawiera języka: planer wybiera język czytelnika. Przy zgłoszeniu z Lufop brak. |
| `blitzer_key` | Przy zgłoszeniu z blitzer.de: własny identyfikator blitzer.de, ten, który podają linki jego mapy. |

`icon` encji to własna ikona rodzaju – `mdi:car-multiple` dla korka, `mdi:excavator` dla robót drogowych – i to ją karta rysuje w znaczniku i na początku wpisu na liście.
