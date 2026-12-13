---
title: "Obszar i lokalizator"
description: "Pola obszaru i lokalizatora: środek, promień, rodzaje zgłoszeń, limity i interwał aktualizacji."
---

Obszar to punkt środkowy plus promień; lokalizator to ten sam okrąg wokół miejsca, w którym akurat jest urządzenie. Oba konfiguruje się tak samo.

## Obszar (promień)

| Pole | Opis |
|---|---|
| **Wyświetlana nazwa** | Dowolnie wybrana nazwa tego wpisu. Nazywa urządzenie wpisu, a przez nie każdy identyfikator encji (`sensor.home_reports`). Jest też atrybutem `area` każdej encji. Późniejsza zmiana nazwy jest bezpieczna: encje są rozpoznawane po wpisie, nie po jego nazwie. |
| **Obszar** | Przesuń mapę na wybrany punkt środkowy, a potem dopasuj okrąg promienia. Zgłaszane jest wszystko wewnątrz, zgodnie z przełącznikami w **Zgłoszenia**. Do **50 km** – największe pole, na które TomTom odpowiada jednym zapytaniem, to 10 000 km², czyli kwadrat o boku 100 km. |
| **Zgłoszenia** | Lista trzynastu, po jednym na rodzaj – zobacz [Rodzaje zgłoszeń](../kinds/). Domyślnie wszystkie zaznaczone. |
| **Tylko zgłoszenia, których TomTom jest pewny** | TomTom ocenia każde zgłoszenie jako `certain`, `probable`, `risk_of` lub `improbable`: korek zmierzony z jadących aut jest pewny, roboty drogowe od zarządcy drogi prawdopodobne, pojedyncze zgłoszenie kierowcy to ryzyko. Włączone – domyślnie – zostawia dwa pierwsze. Wyłączone: niepewne też przychodzą. |
| **Korek od tego opóźnienia** | Korek jest zgłaszany, gdy zmierzone przez TomTom opóźnienie osiągnie tyle minut. Domyślnie **0**: każdy korek, także kilkusekundowy; 5 zostawia te warte objazdu. Korek, dla którego TomTom nie podaje opóźnienia, liczy się jako bez opóźnienia. |
| **Liczba zgłoszeń** | Górna granica tego, ile zgłoszeń jest jednocześnie śledzonych jako encje, najbliższe najpierw. Domyślnie 20. Centrum miasta ma setki drobnych zamknięć; granica utrzymuje listę encji czytelną. |
| **Interwał aktualizacji** | Minuty między pobraniami. Domyślnie **60** i to liczba, na którą trzeba uważać: każde pobranie to jedno zapytanie do Incident Details od TomTom, które ma 2500 darmowych miesięcznie – zobacz [ile kosztuje jedno pobranie](../quota/#ile-kosztuje-jedno-pobranie). **0** wyłącza automatyczne pobieranie; wpis odświeża się wtedy tylko przez akcję `tomtom.refresh`. Niezależnie od tej wartości nowy wpis pobiera dane raz od razu, podobnie jak każdy wpis po restarcie. |
| **Liczy się jako nowe przez** | Przez ile minut zgłoszenie liczy się jako nowe, dla atrybutu `new` sensora liczby i odznaki NOWE na karcie. Domyślnie 60. **0** wyłącza oznaczanie. Także na stronie urządzenia wpisu, jako encja liczbowa. |
| **Tylko te drogi** | Numery dróg po przecinku, `A8, A99, B2`. Zostają tylko zgłoszenia, które TomTom przypisuje do jednej z nich – na przykład autostrady dojazdu, bez każdej bocznej ulicy przy nich. Porównywane bez uwzględniania wielkości liter i spacji. Puste zachowuje każdą drogę. |
| **Czarna lista** | Identyfikatory zdarzeń po przecinku, które mają zostać pominięte. Własne aplikacje TomTom nigdy nie pokazują identyfikatora; to atrybut `id` encji zgłoszenia – lub `short_id`, jego końcówka po ostatnim myślniku – w szczegółach encji. |

## Lokalizator (promień)

Ten sam okrąg co w obszarze, wokół miejsca, w którym lokalizator jest w chwili każdego pobrania. Do wyboru są tylko lokalizatory, które obecnie podają współrzędne: taki, który zna jedynie „w domu” i „poza domem”, nie ma pozycji, wokół której można narysować okrąg.

| Pole | Opis |
|---|---|
| **Lokalizator** | Lokalizator, za którym podążać. |
| **Promień (metry)** | Jak szeroki okrąg wokół niego przeszukiwać, od 50 do 50 000 m. Domyślnie 1000. |

Cała reszta to formularz obszaru, pole po polu. Lokalizator bez pozycji sprawia, że pobranie się nie udaje – encje są wtedy niedostępne, zamiast zgłaszać okrąg wokół niczego – a trzy nieudane pobrania z rzędu wywołują naprawę, która podaje przyczynę.
