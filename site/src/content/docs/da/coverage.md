---
title: "Verden rundt"
description: "Hvor TomTom, blitzer.de og Lufop melder, og hvad du kan forvente, hvor de ikke gør."
---

Integrationen og dens kort taler 30 sprog overalt. Hvad der fylder listen, afhænger af, hvor området eller ruten ligger, for hver kilde melder i sine egne lande:

| Kilde | Hvor den melder |
|---|---|
| **TomTom** | Køer, spærringer, vejarbejde og uheld i mere end 70 lande - det meste af Europa, USA og Canada, store dele af Asien og Mellemøsten, Australien og New Zealand, dele af Afrika og Latinamerika; se TomToms [markedsdækning](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Ruter og rejsetider virker overalt, hvor TomTom har kort. Ikke dækket af det Traffic API, denne integration bruger: Japan og Kina. Sydkorea betjenes kun gennem et særskilt koreansk endpoint, som integrationen ikke bruger. |
| **blitzer.de** | Fartkameraer og kontroller, stærkest i Tyskland og resten af Europa, med kameraer også længere væk - f.eks. i Dubai. Ingen i Japan. |
| **Lufop** | De 24 lande på dens landeliste: det meste af Europa, Storbritannien, Canada, Australien, New Zealand, Marokko og De Forenede Arabiske Emirater. Dens gratis plan er beregnet til Frankrig, Belgien og Schweiz; en betalt plan åbner resten. |

En rute i Japan viser derfor sin rejsetid og længde og en tom liste. Arabisk og hebraisk læses fra højre mod venstre, også på kortet.

![Kortet på arabisk, læst fra højre mod venstre: en rute i Dubai med dens rejsetid, en kø fra TomTom og rødlys- og fartkameraer fra blitzer.de og Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kortet på japansk: en rute fra Yokohama til Tokyo Station med dens rejsetid og længde og ingen meldinger, da TomToms Traffic API ikke dækker Japan](../../../assets/docs/tomtom-card-japan.png)

Kender du en kilde med et offentligt API til et land, som disse tre lader stå tomt? Forslag er velkomne som en [funktionsanmodning](https://github.com/somansch/tomtom/issues).
