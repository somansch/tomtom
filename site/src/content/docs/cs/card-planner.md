---
title: "Plánování trasy"
description: "Plánovač na kartě: výběr míst, výpočet trasy s jejím provozem a uložení jako záznam."
---

Karta spočítá trasu na místě: vyberte místa, prohlédněte si cestu s jejím provozem a hlášeními a ponechte si ji jako záznam, pokud za to stojí.

## Místa

**+ Nová trasa** na konci rozbalovací nabídky záznamů otevře pod ní plánovač: start, libovolný počet zastávek a cíl. Každé místo je poloha entity, zóna, střed mapy nebo adresa s návrhy během psaní – odkudkoli, nejen z vaší země, a nikdy s upřednostněním okolí vašeho domova. Konce můžete prohodit, zastávky přidávat a odebírat.

![Výběr místa v plánovači: poloha entity, zóna, střed mapy nebo adresa](../../../assets/docs/tomtom-card-new-route.png)

## Spočítat

**Spočítat** vykreslí aktuální trasu TomTomu s plynulostí jejího provozu – zeleně tam, kde se jede volně, žlutě, oranžově nebo červeně tam, kde TomTom hodnotí zdržení, šedě tam, kde je uzavřeno – uvnitř oranžového okraje, s dobou jízdy a zdržením. Hlášení na ní nahradí vlastní hlášení záznamu: na mapě jako symboly podél trasy a v seznamu se vzdáleností po trase od startu. Se zapnutým blitzer.de nebo Lufopem jsou mezi nimi i jejich radary a kontroly podél trasy, načtené s druhy, které pro každý zdroj zapínají výchozí hodnoty pro nové trasy.

**Zahodit** nebo zavření plánovače vrátí vlastní trasu či kruh záznamu i jeho hlášení.

![Naplánovaná trasa ze Sweetwater do Port of Miami na Floridě, vykreslená s plynulostí provozu uvnitř oranžového okraje, s dobou jízdy, zdržením, délkou a dvěma hlášeními, zácpou a pracemi na silnici, připravená k uložení jako záznam trasy](../../../assets/docs/tomtom-card-new-route-FL.png)

## Uložit jako trasu

**Uložit jako trasu** z ní udělá záznam trasy s výchozími hodnotami pod [TomTom Nastavení](../setup/#tomtom-nastavení) a karta na něj přepne, jakmile dorazí jeho první dotaz. Tlačítko mají správci, protože právě jim Home Assistant dovoluje vytvořit záznam; všichni ostatní dostanou trasu a její údaje bez něj.

Ve formátu na šířku stojí plánovač vedle mapy, nad seznamem. Minimální formát žádný nemá. Kolik stojí náhled a uložená trasa, je uvedeno pod [co stojí jeden dotaz](../quota/#co-stojí-jeden-dotaz).
