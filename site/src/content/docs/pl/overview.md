---
title: "Przegląd"
description: "Co integracja TomTom robi dla Home Assistant, dla kogo jest i szybki start."
---

Żeby wiedzieć, co czeka na drodze, zwykle trzeba otworzyć aplikację w telefonie. Ta integracja przenosi zgłoszenia drogowe TomTom do Home Assistant: korki, zamknięte drogi i pasy, roboty drogowe, wypadki, unieruchomione pojazdy i pogodę na drodze – a dla dojazdu także to, ile droga teraz zajmuje. Mogą znaleźć się na twoim dashboardzie, zasilać powiadomienia, których już używasz, i odpowiadać na pytanie „co się tam teraz dzieje”, bez sprawdzania.

Konfigurujesz obszar lub trasę. Obszar to punkt środkowy plus promień. Trasę wylicza TomTom ze startu i celu – na nowo przy każdym pobraniu, z aktualnym ruchem. To, co TomTom tam zgłasza, przychodzi jako encje `geo_location`. Działają one natywnie na [karcie mapy](https://www.home-assistant.io/dashboards/map/) Home Assistant, a każda niesie swoją odległość, drogę, odcinek, którego dotyczy, i to, czym właściwie jest.

Wszystko pochodzi z własnych API TomTom, z jednym darmowym kluczem: Traffic Incident Details dla zgłoszeń obszaru, Routing API dla trasy na żywo i zgłoszeń na niej, Search API dla adresów, z których konfiguruje się trasę, oraz kafelki Traffic Flow, które karta nakłada na swoją mapę.

![Karta TomTom w trzech formatach na trasie z Marietty do Downtown Atlanta: pionowy i poziomy z czasem przejazdu, opóźnieniem przez ruch, natężeniem ruchu na mapie i wzdłuż trasy, wypadkiem i korkami po drodze, paskiem rodzajów i przyciskiem Google Maps oraz jednowierszowy format minimalny](../../../assets/docs/tomtom-card-overview.png)

Typowe powody, aby jej używać:

- **Wiadomość w chwili, gdy pojawi się coś nowego.** Powiadomienie push, komunikat głosowy albo to, czego już używasz. Dołączony [schemat](blueprint/) ustawia to bez YAML.
- **Zapytaj, co się dzieje, zanim wyruszysz.** Jedna wiadomość wymieniająca wszystko, co jest obecnie zgłoszone – o ustalonej porze, gdy wychodzisz z domu, lub na żądanie.
- **Wiedz, ile droga teraz zajmuje.** Trasa od startu do celu jest wyliczana przy każdym pobraniu z aktualnym ruchem: najszybsza teraz droga, ile minut zajmuje i ile z nich to opóźnienie, jako sensory i na karcie – oraz zgłoszenia dokładnie na tej drodze. Zobacz [Trasa](route/).
- **Umieść to na dashboardzie.** [Karta TomTom](card/) jest dostarczana z integracją: zgłoszenia wpisu jako lista, najbliższe najpierw, z mapą nad nimi, odcinkiem drogi każdego zgłoszenia narysowanym pod jego symbolem i dużym czasem przejazdu pod tytułem. Niczego nie trzeba pobierać ani rejestrować jako zasobu.
- **Zobacz, jak płynie ruch.** Mapa karty nakłada na drogi natężenie ruchu TomTom, pobierane dla widoku na ekranie, gdy patrzysz – obserwowany dojazd pokazuje więc tworzący się korek, zanim zostanie zgłoszony. Zobacz [Natężenie ruchu](card-traffic/).
- **Zobacz to na mapie**, z symbolem dla każdego rodzaju zgłoszenia, z jednym źródłem mapy na wpis.
- **Obserwuj dojazd zamiast okręgu.** Pozwól TomTom wyliczyć trasę, a wyszukiwanie przebiega wzdłuż niej.
- **Wypisz zgłoszenie w jednym wierszu.** Każda encja ma gotowe `summary`, więc karta lub powiadomienie używa jednego pola zamiast sześciu.

TomTom przypisuje każde zgłoszenie do jednego z trzynastu rodzajów: korek, zamknięty pas, zamknięta droga, roboty drogowe, wypadek, unieruchomiony pojazd, niebezpieczne warunki, mgła, deszcz, gołoledź, wiatr, podtopienie – i to, czego nie potrafi nazwać. Każdy ma przełącznik na wpisie, więc jeden wpis może zgłaszać tylko zamknięcia i wypadki, a inny wszystko; zobacz [Rodzaje zgłoszeń](kinds/).

Jeszcze jedna rzecz istnieje tylko na karcie, a nie w encji: [natężenie ruchu](card-traffic/), czyli drogi zabarwione według tego, jak płynie na nich ruch, pobierane dla części mapy widocznej na ekranie tylko wtedy, gdy ktoś na nią patrzy.

## Szybki start

1. **Zainstaluj** przez [Marketplace (HACS)](installation/#marketplace-hacs) lub [ręcznie](installation/#ręcznie).
2. Zdobądź darmowy klucz API TomTom – konfiguracja pierwszego wpisu mówi, jak to zrobić, i zajmuje to minutę: zarejestruj się na [developer.tomtom.com](https://developer.tomtom.com/), a klucz czeka w panelu. Bez metody płatności.
3. Przejdź do **Ustawienia → Urządzenia oraz usługi → Dodaj integrację** i wyszukaj „TomTom”. Wklej klucz, ustaw wartości domyślne, od których zaczyna każda nowa trasa – albo zostaw je bez zmian – i zakończ lub przejdź od razu do pierwszego wpisu: nazwij go i wybierz tryb wyszukiwania ([Dodawanie obszaru, lokalizatora lub trasy](setup/)).
4. Wybierz, co ma być zgłaszane: trzynaście [rodzajów zgłoszeń](kinds/). Domyślnie wszystkie włączone.
5. Umieść to na dashboardzie. **Dodaj kartę → TomTom** daje ci [kartę dostarczaną z integracją](card/). Albo dodaj źródło `tomtom_<entry>` wpisu do [karty mapy](map-card/).
6. Wolisz dostawać wiadomości niż sprawdzać? Utwórz automatyzację ze [schematu Report Alerts](blueprint/), który instaluje się razem z integracją. Bez YAML.

Samą integrację dodaj tylko raz. Każdy kolejny wpis dodaje się przez **Dodaj wpis** na kafelku „TomTom” – po jednym na obszar lub trasę, każdy z własnymi encjami. O klucz pyta się raz i służy on wszystkim.

To cała konfiguracja. Pozostałe strony opisują poszczególne opcje dokładniej.
