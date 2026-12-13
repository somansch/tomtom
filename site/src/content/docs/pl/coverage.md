---
title: "Na całym świecie"
description: "Gdzie zgłaszają TomTom, blitzer.de i Lufop i czego się spodziewać tam, gdzie tego nie robią."
---

Integracja i jej karta wszędzie mówią w 30 językach. To, co zapełnia listę, zależy od tego, gdzie leży obszar lub trasa, bo każde źródło zgłasza we własnych krajach:

| Źródło | Gdzie zgłasza |
|---|---|
| **TomTom** | Korki, zamknięcia, roboty drogowe i wypadki w ponad 70 krajach – większość Europy, Stany Zjednoczone i Kanada, duża część Azji i Bliskiego Wschodu, Australia i Nowa Zelandia, części Afryki i Ameryki Łacińskiej; zobacz [zasięg rynkowy](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) TomTom. Trasy i czasy przejazdu działają wszędzie tam, gdzie TomTom ma mapy. Traffic API, którego używa ta integracja, nie obejmuje: Japonii i Chin. Korea Południowa jest obsługiwana tylko przez osobny koreański punkt dostępu, którego integracja nie używa. |
| **blitzer.de** | Fotoradary i kontrole, najwięcej w Niemczech i reszcie Europy, z fotoradarami także dalej – na przykład w Dubaju. W Japonii żadnych. |
| **Lufop** | 24 kraje z jego listy krajów: większość Europy, Wielka Brytania, Kanada, Australia, Nowa Zelandia, Maroko i Zjednoczone Emiraty Arabskie. Jego darmowy plan jest przeznaczony dla Francji, Belgii i Szwajcarii; płatny otwiera resztę. |

Trasa w Japonii pokazuje więc czas przejazdu i długość oraz pustą listę. Arabski i hebrajski czyta się od prawej do lewej, także na karcie.

![Karta po arabsku, czytana od prawej do lewej: trasa w Dubaju z czasem przejazdu, korkiem z TomTom oraz kamerami na czerwone światło i fotoradarami z blitzer.de i Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Karta po japońsku: trasa z Jokohamy do stacji Tokio z czasem przejazdu i długością, bez zgłoszeń, ponieważ Traffic API od TomTom nie obejmuje Japonii](../../../assets/docs/tomtom-card-japan.png)

Znasz źródło z publicznym API dla kraju, który te trzy zostawiają pusty? Propozycje są mile widziane jako [prośba o funkcję](https://github.com/somansch/tomtom/issues).
