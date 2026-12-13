---
title: "Útvonal tervezése"
description: "A kártya tervezője: a helyek kiválasztása, az útvonal kiszámítása a forgalmával, és mentése bejegyzésként."
---

A kártya helyben kiszámít egy útvonalat: válaszd ki a helyeket, nézd meg az utat a forgalmával és a jelentéseivel, és tartsd meg bejegyzésként, ha érdemes.

## A helyek

A bejegyzések legördülő listájának végén lévő **+ Új útvonal** egy tervezőt nyit meg alatta: indulás, tetszőleges számú megálló és a cél. Mindegyik lehet egy entitás pozíciója, egy zóna, a térkép középpontja vagy egy cím, gépelés közbeni javaslatokkal - bárhonnan, nem csak a saját országodból, és soha nem az otthonod pozíciójához igazítva. Felcserélheted a két végpontot, és hozzáadhatsz vagy eltávolíthatsz megállókat.

![A tervező helyválasztója: egy entitás pozíciója, egy zóna, a térkép középpontja vagy egy cím](../../../assets/docs/tomtom-card-new-route.png)

## Kiszámítás

A **Kiszámítás** kirajzolja a TomTom pillanatnyi útvonalát a forgalomáramlásával - zölddel, ahol a forgalom szabadon halad, sárgával, naranccsal vagy pirossal, ahol a TomTom késést jelez, szürkével, ahol le van zárva - narancssárga szegélyen belül, a menetidejével és a késésével. A rajta lévő jelentések átveszik a bejegyzés sajátjainak helyét: a térképen, szimbólumként az útvonal mentén, és a listában, az indulástól az útvonal mentén mért távolságukkal. Ha a blitzer.de vagy a Lufop be van kapcsolva, az útvonal menti traffipaxaik és ellenőrzéseik is köztük vannak, azokkal a fajtákkal lekérdezve, amelyeket az új útvonalak alapértelmezései az egyes forrásoknál bekapcsolnak.

Az **Elvetés** vagy a tervező bezárása visszahozza a bejegyzés saját útvonalát vagy körét és a jelentéseit.

![Egy tervezett útvonal Sweetwaterből a Port of Miamiba, Florida, a forgalomáramlásával narancssárga szegélyen belül kirajzolva, a menetidejével, a késésével, a hosszával és két jelentéssel, egy dugóval és egy útmunkával, készen arra, hogy útvonal-bejegyzésként el legyen mentve](../../../assets/docs/tomtom-card-new-route-FL.png)

## Mentés útvonalként

A **Mentés útvonalként** útvonal-bejegyzést készít belőle, a [TomTom Beállítások](../setup/#tomtom-beállítások) alatti alapértelmezésekkel, és a kártya átvált rá, amint az első lekérdezése beérkezett. A gomb az adminisztrátoroknak jelenik meg, mert a Home Assistant nekik engedi bejegyzés létrehozását; mindenki más az útvonalat és az adatait kapja meg, a gomb nélkül.

Fekvő formátumban a tervező a térkép mellett áll, a lista fölött. A minimális formátumban nincs tervező. Hogy egy előnézet és egy mentett útvonal mibe kerül, a [mibe kerül egy lekérdezés](../quota/#mibe-kerül-egy-lekérdezés) alatt olvasható.
