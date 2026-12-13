---
title: "Szerte a világban"
description: "Hol jelent a TomTom, a blitzer.de és a Lufop, és mire számíts ott, ahol nem."
---

Az integráció és a kártyája bárhol 30 nyelven beszél. Hogy mi tölti meg a listát, attól függ, hol van a terület vagy az útvonal, mert minden forrás a saját országaiban jelent:

| Forrás | Hol jelent |
|---|---|
| **TomTom** | Dugók, lezárások, útmunkák és balesetek több mint 70 országban - Európa nagy részén, az Egyesült Államokban és Kanadában, Ázsia és a Közel-Kelet jelentős részén, Ausztráliában és Új-Zélandon, Afrika és Latin-Amerika egyes részein; lásd a TomTom [piaci lefedettségét](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Az útvonalak és a menetidők mindenhol működnek, ahol a TomTomnak van térképe. Az integráció által használt Traffic API nem fedi le Japánt és Kínát. Dél-Koreát csak egy külön koreai végpont szolgálja ki, amelyet az integráció nem használ. |
| **blitzer.de** | Traffipaxok és ellenőrzések, legerősebben Németországban és Európa többi részén, de távolabbi traffipaxokkal is - például Dubajban. Japánban egy sincs. |
| **Lufop** | Az országlistájának 24 országa: Európa nagy része, az Egyesült Királyság, Kanada, Ausztrália, Új-Zéland, Marokkó és az Egyesült Arab Emírségek. Az ingyenes csomagja Franciaországra, Belgiumra és Svájcra szól; a többit egy fizetős csomag nyitja meg. |

Egy japán útvonal ezért a menetidejét és a hosszát mutatja, és egy üres listát. Az arab és a héber jobbról balra olvasandó, a kártyát is beleértve.

![A kártya arabul, jobbról balra olvasva: egy dubaji útvonal a menetidejével, egy dugóval a TomTomtól, valamint piroslámpa-kamerákkal és traffipaxokkal a blitzer.de-től és a Lufoptól](../../../assets/docs/tomtom-card-dubai.png)

![A kártya japánul: egy útvonal Jokohamából a tokiói főpályaudvarra a menetidejével és a hosszával, jelentések nélkül, mivel a TomTom Traffic API-ja nem fedi le Japánt](../../../assets/docs/tomtom-card-japan.png)

Ismersz nyilvános API-val rendelkező forrást egy olyan országhoz, amelyet ez a három üresen hagy? A javaslatokat szívesen fogadom [funkciókérésként](https://github.com/somansch/tomtom/issues).
