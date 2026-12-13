---
title: "Nastavenie"
description: "Pridanie integrácie, jej prvý záznam, tri režimy hľadania a záznam TomTom Nastavenia."
---

Prejdite do **Nastavenia → Zariadenia a služby**. Vpravo dole použite **Pridať integráciu** a vyhľadajte „TomTom“. Prvýkrát je to samotné nastavenie: [API kľúč](../api-key/), potom [predvolené nastavenia nových trás](#tomtom-nastavenia) - dni a hodiny, cesta späť, druhy hlásení a voliteľné nastavenia, s ktorými začína každá trasa, všetko sa dá neskôr zmeniť cez **TomTom Nastavenia → Konfigurovať** - a potom voľba: **Dokončiť nastavenie** alebo **Pridať teraz prvú oblasť, sledovač alebo trasu**.

Integrácia sa pridáva len raz. Ak chcete sledovať miesta - napríklad „Domov“ aj „Cesta do práce“ - otvorte dlaždicu „TomTom“ a použite jej vlastné **Pridať položku**. Jeden záznam na oblasť alebo trasu, každý s vlastnými entitami.

## Režimy hľadania

Po pomenovaní záznamu vyberte režim hľadania:

- **Oblasť (polomer)** - klasický režim: jeden stredový bod a kruh s polomerom - pozri [Oblasť a sledovač zariadenia](../area/).
- **Sledovač zariadenia (polomer)** - ten istý kruh, okolo sledovača namiesto pevného bodu - pozri [Sledovač zariadenia](../area/#sledovač-zariadenia-polomer).
- **Trasa (štart/cieľ, naživo s premávkou)** - trasa, ktorú TomTom vypočíta zo štartu, cieľa a voliteľných prejazdových bodov, pri každom dopyte znova - pozri [Trasa](../route/).

Kľúč ste zadali počas nastavenia, takže žiadny záznam si ho nepýta; **Konfigurovať** na zázname **TomTom Nastavenia** ho vymení.

## Zmena záznamu

Každé pole sa dá neskôr zmeniť. Otvorte **Nastavenia → Zariadenia a služby**, nájdite záznam a kliknite na **Konfigurovať**. Kľúč sa pre všetky záznamy mení na jednom mieste: cez **Konfigurovať** na zázname **TomTom Nastavenia**, ktorý si integrácia vytvára sama.

## TomTom Nastavenia

**⚙ TomTom Nastavenia** je záznam, ktorý nastavenie vytvorí samo, skôr než akúkoľvek oblasť alebo trasu. Jeho **Konfigurovať** má päť vecí:

- **API kľúč**, pre všetky záznamy - pozri [API kľúč](../api-key/).
- **Predvolené nastavenia nových trás** - dni a hodiny, v ktorých sa trasa udržiava aktuálna, či sa spolu s ňou vytvorí cesta späť, druhy hlásení a voliteľné nastavenia, s ktorými začína každá nová trasa, a entita, od ktorej začína trasa plánovaná na karte.
- **Upozornenie na kvótu** - pozri [Kvóta](../quota/).
- **Zdroje údajov** - pozri [Zdroje údajov](../data-sources/).
- **Jednotka vzdialenosti** - kilometre alebo míle pre všetky záznamy naraz, nech zvyšok Home Assistant meria v čomkoľvek: vzdialenosti hlásení, ich `summary`, udalosti a všetko na karte. **Jednotka Home Assistant** je predvolená. Senzor **Dĺžka trasy** má vlastnú jednotku, ktorá sa mení v nastaveniach entity.

![Konfigurovať na zázname TomTom Nastavenia: zmena API kľúča, predvolené nastavenia nových trás, upozornenie na kvótu a zdroje údajov](../../../assets/docs/tomtom-config.png)
