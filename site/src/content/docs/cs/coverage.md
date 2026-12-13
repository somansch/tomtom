---
title: "Po celém světě"
description: "Kde hlásí TomTom, blitzer.de a Lufop a co čekat tam, kde nehlásí."
---

Integrace a její karta mluví kdekoli 30 jazyky. Čím se seznam plní, záleží na tom, kde oblast nebo trasa leží, protože každý zdroj hlásí ve svých zemích:

| Zdroj | Kde hlásí |
|---|---|
| **TomTom** | Zácpy, uzavírky, práce na silnici a nehody ve více než 70 zemích – většina Evropy, Spojené státy a Kanada, velká část Asie a Blízkého východu, Austrálie a Nový Zéland, části Afriky a Latinské Ameriky; viz [pokrytí trhů](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) u TomTomu. Trasy a doby jízdy fungují všude, kde má TomTom mapy. Traffic API, které tato integrace používá, nepokrývá Japonsko a Čínu. Jižní Korea je dostupná jen přes samostatný korejský koncový bod, který integrace nepoužívá. |
| **blitzer.de** | Radary a kontroly, nejsilněji v Německu a ve zbytku Evropy, s radary i dále ve světě – například v Dubaji. V Japonsku žádné. |
| **Lufop** | 24 zemí jeho seznamu: většina Evropy, Spojené království, Kanada, Austrálie, Nový Zéland, Maroko a Spojené arabské emiráty. Bezplatný tarif je určen pro Francii, Belgii a Švýcarsko; placený tarif otevře ostatní. |

Trasa v Japonsku proto ukazuje dobu jízdy a délku a prázdný seznam. Arabština a hebrejština se čtou zprava doleva, včetně karty.

![Karta v arabštině, čtená zprava doleva: trasa v Dubaji s dobou jízdy, zácpou od TomTomu a kamerami na červenou a radary z blitzer.de a Lufopu](../../../assets/docs/tomtom-card-dubai.png)

![Karta v japonštině: trasa z Jokohamy na nádraží Tokio s dobou jízdy a délkou a bez hlášení, protože Traffic API TomTomu Japonsko nepokrývá](../../../assets/docs/tomtom-card-japan.png)

Znáte zdroj s veřejným API pro zemi, kterou tyto tři nechávají prázdnou? Návrhy jsou vítány jako [požadavek na funkci](https://github.com/somansch/tomtom/issues).
