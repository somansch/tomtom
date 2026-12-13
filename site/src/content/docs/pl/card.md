---
title: "Karta TomTom"
description: "Karta dostarczana z integracją: jej dodawanie, trzy formaty i co potrafi."
---

Własna karta integracji. Jedna lista, która odpowiada na pytanie „co jest teraz na mojej drodze”, dla każdego wpisu: każde zgłoszenie, które TomTom dla niego ma, najbliższe najpierw, z mapą nad nimi, która może odzwierciedlać listę albo nią sterować – a na trasie na żywo także to, ile droga teraz zajmuje.

Jest dostarczana z integracją. Nie trzeba niczego pobierać, niczego kopiować do `www` ani rejestrować jako zasobu dashboardu: karta jest po prostu dostępna pod nazwą **TomTom** w wyborze kart. Zasób, który pojawia się w **Ustawienia → Panele → Zasoby**, należy do integracji.

Wszystko, co rysuje, jest już w stanie interfejsu: zgłoszenia to encje `geo_location`, nazwy wpisów i ich tryb wyszukiwania pochodzą z rejestru urządzeń, chwila ostatniej aktualizacji i czas przejazdu z sensora **Zgłoszenia** wpisu, a to, co liczy się jeszcze jako nowe, z własnego okna czasowego wpisu. Odległości są w km lub milach, zgodnie z [TomTom Ustawienia](../setup/#tomtom-ustawienia) albo z systemem jednostek twojego Home Assistant, a liczby, godziny i daty są zapisane tak, jak mówi twój profil – według jego formatu liczb, godziny i daty oraz strefy czasowej.

Kartę razem z edytorem możesz wypróbować na [stronie startowej](../../#playground) tej witryny.

## Dodawanie karty

- **Dodaj kartę → TomTom.** Gdy nie wybrano wpisu, karta oferuje każdy skonfigurowany na własnej liście rozwijanej.
- **Zakładka „Według encji” w wyborze kart.** Wybierz dowolne zgłoszenie, liczbę lub okno czasowe, a karta zostanie dla niego zaproponowana, od razu przypięta do wpisu, do którego należy ta encja.

## Formaty

`layout`, pierwsze ustawienie w edytorze. Obraz pokazuje wszystkie trzy, na trasie w Atlancie:

![Karta TomTom w trzech formatach na trasie z Marietty do Downtown Atlanta: pionowy i poziomy z czasem przejazdu, opóźnieniem przez ruch, natężeniem ruchu na mapie i wzdłuż trasy, wypadkiem i korkami po drodze, paskiem rodzajów i przyciskiem Google Maps oraz jednowierszowy format minimalny](../../../assets/docs/tomtom-card-overview.png)

| Wartość | Co to jest |
|---|---|
| `portrait` | Mapa u góry, lista pod nią. Wartość domyślna. |
| `landscape` | Mapa i lista obok siebie. |
| `minimal` | Jeden wiersz z maksymalnie czterema częściami – wszystko, co zgłasza wpis, co z tego jest jeszcze nowe, ile kosztują korki wśród nich, a na trasie na żywo ile teraz trwa, w kolorze zależnym od opóźnienia – a każda otwiera okienko z tym, co policzyła. |

## Co potrafi

- **Wybierz wpis na karcie** albo przypnij ją do jednego.
- **Pokaż, ile teraz trwa trasa na żywo.** Czas przejazdu jest duży pod tytułem, a wiersz pod nim mówi, ile z tego to ruch, na zielono, żółto lub czerwono według wybranych przez ciebie progów.
- **Mapa, która odpowiada liście.** Kliknięcie wpisu może wycentrować mapę na tym zgłoszeniu.
- **Rysuj trasę na mapie**, pod zgłoszeniami, dopasowaną do widoku, gdy karta rysuje ją po raz pierwszy; na wpisie trasy każda odległość to droga wzdłuż trasy od jej startu, więc lista czyta się w kolejności jazdy.
- **Rysuj odcinek drogi, którego dotyczy zgłoszenie**, jako pasmo pod jego symbolem w kolorze jego rodzaju: ciemnoczerwone z białymi paskami pośrodku dla zamkniętej drogi; pomarańczowe dla robót drogowych i zamkniętego pasa; czerwone dla korka; bursztynowe dla całej reszty. Ten sam kolor ma symbol na mapie i symbol na początku wiersza zgłoszenia, więc lista czyta się jak mapa.
- **Własny symbol i kolor dla rodzaju zgłoszenia**, w **Układ → Ogólne → Rodzaje zgłoszeń** – na znaczniku mapy, paśmie wzdłuż drogi, liście i pasku. Puste zachowuje symbol integracji i kolory podane powyżej.
- **Pasek rodzajów na mapie**, między mapą a listą, z jednym symbolem na każdy rodzaj na mapie i ich liczbą; kliknięcie ukrywa ten rodzaj na mapie i na liście, drugie go przywraca – pamiętane w tej przeglądarce dla tej karty.
- **Kliknięcie zgłoszenia otwiera jego stronę.** **Kliknięcie na mapie otwiera zgłoszenie** w ustawieniach mapy sprawia, że kliknięcie symbolu otwiera zgłoszenie z blitzer.de na mapie blitzer.de, a zgłoszenie z TomTom w planerze tras TomTom, przybliżonym do jego odcinka. Lufop nie ma strony dla fotoradaru.
- **Zachowaj mapę, gdy nic nie zgłoszono**, dopasowaną do okręgu, który przeszukuje wpis, lub do jego trasy.
- **Własny motyw mapy.** **Motyw mapy** w **Układ → Mapa** rysuje mapę jasną lub ciemną niezależnie od motywu dashboardu – na przykład jasną mapę na ciemnym dashboardzie; **Automatycznie** podąża za motywem Home Assistant.
- **Otwórz wpis w Google Maps.** **Pokaż przycisk Google Maps** w **Ustawienia → Ogólne** umieszcza pinezkę Google w prawym górnym rogu mapy, także na mapie okienka w formacie minimalnym. Kliknięcie otwiera w nowej karcie przeglądarki trasę ze startem, punktami pośrednimi i celem w planerze tras Google, a obszar lub lokalizator w jego środku. Domyślnie wyłączone.
- **Pokaż natężenie ruchu.** Własne kolorowanie dróg TomTom, nałożone na mapę, gdy karta jest widoczna. Zobacz [Natężenie ruchu](../card-traffic/).
- **Lista podąża za mapą.** Mapa pokazuje każde zgłoszenie wpisu; lista te w jej widocznej części – przesuń lub przybliż, a lista podąży. **Lista podąża za mapą** w **Treść** to wyłącza i lista pokazuje wszystkie. Symbol każdego zgłoszenia stoi na swoim punkcie, podobnie dymek grupy – a nie na ogonku pod nim – więc z mapy można odczytać, gdzie jest zgłoszenie.
- **Zaplanuj trasę na karcie**, ze startem, punktami pośrednimi i celem, i zapisz ją jako wpis. Zobacz [Planowanie trasy](../card-planner/).
- **Sortuj według odległości, od najnowszych lub od najstarszych.** **Mierz odległość od środka wpisu, od mapy albo od osoby lub strefy.**
- **Oznacz to, co nowe**, według własnych okien czasowych wpisu, odznaką, która zawęża kartę do nowych zgłoszeń.
- **Powiedz, ile kosztują korki**: czerwona odznaka obok odznaki NOWE sumuje opóźnienie każdego zgłoszenia, które je ma, a po kliknięciu zawęża kartę do tych zgłoszeń.
- **Zwiń długą listę**, **odświeżaj na żądanie** przyciskiem, który mówi też, jak dawno wpis był ostatnio pobrany, i użyj **akcji dotknięcia w formacie minimalnym**.
- **Powiedz, gdy czegoś brakuje.** Wiersz nad listą, także nad listą okienka, gdy ostatnia aktualizacja wpisu się nie powiodła i widoczne dane są wcześniejsze, gdy obszar lub lokalizator jest bez zgłoszeń TomTom, bo nie ma już zapytań Incident Details, i gdy nowe zgłoszenia trasy przychodzą bez szczegółów.

![Przycisk Google Maps w prawym górnym rogu mapy trasy z Elizabeth przez Newark i Clifton do Paterson w New Jersey, z podpowiedzią Otwórz w Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
