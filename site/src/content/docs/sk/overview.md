---
title: "Prehľad"
description: "Čo integrácia TomTom robí pre Home Assistant, pre koho je určená a ako rýchlo začať."
---

Zistiť, čo vás čaká na ceste, zvyčajne znamená otvoriť aplikáciu v telefóne. Táto integrácia prináša dopravné hlásenia TomTom do Home Assistant: zápchy, uzavreté cesty a jazdné pruhy, práce na ceste, nehody, pokazené vozidlá a počasie na ceste - a pri ceste do práce aj to, ako dlho cesta práve teraz trvá. Môžu byť na vašom paneli, napájať oznámenia, ktoré už používate, a odpovedať na otázku „čo je tam práve teraz“ bez toho, aby ste to museli vyhľadávať.

Nastavíte oblasť alebo trasu. Oblasť je stredový bod a polomer. Trasu vypočíta TomTom zo štartu a cieľa - pri každom dopyte znova, s aktuálnou premávkou. To, čo tam TomTom hlási, prichádza ako entity `geo_location`. Tie natívne fungujú na [mapovej karte](https://www.home-assistant.io/dashboards/map/) Home Assistant a každá nesie svoju vzdialenosť, svoju cestu, úsek, ktorý pokrýva, a to, o čo vlastne ide.

Všetko pochádza z vlastných API TomTom, s jedným bezplatným kľúčom: Traffic Incident Details pre hlásenia oblasti, Routing API pre živú trasu a hlásenia na nej, Search API pre adresy, s ktorými sa trasa nastavuje, a dlaždice Traffic Flow, ktoré karta kladie na svoju mapu.

![Karta TomTom v troch formátoch na trase z Marietty do centra Atlanty: na výšku a na šírku s časom jazdy, zdržaním v premávke, plynulosťou premávky na mape a pozdĺž trasy, nehodou a zápchami na ceste, lištou druhov a tlačidlom Google Maps, a jednoriadkový minimálny formát](../../../assets/docs/tomtom-card-overview.png)

Typické dôvody, prečo ju používať:

- **Dozvedieť sa, hneď ako sa objaví niečo nové.** Push oznámenie, hlasové oznámenie alebo čokoľvek, čo už používate. Dodávaný [blueprint](blueprint/) to nastaví bez YAML.
- **Spýtať sa, čo je na cestách, skôr než vyrazíte.** Jedna správa so zoznamom všetkého, čo je práve nahlásené - v určený čas, pri odchode z domu alebo na požiadanie.
- **Vedieť, ako dlho cesta práve teraz trvá.** Trasa zo štartu do cieľa sa vypočíta pri každom dopyte s aktuálnou premávkou: cesta, ktorá je práve najrýchlejšia, koľko minút trvá a koľko z nich je zdržanie, ako senzory aj na karte - a hlásenia presne na tejto ceste. Pozri [Trasa](route/).
- **Dať to na panel.** [Karta TomTom](card/) je súčasťou integrácie: hlásenia záznamu ako zoznam, najbližšie najprv, nad nimi mapa, pod symbolom každého hlásenia nakreslený úsek cesty, ktorý pokrýva, a veľký čas jazdy pod názvom. Nič sa nesťahuje a neregistruje sa žiadny prostriedok.
- **Vidieť, ako sa premávka hýbe.** Mapa karty kladie na cesty plynulosť premávky od TomTom, načítanú pre zobrazený výrez, kým sa pozeráte - takže na sledovanej ceste do práce vidno zápchu vznikať skôr, než je nahlásená. Pozri [Plynulosť premávky](card-traffic/).
- **Vidieť to na mape**, so symbolom pre každý druh hlásenia, v jednom mapovom zdroji na záznam.
- **Sledovať cestu do práce namiesto kruhu.** Nechajte TomTom vypočítať trasu a hľadanie pobeží pozdĺž nej.
- **Vypísať hlásenie v jednom riadku.** Každá entita nesie hotové `summary`, takže karta alebo oznámenie použije jedno pole namiesto šiestich.

TomTom zaraďuje každé hlásenie pod jeden z trinástich druhov: dopravná zápcha, uzavretý jazdný pruh, uzavretá cesta, práce na ceste, nehoda, porucha vozidla, nebezpečné podmienky, hmla, dážď, poľadovica, vietor, záplava - a to, čo nedokáže pomenovať. Každý je prepínačom v zázname, takže jeden záznam môže hlásiť len uzávierky a nehody, kým iný berie všetko; pozri [Druhy hlásení](kinds/).

Ešte jedna vec existuje len na karte, nie v entite: [plynulosť premávky](card-traffic/), cesty zafarbené podľa toho, ako sa na nich premávka hýbe, načítané pre viditeľnú časť mapy len vtedy, keď sa na ňu niekto pozerá.

## Rýchly začiatok

1. **Nainštalujte** cez [Marketplace (HACS)](installation/#marketplace-hacs) alebo [ručne](installation/#ručne).
2. Získajte bezplatný API kľúč TomTom - nastavenie prvého záznamu vám povie ako a trvá to minútu: zaregistrujte sa na [developer.tomtom.com](https://developer.tomtom.com/) a kľúč už čaká v dashboarde. Bez platobnej metódy.
3. Prejdite do **Nastavenia → Zariadenia a služby → Pridať integráciu** a vyhľadajte „TomTom“. Vložte kľúč, nastavte predvolené hodnoty, s ktorými začína každá nová trasa - alebo ich nechajte tak - a buď dokončite, alebo prejdite rovno k prvému záznamu: pomenujte ho a vyberte režim hľadania ([Pridanie oblasti, sledovača alebo trasy](setup/)).
4. Vyberte, čo sa má hlásiť: trinásť [druhov hlásení](kinds/). Predvolene sú zapnuté všetky.
5. Dajte to na panel. **Pridať kartu → TomTom** vám ponúkne [kartu, ktorá je súčasťou integrácie](card/). Alebo pridajte zdroj záznamu `tomtom_<entry>` do [mapovej karty](map-card/).
6. Chcete dostať správu, a nie ju vyhľadávať? Vytvorte automatizáciu z [blueprintu Report Alerts](blueprint/), ktorý sa inštaluje spolu s integráciou. Bez YAML.

Samotnú integráciu pridajte len raz. Každý ďalší záznam sa pridáva cez **Pridať položku** na dlaždici „TomTom“ - jeden na oblasť alebo trasu, každý s vlastnými entitami. Kľúč sa žiada raz a slúži všetkým.

To je celé nastavenie. Ostatné stránky sa jednotlivým možnostiam venujú podrobnejšie.
