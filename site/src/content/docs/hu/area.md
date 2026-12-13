---
title: "Terület és eszközkövető"
description: "Egy terület és egy eszközkövető mezői: középpont, sugár, jelentésfajták, korlátok és a frissítési időköz."
---

Egy terület egy középpont és egy sugár; egy nyomkövető ugyanez a kör ott, ahol egy eszköz éppen van. A kettő beállítása azonos.

## Terület (sugár)

| Mező | Leírás |
|---|---|
| **Megjelenített név** | A bejegyzés szabadon választott neve. Ez adja a bejegyzés eszközének nevét, és azon keresztül minden entitásazonosítót (`sensor.home_reports`). Minden entitáson ez az `area` attribútum is. Később nyugodtan átnevezhető: az entitásokat a bejegyzés azonosítja, nem a neve. |
| **Terület** | Húzd a térképet a kívánt középpontra, majd igazítsd a sugár körét. Minden, ami benne van, jelentésre kerül, a **Jelentések** alatti kapcsolóktól függően. Legfeljebb **50 km** - a legnagyobb doboz, amelyre a TomTom egy kéréssel válaszol, 10 000 km², vagyis egy 100 km oldalú négyzet. |
| **Jelentések** | Tizenhárom elemű lista, fajtánként egy - lásd: [Jelentésfajták](../kinds/). Alapértelmezés szerint mind be van jelölve. |
| **Csak a TomTom által biztosnak ítélt jelentések** | A TomTom minden jelentést minősít: `certain`, `probable`, `risk_of` vagy `improbable`. A mozgó autókból mért dugó biztos, az útkezelő útmunkája valószínű, egy sofőr egyedi bejelentése kockázat. Bekapcsolva - ez az alapértelmezés - az első kettő marad. Kikapcsolva a bizonytalanok is jönnek. |
| **Dugó ettől a késéstől** | A dugót akkor jelenti, ha a TomTom által hozzá mért késés eléri ennyi percet. Alapértelmezés: **0**, vagyis minden dugó, a néhány másodperceset is beleértve; az 5 azokat tartja meg, amelyekért érdemes kerülni. Az a dugó, amelyhez a TomTom nem küld késést, nullának számít. |
| **Jelentések száma** | Felső korlát arra, hogy egyszerre hány jelentés legyen entitás, a legközelebbiekkel kezdve. Alapértelmezés: 20. Egy belvárosban több száz kisebb lezárás van; a korlát áttekinthetően tartja az entitáslistát. |
| **Frissítési időköz** | A lekérdezések között eltelő percek. Alapértelmezés: **60**, és erre a számra érdemes figyelni: minden lekérdezés egy kérés a TomTom Incident Details API-jához, amelyből havi 2500 ingyenes - lásd: [mibe kerül egy lekérdezés](../quota/#mibe-kerül-egy-lekérdezés). A **0** kikapcsolja az automatikus lekérdezést; a bejegyzés ekkor csak a `tomtom.refresh` művelettel frissül. Bármi is van beállítva, egy új bejegyzés azonnal lekér egyszer, és újraindítás után minden bejegyzés is. |
| **Ennyi ideig számít újnak** | Hány percig számít újnak egy jelentés, a számláló érzékelő `new` attribútuma és a kártya ÚJ jelvénye szempontjából. Alapértelmezés: 60. A **0** kikapcsolja a jelölést. A bejegyzés eszközoldalán is megtalálható, számentitásként. |
| **Csak ezek az utak** | Útszámok vesszővel elválasztva: `A8, A99, B2`. Csak azok a jelentések maradnak, amelyeket a TomTom ezek egyike alatt tart nyilván - például egy ingázás autópályái, a mellettük lévő összes mellékutca nélkül. A kis- és nagybetű és a szóközök nem számítanak. Üresen minden utat megtart. |
| **Tiltólista** | Kihagyandó incidensazonosítók vesszővel elválasztva. A TomTom saját alkalmazásai soha nem mutatnak azonosítót; ez a jelentés entitásának `id` attribútuma - vagy a `short_id`, az utolsó kötőjel utáni vége - az entitás részletei között. |

## Eszközkövető (sugár)

Ugyanaz a kör, mint egy területnél, ott, ahol egy eszközkövető az egyes lekérdezések pillanatában van. Csak a jelenleg koordinátákat jelentő követők választhatók: amelyik csak az otthon és a távol állapotot ismeri, annak nincs pozíciója, amely köré kör rajzolható.

| Mező | Leírás |
|---|---|
| **Eszközkövető** | A követendő nyomkövető. |
| **Sugár (méter)** | Mekkora körben keressen körülötte, 50 és 50 000 m között. Alapértelmezés: 1000. |

Minden más mezőről mezőre a terület űrlapja. Pozíció nélküli nyomkövetőnél a lekérdezés meghiúsul - az entitások nem elérhetők lesznek, ahelyett hogy egy sehol sem lévő kört jelentenének -, és három egymást követő sikertelen lekérdezés után egy javítás jelenik meg, amely megnevezi az okot.
