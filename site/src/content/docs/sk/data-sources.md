---
title: "Zdroje údajov"
description: "blitzer.de a Lufop ako ďalšie zdroje popri TomTom: čo pridávajú, ako často sa na ne posielajú požiadavky a aké majú limity."
---

TomTom je jediný zdroj, ktorý má každý záznam. Ďalšie sa zapínajú pre všetky záznamy naraz v **⚙ TomTom Nastavenia → Konfigurovať → Zdroje údajov** a každý záznam si stále vyberá svoje druhy. Zdroj pridá len to, čo TomTom nemá, pod vlastnými druhmi: nepreberá sa z neho nič, čo hlási aj TomTom, takže žiadne hlásenie nie je v zozname dvakrát.

## blitzer.de

Radary a dopravné kontroly, pevné aj mobilné, v Nemecku a susedných krajinách. Bez kľúča, bez účtu. Prichádzajú pod siedmimi druhmi podľa toho, čo sa meria - pevný radar, mobilný radar, radar na prívese, kamera na červenú, úsekové meranie rýchlosti, kontrola odstupu, policajná kontrola - každý s vlastným symbolom, všetky kreslené červenou.

Ôsmy druh prináša dopravné hlásenia polície, ktoré blitzer.de preposiela: vypísaná správa v nemčine viazaná na jeden bod - „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn“ - v `description`, s cestou a obcou ako miestom, pod megafónom v tej istej červenej.

Hlásenie je pomenované podľa toho, o čo presne ide (radar s kamerou na červenú, radar v tuneli, kontrola alkoholu), s limitom za ním - `speed_limit` ako atribút - potom ulica a obec a potom vlastná poznámka blitzer.de v `description`, ak ju má. Mobilný radar alebo kontrola nesie potvrdenie komunity: kedy bolo posledné, `confirmed_at`, a koľko ich bolo, `confirmations` - karta ukazuje oboje, počet ako najviac tri hviezdičky. Na kontroly hmotnosti a výšky sa integrácia nepýta.

Každé hlásenie uvádza v `provider`, kto ho nahlásil - `tomtom`, `blitzer` alebo `lufop` - a karta môže pod symbolom zobraziť logo zdroja: **Logo poskytovateľa** v **Nastavenia → Zoznam**.

### Ako často sa naň posielajú požiadavky

V oblasti ide na zdroj jedna požiadavka za dopyt - a kde sa odpoveď vráti zoskupená, čo mesto robí pri viac než niekoľkých stovkách značiek, požiada sa o každú skupinu znova v menšej oblasti: 10 km kruh nad Mníchovom vyšiel približne na 30 požiadaviek za dopyt. Pozdĺž živej trasy sa postupuje po oblastiach vzdialených 6 km, najviac 40 oblastí za dopyt, a ponechá sa len to, čo stojí do 60 m od čiary trasy - cesta a jej krajnice, tá istá tolerancia, akú má integrácia Blitzer pri trase vypočítanej TomTom.

O blitzer.de je známe, že odstaví adresu, ktorá sa pýta príliš často, takže hodina medzi dopytmi je rozumné tempo pre záznam so zapnutým týmto zdrojom. Každá požiadavka sa počíta na senzore záznamu **blitzer.de tento mesiac** a v súčte inštalácie; neexistuje kvóta, s ktorou by sa dali porovnať. Neúspešný dopyt na blitzer.de nestojí dopyt na TomTom nič: hlásenia, ktoré priniesol naposledy, zostanú, kým znova neodpovie, a denník to uvedie raz.

Slovo o tom, odkiaľ to pochádza: blitzer.de nezverejnil API. Integrácia číta to, čo číta mapa samotného webu, ako to už roky robí integrácia Blitzer - čo sa môže podľa uváženia blitzer.de zmeniť alebo zavrieť, a preto je zdroj vypnutý, kým ho nezapnete.

## Lufop

Radary pevné, mobilné (medzi nimi zariadenia pri prácach na ceste) a na červenú a úsekové merania rýchlosti z databázy radarov na [lufop.net](https://lufop.net): zdokumentované API s bezplatným osobným kľúčom z [api.lufop.net](https://api.lufop.net/), ktorý sa zadáva v **Zdroje údajov** spolu s jednou krajinou, na ktorú sa pýta každý záznam - požiadavka platí pre jednu krajinu a bezplatný plán odpovedá pre Francúzsko, Belgicko a Švajčiarsko, 200 požiadaviek denne, 10 za minútu a 200 radarov na požiadavku. S uloženým kľúčom zoznam ponúka krajiny, ktoré povoľuje jeho plán.

Integrácia drží medzi jednotlivými požiadavkami inštalácie odstup najmenej 6,5 s a trasu prechádza v kruhoch s polomerom 5 km každých 8 km, najviac 12 za dopyt, takže voči denným 200 treba dávať pozor na dlhú trasu a krátky interval.

Radary prichádzajú pod štyrmi druhmi, ktoré Lufop dokáže rozlíšiť; `provider` uvádza `lufop`. Radar, ktorý uvádzajú blitzer.de aj Lufop - ten istý druh do 40 m - je jedno hlásenie, to z blitzer.de s jeho poznámkou a potvrdeniami, a `providers` uvádza oba.

### Deň podľa Lufop

Plán Lufop počíta po dňoch, od polnoci do polnoci UTC, takže jeho požiadavky sa počítajú podľa toho istého dňa: **Lufop dnes** pre záznam aj pre inštaláciu, s 200 z plánu a zvyškom ako atribútmi, a upozornenie na kvótu to oznámi - ako oprava a na senzore **Kvóta ohrozená** - len čo dnešný počet dosiahne podiel nastavený v sekcii **Lufop** upozornenia na kvótu - 80 %, ak sa nezmení, s vlastným prepínačom.

Platia tam vlastné čísla Lufop: každú štvrťhodinu sa integrácia spýta dokumentu kľúča Lufop (volanie, ktoré nestojí kvótu), koľko požiadaviek kľúč dnes použil a koľko povoľuje jeho plán - Lufop počíta aj všetko ostatné, čo kľúč používa, a limit plateného plánu nahradí bezplatných 200. Senzor nesie zvyšok ako `lufop_remaining_today` a plán ako `lufop_plan`.

Keď je deň vyčerpaný, oprava to povie vlastnými slovami: Lufop odmieta každú požiadavku do polnoci UTC a oprava tento čas uvádza v miestnom čase.

![Karta v nemčine na trase do Berlína: trasa s plynulosťou premávky, lišta druhov vedľa mapy, uzavretý jazdný pruh od TomTom s popisom a mobilný radar z blitzer.de potvrdený komunitou s tromi hviezdičkami](../../../assets/docs/tomtom-card-berlin.png)
