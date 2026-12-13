---
title: "Po celom svete"
description: "Kde hlásia TomTom, blitzer.de a Lufop a čo očakávať tam, kde nehlásia."
---

Integrácia a jej karta hovoria 30 jazykmi kdekoľvek. Čo naplní zoznam, závisí od toho, kde oblasť alebo trasa leží, pretože každý zdroj hlási vo vlastných krajinách:

| Zdroj | Kde hlási |
|---|---|
| **TomTom** | Zápchy, uzávierky, práce na ceste a nehody vo viac než 70 krajinách - väčšina Európy, Spojené štáty a Kanada, veľká časť Ázie a Blízkeho východu, Austrália a Nový Zéland, časti Afriky a Latinskej Ameriky; pozri [pokrytie trhov](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) od TomTom. Trasy a časy jazdy fungujú všade, kde má TomTom mapy. Traffic API, ktoré táto integrácia používa, nepokrýva Japonsko a Čínu. Južná Kórea je dostupná len cez samostatný kórejský koncový bod, ktorý integrácia nepoužíva. |
| **blitzer.de** | Radary a kontroly, najsilnejšie v Nemecku a vo zvyšku Európy, s radarmi aj ďalej - napríklad v Dubaji. V Japonsku žiadne. |
| **Lufop** | 24 krajín z jeho zoznamu: väčšina Európy, Spojené kráľovstvo, Kanada, Austrália, Nový Zéland, Maroko a Spojené arabské emiráty. Jeho bezplatný plán je určený pre Francúzsko, Belgicko a Švajčiarsko; platený plán sprístupní zvyšok. |

Trasa v Japonsku preto ukazuje svoj čas jazdy a dĺžku a prázdny zoznam. Arabčina a hebrejčina sa čítajú sprava doľava, vrátane karty.

![Karta v arabčine, čítaná sprava doľava: trasa v Dubaji s časom jazdy, zápchou od TomTom a kamerami na červenú a radarmi z blitzer.de a Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Karta v japončine: trasa z Jokohamy na stanicu Tokio s časom jazdy a dĺžkou a bez hlásení, pretože Traffic API od TomTom nepokrýva Japonsko](../../../assets/docs/tomtom-card-japan.png)

Poznáte zdroj s verejným API pre krajinu, ktorú tieto tri nechávajú prázdnu? Návrhy sú vítané ako [žiadosť o funkciu](https://github.com/somansch/tomtom/issues).
