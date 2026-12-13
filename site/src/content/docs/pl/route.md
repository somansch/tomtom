---
title: "Trasa"
description: "Trasa, którą TomTom wylicza na nowo przy każdym pobraniu, z aktualnym ruchem: jej pola, sensory i koszt."
---

Trasa, którą TomTom wylicza ze startu, celu i opcjonalnych punktów pośrednich – i wylicza na nowo przy każdym pobraniu, z aktualnym ruchem: najszybsza teraz droga, ile trwa, ile z tego to opóźnienie, i zgłoszenia dokładnie na tej drodze. Każdy koniec to strefa, punkt na mapie lub adres; adres jest wyszukiwany przez geokoder TomTom i pokazywany, zanim zostanie przyjęty.

## Pola

| Pole | Opis |
|---|---|
| **Utwórz też drogę powrotną** | Drugi wpis, od celu do startu, wyliczany w tym kierunku – na autostradzie droga powrotna to druga jezdnia, a korek na jednej nie jest korkiem na drugiej. **Nazwa drogi powrotnej** nadaje jej nazwę; na przykład „Dom” i „Praca”. Dostępne tylko podczas konfigurowania trasy. |
| **Dni, w które trasa jest aktualizowana**, **Od**, **Do** | Kiedy trasa w ogóle jest pobierana. Poza tymi godzinami nic nie jest pobierane – ani trasa, ani zgłoszenia – dopóki nie zażąda tego akcja `tomtom.refresh`. Każdy dzień i ta sama godzina na obu końcach oznacza zawsze; przedział przez północ przechodzi na następny dzień. Droga powrotna ma własne godziny w tym samym formularzu, bo jeździ się nią o innej porze dnia. |
| **Pobieraj szczegóły zgłoszeń** | Czy Incident Details jest pytane o resztę nowego zgłoszenia: cały odcinek, jego początek i koniec, numery dróg, opis TomTom i jego czasy – jedno zapytanie na pięć nowych zgłoszeń. Domyślnie włączone. Gdy jest wyłączone, trasa nie kosztuje żadnego zapytania Incident Details, a jej zgłoszenia pokazują to, co podaje sama trasa: rodzaj, miejsce i opóźnienie. |
| **Minuty między pobraniami szczegółów** | Jak często pobierane są szczegóły, niezależnie od tego, jak często pobierana jest trasa. Puste – domyślnie – oznacza przy każdym pobraniu. Przy 30 nowe zgłoszenie pojawia się od razu tak, jak podaje je trasa, a jego szczegóły docierają w ciągu pół godziny: kilka zgłoszeń na zapytanie i żadnego dla korka, który w międzyczasie zniknął. |

Sama trasa jest upraszczana do kilkuset punktów i zapisywana z wpisem, a przy każdym pobraniu zastępowana aktualną. Gdy najszybszą drogą staje się inna, wpis wywołuje zdarzenie `tomtom_route_changed`.

## Co dodaje trasa

Trasa na żywo przynosi więcej niż swoje zgłoszenia:

- Trzy dodatkowe sensory: **Czas przejazdu**, **Opóźnienie przez ruch** i **Długość trasy**, w minutach i kilometrach, z czasem bez ruchu, typowym czasem dla danej godziny i chwilą ich wyliczenia jako atrybutami.
- **Opóźnienie** to czas przejazdu minus czas na wolnej drodze – cokolwiek stoi na przeszkodzie. Własne `trafficDelayInSeconds` TomTom liczy tylko korki, a roboty drogowe przejeżdżane w żółwim tempie kosztują minuty, których ono nie liczy.
- Na [karcie](../card/): duży czas przejazdu pod tytułem, wiersz pod nim mówiący na zielono, żółto lub czerwono, ile z tego to ruch, oraz odcinki trasy spowalniane przez ruch, zabarwione wzdłuż linii.
- Same zgłoszenia przychodzą z każdą trasą, bez dodatkowego zapytania: Routing API podaje to, przez co przebiega trasa – korek, roboty drogowe, zamknięcie, wypadek – jako jej odcinki, każdy z identyfikatorem TomTom. Dla nowych Incident Details jest pytane o resztę – opis TomTom, drogę, gdzie odcinek się zaczyna i kończy, od kiedy i do kiedy – pięć zgłoszeń na zapytanie, a odpowiedź jest zachowywana, więc o korek, który stoi godzinę, pyta się raz, a nie przy każdym pobraniu. Dopóki szczegóły nie nadejdą, zgłoszenie pokazuje to, co mówi odcinek. Sprawdzane są tylko zgłoszenia, które wpis pokazuje – wyłączony rodzaj, korek poniżej **Korek od tego opóźnienia** ani zgłoszenie z czarnej listy nic nie kosztują – a **Pobieraj szczegóły zgłoszeń** wyłącza te sprawdzenia lub je rozrzedza.

## Zalecenie dla dojazdu

Jedna trasa tam i droga powrotna, każda z własnymi godzinami – w dni robocze od 06:00 do 09:00 dla drogi do pracy, od 15:00 do 19:00 dla drogi do domu – pobierane co 15 minut. W tych godzinach każde pobranie to jedno zapytanie Routing plus jedno zapytanie Incident Details na pięć nowych zgłoszeń; poza nimi żadnego.
