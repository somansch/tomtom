---
title: "Kvóta"
description: "Mibe kerül egy-egy lekérdezés, hogyan számol az integráció, mikor figyelmeztet, és mi történik, ha egy kvóta elfogyott."
---

A TomTom ingyenes kerete API-nként és havonta adott számú kérés. Az integráció minden elküldött kérést számol, figyelmeztet, mielőtt a havi kérések elfogynának, korlátozni tudja, mennyit költ egy nap, és minden bejegyzést működésben tart, ha egy API-ból nem maradt több.

## Mibe kerül egy lekérdezés

| API | Mire használja | Ingyenes havonta |
|---|---|---|
| Traffic Incident Details | egy terület vagy nyomkövető jelentései: lekérdezésenként egy kérés, a keresés minden 10 000 km²-e után eggyel több. Útvonalon öt új jelentésenként egy, egyszer lekérve | **2500** |
| Routing | egy élő útvonal és a rajta lévő jelentések: az óráin belül lekérdezésenként egy kérés; a kártya tervezőjében egy az előnézethez és egy a mentéshez (kettő a visszaúttal) | 20 000 |
| Search (Geocoding) | a címek, amelyekkel egy útvonalat beállítasz; az az egy lekérés, amely a kulcsot ellenőrzi | 20 000 |
| Search API | a javaslatok, amíg címet gépelsz a kártya tervezőjében: szünetenként egy kérés (három betűtől) | **2500** |
| Traffic Flow raster tiles | az áramlás a kártya térképén: nézetenként néhány, a bejegyzés minden lekérdezésével újra lekérve, amíg valaki nézi | 200 000 |

