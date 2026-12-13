---
title: "Wereldwijd"
description: "Waar TomTom, blitzer.de en Lufop melden, en wat je kunt verwachten waar ze dat niet doen."
---

De integratie en haar kaart spreken overal 30 talen. Wat de lijst vult, hangt af van waar het gebied of de route ligt, omdat elke bron in haar eigen landen meldt:

| Bron | Waar ze meldt |
|---|---|
| **TomTom** | Files, afsluitingen, wegwerkzaamheden en ongevallen in meer dan 70 landen - het grootste deel van Europa, de Verenigde Staten en Canada, een groot deel van Azië en het Midden-Oosten, Australië en Nieuw-Zeeland, delen van Afrika en Latijns-Amerika; zie TomToms [marktdekking](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Routes en reistijden werken overal waar TomTom kaarten heeft. Niet gedekt door de Traffic API die deze integratie gebruikt: Japan en China. Zuid-Korea wordt alleen bediend via een apart Koreaans eindpunt dat de integratie niet gebruikt. |
| **blitzer.de** | Flitsers en controles, het sterkst in Duitsland en de rest van Europa, met ook flitsers verder weg - in Dubai bijvoorbeeld. Geen in Japan. |
| **Lufop** | De 24 landen van zijn landenlijst: het grootste deel van Europa, het Verenigd Koninkrijk, Canada, Australië, Nieuw-Zeeland, Marokko en de Verenigde Arabische Emiraten. Het gratis abonnement is bedoeld voor Frankrijk, België en Zwitserland; een betaald abonnement opent de rest. |

Een route in Japan toont daarom haar reistijd en lengte, en een lege lijst. Arabisch en Hebreeuws lezen van rechts naar links, ook op de kaart.

![De kaart in het Arabisch, van rechts naar links gelezen: een route in Dubai met haar reistijd, een file van TomTom en roodlichtcamera's en flitsers van blitzer.de en Lufop](../../../assets/docs/tomtom-card-dubai.png)

![De kaart in het Japans: een route van Yokohama naar het station van Tokio met haar reistijd en lengte, en zonder meldingen, omdat TomToms Traffic API Japan niet dekt](../../../assets/docs/tomtom-card-japan.png)

Ken je een bron met een openbare API voor een land dat deze drie leeg laten? Suggesties zijn welkom als [functieverzoek](https://github.com/somansch/tomtom/issues).
