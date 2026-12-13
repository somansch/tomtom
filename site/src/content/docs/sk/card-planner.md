---
title: "Plánovanie trasy"
description: "Plánovač na karte: výber miest, výpočet trasy s jej premávkou a jej uloženie ako záznam."
---

Karta vypočíta trasu na mieste: vyberte miesta, pozrite si cestu s jej premávkou a hláseniami a ponechajte si ju ako záznam, ak za to stojí.

## Miesta

**+ Nová trasa** na konci rozbaľovacieho zoznamu záznamov otvorí pod ním plánovač: štart, toľko zastávok, koľko chcete, a cieľ. Každé miesto je poloha entity, zóna, stred mapy alebo adresa s návrhmi počas písania - odkiaľkoľvek, nielen z vašej krajiny, a nikdy ovplyvnená polohou vášho domova. Vymeňte konce, pridajte alebo odstráňte zastávky.

![Výber miesta v plánovači: poloha entity, zóna, stred mapy alebo adresa](../../../assets/docs/tomtom-card-new-route.png)

## Výpočet

**Vypočítať** nakreslí aktuálnu trasu TomTom s jej plynulosťou premávky - zelená, kde sa premávka hýbe voľne, žltá, oranžová alebo červená, kde TomTom hodnotí zdržanie, sivá, kde je uzavreté - v oranžovom okraji, s jej časom jazdy a zdržaním. Hlásenia na nej nahradia hlásenia samotného záznamu: na mape, ako symboly pozdĺž trasy a v zozname, so vzdialenosťou pozdĺž nej od štartu. Keď je zapnutý blitzer.de alebo Lufop, sú medzi nimi aj ich radary a kontroly pozdĺž trasy, v druhoch, ktoré predvolené nastavenia nových trás zapínajú pre každý zdroj.

**Zahodiť** alebo zatvorenie plánovača vráti vlastnú trasu alebo kruh záznamu a jeho hlásenia.

![Naplánovaná trasa zo Sweetwateru do prístavu Miami na Floride, nakreslená s plynulosťou premávky v oranžovom okraji, s časom jazdy, zdržaním, dĺžkou a dvomi hláseniami, zápchou a prácami na ceste, pripravená na uloženie ako záznam trasy](../../../assets/docs/tomtom-card-new-route-FL.png)

## Uložiť ako trasu

**Uložiť ako trasu** z nej urobí záznam trasy s predvolenými hodnotami z [TomTom Nastavenia](../setup/#tomtom-nastavenia) a karta sa naň prepne, len čo príde jeho prvý dopyt. Tlačidlo je tam pre správcov, ktorým Home Assistant dovoľuje vytvoriť záznam; všetci ostatní dostanú trasu a jej údaje bez neho.

Vo formáte na šírku stojí plánovač vedľa mapy, nad zoznamom. Minimálny formát žiadny nemá. Čo stojí náhľad a uložená trasa, je uvedené v časti [čo stojí jeden dopyt](../quota/#čo-stojí-jeden-dopyt).