Az Incident Details 2500-ával érdemes tervezni: ez óránként nagyjából három lekérdezés a telepítés összes bejegyzésére. Az alapértelmezett óránkénti ütemmel egy terület havonta körülbelül 720-at használ el; egy élő útvonal csak annyit, amennyibe az új jelentései kerülnek, mert maguk a jelentések a Routing kéréssel jönnek. Minden űrlap megmondja, mibe kerül a bejegyzése. Hogy a TomTom mennyit számít fel az ingyenes kereten túl, az az [árazási oldalán](https://developer.tomtom.com/pricing) olvasható.

Ami alacsonyan tartja a számot:

- **Hosszabb frissítési időköz** egy területnél vagy nyomkövetőnél: minden lekérdezés egy Incident Details kérés. **0** esetén a bejegyzés csak akkor kér le, ha a `tomtom.refresh` művelet kéri.
- **Napok és órák egy útvonalnál**: ezeken kívül semmit sem kér le.
- **A jelentések részleteinek lekérése** kikapcsolva egy útvonalnál, vagy alatta a **Percek a részletek lekérései között** - lásd: [Útvonal (indulás/cél)](../route/).
- **Forgalomáramlás kevesebb kártyán**: a csempéinek saját kvótájuk van.

## A számolás

Minden bejegyzésnek van egy **TomTom-kérések ebben a hónapban** érzékelője, attribútumként az API-nkénti számmal, és mellette API-nként egy érzékelő. A **TomTom Általános** eszköz ugyanezt mutatja minden bejegyzésre együtt, így a havi fogyasztás az eszközoldalon és az előzményekben is ott van - lásd: [Létrehozott entitások](../entities/). Azt számolják, amit ez az integráció kér: egy máshol is használt kulcs a TomTomnál magasabban áll.

![A TomTom Általános diagnosztikai érzékelői: összes kérés ebben a hónapban, API-nként egy számláló a blitzer.de-vel és az áramlási csempékkel, Lufop ma, és a Kvóta veszélyben OK értékkel](../../../assets/docs/tomtom-quota-check.png)

## Figyelmeztetés, mielőtt a havi keret elfogy

A hónap nyolcadik napjától minden API számát az eddigi ütem alapján a hónap végéig vetíti előre, a hónap saját hosszával. A figyelmeztetés két fokozatban jön, mindkettő javításként a **Beállítások → Rendszer → Javítások** alatt, megnevezve az API-t és a számokat - „14200 / 20000 ingyenes Routing kérés 18 nap után; ebben az ütemben kb. 24500 a hónap végéig”:

| Fokozat | Mikor | Javítás |
|---|---|---|
| Első | Az előrejelzés eléri az ingyenes keret egy hányadát - 80 %, ha mást nem állítottál be. | **A havi Routing kérések fogytán vannak** |
| Második | Az előrejelzés eléri a teljes keretet. | **A(z) Routing keret nem lesz elég a hónapra** |

Mindkettő magától eltűnik, amint az ütem csökken, és az új hónappal is. A TomTom Általános **Kvóta veszélyben** érzékelője mindkettő alatt be van kapcsolva, egy ezt továbbküldő automatizmushoz, az előrejelzés pedig minden API-érzékelőn ott van `projected_month` néven.

## Az Incident Details napi korlátja

Egy figyelmeztetés nem állít meg semmit; a napi korlát igen. A **Legfeljebb ennyi Incident Details kérés naponta** minden bejegyzést együtt számol, UTC szerint éjféltől éjfélig. Amint eléri, másnapig nem megy ki több Incident Details kérés - ugyanazzal a hatással, mint [egy elfogyott kvótánál](#amikor-egy-kvóta-elfogyott) -, és **A napi Incident Details kérések elfogytak** javítás megnevezi a számot, a korlátot és a végének időpontját a te időzónádban. A **Kvóta veszélyben** eközben be van kapcsolva.

**80**, ha mást nem állítottál be, amivel a 2500 kitart egész hónapra; a **0** azt jelenti, hogy nincs korlát. Egyetlen, 15 percenként lekérdezett terület napi 96: hosszabbítsd meg az időközét, vagy emeld a számot.

## Amikor egy kvóta elfogyott

A TomTom API-nként számol, és arra, amelyikből nem maradt több kérés, *insufficient funds* választ ad, míg a többi tovább válaszol. Ez nem elutasított kulcs: az integráció **A TomTomnál nincs több szabad Incident Details kérés** javítást jeleníti meg az API-val és a havi számmal, és minden bejegyzés tovább működik azzal, amit még megkap.

| Bejegyzés | Incident Details nélkül |
|---|---|
| Terület, nyomkövető | Nincsenek TomTom-jelentések. A további források traffipaxai és a forgalomáramlás megmaradnak. |
| Útvonal | Az útvonal, a menetideje és a jelentései megmaradnak. Az új jelentések úgy érkeznek, ahogy maga az útvonal megnevezi őket - fajta, hely és késés -, a teljes szakasz, az útszámok, a TomTom szövegezése és az időpontjai nélkül. |

- A bejegyzés **Jelentések** érzékelője ezalatt `incident_details_ok: false` értéket mutat, és a [kártya](../card/) ezt a listája fölött jelzi.
- Az API-t a következő rá váró kéréssel kérdezi meg újra, legkorábban egy órával az elutasítás után. A javítás az első válasszal eltűnik, és a vele visszatérő jelentéseket nem jelenti be újként.
- Routing nélkül egy útvonal nem számítható ki: a lekérdezése meghiúsul - lásd: [amikor egy kérés meghiúsul](#amikor-egy-kérés-meghiúsul).

![A kártya egy Mariettából Atlanta belvárosába vezető útvonalon a menetidejével, a térképével és egy útmunkajelentéssel, a lista fölött pedig ez a sor: Az új jelentések részletek nélkül érkeznek: az Incident Details kérések egyelőre elfogytak](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvótabeállítások

A **TomTom Beállítások → Konfigurálás → Kvótafigyelmeztetés** két szakaszból áll, mindkettő összecsukva, amíg ki nem nyitod:

| Szakasz | Mező | Alapértelmezés | Mit csinál |
|---|---|---|---|
| **TomTom** | **Figyelmeztessen, ha a havi kérések fogytán vannak vagy nem lesznek elegendők** | be | A [havi figyelmeztetés](#figyelmeztetés-mielőtt-a-havi-keret-elfogy) mindkét fokozata. |
| **TomTom** | **Figyelmeztessen a havi kérések ekkora hányadától** | 80 % | Hol kezdődik az első fokozat; 100 %-nál a két fokozat egybeesik. Egy 1.1.0 előtti telepítés megtartja a korábbi 100 %-át. |
| **TomTom** | **Legfeljebb ennyi Incident Details kérés naponta** | 80 | [A napi korlát](#az-incident-details-napi-korlátja); a 0 azt jelenti, hogy nincs korlát. |
| **Lufop** | **Figyelmeztetés, ha a napi kérések fogyóban vannak vagy elfogytak** | be | Ugyanez a Lufop napjára - lásd: [Adatforrások](../data-sources/). |
| **Lufop** | **Figyelmeztetés a napi kérések ennyi részétől** | 80 % | Hol kezdődik a Lufop első fokozata; a második akkor jön, amikor a napi kérések mind elfogytak. |

A kapcsolók a figyelmeztetésekre vonatkoznak. Azt a kvótát, amelyet a TomTom elfogyottnak mond, és az elért napi korlátot mindig jelenti, bármit is mutatnak.

## Amikor egy kérés meghiúsul

Egy kérés, amelyet a TomTom elutasít, ott hiúsítja meg a lekérdezést, ahol a bejegyzés nem boldogul nélküle - egy már nem működő kulcsnál, vagy egy útvonalnál, amelyhez nem maradt Routing kérés. Három egymást követő sikertelen lekérdezés után egy javítás jelenik meg a **Beállítások → Rendszer → Javítások** alatt, amely megnevezi az okot.

A TomTom egy ingyenes kulcsot másodpercenként öt kérésre is korlátoz, az összes API-ra együtt. Az integráció a telepítés minden kérését egyetlen kapu mögött tartja, másodpercenként legfeljebb néggyel és egyszerre legfeljebb négy folyamatban lévővel, így egy újraindítás, amely minden bejegyzést egyszerre indít el, ezen belül marad.
