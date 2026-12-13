---
title: "Limit"
description: "Ile kosztuje każde pobranie, jak liczy integracja, kiedy ostrzega i co się dzieje, gdy limit jest wyczerpany."
---

Darmowy plan TomTom to liczba zapytań na API miesięcznie. Integracja liczy każde wysłane zapytanie, ostrzega, zanim skończą się zapytania miesiąca, może ograniczyć dzienne zużycie i utrzymuje każdy wpis w działaniu, gdy któreś API nie ma już zapytań.

## Ile kosztuje jedno pobranie

| API | Do czego | Darmowe miesięcznie |
|---|---|---|
| Traffic Incident Details | zgłoszenia obszaru lub lokalizatora: jedno zapytanie na pobranie, o jedno więcej na każde 10 000 km² wyszukiwania. Na trasie jedno na pięć nowych zgłoszeń, zadawane raz | **2500** |
| Routing | trasa na żywo i zgłoszenia na niej: jedno zapytanie na pobranie w jej godzinach; w planerze karty jedno na podgląd i jedno przy zapisaniu (dwa z drogą powrotną) | 20 000 |
| Search (Geocoding) | adresy, z których konfiguruje się trasę; jedno wyszukanie, które sprawdza klucz | 20 000 |
| Search API | podpowiedzi podczas wpisywania adresu w planerze karty: jedno zapytanie na przerwę w pisaniu (od trzech liter) | **2500** |
| Kafelki rastrowe Traffic Flow | natężenie na mapie karty: kilka na widok, pobierane ponownie przy każdym pobraniu wpisu, gdy ktoś patrzy | 200 000 |

