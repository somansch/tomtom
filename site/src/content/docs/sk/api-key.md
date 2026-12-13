---
title: "API kľúč"
description: "Ako získať bezplatný API kľúč TomTom, kde sa uchováva a čo TomTom uvidí."
---

Všetko tu pochádza od TomTom, ktorý potrebuje API kľúč. Je bezplatný a nezadáva sa žiadna platobná metóda:

1. Zaregistrujte sa na [developer.tomtom.com](https://developer.tomtom.com/).
2. Hneď potom je v dashboarde pod **API & SDK Keys** už uvedený kľúč *My First API key* so všetkými API zapnutými. Skopírujte ho.
3. Vložte ho do nastavenia prvého záznamu. Uchováva sa vo vlastnom súkromnom úložisku Home Assistant, nikdy nie v zázname, a slúži každému záznamu tejto inštalácie. **Konfigurovať** na zázname **TomTom Nastavenia** ho vymení pre všetky.

## Čo TomTom uvidí

Len to, o čom záznam je, a nič iné: výrez mapy, ktorý oblasť alebo sledovač prehľadáva, štart, cieľ a prejazdové body trasy a adresu tak, ako ste ju napísali. Poloha domova vášho Home Assistant sa nikdy neposiela - overenie kľúča sa pýta na pevný bod v Amsterdame a adresa sa vyhľadáva bez uprednostnenia okolia vášho domova, takže pri ulici, ktorá existuje v dvoch mestách, treba napísať aj mesto.
