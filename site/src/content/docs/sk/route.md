---
title: "Trasa"
description: "Trasa, ktorú TomTom vypočíta pri každom dopyte znova s aktuálnou premávkou: jej polia, jej senzory a čo stojí."
---

Trasa, ktorú TomTom vypočíta zo štartu, cieľa a voliteľných prejazdových bodov - a vypočíta ju znova pri každom dopyte, s aktuálnou premávkou: cesta, ktorá je práve najrýchlejšia, ako dlho trvá, koľko z toho je zdržanie, a hlásenia presne na tejto ceste. Každý koniec je zóna, bod na mape alebo adresa; adresa sa vyhľadá cez geokóder TomTom a pred prevzatím sa vám zobrazí.

## Polia

| Pole | Popis |
|---|---|
| **Vytvoriť aj cestu späť** | Druhý záznam, z cieľa na štart, vypočítaný v tomto smere - na diaľnici je cesta späť druhá vozovka a zápcha na jednej nie je zápchou na druhej. **Názov cesty späť** ju pomenuje; napríklad „Domov“ a „Práca“. Ponúka sa len pri nastavovaní trasy. |
| **Dni, v ktorých sa trasa udržiava aktuálna**, **Od**, **Do** | Kedy sa pre trasu vôbec posielajú dopyty. Mimo týchto hodín sa nič nenačítava - ani trasa, ani hlásenia - kým o to nepožiada akcia `tomtom.refresh`. Každý deň a rovnaký čas na oboch koncoch znamená stále; rozsah cez polnoc pokračuje do ďalšieho dňa. Cesta späť má v tom istom formulári vlastné hodiny, pretože sa jazdí v inom čase dňa. |
| **Načítať podrobnosti hlásení** | Či sa zvyšok nového hlásenia načíta z Incident Details: celý úsek, kde sa začína a končí, čísla ciest, znenie od TomTom a jeho časy - jedna požiadavka na päť nových hlásení. Predvolene zapnuté. Vypnuté: trasa nestojí ani jednu požiadavku Incident Details a jej hlásenia ukazujú to, čo uvádza samotná trasa: druh, miesto a zdržanie. |
| **Minúty medzi načítaniami podrobností** | Ako často sa načítavajú podrobnosti, nezávisle od toho, ako často prebieha dopyt na trasu. Prázdne - predvolené - je pri každom dopyte. Pri 30 sa nové hlásenie zobrazí hneď tak, ako ho uvádza trasa, a jeho podrobnosti nasledujú do pol hodiny: viacero hlásení na jednu požiadavku a žiadna pre zápchu, ktorá medzitým zase zmizla. |

Samotná trasa sa zredukuje na niekoľko stoviek bodov, uloží sa so záznamom a pri každom dopyte ju nahradí aktuálna trasa. Keď sa najrýchlejšou stane iná cesta, záznam vyvolá udalosť `tomtom_route_changed`.

## Čo trasa pridáva

Živá trasa prináša viac než svoje hlásenia:

- Tri ďalšie senzory: **Čas jazdy**, **Zdržanie v premávke** a **Dĺžka trasy**, v minútach a kilometroch, s časom bez premávky, obvyklým časom pre danú hodinu a okamihom výpočtu ako atribútmi.
- **Zdržanie** je čas jazdy mínus čas po voľnej ceste - nech na ceste prekáža čokoľvek. Vlastné `trafficDelayInSeconds` od TomTom počíta len zápchy a práce na ceste, cez ktoré sa ide krokom, stoja minúty, ktoré nezapočíta.
- Na [karte](../card/): veľký čas jazdy pod názvom, riadok pod ním, ktorý zelenou, žltou alebo červenou hovorí, koľko z toho je premávka, a úseky trasy, ktoré premávka spomaľuje, zafarbené pozdĺž čiary.
- Samotné hlásenia prichádzajú s každou trasou, bez ďalšej požiadavky: Routing API uvádza, cez čo trasa vedie - zápcha, práce na ceste, uzávierka, nehoda - ako jej úseky, každý s ID od TomTom. Pri nových sa zvyšok načíta z Incident Details - znenie od TomTom, cesta, kde sa úsek začína a končí, odkedy a dokedy - päť hlásení na jednu požiadavku, a odpoveď sa uchová, takže zápcha, ktorá trvá hodinu, sa načíta raz a nie pri každom dopyte. Kým na načítanie nepríde rad, hlásenie ukazuje to, čo uvádza úsek. Načítavajú sa len hlásenia, ktoré záznam zobrazuje - vypnutý druh, zápcha pod hodnotou **Kolóna od tohto zdržania** ani hlásenie na čiernej listine nestojí nič - a **Načítať podrobnosti hlásení** tieto načítania vypne alebo rozloží v čase.

## Odporúčanie pre cestu do práce

Jedna trasa tam a cesta späť, každá s vlastnými hodinami - 06:00 až 09:00 v pracovné dni pre cestu do práce, 15:00 až 19:00 pre cestu domov - s dopytom každých 15 minút. V týchto hodinách je každý dopyt jedna požiadavka Routing a k tomu jedna požiadavka Incident Details na päť nových hlásení; mimo nich žiadna.