To wokół 2500 zapytań Incident Details trzeba planować: to około trzech pobrań na godzinę dla wszystkich wpisów instalacji razem. Przy domyślnej godzinie obszar zużywa około 720 miesięcznie; trasa na żywo tylko tyle, ile kosztują jej nowe zgłoszenia, bo same zgłoszenia przychodzą z zapytaniem Routing. Każdy formularz mówi, ile kosztuje jego wpis. Ile TomTom pobiera ponad darmowy plan, podaje jego [cennik](https://developer.tomtom.com/pricing).

Co utrzymuje liczbę w dole:

- **Dłuższy interwał aktualizacji** na obszarze lub lokalizatorze: każde pobranie to jedno zapytanie Incident Details. Przy **0** wpis jest pobierany tylko, gdy zażąda tego akcja `tomtom.refresh`.
- **Dni i godziny na trasie**: poza nimi nic nie jest pobierane.
- Wyłączone **Pobieraj szczegóły zgłoszeń** na trasie albo **Minuty między pobraniami szczegółów** pod nim – zobacz [Trasa (start/cel)](../route/).
- **Natężenie ruchu na mniejszej liczbie kart**: jego kafelki mają własny limit.

## Liczenie

Każdy wpis ma sensor **Zapytania TomTom w tym miesiącu** z liczbą według API jako atrybutami i obok po jednym sensorze na API. Urządzenie **TomTom Ogólne** ma to samo dla wszystkich wpisów razem, więc zużycie miesiąca jest na stronie urządzenia i w historii – zobacz [Tworzone encje](../entities/). Liczą to, o co pyta ta integracja: klucz używany także gdzie indziej ma w TomTom wyższą liczbę.

![Sensory diagnostyczne TomTom Ogólne: wszystkie zapytania w tym miesiącu, po jednym liczniku na API z blitzer.de i kafelkami natężenia, Lufop dzisiaj oraz Limit zagrożony ze stanem OK](../../../assets/docs/tomtom-quota-check.png)

## Ostrzeżenie, zanim miesięczny limit się skończy

Od ósmego dnia miesiąca liczba każdego API jest w dotychczasowym tempie przeliczana na koniec miesiąca, z jego rzeczywistą długością. Ostrzeżenie przychodzi w dwóch etapach, każdy jako naprawa w **Ustawienia → System → Problemy**, która podaje API i liczby – „14200 z 20000 bezpłatnych zapytań Routing po 18 dniach; w tym tempie około 24500 do końca miesiąca”:

| Etap | Kiedy | Naprawa |
|---|---|---|
| Pierwszy | Prognoza osiąga część darmowego limitu – 80 %, jeśli nie ustawiono inaczej. | **Zapytania Routing w tym miesiącu się kończą** |
| Drugi | Prognoza osiąga cały limit. | **Limit Routing nie wystarczy na miesiąc** |

Obie znikają same, gdy tempo spadnie, i z nowym miesiącem. Sensor **Limit zagrożony** na TomTom Ogólne jest przez oba etapy włączony, dla automatyzacji, która przekaże to dalej, a prognoza jest na każdym sensorze API jako `projected_month`.

## Dzienny limit Incident Details

Ostrzeżenie niczego nie zatrzymuje; dzienny limit tak. **Maksymalna liczba zapytań Incident Details dziennie** liczy wszystkie wpisy razem od północy do północy UTC. Po jej osiągnięciu do następnego dnia nie jest wysyłane żadne zapytanie Incident Details – z takim skutkiem, jaki ma [wyczerpany limit](#gdy-limit-jest-wyczerpany) – a naprawa **Dzienne zapytania Incident Details są wyczerpane** podaje liczbę, limit i godzinę jego końca w twojej strefie czasowej. **Limit zagrożony** jest w tym czasie włączony.

**80**, jeśli nie ustawiono inaczej, dzięki czemu 2500 wystarcza na miesiąc; **0** oznacza brak limitu. Pojedynczy obszar pobierany co 15 minut to 96 dziennie: wydłuż jego interwał albo podnieś liczbę.

## Gdy limit jest wyczerpany

TomTom liczy według API i na to, które nie ma już zapytań, odpowiada *insufficient funds* (brak środków), a pozostałe odpowiadają dalej. To nie jest odrzucony klucz: integracja zgłasza naprawę **TomTom nie ma już wolnych zapytań Incident Details** z API i liczbą miesiąca, a każdy wpis działa dalej na tym, co jeszcze dostaje.

| Wpis | Bez Incident Details |
|---|---|
| Obszar, lokalizator | Brak zgłoszeń TomTom. Fotoradary z dalszych źródeł i natężenie ruchu zostają. |
| Trasa | Trasa, jej czas przejazdu i jej zgłoszenia zostają. Nowe zgłoszenia przychodzą tak, jak nazywa je sama trasa – rodzaj, miejsce i opóźnienie – bez całego odcinka, numerów dróg, opisu TomTom i jego czasów. |

- Sensor **Zgłoszenia** wpisu ma przez ten czas `incident_details_ok: false`, a [karta](../card/) informuje o tym nad swoją listą.
- API jest pytane ponownie przy następnym zapytaniu do niego, nie wcześniej niż godzinę po odmowie. Naprawa znika z pierwszą odpowiedzią, a zgłoszenia, które z nią wracają, nie są ogłaszane jako nowe.
- Bez Routing nie da się wyliczyć trasy: jej pobranie się nie udaje – zobacz [gdy zapytanie się nie powiedzie](#gdy-zapytanie-się-nie-powiedzie).

![Karta na trasie z Marietty do Downtown Atlanta z czasem przejazdu, mapą i zgłoszeniem robót drogowych, a nad listą wiersz: Nowe zgłoszenia przychodzą bez szczegółów: zapytania Incident Details są na razie wyczerpane](../../../assets/docs/tomtom-card-quota-reached.png)

## Ustawienia limitu

**TomTom Ustawienia → Konfiguruj → Ostrzeżenie o limicie** ma dwie sekcje, obie zwinięte, dopóki ich nie otworzysz:

| Sekcja | Pole | Domyślnie | Co robi |
|---|---|---|---|
| **TomTom** | **Ostrzegaj, gdy zapytania miesiąca się kończą lub nie wystarczą** | wł. | Oba etapy [ostrzeżenia miesięcznego](#ostrzeżenie-zanim-miesięczny-limit-się-skończy). |
| **TomTom** | **Ostrzegaj od tego udziału zapytań miesiąca** | 80 % | Gdzie zaczyna się pierwszy etap; przy 100 % oba etapy są jednym. Instalacja sprzed 1.1.0 zachowuje swoje 100 %. |
| **TomTom** | **Maksymalna liczba zapytań Incident Details dziennie** | 80 | [Dzienny limit](#dzienny-limit-incident-details); 0 oznacza brak limitu. |
| **Lufop** | **Ostrzegaj, gdy dzienne zapytania się kończą lub wyczerpią** | wł. | To samo dla dnia Lufop – zobacz [Źródła danych](../data-sources/). |
| **Lufop** | **Ostrzegaj od tej części dziennych zapytań** | 80 % | Gdzie zaczyna się pierwszy etap Lufop; drugi przychodzi, gdy wszystkie dzienne zapytania są zużyte. |

Przełączniki dotyczą ostrzeżeń. Limit, który TomTom uznaje za wyczerpany, i osiągnięty dzienny limit są zgłaszane niezależnie od nich.

## Gdy zapytanie się nie powiedzie

Zapytanie, którego TomTom odmawia, sprawia, że pobranie się nie udaje tam, gdzie wpis nie może się bez niego obejść – klucz, który przestał działać, albo trasa bez wolnych zapytań Routing. Trzy nieudane pobrania z rzędu wywołują naprawę w **Ustawienia → System → Problemy**, która podaje przyczynę.

TomTom ogranicza też darmowy klucz do pięciu zapytań na sekundę, dla wszystkich API razem. Integracja przepuszcza wszystkie zapytania instalacji przez jedną bramkę, najwyżej cztery na sekundę i cztery jednocześnie, więc restart, który uruchamia wszystkie wpisy naraz, mieści się w tej granicy.
