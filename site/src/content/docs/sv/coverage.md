---
title: "Runt om i världen"
description: "Var TomTom, blitzer.de och Lufop rapporterar, och vad du kan vänta dig där de inte gör det."
---

Integrationen och dess kort talar 30 språk var som helst. Vad som fyller listan beror på var området eller rutten ligger, eftersom varje källa rapporterar i sina egna länder:

| Källa | Var den rapporterar |
|---|---|
| **TomTom** | Köer, avstängningar, vägarbeten och olyckor i fler än 70 länder - större delen av Europa, USA och Kanada, stora delar av Asien och Mellanöstern, Australien och Nya Zeeland, delar av Afrika och Latinamerika; se TomToms [marknadstäckning](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Rutter och restider fungerar överallt där TomTom har kartor. Täcks inte av det Traffic API som den här integrationen använder: Japan och Kina. Sydkorea betjänas bara genom en separat koreansk slutpunkt som integrationen inte använder. |
| **blitzer.de** | Fartkameror och kontroller, starkast i Tyskland och resten av Europa, med kameror även längre bort - i Dubai, till exempel. Inga i Japan. |
| **Lufop** | De 24 länderna i dess landslista: större delen av Europa, Storbritannien, Kanada, Australien, Nya Zeeland, Marocko och Förenade Arabemiraten. Dess gratisplan är avsedd för Frankrike, Belgien och Schweiz; en betald plan öppnar resten. |

En rutt i Japan visar därför sin restid och längd, och en tom lista. Arabiska och hebreiska läses från höger till vänster, även på kortet.

![Kortet på arabiska, läst från höger till vänster: en rutt i Dubai med sin restid, en kö från TomTom och rödljus- och fartkameror från blitzer.de och Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kortet på japanska: en rutt från Yokohama till Tokyo Station med sin restid och längd, och inga rapporter, eftersom TomToms Traffic API inte täcker Japan](../../../assets/docs/tomtom-card-japan.png)

Känner du till en källa med ett offentligt API för ett land som de här tre lämnar tomt? Förslag är välkomna som en [funktionsbegäran](https://github.com/somansch/tomtom/issues).
