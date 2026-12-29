---
title: "Źródła danych"
description: "blitzer.de i Lufop jako dalsze źródła obok TomTom: co dodają, jak często są pytane i jakie mają limity."
---

TomTom to jedyne źródło, które ma każdy wpis. Dalsze włącza się dla wszystkich wpisów naraz w **⚙ TomTom Ustawienia → Konfiguruj → Źródła danych**, a każdy wpis nadal sam wybiera swoje rodzaje. Źródło dodaje tylko to, czego TomTom nie ma, we własnych rodzajach: nie bierze się z niego niczego, co zgłasza także TomTom, więc żadne zgłoszenie nie stoi na liście dwa razy.

## blitzer.de

Fotoradary i kontrole drogowe, stacjonarne i mobilne, w Niemczech i krajach sąsiednich. Bez klucza, bez konta. Dzielą się na siedem rodzajów według tego, co jest mierzone – fotoradar stacjonarny, mobilny, na przyczepie, kamera na czerwone światło, odcinkowy pomiar prędkości, kontrola odstępu, kontrola policyjna – każdy z własnym symbolem, wszystkie rysowane na czerwono.

Ósmy rodzaj przynosi komunikaty drogowe policji, które przekazuje blitzer.de: pełny komunikat w języku niemieckim w jednym punkcie – „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” – w `description`, z drogą i miejscowością jako miejscem, pod megafonem w tej samej czerwieni.

Zgłoszenie jest nazwane według tego, czym dokładnie jest (kamera na czerwone światło z pomiarem prędkości, fotoradar w tunelu, kontrola trzeźwości), z ograniczeniem po nazwie – `speed_limit` jako atrybut – potem ulica i miejscowość, a następnie własna uwaga blitzer.de w `description`, jeśli jest. Mobilny fotoradar lub kontrola niesie potwierdzenie społeczności: kiedy było ostatnie, `confirmed_at`, i ile ich było, `confirmations` – karta pokazuje jedno i drugie, liczbę jako maksymalnie trzy gwiazdki. O kontrole wagi i wysokości nie pyta się.

Każde zgłoszenie mówi w `provider`, kto je zgłosił – `tomtom`, `blitzer` lub `lufop` – a karta może pokazać logo źródła pod jego symbolem: **Logo dostawcy** w **Ustawienia → Lista**.

### Jak często jest pytany

W obszarze źródło jest pytane raz na pobranie – a tam, gdzie odpowiedź wraca zgrupowana, co w mieście dzieje się powyżej kilkuset znaczników, o każdą grupę pyta się ponownie w mniejszym polu: okrąg 10 km nad Monachium dał około 30 zapytań na pobranie. Wzdłuż trasy na żywo pyta się pole po polu, co 6 km, najwyżej 40 pól na pobranie, i zostaje tylko to, co stoi w odległości do 60 m od linii trasy – droga i jej pobocza, ta sama tolerancja, którą integracja Blitzer stosuje dla trasy wyliczonej przez TomTom.

Zdarzało się, że blitzer.de blokował adres, który pyta zbyt często, więc dla wpisu z włączonym tym źródłem rozsądnym tempem jest godzina między pobraniami. Każde zapytanie liczy się w sensorze **blitzer.de w tym miesiącu** wpisu i w sumie instalacji; nie ma limitu, z którym można by je porównać. Nieudane pobranie blitzer.de nic nie kosztuje pobrania TomTom: zgłoszenia, które przyniosło ostatnio, zostają, aż znów odpowie, a dziennik informuje o tym raz.

Słowo o pochodzeniu: blitzer.de nie opublikował API. Integracja czyta to, co czyta własna mapa tej strony, tak jak od lat robi to integracja Blitzer – może się to zmienić lub zostać zamknięte według uznania blitzer.de i dlatego źródło jest wyłączone, dopóki go nie włączysz.

## Lufop

Fotoradary stacjonarne, mobilne (w tym urządzenia przy robotach drogowych) i na czerwone światło oraz odcinkowe pomiary prędkości, z bazy radarów [lufop.net](https://lufop.net): udokumentowane API z darmowym osobistym kluczem z [api.lufop.net](https://api.lufop.net/), wpisywanym w **Źródła danych** razem z jednym krajem, o który pyta każdy wpis – zapytanie dotyczy jednego kraju, a darmowy plan odpowiada dla Francji, Belgii i Szwajcarii: 200 zapytań dziennie, 10 na minutę i 200 radarów na zapytanie. Przy zapisanym kluczu lista zawiera kraje, na które pozwala jego plan.

Integracja zachowuje co najmniej 6,5 s odstępu między kolejnymi zapytaniami całej instalacji i pyta o trasę okręgami 5 km co 8 km, najwyżej 12 na pobranie, więc przy dziennych 200 trzeba uważać na długą trasę i krótki interwał.

Radary trafiają do czterech rodzajów, które Lufop rozróżnia; `provider` ma wartość `lufop`. Fotoradar, który mają zarówno blitzer.de, jak i Lufop – ten sam rodzaj w odległości do 40 m – to jedno zgłoszenie, to z blitzer.de z jego uwagą i potwierdzeniami, a `providers` wymienia oba źródła.

### Dzień według Lufop

Plan Lufop liczy dzień po dniu, od północy do północy UTC, więc jego zapytania są liczone według tego samego dnia: **Lufop dzisiaj** dla wpisu i dla instalacji, z 200 zapytaniami planu i tym, co zostało, jako atrybutami, a ostrzeżenie o limicie informuje o tym – jako naprawa i na sensorze **Limit zagrożony** – gdy dzisiejsza liczba osiągnie część ustawioną w sekcji **Lufop** ostrzeżenia o limicie – 80 %, jeśli jej nie zmieniono, z własnym przełącznikiem.

Liczą się tam własne dane Lufop: co kwadrans integracja pyta dokument klucza Lufop (wywołanie, które nie zużywa limitu), ile zapytań klucz dziś zużył i ile pozwala jego plan – Lufop liczy też wszystko inne, co używa tego klucza, a limit płatnego planu zastępuje darmowe 200. Sensor podaje to, co zostało, jako `lufop_remaining_today`, a plan jako `lufop_plan`.

Gdy dzienny limit jest zużyty, naprawa mówi to wprost: Lufop odrzuca każde zapytanie do północy UTC, a naprawa podaje tę godzinę w czasie lokalnym.

![Karta po niemiecku na trasie do Berlina: trasa z natężeniem ruchu, pasek rodzajów obok mapy, zamknięcie pasa z TomTom z opisem i mobilny fotoradar z blitzer.de potwierdzony przez społeczność trzema gwiazdkami](../../../assets/docs/tomtom-card-berlin.png)
